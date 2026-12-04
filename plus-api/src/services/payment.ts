import { randomBytes } from 'node:crypto';
import { config } from '../config.js';
import { one, query, withTransaction, type Queryable } from '../db.js';
import { pool } from '../db.js';
import { activateMonths, type Subscription } from './subscription.js';
import { canSellPlan, planAmountRial, periodStamps, capacityMessage } from './payment-capacity.js';
import { pillarSeat, isPillarSeat, PILLAR_DISCOUNT_PERCENT } from './pillar.js';
import { schedulePillarWelcome } from './pillar-notify.js';
import { scheduleReferralNotify } from './referral-notify.js';
import { claimReferral, claimRefusalMessage } from './referrals.js';
import {
  creditLedger, pickCredits, creditPercent, discountedRial,
  recordRedemptions, redemptionsForPayment, type DiscountCredit,
} from './discount-credits.js';
import { computeAchievementFacts, type AchievementFacts } from './achievements.js';
import { zibalRequest, zibalVerify, isSandbox } from './zibal.js';
import { checkCapacityAlert } from './payment-cap-alert.js';
import { sendCapped } from './notify-policy.js';

/**
 * Buying a subscription, end to end. Two entry points — start a payment, settle
 * a payment — and every rule that protects the money lives here rather than in
 * the route handlers, so the HTTP layer stays a thin translation of it.
 *
 * THE FOUR THINGS THAT MUST NOT GO WRONG, and where each is handled:
 *
 *  1. A subscription granted for money that never arrived.
 *     Only a server-to-server verify returning result 100 (or 201 against our
 *     own pending row) reaches activateMonths(). The customer's return from the
 *     gateway is a URL in their own browser and is treated as a hint, never as
 *     evidence — see services/zibal.ts.
 *
 *  2. A subscription bought for the wrong price.
 *     The amount is decided HERE, from the plan, and written to the row before
 *     the customer leaves. On the way back, what Zibal says was actually paid is
 *     compared against that stored figure and a mismatch settles nothing. The
 *     customer spends the middle of this journey somewhere we do not control;
 *     this comparison is the only thing that makes that survivable.
 *
 *  3. One payment buying two subscriptions.
 *     `payments.status` is moved to 'paid' in the same transaction that extends
 *     the subscription, and a row already 'paid' short-circuits before any
 *     activation. A refreshed callback, a double-submitted form and a retried
 *     webhook all land on that check. The unique index on (gateway, ref_id)
 *     backs it at the database level.
 *
 *  4. Selling past the monthly ceiling.
 *     Capacity is re-checked at the instant of purchase, not when the pricing
 *     page rendered. The page may have been open for an hour and the last seat
 *     can only be sold once.
 */

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'canceled';

export interface Payment {
  id: string;
  user_id: string;
  amount_rial: number;
  months: number | null;
  gateway: string | null;
  ref_id: string | null;
  /**
   * The GATEWAY's own reference for the transaction (Zibal's `refNumber`) —
   * the «شماره پیگیری» a bank prints on its receipt, migration 0052. Distinct
   * from `ref_id`, which holds OUR trackId and is half of the index that makes
   * settling idempotent.
   */
  bank_ref: string | null;
  order_id: string | null;
  status: PaymentStatus;
  verified_at: Date | null;
  created_at: Date;
}

const PAYMENT_COLUMNS =
  'id, user_id, amount_rial, months, gateway, ref_id, bank_ref, order_id, status, verified_at, created_at';

/**
 * Our own reference for an attempt, and the only handle we have when
 * reconciling against Zibal's panel months later. Deliberately readable:
 * the plan, a slice of the account, and when it was opened.
 */
function mintOrderId(userId: string, months: number, now: Date): string {
  // Two random characters after the millisecond: a double-click opens two
  // purchases in the same instant, and without them the second one met the
  // unique index on order_id and answered 500 (a tester reproduced it,
  // 2026-12-04).
  const salt = randomBytes(2).toString('hex').slice(0, 2);
  return `sub${months}_${userId.slice(0, 8)}_${now.getTime().toString(36)}${salt}`;
}

