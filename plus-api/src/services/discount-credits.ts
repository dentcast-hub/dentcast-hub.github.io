import { pool, one, query, type Queryable } from '../db.js';
import { getBadgeCatalog, evaluateBadge } from '../badges.js';
import { getPathways } from '../pathways.js';
import { computeAchievementFacts, type AchievementFacts } from './achievements.js';

/**
 * One-time discount credits — the generic machinery behind «ارزش مادی نشان‌ها».
 *
 * A credit is a percentage off future purchases that, once spent, is gone.
 * Three sources exist today and the engine deliberately cannot tell them apart
 * past their source string:
 *
 *   · 'badge:<key>:<tier>' — a leveled badge that reached a level carrying a
 *     `discount_percent`. These are DERIVED here at read time from the same
 *     facts the badge wall shows, never stored — the wall's own doctrine, kept.
 *     The VALUE of each level lives in plus/badges.json, so retuning it is a
 *     commit to the site, not a deploy.
 *
 *   · 'grant:<uuid>' — a row in discount_grants: a birthday, an Eid campaign,
 *     an apology, a certificate. Founder decisions cannot be derived, so they
 *     are written. POST /admin/discounts/grant, grantBadge() and
 *     issueCertificate() insert them, all through insertGrant().
 *
 *   · 'referral:<id>' / 'referral_bonus:<id>' — کد معرف (services/referrals.ts).
 *     DERIVED here from the `referrals` row a claim wrote: the referred side
 *     always (from the moment they claim a code), the referrer side only once
 *     the referred account has a REAL paid row (the only anti-farming rule the
 *     design needs). Percents are the ones stamped on the row. Design ledger:
 *     .dentcast/referral-handoff.md.
 *
 * TWO SHAPES OF CREDIT (founder, 2026-12-04 — «صندوقچهٔ تخفیف»):
 *
 *   · BOX credits (almost all of them) are BALANCES. Each purchase takes up to
 *     CREDIT_CAP_PERCENT from the box in total; the last credit that does not
 *     fully fit is spent PARTIALLY and its remainder waits for a later
 *     purchase (5 + 7 → this purchase 5 + 5 of the 7, 2 remains). Nothing is
 *     ever dead because it is bigger than the cap: a 12% credit is 10 now and
 *     2 later. remaining = max(0, value − Σ redeemed on pending/paid payments).
 *
 *   · WHOLE credits are spent in ONE purchase, OUTSIDE the cap, at most ONE per
 *     purchase (see planPurchase() for the pick). Three kinds:
 *       – a badge level whose catalog entry says `"discount_mode": "whole"`
 *         (the platinum levels). Never enters the box: when another whole
 *         credit is chosen it simply waits for a later purchase;
 *       – a certificate's first-purchase credit (FIRST_PURCHASE_KIND);
 *       – the referred side of a کد معرف.
 *     The last two are whole only on the account's FIRST purchase and only
 *     while untouched. Not chosen, or not a first purchase any more, they fall
 *     into the box and are spent through the cap like any ordinary credit.
 *
 * THE CAP BOUNDS THE BOX, NOT THE PURCHASE. «ستون» (permanent, never consumed,
 * services/pillar.ts) and the one whole credit both sit on top of it; the
 * founder accepted that a seat-holder with a platinum credit can reach
 * ٪۲۰ + ٪۵۰ + ٪۱۰ on one purchase. There is deliberately no global ceiling;
 * what IS guaranteed is that the payable amount never reaches zero, whatever
 * the catalog says (discountedRial()).
 *
 * BADGE VALUES ARE READ LIVE, SO REMAINING MOVES WITH THE CATALOG. Raise a
 * level from 2 to 5 and a reader who spent the 2 now holds 3 more; lower it
 * and remaining clamps at 0 — never negative, never a debt. A whole credit
 * that has been redeemed is spent for good: no remaining is computed for it,
 * so raising a platinum value later gives nothing to those who already used
 * it whole.
 *
 * SPENT-NESS IS A JOIN, NOT A FLAG. A redemption row ties (source, percent
 * taken) to one payments row, and it counts only while that payment reads
 * 'pending' or 'paid'. A failed or canceled payment therefore releases what it
 * took with no cleanup path that could be forgotten. Two purchases opened in
 * the same instant cannot both draw on one balance: startPayment reads the
 * box and writes its redemptions under a per-user advisory lock (payment.ts).
 *
 * A payment the reconciler closed can still settle if the customer wanders
 * back (payment-reconcile.ts allows this on purpose). Closing released its
 * credits, so settlePayment first takes them back under the same lock, and
 * refuses the payment when they were spent again in between (payment.ts,
 * reclaimCredits).
 *
 * LEGACY DATA keeps working because remaining is a sum, not a flag: old
 * redemption rows of whole credits at old values count at the value they were
 * spent at; the certificate instalments of the previous model
 * ('grant:<id>:p1', ':p2'…) are folded back into their grant; and grants that
 * were split into several rows at write time are simply several credits.
 */

