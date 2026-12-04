// One-time discount credits — «ارزش مادی نشان‌ها» and the generic engine
// behind it (services/discount-credits.ts). The properties pinned here are the
// ones that guard the money (the box model, founder 2026-12-04):
//
//   the box gives at most the cap per purchase, and the last credit that does
//   not fit is spent IN PART — its remainder waits, nothing is ever dead;
//   at most ONE whole credit per purchase, outside the cap: the largest, ties
//   to a referral, then a certificate, then a platinum badge; a certificate or
//   referral that loses falls into the box, a platinum credit waits;
//   what a pending/paid payment took cannot price a second purchase, and a
//   failed payment releases it with no cleanup path;
//   badge credits are DERIVED at their current catalog value (raise → the
//   difference is back, lower → clamps at 0, a whole credit spent is spent);
//   legacy rows (whole credits at old values, ':pN' instalments) still count;
//   «ستون» stacks on top, the payable amount never reaches zero, and a failing
//   engine sells at list price instead of failing the sale.
import { describe, it, expect, beforeEach, afterAll, vi, afterEach } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { makeApp, resetDb, loginAs } from './helpers.js';
import { pool } from '../src/db.js';
import { startPayment, settlePayment } from '../src/services/payment.js';
import {
  availableCredits, pickCredits, planPurchase, creditPercent, discountedRial, splitGrantPercent,
  insertGrant, creditLedger, FIRST_PURCHASE_KIND,
  CREDIT_CAP_PERCENT, type DiscountCredit,
} from '../src/services/discount-credits.js';
import { getBadgeCatalog, applyRemoteBadges, resetRemoteBadges } from '../src/badges.js';
import { config } from '../src/config.js';

let app: FastifyInstance;
let fetchMock: ReturnType<typeof vi.fn>;

const PHONE = '09121710001';
const SIX_MONTH_RIAL = 60_000_000;

function gatewayReplies(...bodies: unknown[]): void {
  for (const body of bodies) {
    fetchMock.mockResolvedValueOnce({ status: 200, json: async () => body } as unknown as Response);
  }
}
const REQUEST_OK = { result: 100, trackId: 'TRK-D1' };

beforeEach(async () => {
  await resetDb();
  if (!app) app = await makeApp();
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
  config.payments.enabled = true;
});
afterEach(() => { vi.unstubAllGlobals(); resetRemoteBadges(); });
afterAll(async () => { await app?.close(); await pool.end(); });

async function userId(cookie: string): Promise<string> {
  const me = await app.inject({ method: 'GET', url: '/me', headers: { cookie } });
  return me.json().id;
}

async function grant(uid: string, percent: number, label = 'هدیه', expiresAt?: string): Promise<void> {
  await pool.query(
    'insert into discount_grants (user_id, percent, label_fa, expires_at) values ($1, $2, $3, $4)',
    [uid, percent, label, expiresAt ?? null],
  );
}

/** A purchase settled the way the gateway does it; returns the amount charged. */
let trk = 0;
async function buy(uid: string): Promise<number> {
  trk += 1;
  gatewayReplies({ result: 100, trackId: `TRK-B-${trk}` });
  const r = await startPayment({ userId: uid, months: 6 });
  expect(r.ok).toBe(true);
  const amount = r.payment!.amount_rial;
  gatewayReplies({ result: 100, status: 1, amount, refNumber: `REF-B-${trk}` });
  expect((await settlePayment(r.payment!.ref_id!)).outcome).toBe('activated');
  return amount;
}
const pctOff = (amount: number) => Math.round((1 - amount / SIX_MONTH_RIAL) * 100);

/** A paid gateway row with no credits — "has paid before", and a «ستون» seat in an empty DB. */
async function paidBefore(uid: string, ref = 'TRK-OLD'): Promise<string> {
  const r = await pool.query<{ id: string }>(
    `insert into payments (user_id, amount_rial, months, gateway, ref_id, order_id, status, verified_at)
     values ($1, 10000000, 1, 'zibal', $2, $3, 'paid', now()) returning id`,
    [uid, ref, `order_${ref}`],
  );
  return r.rows[0].id;
}

/** A redemption on a fresh paid payment — how the past looks to the engine. */
async function redeemedBefore(uid: string, source: string, percent: number, ref: string): Promise<void> {
  const pid = await paidBefore(uid, ref);
  await pool.query(
    'insert into discount_redemptions (user_id, source, percent, payment_id) values ($1, $2, $3, $4)',
    [uid, source, percent, pid],
  );
}