export interface StartResult {
  ok: boolean;
  /** Where to send the customer's browser. Present only when ok. */
  redirectUrl: string | null;
  payment: Payment | null;
  error: 'capacity' | 'gateway' | 'unknown_plan' | 'referral' | null;
  message: string;
}

/**
 * Open a payment for `months` of premium and return where to send the customer.
 *
 * The `payments` row is written BEFORE the gateway is called, and that ordering
 * is deliberate: it means an attempt exists in our ledger even if the gateway
 * call then times out, so a customer who was charged by a request we never saw
 * the answer to is still findable. The cost is a pending row that consumes
 * capacity, which is why a failed request marks it 'failed' immediately rather
 * than leaving it to age.
 */
export async function startPayment(params: {
  userId: string;
  months: number;
  mobile?: string;
  referralCode?: string;
  now?: Date;
}): Promise<StartResult> {
  const now = params.now ?? new Date();

  // Re-checked here, at the moment of purchase — not when the page rendered.
  const fit = await canSellPlan(params.months, now);
  if (!fit.ok) {
    return {
      ok: false,
      redirectUrl: null,
      payment: null,
      error: fit.blocked_by === 'unknown_plan' ? 'unknown_plan' : 'capacity',
      message: fit.blocked_by === 'unknown_plan'
        ? 'این طرح موجود نیست.'
        : capacityMessage(fit.capacity),
    };
  }

  // کد معرف: written HERE, deliberately outside the credit engine's own
  // try/catch below — an invalid code is a mistake in the CUSTOMER's request
  // (400, not a silent full-price sale), unlike a credit-engine failure,
  // which must never be allowed to take the shop down. Written before
  // availableCredits() so the referred side's own discount (services/
  // discount-credits.ts's referralCredits(), a whole credit on this first
  // purchase) is visible to the very purchase that just claimed it.
  if (params.referralCode) {
    const claim = await claimReferral(params.userId, params.referralCode);
    if (!claim.ok) {
      return {
        ok: false, redirectUrl: null, payment: null, error: 'referral',
        message: claimRefusalMessage(claim.reason),
      };
    }
  }

  // Non-null: canSellPlan() above already refused every term without a price
  // ('unknown_plan'), so anything reaching this line is on the list.
  const listRial = planAmountRial(params.months)!;

  // «ستون»: a seat among the first fifty paying subscribers renews cheaper,
  // forever. The seat is read from prior PAID rows (services/pillar.ts), so a
  // first purchase is never discounted — the seat it would claim does not exist
  // until this very payment settles. Capacity above was checked at LIST price
  // on purpose: the conservative reading can only refuse a sale slightly early,
  // never push one past the ceiling.
  const seat = await pillarSeat(params.userId);

  // One-time discount credits (badge levels, granted campaigns, کد معرف): at
  // most one WHOLE credit outside the cap plus up to the cap from the box,
  // consumed by this purchase (a box credit possibly only in part — its
  // remainder waits), stacked ON TOP of the pillar percent. No ceiling on the
  // sum on purpose (founder, 2026-12-04); discountedRial() is what keeps the
  // amount above zero whatever the total. Guarded so the credit engine can
  // never take the shop down — a purchase that misses a discount is an
  // apology; a purchase that 500s is a lost sale.
  const orderId = mintOrderId(params.userId, params.months, now);
  const stamps = periodStamps(now);

  // The row and the credits it consumes move together: a redemption row is what
  // marks (part of) a credit spent (redeemedPercents joins on this payment's
  // status), so a discounted amount without its redemptions would let the same
  // credit price two purchases.
  //
  // ONE PURCHASE AT A TIME PER ACCOUNT. The credits are read and their
  // redemptions written under a per-user advisory lock held to the end of the
  // transaction. Without it two purchases opened in the same instant both read
  // the box before either had written, and each took the same credit — a
  // verifier reproduced a 10% credit pricing two payments (2026-12-04). That
  // was tolerable while every credit sat under the cap; a whole credit (a
  // platinum's 50%) sits outside it, so the same race would have halved two
  // purchases. The second caller now waits, then reads a box the first has
  // already drawn from.
  //
  // The ledger is read on THIS client (so the lock holder never waits on the
  // pool for a second connection) and inside a savepoint: a failing read rolls
  // back to it and the shop sells at list price, instead of aborting the
  // transaction that opens the payment. The badge facts are derived before
  // the transaction — they do not depend on the race and cost ten queries.
  let credits: DiscountCredit[] = [];
  let amountRial = listRial;
  let facts: AchievementFacts | undefined;
  try {
    facts = await computeAchievementFacts(
      params.userId,
      (await one<{ longest_streak: number }>(
        'select longest_streak from profiles where id = $1', [params.userId],
      ))?.longest_streak ?? 0,
    );
  } catch {
    facts = undefined;
  }
  const payment = (await withTransaction(async (client) => {
    await client.query('select pg_advisory_xact_lock(hashtext($1))', [`discount-box:${params.userId}`]);
    credits = [];
    if (facts) {
      await client.query('savepoint discount_box');
      try {
        const ledger = await creditLedger(params.userId, { facts, now, client });
        credits = pickCredits(ledger.filter((c) => c.percent > 0));
        await client.query('release savepoint discount_box');
      } catch {
        await client.query('rollback to savepoint discount_box');
        credits = [];
      }
    }
    const totalPercent = (isPillarSeat(seat) ? PILLAR_DISCOUNT_PERCENT : 0) + creditPercent(credits);
    amountRial = totalPercent > 0 ? discountedRial(listRial, totalPercent) : listRial;
    const row = (await one<Payment>(
      `insert into payments
         (user_id, amount_rial, months, gateway, order_id, status, period_jalali, period_gregorian)
       values ($1, $2, $3, 'zibal', $4, 'pending', $5, $6)
       returning ${PAYMENT_COLUMNS}`,
      [params.userId, amountRial, params.months, orderId, stamps.period_jalali, stamps.period_gregorian],
      client,
    ))!;
    await recordRedemptions(client, params.userId, row.id, credits);
    return row;
  }))!;

  const req = await zibalRequest({
    amountRial,
    orderId,
    description: `اشتراک ${params.months} ماهه دنت‌کست پلاس`,
    mobile: params.mobile,
  });

  if (!req.ok || !req.trackId || !req.redirectUrl) {
    // Close the attempt now. A pending row that never reached the gateway still
    // counts against the monthly ceiling, and leaving it would slowly sell our
    // own capacity to nobody.
    await query(
      "update payments set status = 'failed', updated_at = now() where id = $1",
      [payment.id],
    );
    return {
      ok: false, redirectUrl: null, payment: null, error: 'gateway',
      message: req.message || 'ارتباط با درگاه پرداخت برقرار نشد.',
    };
  }

  const withTrack = (await one<Payment>(
    `update payments set ref_id = $2, updated_at = now() where id = $1 returning ${PAYMENT_COLUMNS}`,
    [payment.id, req.trackId],
  ))!;

  return { ok: true, redirectUrl: req.redirectUrl, payment: withTrack, error: null, message: '' };
}

