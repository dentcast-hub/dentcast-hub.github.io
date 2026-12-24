import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { makeApp, resetDb, loginAs } from './helpers.js';
import { pool } from '../src/db.js';
import { config } from '../src/config.js';
import {
  getPathways, getPathwayById, applyRemotePathways, resetRemotePathways, isCertifiable,
} from '../src/pathways.js';
import {
  issueCertificate, revokeCertificate, verifyCertificate, listCertificates,
} from '../src/services/certificates.js';
import { assignExam, listAssignments, deleteAssignment } from '../src/services/pathway-exams.js';
import { availableCredits, CREDIT_CAP_PERCENT, FIRST_PURCHASE_KIND } from '../src/services/discount-credits.js';

let app: FastifyInstance;
let cookie: string;
const phone = '09121200091';

const basic = 'Basic ' + Buffer.from(
  `${config.admin.user}:${config.admin.password}`).toString('base64');

const PATHWAY_ID = 'digital';
const PATHWAY_TITLE = getPathways().find((p) => p.id === PATHWAY_ID)!.title_fa;
// The pathway's own percent (٪۱۵ for «دیجیتال» since the raise of 2026-12-04).
const PATHWAY_PERCENT = getPathwayById(PATHWAY_ID)!.certificate_discount_percent!;
const BUNDLE_ID = getPathways().find((p) => p.kind === 'bundle')!.id;

beforeEach(async () => {
  await resetDb();
  if (!app) app = await makeApp();
  cookie = await loginAs(app, phone);
});

afterAll(async () => {
  await app?.close();
  await pool.end();
});

async function userId(p = phone): Promise<string> {
  const r = await pool.query<{ id: string }>('select id from profiles where phone = $1', [p]);
  return r.rows[0].id;
}

const adminPost = (url: string, body: unknown) => app.inject({
  method: 'POST', url, headers: { authorization: basic }, payload: body as object,
});
const adminGet = (url: string) => app.inject({ method: 'GET', url, headers: { authorization: basic } });