/**
 * A test-local catalog: the shipped one with «قلم» given a fourth level whose
 * discount is WHOLE (what the platinum levels will carry), and thresholds
 * squeezed so a handful of highlights climbs it. The shipped plus/badges.json
 * is never edited by these tests.
 */
function catalogWithWholeLevel(opts: { silver?: number; whole?: number } = {}): void {
  const raw = JSON.parse(JSON.stringify(getBadgeCatalog()));
  const quill = raw.badges.find((b: { key: string }) => b.key === 'quill');
  quill.levels = [
    { tier: 'bronze', threshold: 1, unlock_fa: 'ب' },
    { tier: 'silver', threshold: 2, unlock_fa: 'ن', discount_percent: opts.silver ?? 5 },
    { tier: 'gold', threshold: 3, unlock_fa: 'ط', discount_percent: 10 },
    { tier: 'platinum', threshold: 4, unlock_fa: 'پ', discount_percent: opts.whole ?? 30, discount_mode: 'whole' },
  ];
  expect(applyRemoteBadges(raw)).toBe(true);
}
async function highlights(uid: string, n: number): Promise<void> {
  for (let i = 0; i < n; i += 1) {
    await pool.query(
      `insert into highlights (user_id, content_id, exact) values ($1, $2, 'h')`, [uid, `c/h${i}`],
    );
  }
}

/* ------------------------------------------------------- pure invariants -- */

describe('pickCredits — the box', () => {
  const c = (source: string, percent: number, extra: Partial<DiscountCredit> = {}): DiscountCredit =>
    ({ source, percent, label_fa: source, kind: 'grant', ...extra });

  it('takes up to the cap in total and spends the last credit in part (5 + 7 → 5 + 5, 2 remains)', () => {
    const picked = pickCredits([c('b', 7), c('a', 5)]);
    expect(picked.map((x) => [x.source, x.percent])).toEqual([['a', 5], ['b', 5]]);
    expect(creditPercent(picked)).toBe(CREDIT_CAP_PERCENT);
  });

  it('never passes the cap, and a credit bigger than the cap is no longer dead', () => {
    expect(creditPercent(pickCredits([c('a', 3), c('b', 3), c('c', 3), c('d', 3)]))).toBe(10);
    expect(pickCredits([c('big', 12)])).toEqual([c('big', 10)]);
  });

  it('does not depend on the order it is handed — the pick is the engine\'s, not the caller\'s', () => {
    const one = pickCredits([c('a', 8), c('b', 4), c('c', 2)]);
    const two = pickCredits([c('c', 2), c('a', 8), c('b', 4)]);
    expect(one).toEqual(two);
    expect(one.map((x) => [x.source, x.percent])).toEqual([['c', 2], ['b', 4], ['a', 4]]);
  });

  it('spends an expiring grant before one that waits forever', () => {
    const soon = c('z-soon', 9, { expires_at: '2030-01-01T00:00:00.000Z' });
    const picked = pickCredits([c('a-forever', 2), soon]);
    expect(picked.map((x) => [x.source, x.percent])).toEqual([['z-soon', 9], ['a-forever', 1]]);
  });
});

describe('planPurchase — one whole credit, outside the cap', () => {
  const box = (source: string, percent: number): DiscountCredit =>
    ({ source, percent, label_fa: source, kind: 'badge' });
  const platinum = (source: string, percent: number): DiscountCredit =>
    ({ source, percent, label_fa: source, kind: 'badge', outside_cap: true, whole_only: true });
  const cert = (percent: number): DiscountCredit =>
    ({ source: 'grant:cert', percent, label_fa: 'گواهی', kind: 'grant', outside_cap: true });
  const ref = (percent: number): DiscountCredit =>
    ({ source: 'referral:r', percent, label_fa: 'تخفیف معرفی', kind: 'referral', outside_cap: true });

  it('takes the largest whole credit beside a full box', () => {
    const plan = planPurchase([platinum('badge:p:platinum', 30), box('badge:q:silver', 5), box('badge:q:gold', 10)]);
    expect(plan.whole).toMatchObject({ source: 'badge:p:platinum', percent: 30, outside_cap: true });
    expect(creditPercent(plan.box)).toBe(10);
    expect(plan.box_balance).toBe(15);
  });

  it('a certificate that loses the whole slot falls into the box; a platinum that loses waits', () => {
    const lostCert = planPurchase([platinum('badge:p:platinum', 30), cert(20)]);
    expect(lostCert.whole!.source).toBe('badge:p:platinum');
    expect(lostCert.box).toEqual([{ ...cert(10), outside_cap: false }]);

    const lostPlat = planPurchase([platinum('badge:p:platinum', 15), cert(20)]);
    expect(lostPlat.whole!.source).toBe('grant:cert');
    expect(lostPlat.box).toEqual([]);
    expect(lostPlat.waiting.map((x) => x.source)).toEqual(['badge:p:platinum']);
  });

  it('on a tie prefers a referral, then a certificate, over a platinum credit', () => {
    expect(planPurchase([platinum('badge:p:platinum', 20), cert(20)]).whole!.source).toBe('grant:cert');
    const three = planPurchase([platinum('badge:p:platinum', 20), cert(20), ref(20)]);
    expect(three.whole!.source).toBe('referral:r');
    // The certificate falls into the box (10 now), the platinum waits.
    expect(three.box.map((x) => [x.source, x.percent])).toEqual([['grant:cert', 10]]);
    expect(three.waiting.map((x) => x.source)).toEqual(['badge:p:platinum']);
  });

  it('never takes two whole credits, however many are eligible', () => {
    const picked = pickCredits([platinum('a', 40), platinum('b', 35), cert(20), ref(20)]);
    expect(picked.filter((x) => x.outside_cap)).toHaveLength(1);
    expect(creditPercent(picked)).toBe(40 + 10);
  });
});