/** Hard ceiling on what the BOX contributes to a single purchase. */
export const CREDIT_CAP_PERCENT = 10;

/**
 * discount_grants.kind of a certificate discount larger than the cap (a
 * pathway's `certificate_discount_percent`, founder 1405/07/03; since
 * 2026-12-04 every certifiable pathway is above it: ٪۱۵ or ٪۲۰, and
 * «ارزیابی شواهد و استدلال بالینی» ٪۳۰). Everybody who earns it gets the
 * WHOLE percent; what differs is only WHEN, decided at read time:
 *
 *   · no paid purchase yet and untouched → a WHOLE credit (one purchase,
 *     outside the cap), unless a larger whole credit is chosen instead;
 *   · otherwise → a box credit, spent through the cap over as many purchases
 *     as it takes.
 *
 * Written as ONE row, never split at write time, because which shape it takes
 * is not known until then.
 */
export const FIRST_PURCHASE_KIND = 'certificate_first';

export interface DiscountCredit {
  /** 'badge:<key>:<tier>', 'grant:<uuid>', 'referral:<id>' or 'referral_bonus:<id>' — the credit's identity, and what redemption stores. */
  source: string;
  /**
   * What this credit can still give. From availableCredits()/creditLedger():
   * the REMAINING balance (a whole credit's remaining is its whole value or 0).
   * From pickCredits(): the part THIS purchase takes — what a redemption row
   * records.
   */
  percent: number;
  /** What a human surface calls this credit — the badge's name, or the grant's own label. */
  label_fa: string;
  kind: 'badge' | 'grant' | 'referral';
  /**
   * Whole-eligible right now: taken whole, outside the cap, at most one per
   * purchase. In pickCredits() output: this pick IS the purchase's whole credit.
   */
  outside_cap?: boolean;
  /** Only ever spent whole (a `discount_mode: "whole"` badge level): never enters the box. */
  whole_only?: boolean;
  /** A grant's expiry (ISO string) — the box spends expiring credits first. */
  expires_at?: string | null;
}

/** One credit as the ledger sees it: its value, what is spent, what is left. */
export interface LedgerCredit extends DiscountCredit {
  /** The credit's value now: the catalog's for a badge level, the stored row's otherwise. */
  total_percent: number;
  /** What pending/paid payments have taken from it (manual-rail holds count as all of it). */
  spent_percent: number;
}

/**
 * A credit before redemptions are applied — what the three sources mint.
 * `first_purchase` marks the two kinds that are whole only on a first
 * purchase; `held` is a referral a manual-rail claim is spending.
 */
interface RawCredit extends DiscountCredit {
  first_purchase?: boolean;
  held?: boolean;
}

/**
 * Every credit this account's badges have ever minted, spent or not, at its
 * CURRENT catalog value.
 *
 * Derived from the catalog + the caller's facts: a level with a
 * `discount_percent` that the reader has reached is a credit. Levels the
 * catalog gives no value (every bronze, every one-shot badge — including the
 * mysteries, whose secrecy this also protects) simply produce nothing. The
 * value is truncated to a whole percent: discount_redemptions.percent is an
 * int, and a fractional catalog value must never be able to fail the insert
 * inside startPayment's transaction (the one place the engine's own guard
 * does not reach).
 */