describe('issuing a certificate', () => {
  it('writes the row, mints a DC- code, and writes the pathway\'s own credit in the same act', async () => {
    const uid = await userId();
    const r = await issueCertificate(uid, PATHWAY_ID, { holderName: 'دکتر مهسا رضایی', notify: false });
    expect(r.created).toBe(true);
    expect(r.certificate.verify_code).toMatch(/^DC-[ACDEFGHJKMNPQRTUVWXY2346789]{3}-[ACDEFGHJKMNPQRTUVWXY2346789]{3}$/);
    expect(r.certificate.holder_name).toBe('دکتر مهسا رضایی');
    expect(PATHWAY_PERCENT).toBe(15);
    expect(r.discount_percent).toBe(PATHWAY_PERCENT);

    const credits = await availableCredits(uid);
    const mine = credits.find((c) => c.source === `grant:${r.certificate.discount_grant_id}`);
    expect(mine).toMatchObject({ percent: PATHWAY_PERCENT, kind: 'grant' });
    expect(mine!.label_fa).toContain(PATHWAY_TITLE);
    // Above the cap: ONE first-purchase row, whole on this unpaid account's
    // first purchase (outside the cap), never sliced into instalments.
    expect(PATHWAY_PERCENT).toBeGreaterThan(CREDIT_CAP_PERCENT);
    expect(mine!.outside_cap).toBe(true);
    const rows = await pool.query('select percent, kind from discount_grants where user_id = $1', [uid]);
    expect(rows.rows).toEqual([{ percent: PATHWAY_PERCENT, kind: FIRST_PURCHASE_KIND }]);
  });

  it('is idempotent while a live certificate exists — no second code, no second credit', async () => {
    const uid = await userId();
    const first = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی', notify: false });
    const again = await issueCertificate(uid, PATHWAY_ID, { holderName: 'سارا کریمی', notify: false });
    expect(again.created).toBe(false);
    expect(again.certificate.id).toBe(first.certificate.id);
    expect(again.certificate.holder_name).toBe('مهسا رضایی'); // the name is frozen at issue
    expect(again.discount_percent).toBe(0);
    const grants = await pool.query('select count(*)::int as n from discount_grants where user_id = $1', [uid]);
    expect(grants.rows[0].n).toBe(1);
  });

  it('mints a fresh code after a revoke, and keeps the revoked row', async () => {
    const uid = await userId();
    const first = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی', notify: false });
    expect(await revokeCertificate(first.certificate.id)).toBe(true);
    expect(await revokeCertificate(first.certificate.id)).toBe(false); // already

    const second = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی', notify: false });
    expect(second.created).toBe(true);
    expect(second.certificate.verify_code).not.toBe(first.certificate.verify_code);

    const all = await listCertificates(uid);
    expect(all).toHaveLength(2);
    expect(all.find((c) => c.id === first.certificate.id)!.revoked_at).not.toBeNull();
  });

  // The ordinary repair: issue, notice the holder name is wrong, revoke, issue
  // again. Until 2026-09-17 the second issue minted a SECOND ٪۱۰ — the revoke
  // does not claw the first one back (revokeBadgeGrant's rule: money already
  // promised is the founder's to withdraw by hand), so the reader quietly ended
  // up with ٪۲۰ off for one pathway.
  it('re-issuing after a revoke carries the first credit — it never mints a second', async () => {
    const uid = await userId();
    const first = await issueCertificate(uid, PATHWAY_ID, { holderName: 'نام غلط', notify: false });
    expect(first.discount_percent).toBe(PATHWAY_PERCENT);
    await revokeCertificate(first.certificate.id);

    const second = await issueCertificate(uid, PATHWAY_ID, { holderName: 'نام درست', notify: false });
    expect(second.created).toBe(true);
    // A new certificate, but nothing minted: it carries the grant the first made.
    expect(second.discount_percent).toBe(0);
    expect(second.certificate.discount_grant_id).toBe(first.certificate.discount_grant_id);

    const grants = await pool.query('select count(*)::int as n from discount_grants where user_id = $1', [uid]);
    expect(grants.rows[0].n).toBe(1);
    const credits = await availableCredits(uid);
    expect(credits).toHaveLength(1);
    expect(credits[0].percent).toBe(PATHWAY_PERCENT);
  });

  // A pathway's own `certificate_discount_percent` above the cap is a
  // first-purchase discount (founder, 1405/07/03), written as ONE row.
  it('mints a pathway\'s own first-purchase percent as one row, and says so', async () => {
    const raw = JSON.parse(JSON.stringify(getPathways())) as { id: string; certificate_discount_percent?: number }[];
    raw.find((x) => x.id === PATHWAY_ID)!.certificate_discount_percent = 20;
    expect(applyRemotePathways(raw)).toBe(true);
    try {
      const uid = await userId();
      const r = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی' });
      expect(r.discount_percent).toBe(20);
      const rows = await pool.query('select percent, kind from discount_grants where user_id = $1', [uid]);
      expect(rows.rows).toEqual([{ percent: 20, kind: 'certificate_first' }]);
      const [c] = await availableCredits(uid);
      expect(c).toMatchObject({ percent: 20, outside_cap: true });
      const notice = await pool.query(
        `select body from notification_log where user_id = $1 and body like '%گواهی تکمیل%'`, [uid],
      );
      expect(notice.rows[0].body).toContain('اولین خرید');
    } finally {
      resetRemotePathways();
    }
  });

  it('does not tell the reader a discount was recorded on a re-issue', async () => {
    const uid = await userId();
    const first = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی' });
    await revokeCertificate(first.certificate.id);
    const second = await issueCertificate(uid, PATHWAY_ID, { holderName: 'سارا کریمی' });

    const n = await pool.query<{ body: string }>(
      'select body from notification_log where user_id = $1 and body is not null', [uid],
    );
    const firstNotice = n.rows.find((r) => r.body.includes(first.certificate.verify_code));
    const secondNotice = n.rows.find((r) => r.body.includes(second.certificate.verify_code));
    expect(firstNotice!.body).toContain('تخفیف'); // the credit really was minted then
    expect(secondNotice!.body).not.toContain('تخفیف'); // and not again now
  });

  it('refuses a bundle and an empty name', async () => {
    const uid = await userId();
    await expect(issueCertificate(uid, BUNDLE_ID, { holderName: 'مهسا رضایی', notify: false })).rejects.toThrow('unknown_pathway');
    await expect(issueCertificate(uid, PATHWAY_ID, { holderName: '  ', notify: false })).rejects.toThrow('holder_name_required');
  });

  it('can issue with no credit at all', async () => {
    const uid = await userId();
    const r = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی', discountPercent: 0, notify: false });
    expect(r.certificate.discount_grant_id).toBeNull();
    expect(await availableCredits(uid)).toHaveLength(0);
  });

  it('tells the reader in اطلاعیه, with the code in it', async () => {
    const uid = await userId();
    const r = await issueCertificate(uid, PATHWAY_ID, { holderName: 'دکتر نگار حسینی' });
    const n = await pool.query<{ title: string; body: string }>(
      'select title, body from notification_log where user_id = $1 order by id desc limit 1', [uid],
    );
    expect(n.rows[0].title).toContain('گواهی');
    expect(n.rows[0].body).toContain(r.certificate.verify_code);
  });
});