describe('splitGrantPercent — a gift above the cap is several credits, not a dead one', () => {
  it('leaves anything at or under the cap as a single credit', () => {
    expect(splitGrantPercent(1)).toEqual([1]);
    expect(splitGrantPercent(4)).toEqual([4]);
    expect(splitGrantPercent(CREDIT_CAP_PERCENT)).toEqual([CREDIT_CAP_PERCENT]);
  });

  it('splits a bigger gift into full parts with the remainder last', () => {
    expect(splitGrantPercent(20)).toEqual([10, 10]);
    expect(splitGrantPercent(25)).toEqual([10, 10, 5]);
    expect(splitGrantPercent(11)).toEqual([10, 1]);
  });

  it('mints nothing from a value that is not a positive whole percent', () => {
    expect(splitGrantPercent(0)).toEqual([]);
    expect(splitGrantPercent(-5)).toEqual([]);
    expect(splitGrantPercent(0.7)).toEqual([]); // truncates to 0, not to a free credit
  });

  it('conserves the total the founder typed, with no part above the cap', () => {
    for (const p of [1, 9, 10, 11, 17, 20, 33, 99, 100]) {
      const parts = splitGrantPercent(p);
      expect(parts.reduce((s, n) => s + n, 0)).toBe(p);
      expect(Math.max(...parts)).toBeLessThanOrEqual(CREDIT_CAP_PERCENT);
    }
  });
});

describe('discountedRial — rounding only ever favours the customer', () => {
  it('floors to a whole 10,000 rial', () => {
    // 60M at 9% off = 54.6M — already whole; at 1% on a ragged base:
    // 12,345,678 * .99 = 12,222,221.22 -> 12,220,000.
    expect(discountedRial(60_000_000, 9)).toBe(54_600_000);
    expect(discountedRial(12_345_678, 1)).toBe(12_220_000);
  });
  it('is the identity at zero percent and never returns less than 10,000', () => {
    expect(discountedRial(60_000_000, 0)).toBe(60_000_000);
    expect(discountedRial(20_000, 99)).toBe(10_000);
  });
  // No global ceiling on the stacked percent (founder, 2026-12-04), so THIS is
  // where "never free, never negative" holds, whatever the catalog says.
  it('never reaches zero or goes negative, and a non-number sells at list price', () => {
    expect(discountedRial(60_000_000, 80)).toBe(12_000_000);
    expect(discountedRial(60_000_000, 100)).toBe(10_000);
    expect(discountedRial(60_000_000, 250)).toBe(10_000);
    expect(discountedRial(60_000_000, Number.NaN)).toBe(60_000_000);
    expect(discountedRial(60_000_000, -20)).toBe(60_000_000);
  });
});

/* ---------------------------------------------------- derivation & spend -- */