export type SettleOutcome =
  | 'activated'        // verified, priced correctly, subscription extended
  | 'already_settled'  // this payment had already been activated; nothing to do
  | 'unpaid'           // the gateway says no money moved
  | 'amount_mismatch'  // paid, but not what we asked for — settles nothing
  | 'unknown_payment'  // no row of ours matches this trackId
  | 'gateway_error';   // we could not get an answer at all

export interface SettleResult {
  outcome: SettleOutcome;
  payment: Payment | null;
  subscription: Subscription | null;
  message: string;
  /** Set when a human needs to look at this one. */
  needsReview: boolean;
}

export async function getPaymentByTrackId(
  trackId: string,
  client: Queryable = pool,
): Promise<Payment | null> {
  return one<Payment>(
    `select ${PAYMENT_COLUMNS} from payments where gateway = 'zibal' and ref_id = $1`,
    [trackId],
    client,
  );
}

/**
 * Settle a payment: ask the gateway what really happened and, if it is real and
 * correctly priced, extend the subscription.
 *
 * Safe to call more than once with the same trackId — which it will be, because
 * the customer can refresh the page they land on.
 */
/**
 * A closed (canceled/failed) row is about to be asked about again. Its
 * redemptions stopped counting when it closed, so the credits may have priced
 * another purchase since. Under the same per-user lock startPayment prices
 * under: if every credit this row took is still there, the row goes back to
 * 'pending' (which holds them again) and settling may proceed; if any is
 * gone, the answer is false and the row stays closed.
 *
 * A credit that no longer exists at all (an expired grant, say) is not a
 * double spend and does not block. A failing read does not block either:
 * refusing a real payment needs a positive finding.
 */