describe('verifying a certificate', () => {
  it('answers about the document and nothing about the account', async () => {
    const uid = await userId();
    const r = await issueCertificate(uid, PATHWAY_ID, { holderName: 'دکتر نگار حسینی', notify: false });
    const v = await verifyCertificate(r.certificate.verify_code);
    expect(v).toMatchObject({
      holder_name: 'دکتر نگار حسینی', pathway_id: PATHWAY_ID, pathway_title_fa: PATHWAY_TITLE, revoked: false,
    });
    expect(JSON.stringify(v)).not.toContain(uid);
    expect(JSON.stringify(v)).not.toContain(phone);
  });

  it('forgives the human — lowercase and spaces', async () => {
    const uid = await userId();
    const r = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی', notify: false });
    const sloppy = ` ${r.certificate.verify_code.toLowerCase()} `;
    expect(await verifyCertificate(sloppy)).not.toBeNull();
  });

  it('says revoked rather than pretending it never existed', async () => {
    const uid = await userId();
    const r = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی', notify: false });
    await revokeCertificate(r.certificate.id);
    const v = await verifyCertificate(r.certificate.verify_code);
    expect(v!.revoked).toBe(true);
    expect(v!.revoked_at).not.toBeNull();
  });

  it('is null for nonsense and for a well-formed miss', async () => {
    expect(await verifyCertificate('hello')).toBeNull();
    expect(await verifyCertificate('DC-AAA-AAA')).toBeNull();
  });

  it('is public: GET /certificates/verify/:code needs no session', async () => {
    const uid = await userId();
    const r = await issueCertificate(uid, PATHWAY_ID, { holderName: 'دکتر نگار حسینی', notify: false });
    const ok = await app.inject({ method: 'GET', url: `/certificates/verify/${r.certificate.verify_code}` });
    expect(ok.statusCode).toBe(200);
    expect(ok.json().certificate.holder_name).toBe('دکتر نگار حسینی');

    const miss = await app.inject({ method: 'GET', url: '/certificates/verify/DC-AAA-AAA' });
    expect(miss.statusCode).toBe(404);
    expect(miss.json()).toEqual({ ok: false, error: 'not_found' });
  });
});

describe('GET /certificates — mine', () => {
  it('lists the reader\'s own with a verify url, on any plan', async () => {
    const uid = await userId();
    const r = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی', notify: false });
    const res = await app.inject({ method: 'GET', url: '/certificates', headers: { cookie } });
    expect(res.statusCode).toBe(200);
    const row = res.json().certificates[0];
    expect(row.verify_code).toBe(r.certificate.verify_code);
    expect(row.pathway_title_fa).toBe(PATHWAY_TITLE);
    expect(row.verify_url).toBe(`/plus/certificate.html?c=${r.certificate.verify_code}`);
  });

  it('is 401 signed out', async () => {
    expect((await app.inject({ method: 'GET', url: '/certificates' })).statusCode).toBe(401);
  });
});

describe('assigning an exam early', () => {
  it('is one row per reader per pathway, upserted, with the id stable', async () => {
    const uid = await userId();
    const first = await assignExam(uid, PATHWAY_ID, { note: 'نزدیک پایان' });
    expect(first.created).toBe(true);
    expect(first.assignment.note).toBe('نزدیک پایان');

    const again = await assignExam(uid, PATHWAY_ID, { note: 'دوباره' });
    expect(again.created).toBe(false);
    expect(again.assignment.id).toBe(first.assignment.id);
    expect(again.assignment.note).toBe('دوباره');
    expect(await listAssignments(uid)).toHaveLength(1);
  });

  it('refuses a bundle', async () => {
    const uid = await userId();
    await expect(assignExam(uid, BUNDLE_ID)).rejects.toThrow('unknown_pathway');
  });

  it('deleting the assignment leaves a certificate that pointed at it', async () => {
    const uid = await userId();
    const { assignment } = await assignExam(uid, PATHWAY_ID);
    const cert = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی', examId: assignment.id, notify: false });
    expect(cert.certificate.exam_id).toBe(assignment.id);
    expect(await deleteAssignment(assignment.id)).toBe(true);
    const after = await listCertificates(uid);
    expect(after[0].exam_id).toBeNull();
    expect(after[0].revoked_at).toBeNull();
  });
});

