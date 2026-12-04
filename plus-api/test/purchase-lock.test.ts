import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { resetDb } from './helpers.js';
import { query, one } from '../src/db.js';
import { startPayment, settlePayment } from '../src/services/payment.js';

/**
 * Two purchases opened in the same instant must not both spend the same
 * credit. startPayment reads the discount box and writes its redemptions under
 * a per-user advisory lock; before that lock both callers read the box before
 * either had written, and a single 10% credit priced two payments.
 */
describe('startPayment — one purchase at a time per account', () => {
  beforeEach(async () => {
    await resetDb();
    let n = 0;
    vi.stubGlobal('fetch', vi.fn(async () => ({
      status: 200, json: async () => ({ result: 100, trackId: `TRK-${(n += 1)}` }),
    }) as unknown as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('a single 10% credit prices only one of two simultaneous purchases', async () => {
    const u = (await one<{ id: string }>(
      `insert into profiles (phone, display_name) values ('09120000001', 'x') returning id`,
    ))!;
    await query(
      `insert into discount_grants (user_id, percent, label_fa, kind) values ($1, 10, 'x', 'grant')`,
      [u.id],
    );
    // Different `now` only so the two order ids differ; the calls still overlap.
    const t0 = Date.now();
    const results = await Promise.all([0, 5000].map((d) => startPayment({
      userId: u.id, months: 6, mobile: '09120000001', now: new Date(t0 + d),
    } as Parameters<typeof startPayment>[0])));
    expect(results.every((r) => r.ok)).toBe(true);

    const pays = await query<{ amount_rial: string }>(
      'select amount_rial from payments where user_id = $1 order by amount_rial', [u.id],
    );
    expect(pays.rows.map((r) => Number(r.amount_rial))).toEqual([54_000_000, 60_000_000]);
    const red = await query<{ percent: number }>(
      'select percent from discount_redemptions where user_id = $1', [u.id],
    );
    expect(red.rows.map((r) => r.percent)).toEqual([10]);
  });
});

describe('settlePayment — a closed order whose credit was spent again', () => {
  const user = async () => {
    const u = (await one<{ id: string }>(
      `insert into profiles (phone, display_name) values ('09120000002', 'x') returning id`,
    ))!;
    await query(
      `insert into discount_grants (user_id, percent, label_fa, kind) values ($1, 10, 'x', 'grant')`,
      [u.id],
    );
    return u.id;
  };
  const open = (userId: string, at: number) => startPayment({
    userId, months: 6, mobile: '09120000002', now: new Date(at),
  } as Parameters<typeof startPayment>[0]);
  const track = async (userId: string, amount: number, status: string) => (await one<{ ref_id: string }>(
    'select ref_id from payments where user_id = $1 and amount_rial = $2 and status = $3',
    [userId, amount, status],
  ))!.ref_id;

  beforeEach(async () => {
    await resetDb();
    let n = 0;
    vi.stubGlobal('fetch', vi.fn(async (url: unknown) => (String(url).includes('verify')
      ? { status: 200, json: async () => ({ result: 100, amount: 54_000_000, refNumber: 1 }) }
      : { status: 200, json: async () => ({ result: 100, trackId: `TRK-${(n += 1)}` }) }) as unknown as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('refuses the old order without asking the gateway to confirm it', async () => {
    const id = await user();
    const t0 = Date.now();
    await open(id, t0);
    await query("update payments set status = 'canceled' where user_id = $1", [id]);
    await open(id, t0 + 5000);
    const old = await track(id, 54_000_000, 'canceled');
    const calls = (fetch as unknown as { mock: { calls: unknown[] } }).mock.calls.length;

    const r = await settlePayment(old);
    expect(r.outcome).toBe('amount_mismatch');
    expect(r.needsReview).toBe(true);
    expect((fetch as unknown as { mock: { calls: unknown[] } }).mock.calls.length).toBe(calls);
    expect((await one<{ status: string }>('select status from payments where ref_id = $1', [old]))!.status)
      .toBe('canceled');
  });

  it('settles the old order when its credit is still there, and holds the credit again', async () => {
    const id = await user();
    await open(id, Date.now());
    await query("update payments set status = 'canceled' where user_id = $1", [id]);
    const old = await track(id, 54_000_000, 'canceled');

    const r = await settlePayment(old);
    expect(r.outcome).toBe('activated');
    const spent = await query<{ percent: number }>(
      `select d.percent from discount_redemptions d join payments p on p.id = d.payment_id
        where p.user_id = $1 and p.status = 'paid'`, [id],
    );
    expect(spent.rows.map((x) => x.percent)).toEqual([10]);
  });
});