async function reclaimCredits(payment: Payment): Promise<boolean> {
  try {
    const taken = await redemptionsForPayment(payment.id);
    if (!taken.length) return true;
    const facts = await computeAchievementFacts(
      payment.user_id,
      (await one<{ longest_streak: number }>(
        'select longest_streak from profiles where id = $1', [payment.user_id],
      ))?.longest_streak ?? 0,
    );
    return await withTransaction(async (client) => {
      await client.query('select pg_advisory_xact_lock(hashtext($1))', [`discount-box:${payment.user_id}`]);
      const ledger = await creditLedger(payment.user_id, { facts, client });
      const want = new Map<string, number>();
      for (const r of taken) {
        const key = /^(grant:[^:]+):p\d+$/.exec(r.source)?.[1] ?? r.source;
        want.set(key, (want.get(key) ?? 0) + r.percent);
      }
      for (const [source, percent] of want) {
        const c = ledger.find((x) => x.source === source);
        if (c && percent > c.percent) return false;
      }
      await client.query(
        "update payments set status = 'pending', updated_at = now() where id = $1 and status in ('canceled', 'failed')",
        [payment.id],
      );
      return true;
    });
  } catch {
    return true;
  }
}

export async function settlePayment(trackId: string, now: Date = new Date()): Promise<SettleResult> {
  const existing = await getPaymentByTrackId(trackId);

  // A trackId with no row of ours is either a typo or someone probing the
  // endpoint. Either way there is nothing here to settle, and no amount of
  // gateway conversation would change that — so we do not even ask.
  if (!existing) {
    return {
      outcome: 'unknown_payment', payment: null, subscription: null, needsReview: false,
      message: 'این پرداخت در سوابق ما نیست.',
    };
  }

  // Already done. Return the same answer as the first time, without a second
  // activation and without another call to the gateway.
  if (existing.status === 'paid') {
    return {
      outcome: 'already_settled', payment: existing, subscription: null, needsReview: false,
      message: 'این پرداخت قبلاً تأیید شده و اشتراک شما فعال است.',
    };
  }

  // A row that is no longer pending released its credits when it was closed.
  // If they were spent again since, this row's locked price is no longer
  // owed: refuse BEFORE verifying, so the gateway never confirms the charge.
  if (existing.status !== 'pending' && !(await reclaimCredits(existing))) {
    return {
      outcome: 'amount_mismatch', payment: existing, subscription: null, needsReview: true,
      message: 'این سفارش دیگر معتبر نیست، چون تخفیفش در خرید دیگری مصرف شده است. اگر مبلغی کسر شده باشد، پیگیری و برگردانده می‌شود.',
    };
  }

  const v = await zibalVerify(trackId);

  // Neither a confirmed payment nor a confirmed non-payment: we simply could not
  // reach the gateway. Leave the row pending — marking it failed would tell a
  // customer who did pay that they did not.
  if (!v.ok && !v.alreadyVerified && v.result === null) {
    return {
      outcome: 'gateway_error', payment: existing, subscription: null, needsReview: true,
      message: 'پاسخ درگاه دریافت نشد. اگر مبلغ از حساب شما کسر شده، تا دقایقی دیگر بررسی می‌شود.',
    };
  }

  if (!v.ok && !v.alreadyVerified) {
    await query(
      "update payments set status = 'failed', updated_at = now() where id = $1",
      [existing.id],
    );
    return {
      outcome: 'unpaid', payment: existing, subscription: null, needsReview: false,
      message: v.statusText ?? v.message,
    };
  }

  // Zibal says this was verified before, while our row still says pending. The
  // money is real: the trackId is one WE minted, it is bound to this row by a
  // unique index, and the amount was fixed before the customer ever left. The
  // realistic cause is that we verified successfully and then failed to record
  // it. Refusing here would leave a paying customer with nothing, so we settle
  // it — and flag it, because the alternative explanation deserves human eyes.
  const reconciled = v.alreadyVerified && !v.ok;

  // What was actually paid, against what we asked for. When the gateway does not
  // repeat the amount (as on a 201), our own recorded figure stands — it is the
  // number the gateway itself charged against this trackId.
  if (v.amountRial !== null && v.amountRial !== existing.amount_rial) {
    await query(
      "update payments set status = 'failed', updated_at = now() where id = $1",
      [existing.id],
    );
    return {
      outcome: 'amount_mismatch', payment: existing, subscription: null, needsReview: true,
      message: 'مبلغ پرداخت‌شده با مبلغ سفارش هم‌خوانی ندارد. پیگیری می‌شود.',
    };
  }

  const months = existing.months ?? 0;
  if (months < 1) {
    return {
      outcome: 'amount_mismatch', payment: existing, subscription: null, needsReview: true,
      message: 'مدت اشتراک این سفارش ثبت نشده است. پیگیری می‌شود.',
    };
  }

  // For the audit trail only, never for the amount: a «ستون» renewal's row
  // deliberately reads below the list price, and the seat number recorded here
  // is what squares our ledger against Zibal's panel without re-deriving it.
  // Read BEFORE this payment flips to 'paid', the same vantage point
  // startPayment priced from.
  const seat = await pillarSeat(existing.user_id);

  // Same audit-only role for the one-time credits this payment consumed: the
  // redemption rows explain why amount_rial sits below the list price, and the
  // meta is what lets a human square that without re-deriving anything.
  const credits = await redemptionsForPayment(existing.id).catch(() => []);

  // The activation and the ledger move together or not at all: a subscription
  // extended against a row still reading 'pending' would be extended again by
  // the next refresh.
  const subscription = await withTransaction(async (client) => {
    const claimed = await one<{ id: string }>(
      `update payments
          set status = 'paid', verified_at = $2, bank_ref = coalesce($3, bank_ref),
              updated_at = now()
        where id = $1 and status <> 'paid'
        returning id`,
      [existing.id, now.toISOString(), v.refNumber],
      client,
    );
    // Lost the race to a concurrent callback; that one is doing the activation.
    if (!claimed) return null;
    return activateMonths(existing.user_id, months, {
      source: 'payment',
      now,
      meta: {
        payment_id: existing.id,
        order_id: existing.order_id,
        track_id: trackId,
        ref_number: v.refNumber,
        amount_rial: existing.amount_rial,
        sandbox: isSandbox(),
        ...(isPillarSeat(seat) ? { pillar_seat: seat } : {}),
        ...(credits.length ? {
          discount_credit_percent: credits.reduce((s, c) => s + c.percent, 0),
          discount_credit_sources: credits.map((c) => c.source),
        } : {}),
        ...(reconciled ? { reconciled_from_already_verified: true } : {}),
      },
    });
  });

  if (!subscription) {
    return {
      outcome: 'already_settled', payment: existing, subscription: null, needsReview: false,
      message: 'این پرداخت قبلاً تأیید شده و اشتراک شما فعال است.',
    };
  }

  // Capacity only ever moves on a completed sale, so this is the moment the
  // ceiling can be crossed. Fire-and-forget on purpose: the money is already
  // taken and the subscription already granted — a notification that fails must
  // not turn a successful purchase into an error.
  void checkCapacityAlert(now).catch(() => { /* alerting never breaks a sale */ });

  // «ستون», the moment it can be minted: `seat` was read BEFORE this payment
  // flipped to 'paid', so null means this settle was the account's first —
  // the only instant a seat can appear. The welcome re-derives the seat from
  // the moved ledger and says nothing if the last one was already gone; a
  // renewal reads a non-null seat here and never enters at all.
  if (seat === null) schedulePillarWelcome(existing.user_id, now);

  // کد معرف: the same `seat === null` vantage point also marks the ONLY
  // instant a referral bonus can be earned, since claimReferral() only ever
  // lets an account claim a code before its first paid payment (decision
  // 2.5) — a renewal never re-enters this either. Self-contained: it no-ops
  // quietly if this account was never referred.
  if (seat === null) scheduleReferralNotify(existing.user_id, now);

  // The receipt the buyer keeps. The result page already tells them, but it
  // lives in one browser tab: close it, pay from a phone that is not the one
  // they read on, and the purchase left no trace they can find — a walk
  // through this flow (1405/06/05) found an ordinary buyer's اطلاعیه empty
  // right after a successful payment. Fire-and-forget, after the money and the
  // subscription are both settled: a notification that fails must never turn a
  // completed sale into an error.
  void notifyPaid(existing, v.refNumber, months)
    .catch(() => { /* a receipt that cannot be delivered is not a failed sale */ });

  return {
    outcome: 'activated',
    payment: { ...existing, status: 'paid' },
    subscription,
    needsReview: reconciled,
    message: 'پرداخت با موفقیت انجام شد و اشتراک شما فعال است.',
  };
}

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const faNum = (n: number): string => n.toLocaleString('en-US')
  .replace(/\d/g, (d) => FA_DIGITS[Number(d)])
  .replace(/,/g, '٬');