describe('the admin panel routes', () => {
  it('assigns and lists an early admission by phone, and says when the pathway has no form yet', async () => {
    const res = await adminPost('/admin/exams', { phone, pathway_id: PATHWAY_ID, note: 'n' });
    expect(res.statusCode).toBe(200);
    expect(res.json().created).toBe(true);
    expect(res.json().exam_open).toBe(false);

    const list = await adminGet('/admin/exams');
    expect(list.json().exams).toHaveLength(1);
    expect(list.json().exams[0].exam_open).toBe(false);
  });

  it('issues, lists and revokes a certificate', async () => {
    const issued = await adminPost('/admin/certificates/issue', {
      phone, pathway_id: PATHWAY_ID, holder_name: 'دکتر نگار حسینی', discount_percent: 10, notify: false,
    });
    expect(issued.statusCode).toBe(200);
    expect(issued.json().created).toBe(true);
    const id = issued.json().certificate.id as string;

    const roster = await adminGet('/admin/certificates');
    expect(roster.json().certificates[0].id).toBe(id);

    const rev = await adminPost('/admin/certificates/revoke', { id });
    expect(rev.json().revoked).toBe(true);
    const twice = await adminPost('/admin/certificates/revoke', { id });
    expect(twice.json().already).toBe(true);
  });

  it('refuses a bundle with a message', async () => {
    const res = await adminPost('/admin/certificates/issue', {
      phone, pathway_id: BUNDLE_ID, holder_name: 'مهسا رضایی',
    });
    expect(res.statusCode).toBe(400);
    expect(res.json().error).toBe('unknown_pathway');
  });

  it('offers the full pathways as a catalog, bundles excluded', async () => {
    const res = await adminGet('/admin/pathways/catalog');
    const ids = (res.json().pathways as { id: string }[]).map((p) => p.id);
    expect(ids).toContain(PATHWAY_ID);
    expect(ids).not.toContain(BUNDLE_ID);
  });

  it('is behind admin auth', async () => {
    expect((await app.inject({ method: 'GET', url: '/admin/certificates' })).statusCode).toBe(401);
  });

  // The hand-issue form used to send discount_percent: 10 whenever its box was
  // empty, which overrode a pathway minting ٪۲۰. An empty box now sends
  // nothing, and a hand-issued certificate gets exactly what an earned one
  // would: the pathway's own percent, as the same kind of credit.
  // Since 2026-12-04 every certifiable pathway carries a percent of its own, so
  // the fallback case is stubbed: one pathway has its field removed.
  it('a hand issue with no percent mints the pathway\'s own, as the same kind of credit an earned one gets', async () => {
    const FALLBACK_ID = 'occlusion';
    const raw = JSON.parse(JSON.stringify(getPathways())) as Array<{ id: string; certificate_discount_percent?: number }>;
    raw.find((p) => p.id === PATHWAY_ID)!.certificate_discount_percent = 20;
    delete raw.find((p) => p.id === FALLBACK_ID)!.certificate_discount_percent;
    expect(applyRemotePathways(raw as never)).toBe(true);
    try {
      const cat = (await adminGet('/admin/pathways/catalog')).json().pathways as
        Array<{ id: string; certificate_discount_percent: number }>;
      expect(cat.find((p) => p.id === PATHWAY_ID)!.certificate_discount_percent).toBe(20);
      const other = cat.find((p) => p.id === FALLBACK_ID)!;
      expect(other.certificate_discount_percent).toBe(config.certificate.discountPercent);

      const issued = await adminPost('/admin/certificates/issue', {
        phone, pathway_id: PATHWAY_ID, holder_name: 'مهسا رضایی', notify: false,
      });
      expect(issued.statusCode).toBe(200);
      expect(issued.json()).toMatchObject({ discount_percent: 20, first_purchase: true });
      const g = await pool.query<{ percent: number; kind: string }>(
        'select percent, kind from discount_grants where user_id = $1', [await userId()]);
      // One row, written whole: the first-purchase kind the exam would mint.
      expect(g.rows).toEqual([{ percent: 20, kind: 'certificate_first' }]);

      // A pathway with no percent of its own: the config default, an ordinary box credit.
      await adminPost('/admin/certificates/issue', {
        phone, pathway_id: other.id, holder_name: 'مهسا رضایی', notify: false,
      });
      const g2 = await pool.query<{ percent: number; kind: string }>(
        `select percent, kind from discount_grants where user_id = $1 and kind <> 'certificate_first'`, [await userId()]);
      expect(g2.rows).toEqual([{ percent: config.certificate.discountPercent, kind: 'certificate' }]);
    } finally {
      resetRemotePathways();
    }
  });

  it('a typed percent still overrides the pathway\'s own, and 0 mints nothing', async () => {
    const res = await adminPost('/admin/certificates/issue', {
      phone, pathway_id: PATHWAY_ID, holder_name: 'مهسا رضایی', discount_percent: 0, notify: false,
    });
    expect(res.json().discount_percent).toBe(0);
    const g = await pool.query('select 1 from discount_grants where user_id = $1', [await userId()]);
    expect(g.rows).toHaveLength(0);
  });
});