export function badgeCredits(facts: AchievementFacts): DiscountCredit[] {
  const catalog = getBadgeCatalog();
  const totals: Record<string, number> = { pathways_completed: getPathways().length };
  const out: DiscountCredit[] = [];
  for (const b of catalog.badges) {
    if (!b.leveled || !b.levels?.length) continue;
    const e = evaluateBadge(b, facts.metrics[b.metric] ?? 0, totals);
    for (let i = 0; i <= e.level; i += 1) {
      const level = b.levels[i];
      const pct = typeof level?.discount_percent === 'number' && Number.isFinite(level.discount_percent)
        ? Math.min(100, Math.trunc(level.discount_percent))
        : 0;
      if (pct <= 0) continue;
      out.push({
        source: `badge:${b.key}:${level.tier}`,
        percent: pct,
        label_fa: b.title_fa,
        kind: 'badge',
        ...(level.discount_mode === 'whole' ? { whole_only: true } : {}),
      });
    }
  }
  return out;
}

/** Unexpired granted credits (birthday, Eid, certificate, …), at their written value, spent or not. */
export async function grantCredits(
  userId: string,
  now: Date = new Date(),
  client: Queryable = pool,
): Promise<DiscountCredit[]> {
  const r = await client.query<{ id: string; percent: number; label_fa: string; kind: string; expires_at: Date | null }>(
    `select id, percent, label_fa, kind, expires_at from discount_grants
      where user_id = $1 and (expires_at is null or expires_at > $2)
      order by created_at, id`,
    [userId, now.toISOString()],
  );
  return r.rows.map((g): RawCredit => ({
    source: `grant:${g.id}`,
    percent: g.percent,
    label_fa: g.label_fa,
    kind: 'grant',
    expires_at: g.expires_at ? new Date(g.expires_at).toISOString() : null,
    ...(g.kind === FIRST_PURCHASE_KIND ? { first_purchase: true } : {}),
  }));
}

/** The part of a pick that sits OUTSIDE the cap — the purchase's one whole credit, if any. */
export const firstPurchasePercent = (credits: DiscountCredit[]): number =>
  credits.filter((c) => c.outside_cap).reduce((s, c) => s + c.percent, 0);

/**
 * Has this account paid for a subscription before, on either rail? The same
 * two tables REFERRAL_QUALIFIED_SQL reads: the gateway's `payments` and the
 * manual rails' approved `gift_redemptions`.
 *
 * The previous model had to exclude the payment that spent a whole
 * certificate credit, or that credit read back as instalments after it
 * settled. Remaining-as-a-sum makes that unnecessary: a credit spent whole has
 * nothing left whichever shape it would now take.
 */
async function hasPaidBefore(userId: string, client: Queryable): Promise<boolean> {
  const r = await client.query<{ paid: boolean }>(
    `select (
       exists (select 1 from payments p where p.user_id = $1 and p.status = 'paid')
       or exists (select 1 from gift_redemptions g
                   where g.user_id = $1 and g.status = 'approved')
     ) as paid`,
    [userId],
  );
  return Boolean(r.rows[0]?.paid);
}

/**
 * When a referral has earned its referrer their credit: the referred account
 * has actually paid, on EITHER rail.
 *
 * `payments` alone was the first cut and it is the one table a manual sale
 * never writes — activateMonths() is called straight from the gift-card and
 * bank-transfer approvals. Since those rails now carry the referral discount
 * too (migration 0045), a referrer whose friend paid by واریز به شبا would
 * otherwise watch a real, approved, discounted sale earn them nothing.
 *
 * Exported because services/referrals.ts's own stats must answer this exact
 * question and two copies of it would eventually be two answers. It lives
 * HERE rather than there only to keep the import one-way: referrals.ts already
 * imports this module.
 */
export const REFERRAL_QUALIFIED_SQL = `(
  exists (select 1 from payments p
           where p.user_id = r.referred_user_id and p.status = 'paid')
  or exists (select 1 from gift_redemptions g
              where g.user_id = r.referred_user_id and g.status = 'approved')
)`;

/**
 * A referral's own discount is held while a manual claim is spending it.
 *
 * The gateway side of this is discount_redemptions ↔ payments; the manual side
 * is gift_redemptions.referral_id, and both decide the same way — by the
 * status of the row that is spending it. Pending or approved holds the credit
 * (all of it: the manual rail applies the referred percent whole, see
 * routes/pay.ts POST /pay/bank-transfer); rejected releases it with nothing to
 * clean up. Without this the discount would come off the transfer AND still
 * be sitting there, unspent, for the buyer's next gateway purchase.
 */