describe('availableCredits', () => {
  it('derives a badge credit from silver on, and never from bronze', async () => {
    const uid = await userId(await loginAs(app, PHONE));

    // One highlight = «قلم» bronze. Bronze mints nothing.
    await highlights(uid, 1);
    expect((await availableCredits(uid)).some((c) => c.source.startsWith('badge:quill'))).toBe(false);

    // Fifty = «قلم» silver -> one ٪۵ credit, named by the badge (catalog 3c2c1b1).
    await pool.query('delete from highlights where user_id = $1', [uid]);
    await highlights(uid, 50);
    const quill = (await availableCredits(uid)).find((c) => c.source === 'badge:quill:silver');
    expect(quill).toMatchObject({ percent: 5, kind: 'badge', label_fa: 'قلم' });
    expect(quill!.outside_cap).toBeUndefined();
  });

  it('includes unexpired grants and excludes expired ones', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await grant(uid, 5, 'تولد');
    await grant(uid, 7, 'قدیمی', new Date(Date.now() - 1000).toISOString());
    const credits = await availableCredits(uid);
    expect(credits.map((c) => c.percent)).toEqual([5]);
  });
});

describe('the catalog value moves remaining (badge values are read live)', () => {
  it('a level spent at its old value gives the difference back when the value is raised', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await highlights(uid, 50); // «قلم» silver, ٪۵ in the shipped catalog
    // Spent before the raise, at ٪۲ (the old silver value).
    await redeemedBefore(uid, 'badge:quill:silver', 2, 'TRK-OLD-Q');
    const [entry] = (await creditLedger(uid)).filter((c) => c.source === 'badge:quill:silver');
    expect(entry).toMatchObject({ total_percent: 5, spent_percent: 2, percent: 3 });
  });

  it('a value lowered below what was spent clamps at zero — never a debt', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    catalogWithWholeLevel({ silver: 1 });
    await highlights(uid, 2);
    await redeemedBefore(uid, 'badge:quill:silver', 2, 'TRK-OLD-Q');
    const [entry] = (await creditLedger(uid)).filter((c) => c.source === 'badge:quill:silver');
    expect(entry).toMatchObject({ total_percent: 1, spent_percent: 2, percent: 0 });
    expect((await availableCredits(uid)).some((c) => c.source === 'badge:quill:silver')).toBe(false);
  });

  it('a whole credit once spent stays spent, even if its value is raised later', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    catalogWithWholeLevel({ whole: 40 });
    await highlights(uid, 4);
    await redeemedBefore(uid, 'badge:quill:platinum', 30, 'TRK-OLD-P');
    const [entry] = (await creditLedger(uid)).filter((c) => c.source === 'badge:quill:platinum');
    expect(entry).toMatchObject({ total_percent: 40, spent_percent: 30, percent: 0 });
  });
});

/* ------------------------------------------------------------ the till ---- */