// «قرعه‌کشی بین گواهی‌گرفته‌ها» on /admin: the pool is everybody with a LIVE
// certificate, one row each carrying its live count — the panel makes that
// count the row's chances (admin-certificate-draw.dom.test.ts) — and a revoked
// certificate is no chance at all.
describe('GET /admin/certificates/draw-pool', () => {
  const OTHER_PATHWAY = getPathways().find((p) => p.id !== PATHWAY_ID && p.kind !== 'bundle' && isCertifiable(p))!.id;

  it('lists each holder once, skips revoked-only holders, and needs the admin', async () => {
    const a = await userId();
    await issueCertificate(a, PATHWAY_ID, { holderName: 'مهسا رضایی', notify: false });
    await issueCertificate(a, OTHER_PATHWAY, { holderName: 'مهسا رضایی', notify: false });
    await loginAs(app, '09121200092');
    const b = await userId('09121200092');
    const gone = await issueCertificate(b, PATHWAY_ID, { holderName: 'سارا کریمی', notify: false });
    await revokeCertificate(gone.certificate.id);
    await loginAs(app, '09121200093');
    const c = await userId('09121200093');
    await issueCertificate(c, PATHWAY_ID, { holderName: 'نگار حسینی', notify: false });

    expect((await app.inject({ method: 'GET', url: '/admin/certificates/draw-pool' })).statusCode).toBe(401);
    const r = await adminGet('/admin/certificates/draw-pool');
    expect(r.statusCode).toBe(200);
    const j = r.json() as { total: number; rows: Array<{ user_id: string; phone: string; certificates: number; pathway_titles: string[] }> };
    expect(j.total).toBe(2);
    expect(j.rows.map((x) => x.user_id).sort()).toEqual([a, c].sort());
    const mine = j.rows.find((x) => x.user_id === a)!;
    expect(mine.certificates).toBe(2);
    expect(mine.phone).toBe(phone);
    expect(mine.pathway_titles).toContain(PATHWAY_TITLE);
  });

  it('is on the panel', async () => {
    const page = await adminGet('/admin');
    expect(page.body).toContain("fetch('/admin/certificates/draw-pool'");
  });
});

describe('optional English certificate spelling', () => {
  it('adds only an alternate name, preserves the Persian certificate, date, code and credits', async () => {
    const uid = await userId();
    const issued = await issueCertificate(uid, PATHWAY_ID, { holderName: 'مهسا رضایی', notify: false });
    const code = issued.certificate.verify_code;
    const url = '/certificates/' + code + '/english-name';
    const before = await verifyCertificate(code);
    expect(before!.holder_name_en).toBeNull();
    const send = (name: string, c = cookie) => app.inject({ method: 'POST', url, headers: { cookie: c }, payload: { holder_name_en: name } });
    expect((await send('مهسا رضایی')).statusCode).toBe(400);
    expect((await send('M')).statusCode).toBe(400);
    expect((await send('Mahsa Rezaei')).statusCode).toBe(200);
    expect((await send('Mahsa Rezaei')).statusCode).toBe(200);
    expect((await send('Sara Karimi')).statusCode).toBe(409);
    const after = await verifyCertificate(code);
    expect(after).toEqual({ ...before, holder_name_en: 'Mahsa Rezaei' });
    expect(after!.pathway_title_en).toBe('Digital Dentistry: Scanning, CAD/CAM, and Clinical Workflows');
    expect((await listCertificates(uid))).toHaveLength(1);
    expect((await pool.query('select count(*)::int as n from discount_grants where user_id = $1', [uid])).rows[0].n).toBe(1);
    const other = await loginAs(app, '09121200092');
    expect((await send('Other Person', other)).statusCode).toBe(404);
    await revokeCertificate(issued.certificate.id);
    expect((await send('Mahsa Rezaei')).statusCode).toBe(404);
    expect((await verifyCertificate(code))!.holder_name_en).toBe('Mahsa Rezaei');
  });
});
