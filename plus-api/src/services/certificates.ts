import type pg from 'pg';
import { config } from '../config.js';
import { pool, one, query, withTransaction, type Queryable } from '../db.js';
import { isCertifiable, getPathwayById } from '../pathways.js';
import { mintReference, normalizeReference } from './reference.js';
import { insertGrant, CREDIT_CAP_PERCENT, FIRST_PURCHASE_KIND } from './discount-credits.js';
import { sendCapped } from './notify-policy.js';
import { assertHolderName, normalizeEnglishHolderName } from './holder-name.js';

/**
 * THE PATHWAY COMPLETION CERTIFICATE.
 *
 * What is WRITTEN is the founder's decision — one `certificates` row — and
 * everything a third party can check is derived from it. The same move
 * `badge_grants` and `pillar_grants` make: the exam, the reading, the
 * standings sweep are all inputs to a decision a person takes on the admin
 * panel, and the row is that decision, not a cache of those inputs.
 *
 * Four rules the code depends on.
 *
 * **The code is the point** (`services/reference.ts`, prefix `DC`). It goes
 * on a LinkedIn profile as the "credential ID", is typed by a stranger into
 * our verify page, and is read back off a phone screen — so it uses the same
 * no-0/O-1/I-5/S-8/B alphabet gift cards and support tickets already use.
 * Minted with a retry on the unique index rather than a bigger alphabet: six
 * characters is what a human will actually retype.
 *
 * **`holder_name` is frozen at issue, and it is a REAL name.** Not a join to
 * `profiles.display_name`, which defaults to a generated pseudonym and can be
 * renamed at will — the verify page must always agree with the paper it is
 * verifying. And never a pseudonym in the first place (founder, 2026-09-20):
 * the one thing the verify page asserts is that the person NAMED on the
 * certificate finished the pathway, which a generated alias asserts about
 * nobody. Every surface asks for the first name and the family name, and
 * `services/holder-name.ts` is the single judge of what may be printed.
 *
 * **Revoked, never deleted.** The code may already be on somebody's profile.
 * A missing row would read as "never existed"; a revoked one says what
 * happened, which is the honest answer to whoever is checking.
 *
 * **The discount is written, never derived**: one `discount_grants` row in
 * the same transaction, because pathway progress goes BACKWARDS whenever
 * publish step 5.6 files new content into a pathway, and a credit derived
 * from "finished the pathway" would silently vanish with it
 * (services/pathway-standings.ts). Its size is the pathway's own
 * `certificate_discount_percent`, else config.certificate.discountPercent
 * (٪۱۰); the same rule for an earned and a hand-issued certificate. Up to
 * the cap it is an ordinary box credit (`kind: 'certificate'`); above it
 * (`FIRST_PURCHASE_KIND`) it is taken whole on a first purchase unless
 * another whole credit takes that purchase, and otherwise falls into the box
 * (services/discount-credits.ts).
 *
 * The verify surface is PUBLIC and deliberately thin: name as printed,
 * pathway title, issue date, revoked-or-not. No user id, no phone, no
 * display name, nothing that ties the paper back to an account.
 */

export interface Certificate {
  id: string;
  user_id: string;
  pathway_id: string;
  verify_code: string;
  holder_name: string | null;
  holder_name_en: string | null;
  exam_id: string | null;
  attempt_id: string | null;
  issued_at: Date;
  revoked_at: Date | null;
  discount_grant_id: string | null;
}

/** What the world may see. Nothing here identifies an account. */
export interface CertificateVerification {
  verify_code: string;
  holder_name: string;
  holder_name_en: string | null;
  pathway_title_en: string | null;
  pathway_id: string;
  pathway_title_fa: string;
  issued_at: Date;
  revoked: boolean;
  revoked_at: Date | null;
}

const PREFIX = 'DC';
const MINT_TRIES = 8;

const CERT_SELECT = `select id, user_id, pathway_id, verify_code, holder_name, holder_name_en, exam_id, attempt_id,
                            issued_at, revoked_at, discount_grant_id
                       from certificates`;

export interface IssueInput {
  holderName: string;
  examId?: string | null;
  /** The exam attempt that earned it, when one did (services/pathway-exams.ts). */
  attemptId?: string | null;
  /**
   * Run inside a caller's transaction instead of opening one — the exam
   * service marks an attempt `passed` and issues the certificate as ONE act,
   * so a reader can never be passed with no certificate or the reverse.
   */
  client?: pg.PoolClient;
  /** Override the configured credit; 0 issues with no credit at all. */
  discountPercent?: number;
  /** Send the reader an اطلاعیه about it (default true). */
  notify?: boolean;
}