describe('startPayment with credits', () => {
  it('prices the purchase down, records the redemption, and marks the credit spent', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await grant(uid, 5, 'تولد');
    gatewayReplies(REQUEST_OK);

    const r = await startPayment({ userId: uid, months: 6 });
    expect(r.ok).toBe(true);
    expect(r.payment!.amount_rial).toBe(57_000_000); // 60M − 5%

    const red = await pool.query(
      'select source, percent from discount_redemptions where user_id = $1', [uid],
    );
    expect(red.rows).toHaveLength(1);
    expect(red.rows[0].percent).toBe(5);

    // Held by the pending payment: a second purchase opened now sees nothing.
    expect(await availableCredits(uid)).toHaveLength(0);
  });

  it('fills the box to exactly the cap, spending the last credit in part', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    for (const p of [3, 3, 3, 3]) await grant(uid, p, 'عیدی');
    gatewayReplies(REQUEST_OK);

    const r = await startPayment({ userId: uid, months: 6 });
    expect(r.payment!.amount_rial).toBe(54_000_000); // 60M − 10% (3 + 3 + 3 + 1 of the fourth)
    const red = await pool.query(
      'select percent from discount_redemptions where payment_id = $1 order by percent', [r.payment!.id],
    );
    expect(red.rows.map((x) => x.percent)).toEqual([1, 3, 3, 3]);

    const left = await availableCredits(uid);
    expect(left).toHaveLength(1);
    expect(left[0].percent).toBe(2); // the rest of the fourth waits
  });

  it('5 + 7 → ٪۱۰ now and the remaining ٪۲ on the next purchase; a ٪۱۲ credit is ٪۱۰ + ٪۲', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await grant(uid, 5, 'تولد');
    await grant(uid, 7, 'عیدی');
    await grant(uid, 12, 'بزرگ'); // written directly: no split at write time
    // Smallest first: 5 + 5 of the 7.
    expect(pctOff(await buy(uid))).toBe(10);
    // That purchase minted a «ستون» seat (empty DB) — ٪۲۰ on top from here on.
    // Box now: 2 (the 7) + 12. Next: 2 + 8 of the 12.
    expect(pctOff(await buy(uid))).toBe(30);
    expect(pctOff(await buy(uid))).toBe(24); // the last ٪۴
    expect(pctOff(await buy(uid))).toBe(20);
    const ledger = await creditLedger(uid);
    expect(ledger.every((c) => c.percent === 0)).toBe(true);
    expect(creditPercent(ledger.map((c) => ({ ...c, percent: c.spent_percent })))).toBe(24);
  });

  it('releases the credits of a payment the gateway refused — a partial take included', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await grant(uid, 5, 'تولد');
    await grant(uid, 12, 'بزرگ');
    gatewayReplies({ result: 102, message: 'nope' }); // request fails -> row marked failed

    const r = await startPayment({ userId: uid, months: 6 });
    expect(r.ok).toBe(false);

    // The redemption rows still exist, but their payment is 'failed' — the
    // join alone releases them, with no cleanup path to forget.
    expect(creditPercent(await availableCredits(uid))).toBe(17);
  });

  it('keeps a credit spent forever once its payment settles', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await grant(uid, 5, 'تولد');
    gatewayReplies(REQUEST_OK);
    const start = await startPayment({ userId: uid, months: 6 });

    gatewayReplies({ result: 100, status: 1, amount: 57_000_000, refNumber: 'REF-D' });
    const settled = await settlePayment(start.payment!.ref_id!);
    expect(settled.outcome).toBe('activated');
    expect(settled.subscription).not.toBeNull();

    expect(await availableCredits(uid)).toHaveLength(0);

    // The audit trail explains the below-list amount without re-deriving it.
    const audit = await pool.query(
      `select meta from user_activity
        where user_id = $1 and action = 'subscription_activated'`, [uid],
    );
    expect(audit.rows[0].meta.discount_credit_percent).toBe(5);
    expect(audit.rows[0].meta.discount_credit_sources).toHaveLength(1);
  });

  it('stacks the «ستون» percent ON TOP of the box cap', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await paidBefore(uid); // a prior paid gateway row is the seat — derived, never written
    for (const p of [3, 3, 3, 3]) await grant(uid, p, 'عیدی');
    gatewayReplies(REQUEST_OK);

    const r = await startPayment({ userId: uid, months: 6 });
    // 20 (pillar, uncapped, never consumed) + 10 (the box) = 30.
    expect(r.payment!.amount_rial).toBe(42_000_000);
  });

  it('a failing credit engine sells at list price instead of failing the sale', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await grant(uid, 5, 'تولد');
    // A malformed published catalog that passes applyRemoteBadges' shallow
    // check but throws inside badge evaluation.
    const raw = JSON.parse(JSON.stringify(getBadgeCatalog()));
    raw.badges.push({
      key: 'broken', title_fa: 'خراب', metric: 'highlights', leveled: true, levels: { length: 1 },
    });
    expect(applyRemoteBadges(raw)).toBe(true);
    await expect(availableCredits(uid)).rejects.toThrow();

    gatewayReplies(REQUEST_OK);
    const r = await startPayment({ userId: uid, months: 6 });
    expect(r.ok).toBe(true);
    expect(r.payment!.amount_rial).toBe(SIX_MONTH_RIAL);
    const red = await pool.query('select 1 from discount_redemptions where user_id = $1', [uid]);
    expect(red.rows).toHaveLength(0);
  });
});

/* ------------------------------------------------ whole credits (platinum) */