const REFERRAL_HELD_BY_CLAIM_SQL = `exists (
  select 1 from gift_redemptions g
   where g.referral_id = r.id and g.status in ('pending', 'approved')
)`;

/**
 * Every credit کد معرف has minted this account, spent or not — both sides of
 * every `referrals` row this account is party to, in ONE query:
 *
 *   · as the REFERRED account: always, from the moment the row exists
 *     (claimReferral() only ever writes it on a first purchase). Whole on the
 *     first purchase, a box credit after that (see the header).
 *   · as the REFERRER: only for rows whose referred account has a real
 *     'paid' payment (decision 2.4 — the sole anti-farming rule). Always a
 *     box credit.
 *
 * The two prefixes ('referral:' / 'referral_bonus:') on the same row `id`
 * are deliberate: two entirely separate credits with two separate
 * spent-nesses, with no extra column needed to tell them apart.
 */
export async function referralCredits(
  userId: string,
  client: Queryable = pool,
): Promise<DiscountCredit[]> {
  const r = await client.query<{ source: string; percent: number; label_fa: string; referred: boolean; held: boolean }>(
    `select 'referral:' || r.id as source, r.referred_percent as percent,
            'تخفیف معرفی' as label_fa, true as referred,
            ${REFERRAL_HELD_BY_CLAIM_SQL} as held
       from referrals r
      where r.referred_user_id = $1
     union all
     select 'referral_bonus:' || r.id, r.referrer_percent, 'پاداش معرفی', false, false
       from referrals r
      where r.referrer_user_id = $1
        and ${REFERRAL_QUALIFIED_SQL}`,
    [userId],
  );
  return r.rows.map((row): RawCredit => ({
    source: row.source,
    percent: row.percent,
    label_fa: row.label_fa,
    kind: 'referral',
    ...(row.referred ? { first_purchase: true } : {}),
    ...(row.held ? { held: true } : {}),
  }));
}

/**
 * Split a granted percentage into parts, none larger than the per-purchase cap.
 *
 * History: under the atomic model a grant ABOVE the cap was a dead credit —
 * skipped whole on every purchase, forever, while the endpoint that wrote it
 * answered `ok: true` — so grant time split it into cap-sized rows. Partial
 * redemption («صندوقچهٔ تخفیف») makes a single big row spendable too, so the
 * split is no longer what keeps the money alive; it is kept because both
 * writers (the admin endpoint and grantBadge) and the founder's own panel
 * describe a gift as its parts, and changing what a grant WRITES is a separate
 * decision from changing how it is SPENT. The two shapes spend identically.
 *
 * Full parts first, remainder last (25 → 10, 10, 5).
 */
export function splitGrantPercent(percent: number, cap: number = CREDIT_CAP_PERCENT): number[] {
  const parts: number[] = [];
  let left = Math.trunc(percent);
  if (!Number.isFinite(left) || left <= 0 || cap <= 0) return parts;
  while (left > 0) {
    const take = Math.min(cap, left);
    parts.push(take);
    left -= take;
  }
  return parts;
}

/** One written grant row — what the founder's surfaces read back. */
export interface GrantRow {
  id: string;
  percent: number;
  label_fa: string;
  expires_at: Date | null;
}

/**
 * Write a granted credit as one row per part (see splitGrantPercent).
 *
 * ONE statement — an insert-select over unnest() — so the parts of a gift can
 * never half-exist without an explicit transaction. That is what lets this be
 * called both inside a caller's transaction (grantBadge) and on its own (the
 * admin route), which is the whole reason the two writers can share it.
 *
 * Every part carries the gift's own label and expiry: they are one decision, and
 * `label_fa` is what a reader surface would name the credit, so «۱ از ۲»
 * bookkeeping has no business being in it. The founder sees the split in the
 * grant response and in GET /admin/discounts, where it belongs.
 */