export interface IssueResult {
  ok: true;
  certificate: Certificate;
  /** False when this reader already held a live certificate for the pathway. */
  created: boolean;
  /**
   * What this call actually MINTED — 0 when nothing was written, which covers
   * both an idempotent repeat and a re-issue after a revoke (that one carries
   * the credit the first certificate already minted; see issueCertificate).
   */
  discount_percent: number;
  /** Whether that discount is a first-purchase one (FIRST_PURCHASE_KIND) —
   * what decides how discountSentence() words it. */
  first_purchase: boolean;
}

/**
 * The one sentence every notice about a newly minted certificate discount
 * uses — the issue notice here and the exam's «قبول شدی» notice, which
 * replaces it on a passed attempt. Two copies had already drifted once: the
 * exam's printed the config default, so a pathway minting ٪۲۰ told its
 * reader ٪۱۰. Empty when nothing was minted (a re-issue carries the old one).
 */
export function discountSentence(percent: number, firstPurchase: boolean): string {
  const FA = '۰۱۲۳۴۵۶۷۸۹';
  const fa = (n: number) => String(n).replace(/\d/g, (d) => FA[Number(d)]);
  if (percent <= 0) return '';
  // Says both halves, because which one applies is decided at the till
  // (discount-credits.ts planPurchase): the whole percent at once on a first
  // subscription, otherwise a box credit that each purchase takes from up to
  // the cap, in part if need be.
  return firstPurchase
    ? ` · ${fa(percent)}٪ تخفیف ثبت شد. اگر اولین خرید اشتراکت باشد یک‌جا کم می‌شود،`
      + ` وگرنه به صندوقچهٔ تخفیفت می‌رود و هر خرید تا ${fa(CREDIT_CAP_PERCENT)}٪ از صندوقچه برمی‌دارد.`
    : ` · ${fa(percent)}٪ تخفیف به صندوقچهٔ تخفیفت اضافه شد.`;
}

/**
 * Issue a certificate — idempotent per (reader, pathway) while one is live.
 *
 * A second issue for the same pathway while the first is not revoked hands
 * back the existing row and writes nothing: pressing the button twice must
 * not mint two codes or two credits. After a revoke, a fresh issue is a fresh
 * certificate with a fresh code — the old one stays on record as revoked.
 */
export async function issueCertificate(
  userId: string,
  pathwayId: string,
  input: IssueInput,
): Promise<IssueResult> {
  const pathway = getPathwayById(pathwayId);
  if (!pathway || pathway.kind === 'bundle') throw new Error('unknown_pathway');
  if (!isCertifiable(pathway)) throw new Error('pathway_pending');
  // The LAST door. Whatever called — the exam settling itself, the panel's
  // hand issue, a script — a certificate is never written to a pseudonym or
  // to a given name with no family name beside it (services/holder-name.ts).
  const holderName = assertHolderName(input.holderName);
  // Per pathway (pathways.json `certificate_discount_percent`), else the
  // default. Above the cap it is a first-purchase discount (FIRST_PURCHASE_KIND).
  const percent = input.discountPercent ?? pathway.certificate_discount_percent ?? config.certificate.discountPercent;
  const firstPurchase = percent > CREDIT_CAP_PERCENT;

  const run = async (client: pg.PoolClient) => {
    const live = await one<Certificate>(
      `${CERT_SELECT} where user_id = $1 and pathway_id = $2 and revoked_at is null`,
      [userId, pathwayId], client,
    );
    if (live) return { certificate: live, created: false, minted: 0 };

    // ONE certificate credit per (reader, pathway), ever — including across a
    // revoke. Revoking does not claw the discount back (revokeBadgeGrant's rule:
    // money already promised, possibly already spent, is the founder's to
    // withdraw by hand), so minting a second one here would pay twice for one
    // pathway on the most ordinary repair there is: issue, notice the holder
    // name is wrong, revoke, issue again. The new certificate carries the
    // grant the old one minted.
    const prior = await one<{ discount_grant_id: string | null }>(
      `select discount_grant_id from certificates
        where user_id = $1 and pathway_id = $2 and discount_grant_id is not null
        order by issued_at limit 1`,
      [userId, pathwayId], client,
    );
    let grantId: string | null = prior?.discount_grant_id ?? null;
    let minted = 0;
    if (!grantId && percent > 0) {
      const rows = await insertGrant(userId, {
        percent,
        kind: firstPurchase ? FIRST_PURCHASE_KIND : 'certificate',
        label_fa: `گواهی «${pathway.title_fa}»`,
      }, client);
      grantId = rows[0]?.id ?? null;
      minted = percent;
    }

    const certificate = await insertWithFreshCode(client, {
      userId, pathwayId, holderName, examId: input.examId ?? null, attemptId: input.attemptId ?? null, grantId,
    });
    return { certificate, created: true, minted };
  };
  const result = input.client ? await run(input.client) : await withTransaction(run);

  if (result.created && input.notify !== false) {
    // `minted`, never `percent`: a re-issue carries the credit it already had,
    // and telling the reader a discount «was just recorded» for the second time
    // would promise them a second one.
    await notifyIssued(userId, result.certificate, pathway.title_fa, result.minted, firstPurchase);
  }
  return {
    ok: true,
    certificate: result.certificate,
    created: result.created,
    discount_percent: result.minted,
    first_purchase: firstPurchase,
  };
}