describe('a whole badge credit (`discount_mode: "whole"`, test-local catalog)', () => {
  it('is taken whole, outside the cap, beside a full box', async () => {
    catalogWithWholeLevel();
    const uid = await userId(await loginAs(app, PHONE));
    await highlights(uid, 4); // silver ٪۵ + gold ٪۱۰ in the box, platinum ٪۳۰ whole
    gatewayReplies(REQUEST_OK);
    const r = await startPayment({ userId: uid, months: 6 });
    expect(pctOff(r.payment!.amount_rial)).toBe(40); // 30 whole + 10 from the box
    const red = await pool.query(
      'select source, percent from discount_redemptions where payment_id = $1 order by source', [r.payment!.id],
    );
    expect(red.rows).toEqual([
      { source: 'badge:quill:gold', percent: 5 },
      { source: 'badge:quill:platinum', percent: 30 },
      { source: 'badge:quill:silver', percent: 5 },
    ]);
  });

  it('stacks with «ستون» up to ٪۸۰ (20 + 50 + 10), and the payable amount stays above zero', async () => {
    catalogWithWholeLevel({ whole: 50 });
    const uid = await userId(await loginAs(app, PHONE));
    await paidBefore(uid);
    await highlights(uid, 4);
    gatewayReplies(REQUEST_OK);
    const r = await startPayment({ userId: uid, months: 6 });
    expect(r.payment!.amount_rial).toBe(discountedRial(SIX_MONTH_RIAL, 80));
    expect(r.payment!.amount_rial).toBeGreaterThan(0);
  });

  it('one whole credit per purchase: the platinum wins, the certificate falls into the box', async () => {
    catalogWithWholeLevel();
    const uid = await userId(await loginAs(app, PHONE));
    await insertGrant(uid, { percent: 20, kind: FIRST_PURCHASE_KIND, label_fa: 'گواهی' });
    await pool.query(
      `insert into highlights (user_id, content_id, exact) values ($1, 'c/a', 'h'), ($1, 'c/b', 'h'), ($1, 'c/c', 'h'), ($1, 'c/d', 'h')`,
      [uid],
    );
    // Box: silver 5 + gold 10 + certificate 20 (fell in). Smallest first: 5 + 5 of the 10.
    expect(pctOff(await buy(uid))).toBe(40);
    const cert = (await creditLedger(uid)).find((c) => c.label_fa === 'گواهی')!;
    // Untouched this time, but no longer whole: the account has now paid.
    expect(cert).toMatchObject({ percent: 20, spent_percent: 0 });
    expect(cert.outside_cap).toBeUndefined();
  });

  it('on a tie the certificate takes the slot and the platinum waits for the next purchase', async () => {
    catalogWithWholeLevel({ whole: 20 });
    const uid = await userId(await loginAs(app, PHONE));
    await insertGrant(uid, { percent: 20, kind: FIRST_PURCHASE_KIND, label_fa: 'گواهی' });
    await highlights(uid, 4);
    expect(pctOff(await buy(uid))).toBe(30); // certificate 20 whole + box 10
    const after = await creditLedger(uid);
    expect(after.find((c) => c.source === 'badge:quill:platinum')).toMatchObject({ percent: 20, outside_cap: true });
    // Next: «ستون» 20 + the waiting platinum 20 + the box's last 5.
    expect(pctOff(await buy(uid))).toBe(45);
  });
});

/* ------------------------------------------- first-purchase certificate -- */

// A pathway whose `certificate_discount_percent` is above the cap mints a
// FIRST-PURCHASE credit (founder, 1405/07/03): whole and outside the cap on
// the holder's first paid purchase, a box credit once they have paid before.
describe('a first-purchase certificate credit', () => {
  async function firstGrant(uid: string, percent = 20): Promise<string> {
    const rows = await insertGrant(uid, { percent, kind: FIRST_PURCHASE_KIND, label_fa: 'گواهی' });
    expect(rows.map((r) => r.percent)).toEqual([percent]); // ONE row, never split
    return rows[0].id;
  }

  it('applies whole, outside the cap, on a first purchase — beside a full cap', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await firstGrant(uid);
    await grant(uid, 10, 'عیدی');
    gatewayReplies(REQUEST_OK);
    const r = await startPayment({ userId: uid, months: 6 });
    expect(r.payment!.amount_rial).toBe(42_000_000); // 60M − (20 + 10)
    const red = await pool.query('select percent from discount_redemptions where user_id = $1 order by percent', [uid]);
    expect(red.rows.map((x) => x.percent)).toEqual([10, 20]);
  });

  it('is a box credit for somebody who has paid before — «ستون» stays at ٪۳۰', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await paidBefore(uid); // a seat among the first fifty
    await firstGrant(uid);
    await grant(uid, 5, 'تولد');
    const cert = (await availableCredits(uid)).find((c) => c.label_fa === 'گواهی')!;
    expect(cert).toMatchObject({ percent: 20 });
    expect(cert.outside_cap).toBeUndefined();
    gatewayReplies(REQUEST_OK);
    const r = await startPayment({ userId: uid, months: 6 });
    // 20 (pillar) + 10 (the box: the ٪۵ whole, then 5 of the certificate) = 30.
    expect(r.payment!.amount_rial).toBe(42_000_000);
    expect((await availableCredits(uid)).find((c) => c.label_fa === 'گواهی')).toMatchObject({ percent: 15 });
  });

  it('once spent on the first purchase, it is spent — no remainder, no instalments', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await firstGrant(uid);
    expect(await buy(uid)).toBe(48_000_000);
    expect(await availableCredits(uid)).toHaveLength(0);
    const [entry] = await creditLedger(uid);
    expect(entry).toMatchObject({ total_percent: 20, spent_percent: 20, percent: 0 });
  });

  it('a refused first payment releases it, still whole', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    await firstGrant(uid);
    gatewayReplies({ result: 102, message: 'nope' });
    expect((await startPayment({ userId: uid, months: 6 })).ok).toBe(false);
    const [c] = await availableCredits(uid);
    expect(c).toMatchObject({ percent: 20, outside_cap: true });
  });

  it('legacy instalments (`grant:<id>:p1`) still count against their grant', async () => {
    const uid = await userId(await loginAs(app, PHONE));
    const id = await firstGrant(uid);
    await redeemedBefore(uid, `grant:${id}:p1`, 10, 'TRK-OLD-I');
    const cert = (await availableCredits(uid)).find((c) => c.source === `grant:${id}`)!;
    expect(cert).toMatchObject({ percent: 10 });
    expect(cert.outside_cap).toBeUndefined();
  });
});

