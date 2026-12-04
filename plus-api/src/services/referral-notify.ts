import { one } from '../db.js';
import { sendCapped } from './notify-policy.js';
import { CREDIT_CAP_PERCENT } from './discount-credits.js';
import type { NotificationMessage } from '../providers/notifications/types.js';

/**
 * The referrer's «کسی با کد تو مشترک شد» notice — structurally a copy of
 * pillar-notify.ts (same inFlight-Set / drain shape for tests), but simpler:
 * there is no backfill here, so no "already told them" dedup is needed — the
 * caller only ever invokes this once, from the exact same `seat === null`
 * vantage point (services/payment.ts's settlePayment) that gates the «ستون»
 * welcome, because a referred account can only ever claim a code on its
 * FIRST purchase (services/referrals.ts decision 2.5) and settlePayment's own
 * `status <> 'paid'` guard makes that transition happen at most once.
 *
 * Deliberately CAPPED — not added to notify-policy.ts's UNCAPPED set. This is
 * good news for the referrer, not a reply they are owed, so the daily cap may
 * hold it to اطلاعیه-only on a busy day; the row still lands either way.
 */

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const faNum = (n: number) => String(n).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);

/**
 * The percent comes from the referral's own row (referrer_percent, stamped at
 * claim time — decision 2.3), never from the constant: a friend who claimed a
 * code before a re-tune earns the referrer what was promised THEN, and the
 * message must say that figure. The box sentence names the cap without
 * implying the credit is lost above it: whatever does not fit waits.
 */
function message(percent: number): NotificationMessage {
  return {
    title: 'کسی با کد تو مشترک شد',
    body: `یک نفر با کد معرفِ تو مشترک شد. ٪${faNum(percent)} اعتبار به صندوقچهٔ تخفیفت اضافه شد؛ `
      + `هر خرید تا ٪${faNum(CREDIT_CAP_PERCENT)} از صندوقچه برمی‌دارد و باقی‌اش برای خریدهای بعد می‌ماند.`,
    url: '/plus/profile.html#referral',
    tag: 'referral_bonus',
  };
}

/** In-flight sends, so a test's truncate cannot deadlock against one still holding rows. */
const inFlight = new Set<Promise<unknown>>();

/**
 * Fire-and-forget: if `referredUserId` was referred by someone, tell that
 * referrer. Self-contained — the caller does not need to know whether a
 * referral exists at all, only that this settle was this account's first.
 */
export function scheduleReferralNotify(referredUserId: string, now: Date = new Date()): void {
  const p = (async () => {
    const referral = await one<{ referrer_user_id: string; referrer_percent: number }>(
      'select referrer_user_id, referrer_percent from referrals where referred_user_id = $1',
      [referredUserId],
    );
    if (!referral) return;
    await sendCapped(referral.referrer_user_id, message(referral.referrer_percent), 'referral_bonus', now);
  })().catch(() => { /* a notification never breaks a sale */ });
  inFlight.add(p);
  void p.finally(() => inFlight.delete(p));
}

/** Wait for every scheduled notify to finish. For tests and clean shutdown. */
export async function drainReferralNotifies(): Promise<void> {
  while (inFlight.size) await Promise.all([...inFlight]);
}