export async function insertGrant(
  userId: string,
  input: { percent: number; label_fa: string; kind?: string; days?: number | null },
  client: Queryable = pool,
): Promise<GrantRow[]> {
  // A first-purchase credit may be taken whole, so it is written whole (see
  // FIRST_PURCHASE_KIND).
  const parts = input.kind === FIRST_PURCHASE_KIND
    ? (input.percent > 0 ? [Math.trunc(input.percent)] : [])
    : splitGrantPercent(input.percent);
  if (!parts.length) return [];
  const r = await client.query<GrantRow>(
    `insert into discount_grants (user_id, percent, kind, label_fa, expires_at)
     select $1, p, $3, $4,
            case when $5::int is null then null else now() + ($5 || ' days')::interval end
       from unnest($2::int[]) as p
     returning id, percent, label_fa, expires_at`,
    [userId, parts, input.kind || 'gift', input.label_fa, input.days ?? null],
  );
  // RETURNING order is not promised by the standard; sort so the largest part is
  // always first and a single-part gift reads back exactly as it always did.
  return r.rows.sort((a, b) => b.percent - a.percent);
}

/** The previous model's certificate instalments: 'grant:<uuid>:p<N>' belongs to 'grant:<uuid>'. */
const LEGACY_INSTALMENT = /^(grant:[^:]+):p\d+$/;

/**
 * How much each credit source has given — Σ redemption percent on pending or
 * paid payments. Failed/canceled payments drop out by the join alone, which is
 * the whole release mechanism. Legacy instalment sources are folded into
 * their grant, so an instalment spent under the old model still counts.
 */
export async function redeemedPercents(
  userId: string,
  client: Queryable = pool,
): Promise<Map<string, number>> {
  const r = await client.query<{ source: string; percent: number }>(
    `select d.source, sum(d.percent)::int as percent
       from discount_redemptions d
       join payments p on p.id = d.payment_id
      where d.user_id = $1 and p.status in ('pending', 'paid')
      group by d.source`,
    [userId],
  );
  const out = new Map<string, number>();
  for (const row of r.rows) {
    const key = LEGACY_INSTALMENT.exec(row.source)?.[1] ?? row.source;
    out.set(key, (out.get(key) ?? 0) + row.percent);
  }
  return out;
}

/** Deterministic order for display and for a retried purchase: largest left first, then source. */
const byRemaining = (a: DiscountCredit, b: DiscountCredit) =>
  b.percent - a.percent || (a.source < b.source ? -1 : 1);

/**
 * Every credit this account has ever held — spent, partly spent or untouched —
 * with its value, what has been taken from it and what is left (`percent`).
 *
 * This is the single place remaining and whole-eligibility are decided; every
 * surface (the till, /pay/plans, /achievements, the admin panel, referral
 * stats) reads through it, so two screens cannot disagree about one account.
 *
 * Pass `facts` when the caller has already derived them (GET /achievements
 * has); otherwise they are computed here — ten queries once per purchase or
 * profile view, the same price the wall already pays.
 */
export async function creditLedger(
  userId: string,
  opts: { facts?: AchievementFacts; now?: Date; client?: Queryable } = {},
): Promise<LedgerCredit[]> {
  const client = opts.client ?? pool;
  const facts = opts.facts ?? await computeAchievementFacts(
    userId,
    (await one<{ longest_streak: number }>(
      'select longest_streak from profiles where id = $1', [userId], client,
    ))?.longest_streak ?? 0,
  );
  const [grants, referral, redeemed] = await Promise.all([
    grantCredits(userId, opts.now, client),
    referralCredits(userId, client),
    redeemedPercents(userId, client),
  ]);
  const raw = [...badgeCredits(facts), ...grants, ...referral] as RawCredit[];
  // Only asked when it can matter: most accounts hold no first-purchase credit.
  const paidBefore = raw.some((c) => c.first_purchase) ? await hasPaidBefore(userId, client) : true;

  const ledger = raw.map((c): LedgerCredit => {
    const total = c.percent;
    const taken = redeemed.get(c.source) ?? 0;
    const { first_purchase: firstPurchase, held, ...credit } = c;
    let remaining: number;
    let spent: number;
    if (held) {
      // A manual-rail claim is spending this referral whole.
      remaining = 0;
      spent = total;
    } else if (credit.whole_only) {
      // Spent whole is spent for good — no remaining is ever computed for it,
      // so a later raise of the catalog value does not reopen it.
      remaining = taken > 0 ? 0 : total;
      spent = taken;
    } else {
      // A balance. Clamped at 0: a catalog value lowered below what was
      // already spent is not a debt.
      remaining = Math.max(0, total - taken);
      spent = taken;
    }
    const wholeNow = remaining > 0
      && (credit.whole_only || (firstPurchase === true && taken === 0 && !paidBefore));
    return {
      ...credit,
      percent: remaining,
      total_percent: total,
      spent_percent: spent,
      ...(wholeNow ? { outside_cap: true } : {}),
    };
  });
  ledger.sort(byRemaining);
  return ledger;
}