/**
 * Insert with a minted code, retrying on the unique index. The window for a
 * collision is 27^6 ≈ 387M, so a retry is essentially theoretical — but the
 * alternative on the one day it happens is a 500 on the founder's button.
 */
async function insertWithFreshCode(
  client: pg.PoolClient,
  row: {
    userId: string; pathwayId: string; holderName: string; examId: string | null;
    attemptId: string | null; grantId: string | null;
  },
): Promise<Certificate> {
  for (let i = 0; i < MINT_TRIES; i += 1) {
    const code = mintReference(PREFIX);
    await client.query('savepoint mint');
    try {
      const inserted = await one<Certificate>(
        `insert into certificates (user_id, pathway_id, verify_code, holder_name, exam_id, attempt_id, discount_grant_id)
         values ($1, $2, $3, $4, $5, $6, $7)
         returning id, user_id, pathway_id, verify_code, holder_name, holder_name_en, exam_id, attempt_id,
                   issued_at, revoked_at, discount_grant_id`,
        [row.userId, row.pathwayId, code, row.holderName, row.examId, row.attemptId, row.grantId],
        client,
      );
      await client.query('release savepoint mint');
      if (inserted) return inserted;
    } catch (err) {
      await client.query('rollback to savepoint mint');
      if ((err as { code?: string }).code !== '23505') throw err;
    }
  }
  throw new Error('could_not_mint_code');
}

async function notifyIssued(
  userId: string, cert: Certificate, pathwayTitle: string, percent: number, firstPurchase = false,
): Promise<void> {
  const body = `گواهی تکمیل مسیر «${pathwayTitle}» به نام ${cert.holder_name} صادر شد. `
    + `کد: ${cert.verify_code}`
    + discountSentence(percent, firstPurchase);
  // 'system' — a founder decision about one reader, exempt from the daily cap,
  // exactly as POST /admin/notices/user is. A certificate must not be the
  // notification a streak nudge crowded out.
  await sendCapped(userId, {
    title: 'گواهی‌ات صادر شد',
    body,
    url: `/plus/certificate.html?c=${cert.verify_code}`,
    tag: 'certificate',
  }, 'system');
}

/** Mark a certificate revoked. The row stays; the verify page says so. */
export async function revokeCertificate(id: string, client: Queryable = pool): Promise<boolean> {
  const r = await query(
    'update certificates set revoked_at = now() where id = $1 and revoked_at is null',
    [id], client,
  );
  return (r.rowCount ?? 0) > 0;
}

/** Every certificate one reader holds, live and revoked, newest first. */
export async function listCertificates(userId: string, client: Queryable = pool): Promise<Certificate[]> {
  const r = await query<Certificate>(
    `${CERT_SELECT} where user_id = $1 order by issued_at desc`, [userId], client,
  );
  return r.rows;
}

export async function getCertificate(id: string, client: Queryable = pool): Promise<Certificate | null> {
  return one<Certificate>(`${CERT_SELECT} where id = $1`, [id], client);
}

/**
 * The public answer. A code that matches nothing is `null` — the caller
 * decides how to say "no such certificate", and says nothing more.
 */