/* ------------------------------------------------------------- surfaces --- */

describe('GET /pay/plans', () => {
  it('quotes the personalised price and says which part is one-time', async () => {
    const cookie = await loginAs(app, PHONE);
    const uid = await userId(cookie);
    await grant(uid, 5, 'تولد');
    await grant(uid, 7, 'عیدی');

    const res = await app.inject({ method: 'GET', url: '/pay/plans', headers: { cookie } });
    const body = res.json();
    expect(body.onetime_discount).toEqual({
      percent: 10, cap_percent: CREDIT_CAP_PERCENT, first_purchase_percent: 0,
      box_percent: 12, box_next_percent: 10, whole_next: null, whole_waiting: [],
    });
    const six = body.plans.find((p: { months: number }) => p.months === 6);
    expect(six.amount_rial).toBe(54_000_000);
    expect(six.list_amount_rial).toBe(SIX_MONTH_RIAL);
  });

  it('names the whole credit the purchase takes', async () => {
    catalogWithWholeLevel();
    const cookie = await loginAs(app, PHONE);
    await highlights(await userId(cookie), 4);
    const body = (await app.inject({ method: 'GET', url: '/pay/plans', headers: { cookie } })).json();
    expect(body.onetime_discount).toMatchObject({
      percent: 40, first_purchase_percent: 30,
      whole_next: { percent: 30, label_fa: 'قلم', kind: 'badge' },
    });
  });

  it('stays impersonal for a visitor with no session', async () => {
    const res = await app.inject({ method: 'GET', url: '/pay/plans' });
    expect(res.json().onetime_discount).toBeNull();
  });
});

describe('GET /achievements — the money layer', () => {
  it('reports the strip figures and per-level states', async () => {
    const cookie = await loginAs(app, PHONE);
    await highlights(await userId(cookie), 50);

    const body = (await app.inject({ method: 'GET', url: '/achievements', headers: { cookie } })).json();
    expect(body.discount).toMatchObject({
      ready_percent: 5, spent_percent: 0, cap_percent: CREDIT_CAP_PERCENT,
      pillar_percent: 0, next_purchase_percent: 5, first_purchase_percent: 0,
      box_percent: 5, box_next_percent: 5, whole_next: null, whole_waiting: [],
    });

    const quill = body.badges.find((b: { key: string }) => b.key === 'quill');
    const [bronze, silver, gold] = quill.levels;
    expect(bronze.discount_percent).toBeNull();          // a bronze never carries money
    expect(silver).toMatchObject({
      discount_percent: 5, discount_state: 'ready',
      discount_remaining_percent: 5, discount_spent_percent: 0, discount_partly_spent: false,
    });
    expect(gold).toMatchObject({ discount_percent: 10, discount_state: 'future', discount_remaining_percent: null });
  });

  it('marks a consumed level as spent', async () => {
    const cookie = await loginAs(app, PHONE);
    const uid = await userId(cookie);
    await highlights(uid, 50);
    gatewayReplies(REQUEST_OK);
    await startPayment({ userId: uid, months: 6 });

    const body = (await app.inject({ method: 'GET', url: '/achievements', headers: { cookie } })).json();
    expect(body.discount).toMatchObject({ ready_percent: 0, spent_percent: 5 });
    const quill = body.badges.find((b: { key: string }) => b.key === 'quill');
    expect(quill.levels[1]).toMatchObject({ discount_state: 'spent', discount_remaining_percent: 0 });
  });

  it('says "partly spent" per level and per item, and the box figures add up', async () => {
    const cookie = await loginAs(app, PHONE);
    const uid = await userId(cookie);
    await highlights(uid, 300); // silver 5 + gold 10 = ٪۱۵ in the box
    gatewayReplies(REQUEST_OK);
    await startPayment({ userId: uid, months: 6 }); // takes 5 + 5 of the gold

    const body = (await app.inject({ method: 'GET', url: '/achievements', headers: { cookie } })).json();
    expect(body.discount).toMatchObject({
      ready_percent: 5, spent_percent: 10, box_percent: 5, box_next_percent: 5, next_purchase_percent: 5,
    });
    const quill = body.badges.find((b: { key: string }) => b.key === 'quill');
    expect(quill.levels[2]).toMatchObject({
      discount_state: 'ready', discount_remaining_percent: 5, discount_spent_percent: 5, discount_partly_spent: true,
    });
    const items = body.discount.items as Array<Record<string, unknown>>;
    expect(items).toContainEqual(expect.objectContaining({
      label_fa: 'قلم', state: 'ready', percent: 5, total_percent: 10,
      remaining_percent: 5, spent_percent: 5, partly_spent: true, mode: 'box',
    }));
    expect(items).toContainEqual(expect.objectContaining({
      state: 'spent', percent: 5, total_percent: 5, remaining_percent: 0, partly_spent: false,
    }));
  });

  it('names the whole credit next and the whole credits still waiting', async () => {
    catalogWithWholeLevel({ whole: 20 });
    const cookie = await loginAs(app, PHONE);
    const uid = await userId(cookie);
    await insertGrant(uid, { percent: 20, kind: FIRST_PURCHASE_KIND, label_fa: 'گواهی' });
    await highlights(uid, 4);
    const d = (await app.inject({ method: 'GET', url: '/achievements', headers: { cookie } })).json().discount;
    expect(d).toMatchObject({
      first_purchase_percent: 20,
      whole_next: { percent: 20, label_fa: 'گواهی', kind: 'grant' },
      whole_waiting: [{ percent: 20, label_fa: 'قلم', kind: 'badge' }],
      box_percent: 15, box_next_percent: 10, next_purchase_percent: 30, ready_percent: 55,
    });
  });
});