/**
 * Every credit this account can still spend (remaining > 0), largest first.
 * `percent` is the remaining balance; `outside_cap` marks the whole-eligible.
 */
export async function availableCredits(
  userId: string,
  opts: { facts?: AchievementFacts; now?: Date } = {},
): Promise<DiscountCredit[]> {
  return (await creditLedger(userId, opts))
    .filter((c) => c.percent > 0)
    .map(({ total_percent: _t, spent_percent: _s, ...c }) => c);
}

/** What one purchase does with the credits it is offered. */
export interface PurchasePlan {
  /** The purchase's one whole credit (outside the cap), or null. `percent` = its whole value. */
  whole: DiscountCredit | null;
  /** What the purchase takes from the box, credit by credit; `percent` = the part taken. */
  box: DiscountCredit[];
  /** Σ remaining of every credit that is in the box for this purchase (before it takes anything). */
  box_balance: number;
  /** Whole-only credits that were not chosen and wait for a later purchase. */
  waiting: DiscountCredit[];
}

/**
 * Rank among whole credits of EQUAL value. A referral or certificate credit is
 * whole only on a first purchase, so losing a tie would cost it that shape for
 * good, while a platinum credit simply waits; hence both beat a badge. Between
 * the two, the کد معرف wins: the buyer has just typed it and was told what it
 * takes off THIS purchase, and a certificate that falls into the box loses
 * nothing but timing.
 */
const WHOLE_RANK: Record<DiscountCredit['kind'], number> = { referral: 0, grant: 1, badge: 2 };

/**
 * Box order: expiring grants first (spending them first is the customer's
 * gain), then the SMALLEST balance first, so small credits close out and at
 * most one credit is ever left partly spent by a purchase — 5 + 7 takes the 5
 * whole and 5 of the 7 (founder's example). Source last, for a deterministic
 * pick that a retried purchase reproduces.
 */
function byBoxOrder(a: DiscountCredit, b: DiscountCredit): number {
  const ea = a.expires_at ?? null;
  const eb = b.expires_at ?? null;
  if (ea !== eb) {
    if (ea === null) return 1;
    if (eb === null) return -1;
    return ea < eb ? -1 : 1;
  }
  return a.percent - b.percent || (a.source < b.source ? -1 : 1);
}

/**
 * Decide what ONE purchase takes. Pure: the order of `credits` does not matter.
 *
 *   1. Whole: among the whole-eligible credits (`outside_cap`), take the
 *      largest; on a tie a referral, then a certificate/grant, then a badge
 *      (WHOLE_RANK), then source. At most one per purchase.
 *   2. Every other whole-eligible referral/certificate credit FALLS INTO THE
 *      BOX for this purchase (and, once touched, for good); a whole-only badge
 *      credit that was not chosen waits instead.
 *   3. Box: walk byBoxOrder, taking whole balances while they fit under `cap`
 *      and the last one partially; the remainder stays on that credit.
 */
