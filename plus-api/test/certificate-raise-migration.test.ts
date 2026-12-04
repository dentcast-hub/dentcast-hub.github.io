// MIGRATION 0079: THE CERTIFICATE DISCOUNT RAISE, FOR CERTIFICATES ALREADY ISSUED.
//
// On 2026-12-04 the founder raised certificate discounts (٪۱۵ or ٪۲۰ per
// premium pathway, ٪۳۰ for the free evidence pathway; they were ٪۱۰, ٪۱۰ and
// ٪۲۰). A certificate's discount is a written grant, so the migration gives
// every holder of a live certificate that minted a grant the difference, as one
// more ordinary box credit ('certificate'), once per (reader, pathway).
import { createRequire } from 'node:module';
import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import { resetDb } from './helpers.js';
import { pool } from '../src/db.js';
import { config } from '../src/config.js';
import { getPathways, getPathwayById } from '../src/pathways.js';

const migration = createRequire(import.meta.url)('../migrations/0079_certificate_discount_raise.cjs') as {
  up: (pgm: { sql: (v: string) => void }) => void;
};

/** Run the migration's SQL against the test database, exactly as written. */
async function runMigration(): Promise<void> {
  const sqlList: string[] = [];
  migration.up({ sql: (v: string) => sqlList.push(v) });
  expect(sqlList.length).toBeGreaterThan(0);
  for (const statement of sqlList) await pool.query(statement);
}

let seq = 0;
async function profile(): Promise<string> {
  seq += 1;
  const r = await pool.query<{ id: string }>(
    `insert into profiles (phone, display_name) values ($1, $2) returning id`,
    [`0912777${String(seq).padStart(4, '0')}`, `holder ${seq}`],
  );
  return r.rows[0].id;
}

/** The grant an issue wrote at the OLD figures (what a certificate carries). */
async function oldGrant(uid: string, percent: number): Promise<string> {
  const kind = percent > 10 ? 'certificate_first' : 'certificate';
  const r = await pool.query<{ id: string }>(
    `insert into discount_grants (user_id, percent, kind, label_fa) values ($1, $2, $3, 'گواهی') returning id`,
    [uid, percent, kind],
  );
  return r.rows[0].id;
}

async function certificate(
  uid: string, pathwayId: string, grantId: string | null, revoked = false,
): Promise<void> {
  seq += 1;
  await pool.query(
    `insert into certificates (user_id, pathway_id, verify_code, holder_name, discount_grant_id, revoked_at, issued_at)
     values ($1, $2, $3, 'آزمون', $4, $5, now() - ($6 || ' minutes')::interval)`,
    [uid, pathwayId, `DC-MIG-${String(seq).padStart(3, '0')}`, grantId, revoked ? new Date() : null, 1000 - seq],
  );
}

async function raises(uid: string) {
  return (await pool.query<{ percent: number; kind: string; label_fa: string }>(
    `select percent, kind, label_fa from discount_grants
      where user_id = $1 and label_fa like 'افزایش تخفیف گواهی%' order by created_at`,
    [uid],
  )).rows;
}

beforeEach(async () => { await resetDb(); });
afterAll(async () => { await pool.end(); });

describe('0079 · certificate discount raise', () => {
  it('a live certificate with a grant gets exactly one row: the difference, as an ordinary box credit', async () => {
    const uid = await profile();
    await certificate(uid, 'digital', await oldGrant(uid, 10));
    const other = await profile();
    await certificate(other, 'evidence-literacy', await oldGrant(other, 20));
    await runMigration();

    expect(await raises(uid)).toEqual([{
      percent: 5, kind: 'certificate',
      label_fa: `افزایش تخفیف گواهی «${getPathwayById('digital')!.title_fa}»`,
    }]);
    expect(await raises(other)).toEqual([{
      percent: 10, kind: 'certificate',
      label_fa: `افزایش تخفیف گواهی «${getPathwayById('evidence-literacy')!.title_fa}»`,
    }]);
    // The old grant is untouched: a new row, never an update.
    const all = await pool.query('select count(*)::int as n from discount_grants where user_id = $1', [uid]);
    expect(all.rows[0].n).toBe(2);
  });

  it('a revoked-then-reissued certificate (two rows, one grant) still gets one', async () => {
    const uid = await profile();
    const grant = await oldGrant(uid, 10);
    await certificate(uid, 'occlusion', grant, true);
    await certificate(uid, 'occlusion', grant);
    await runMigration();
    expect(await raises(uid)).toEqual([expect.objectContaining({ percent: 10, kind: 'certificate' })]);
  });

  it('a certificate issued with no grant gets nothing', async () => {
    const uid = await profile();
    await certificate(uid, 'occlusion', null);
    await runMigration();
    expect(await raises(uid)).toEqual([]);
  });

  it('a revoked-only certificate gets nothing', async () => {
    const uid = await profile();
    await certificate(uid, 'occlusion', await oldGrant(uid, 10), true);
    await runMigration();
    expect(await raises(uid)).toEqual([]);
  });

  it('every certifiable pathway gets its new percent minus the old one, labelled with its own title', async () => {
    const certifiable = getPathways().filter((p) => p.kind !== 'bundle');
    const expected: Record<string, { uid: string; diff: number; title: string }> = {};
    for (const p of certifiable) {
      const old = p.id === 'evidence-literacy' ? 20 : config.certificate.discountPercent;
      const uid = await profile();
      await certificate(uid, p.id, await oldGrant(uid, old));
      expected[p.id] = { uid, diff: p.certificate_discount_percent! - old, title: p.title_fa };
    }
    await runMigration();
    for (const [id, e] of Object.entries(expected)) {
      expect(await raises(e.uid), id).toEqual([{
        percent: e.diff, kind: 'certificate', label_fa: `افزایش تخفیف گواهی «${e.title}»`,
      }]);
    }
  });
  it('a certificate already issued at the new figure is skipped, and an old two-instalment 20 is not', async () => {
    // Issued after the new pathways.json went live, before this migration ran.
    const fresh = await profile();
    await certificate(fresh, 'digital', await oldGrant(fresh, 15));
    const freshEvidence = await profile();
    await certificate(freshEvidence, 'evidence-literacy', await oldGrant(freshEvidence, 30));
    // The previous model wrote a 20 as two rows of 10; the certificate points at one.
    const legacy = await profile();
    const first = await oldGrant(legacy, 10);
    await oldGrant(legacy, 10);
    await certificate(legacy, 'evidence-literacy', first);

    await runMigration();
    expect(await raises(fresh)).toEqual([]);
    expect(await raises(freshEvidence)).toEqual([]);
    expect((await raises(legacy)).map((r) => r.percent)).toEqual([10]);
  });
});