const TERM_FA: Record<number, string> = {
  1: 'یک‌ماهه', 3: 'سه‌ماهه', 6: 'شش‌ماهه', 12: 'دوازده‌ماهه',
};

/**
 * The buyer's own copy of the receipt, in اطلاعیه (and wherever they have a
 * channel linked).
 *
 * It carries the bank's reference number when the gateway gave one, because
 * that is the number a person quotes to their own bank — and the page that
 * prints it is a tab they may already have closed.
 */
async function notifyPaid(
  payment: Payment,
  bankRef: string | null,
  months: number,
): Promise<void> {
  const term = TERM_FA[months] || `${faNum(months)} ماهه`;
  const parts = [
    `اشتراک ${term}‌ی شما فعال شد.`,
    `مبلغ ${faNum(Math.round(payment.amount_rial / 10))} تومان.`,
    bankRef ? `شماره پیگیری بانک: ${bankRef}` : null,
  ].filter(Boolean);
  await sendCapped(payment.user_id, {
    title: 'پرداخت شما ثبت شد',
    body: parts.join(' '),
    url: payment.order_id
      ? `/plus/pay-result.html?order=${encodeURIComponent(payment.order_id)}`
      : '/plus/',
    tag: `payment_${payment.id}`,
  }, 'payment_result');
}

/** Where the customer's browser is sent once we know the answer. */
export function resultUrl(params: {
  outcome: SettleOutcome | 'canceled';
  months?: number | null;
  orderId?: string | null;
}): string {
  const u = new URL(config.payments.resultUrl);
  u.searchParams.set('status', params.outcome);
  if (params.months) u.searchParams.set('months', String(params.months));
  if (params.orderId) u.searchParams.set('order', params.orderId);
  return u.toString();
}