export async function verifyCertificate(
  rawCode: string, client: Queryable = pool,
): Promise<CertificateVerification | null> {
  const code = normalizeReference(rawCode);
  if (!/^[A-Z0-9]{2}-[A-Z0-9]{3}-[A-Z0-9]{3}$/.test(code)) return null;
  const cert = await one<Certificate>(`${CERT_SELECT} where verify_code = $1`, [code], client);
  if (!cert) return null;
  const pathway = getPathwayById(cert.pathway_id);
  return {
    verify_code: cert.verify_code,
    holder_name: cert.holder_name ?? '',
    holder_name_en: cert.holder_name_en,
    pathway_title_en: pathway?.title_en ?? null,
    pathway_id: cert.pathway_id,
    pathway_title_fa: pathway?.title_fa ?? cert.pathway_id,
    issued_at: cert.issued_at,
    revoked: cert.revoked_at !== null,
    revoked_at: cert.revoked_at,
  };
}

/** First-time opt-in by the authenticated holder; immutable thereafter, like
 * the Persian name. Ownership, revocation and the compare-and-set are checked
 * together. No issuance, notifications, or discount grants occur. */
export async function setCertificateEnglishName(
  userId: string, rawCode: string, rawName: unknown, client: Queryable = pool,
): Promise<{ ok: true; holder_name_en: string } | { ok: false; error: 'invalid_name' | 'not_found' | 'name_locked' }> {
  const name = normalizeEnglishHolderName(rawName);
  if (!name) return { ok: false, error: 'invalid_name' };
  const code = normalizeReference(rawCode);
  const updated = await one<{ holder_name_en: string }>(
    `update certificates set holder_name_en = $3
       where user_id = $1 and verify_code = $2 and revoked_at is null and holder_name_en is null
       returning holder_name_en`, [userId, code, name], client,
  );
  if (updated) return { ok: true, holder_name_en: updated.holder_name_en };
  const row = await one<{ holder_name_en: string | null }>(
    `select holder_name_en from certificates where user_id = $1 and verify_code = $2 and revoked_at is null`,
    [userId, code], client,
  );
  if (!row) return { ok: false, error: 'not_found' };
  return row.holder_name_en === name ? { ok: true, holder_name_en: name } : { ok: false, error: 'name_locked' };
}

/** The founder's read: every certificate ever issued, newest first, with who. */
export async function certificateRoster(limit = 100): Promise<Array<Certificate & { display_name: string }>> {
  const r = await query<Certificate & { display_name: string }>(
    `select c.id, c.user_id, c.pathway_id, c.verify_code, c.holder_name, c.holder_name_en, c.exam_id, c.attempt_id,
            c.issued_at, c.revoked_at, c.discount_grant_id, p.display_name
       from certificates c join profiles p on p.id = c.user_id
      order by c.issued_at desc limit $1`,
    [limit],
  );
  return r.rows;
}

/** One person in the certificate draw; `certificates` (live ones) is that person's number of chances. */
export interface CertificateDrawRow {
  user_id: string;
  display_name: string | null;
  phone: string | null;
  holder_name: string | null;
  certificates: number;
  pathway_titles: string[];
  last_issued_at: string;
}

/**
 * The pool of the founder's certificate draw (admin «قرعه‌کشی بین
 * گواهی‌گرفته‌ها»): every reader holding at least one LIVE certificate, one
 * row per reader. Each live certificate is one chance (founder, 1405/09/28):
 * the panel weights a row by `certificates`, and a row can still win only
 * once. A revoked certificate does not count. Read-only; the draw itself
 * happens in the panel, exactly as the presence draw does.
 */
export async function certificateDrawPool(client: Queryable = pool): Promise<CertificateDrawRow[]> {
  const r = await query<{
    user_id: string; display_name: string | null; phone: string | null; holder_name: string | null;
    certificates: number; pathway_ids: string[]; last_issued_at: Date;
  }>(
    `select c.user_id, p.display_name, nullif(p.phone, '') as phone,
            (array_agg(c.holder_name order by c.issued_at desc))[1] as holder_name,
            count(*)::int as certificates,
            array_agg(c.pathway_id order by c.issued_at) as pathway_ids,
            max(c.issued_at) as last_issued_at
       from certificates c join profiles p on p.id = c.user_id
      where c.revoked_at is null
      group by c.user_id, p.display_name, p.phone
      order by max(c.issued_at) desc`,
    [], client,
  );
  return r.rows.map((x) => ({
    user_id: x.user_id,
    display_name: x.display_name,
    phone: x.phone,
    holder_name: x.holder_name,
    certificates: x.certificates,
    pathway_titles: x.pathway_ids.map((id) => getPathwayById(id)?.title_fa ?? id),
    last_issued_at: new Date(x.last_issued_at).toISOString(),
  }));
}