export function planPurchase(credits: DiscountCredit[], cap: number = CREDIT_CAP_PERCENT): PurchasePlan {
  const usable = credits.filter((c) => Number.isFinite(c.percent) && c.percent > 0);
  const whole = usable
    .filter((c) => c.outside_cap)
    .sort((a, b) => b.percent - a.percent
      || WHOLE_RANK[a.kind] - WHOLE_RANK[b.kind]
      || (a.source < b.source ? -1 : 1))[0] ?? null;
  const waiting = usable.filter((c) => c !== whole && c.whole_only);
  const inBox = usable
    .filter((c) => c !== whole && !c.whole_only)
    .map((c) => (c.outside_cap ? { ...c, outside_cap: false } : c))
    .sort(byBoxOrder);

  const box: DiscountCredit[] = [];
  let room = Math.max(0, Math.trunc(cap));
  for (const c of inBox) {
    if (room <= 0) break;
    const take = Math.min(room, Math.trunc(c.percent));
    if (take <= 0) continue;
    box.push({ ...c, percent: take });
    room -= take;
  }
  return {
    whole: whole ? { ...whole, outside_cap: true } : null,
    box,
    box_balance: inBox.reduce((s, c) => s + c.percent, 0),
    waiting,
  };
}

/**
 * The credits one purchase consumes, each carrying the percent it TAKES —
 * exactly what recordRedemptions() writes. The whole credit (if any) first,
 * marked `outside_cap`.
 */
export function pickCredits(
  credits: DiscountCredit[],
  cap: number = CREDIT_CAP_PERCENT,
): DiscountCredit[] {
  const plan = planPurchase(credits, cap);
  return plan.whole ? [plan.whole, ...plan.box] : plan.box;
}

export const creditPercent = (credits: DiscountCredit[]): number =>
  credits.reduce((s, c) => s + c.percent, 0);

/**
 * The box as a reader surface describes it — shared by GET /pay/plans and
 * GET /achievements so the two can never word the same account differently.
 * Field meanings are documented where they are served (routes/achievements.ts).
 */
export function describePlan(plan: PurchasePlan) {
  const named = (c: DiscountCredit) => ({ percent: c.percent, label_fa: c.label_fa, kind: c.kind });
  return {
    box_percent: plan.box_balance,
    box_next_percent: creditPercent(plan.box),
    whole_next: plan.whole ? named(plan.whole) : null,
    whole_waiting: plan.waiting.map(named),
  };
}

/** Never let a discount take the price below this (rial). */
const MIN_PAYABLE_RIAL = 10_000;

/**
 * What a buyer pays at `percent` off the list price — the same rounding
 * contract as pillarAmountRial: floored to a whole 10,000 rial so the gateway
 * is never handed a ragged figure, and floored rather than rounded so the
 * arithmetic only ever errs in the customer's favour.
 *
 * THE DEFENSIVE CLAMP. Nothing upstream bounds the total percent (pillar +
 * one whole credit + the box can pass ٪۸۰, and the catalog could say
 * anything), so this function is where "never free, never negative" holds:
 * the percent is clamped to [0, 100], a non-number sells at list price, and
 * the result is never below MIN_PAYABLE_RIAL. A zero or negative amount would
 * be a sale the gateway refuses, or one that activates nothing for nothing.
 */
export function discountedRial(listRial: number, percent: number): number {
  if (!Number.isFinite(percent) || percent <= 0) return listRial;
  const discounted = (listRial * (100 - Math.min(100, percent))) / 100;
  return Math.max(MIN_PAYABLE_RIAL, Math.floor(discounted / 10_000) * 10_000);
}

/** File the consumption, inside the same transaction that opens the payment. */
export async function recordRedemptions(
  client: Queryable,
  userId: string,
  paymentId: string,
  credits: DiscountCredit[],
): Promise<void> {
  for (const c of credits) {
    // discount_redemptions.percent is an int in 1..100; anything else is not a
    // redemption, and must not abort the transaction that opens the payment.
    const pct = Math.trunc(c.percent);
    if (!(pct >= 1 && pct <= 100)) continue;
    await query(
      `insert into discount_redemptions (user_id, source, percent, payment_id)
       values ($1, $2, $3, $4)
       on conflict (payment_id, source) do nothing`,
      [userId, c.source, pct, paymentId],
      client,
    );
  }
}

/** The credits a given payment holds — for the settle path's audit meta. */
export async function redemptionsForPayment(
  paymentId: string,
  client: Queryable = pool,
): Promise<{ source: string; percent: number }[]> {
  const r = await client.query<{ source: string; percent: number }>(
    'select source, percent from discount_redemptions where payment_id = $1 order by source',
    [paymentId],
  );
  return r.rows;
}