describe('admin', () => {
  const auth = 'Basic ' + Buffer.from(`${config.admin.user}:${config.admin.password}`).toString('base64');

  it('grants a credit and reads the account back', async () => {
    const cookie = await loginAs(app, PHONE);
    const uid = await userId(cookie);

    const g = await app.inject({
      method: 'POST', url: '/admin/discounts/grant',
      headers: { authorization: auth },
      payload: { user: PHONE, percent: 4, label: 'هدیه‌ی تولد', kind: 'birthday', days: 30 },
    });
    expect(g.statusCode).toBe(200);
    expect(g.json().grant).toMatchObject({ percent: 4, label_fa: 'هدیه‌ی تولد' });
    expect(g.json().grant.expires_at).not.toBeNull();

    const r = await app.inject({
      method: 'GET', url: `/admin/discounts?user=${PHONE}`, headers: { authorization: auth },
    });
    expect(r.json()).toMatchObject({
      ready_percent: 4, next_purchase_percent: 4, user_id: uid, box_percent: 4, whole_next: null,
    });
    expect(r.json().ledger).toHaveLength(1);
  });

  // The founder types the total they mean; it is written as cap-sized parts and
  // the box pays it out at most one cap per purchase.
  it('accepts a gift above the cap and pays it out one cap per purchase', async () => {
    const cookie = await loginAs(app, PHONE);
    const uid = await userId(cookie);

    const g = await app.inject({
      method: 'POST', url: '/admin/discounts/grant',
      headers: { authorization: auth },
      payload: { user: PHONE, percent: 20, label: 'تخفیف دانشجویی', kind: 'student' },
    });
    expect(g.statusCode).toBe(200);
    expect(g.json().parts).toEqual([10, 10]);
    expect(g.json().total_percent).toBe(20);
    expect(g.json().grants).toHaveLength(2);
    expect(g.json().grant).toMatchObject({ percent: 10, label_fa: 'تخفیف دانشجویی' });

    const r = await app.inject({
      method: 'GET', url: `/admin/discounts?user=${PHONE}`, headers: { authorization: auth },
    });
    expect(r.json()).toMatchObject({ ready_percent: 20, next_purchase_percent: 10 });

    expect(pctOff(await buy(uid))).toBe(10);
    expect(creditPercent(await availableCredits(uid))).toBe(10);
    // 60M − 30%: the first purchase minted a «ستون» seat, whose permanent 20%
    // stacks ON TOP of the box's second 10%.
    expect(pctOff(await buy(uid))).toBe(30);
    expect(await availableCredits(uid)).toHaveLength(0);
  });
});
