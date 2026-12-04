/**
 * Provider-agnostic notification sender. Telegram/Bale are messenger channels
 * (also the OTP fallback); web push is the browser/PWA channel. SMS is reserved
 * for OTP only. In-site indicators are always present regardless of this channel.
 * Swapping or adding a provider is a change here plus one env var; business logic
 * (e.g. the new-article scheduler) never imports a concrete provider.
 */
export type NotificationKind =
  | 'reminder'
  | 'streak'
  | 'system'
  | 'article_premium'
  | 'article_free_digest'
  /** League promotion/demotion, fired when a week is finalized (premium). */
  | 'league'
  /** Leitner cards are due (premium — the review schedule itself is premium). */
  | 'review'
  /** Won a week of premium as the weekly league's top-tier prize. */
  | 'premium_prize'
  /**
   * A paid subscription is about to end, or ends today. UNCAPPED in
   * notify-policy.ts: this is the only notification the site sends with money
   * on the other side of it, and dropping it because the user already got a
   * streak nudge that morning costs a renewal — the daily cap exists to stop us
   * pestering people, not to ration the one message they actually need.
   */
  | 'subscription_expiry'
  /**
   * The subscription ENDED, and a few days have passed with no renewal.
   *
   * The one message this system never had. Two warnings go out before the last
   * day and then the site falls silent forever, on the reasoning written into
   * subscription-reminder.ts: a reminder about something the reader can no
   * longer prevent is nagging. That is right about the LAST DAY and wrong a few
   * days later — by then it is not a reminder at all, it is the offer made
   * again, and for the reader who simply forgot it is the only message that can
   * still work. Every warning before it was addressed to somebody who still had
   * a subscription; this is the first one addressed to somebody who does not.
   *
   * UNCAPPED in notify-policy.ts, on `pillar_seat`'s argument rather than
   * `subscription_expiry`'s: it is claimed once per expiry date, so it cannot
   * pester by construction, and the one day it would be dropped is a day the
   * reader was busy enough to make it worth sending.
   */
  | 'subscription_lapsed'
  /**
   * A badge or medal just lit up. IN-APP ONLY — written straight to the inbox by
   * services/achievement-sync.ts and never handed to a sender. A badge lights
   * while the reader is almost always already on the page, so a push would
   * arrive at the one moment it is pure noise, and it would spend a slot of a
   * budget that exists to protect a channel we do not get back once muted.
   */
  | 'achievement'
  /**
   * A «ستون» seat was just minted — this account's FIRST settled purchase put
   * it among the first paying subscribers (services/pillar.ts). Once per
   * lifetime by construction: a renewal reads an already-existing seat and
   * never sends this. The one badge whose moment happens OFF the site's calm
   * surfaces (the reader is returning from a bank redirect), which is why it
   * travels while 'achievement' deliberately does not — and it goes out with
   * inbox:false, because achievement-sync writes the badge's own اطلاعیه row
   * and the same news must never sit in the inbox twice.
   */
  | 'pillar_seat'
  /**
   * The founder answered a support ticket. UNCAPPED in notify-policy.ts for the
   * same reason as the renewal warning: this is the reply to a question the
   * reader themselves asked, and the daily cap exists to stop us pestering
   * people — not to drop the one message they are actually waiting for.
   */
  | 'support_reply'
  /**
   * Someone claimed this account's کد معرف and just completed their FIRST
   * settled purchase — the exact moment services/discount-credits.ts's
   * referralCredits() starts crediting the referrer's credit (services/referrals.ts
   * decision 2.4). Fired once per referred account, from the same `seat ===
   * null` vantage point services/pillar.ts already reads in settlePayment.
   * Deliberately CAPPED (unlike 'pillar_seat'): this is good news, not a
   * reply the reader is owed, so a busy day may drop it to اطلاعیه-only —
   * the row still lands either way.
   */
  | 'referral_bonus'
  /**
   * ارزیاب DES: the founder finished scoring a reader's submitted paper.
   * UNCAPPED in notify-policy.ts for the same reason as 'support_reply' — this
   * is the answer to something the reader asked and waited a day for, not a
   * nudge we chose to send, so a streak reminder arriving first must not be
   * why it never lands.
   */
  | 'des_result'
  /**
   * واریز به شبا: the founder settled the figure and the buyer may now
   * transfer. UNCAPPED in notify-policy.ts, and the argument is the renewal
   * warning's: the buyer asked what to send and is waiting to spend money, so
   * a streak nudge that arrived first must not be why they never hear back.
   * The one notification on the site that is a PRECONDITION for a payment
   * rather than a report of one — without it the buyer waits for a figure and
   * the founder waits for a deposit, which is exactly what happened.
   */
  | 'bank_amount'
  /**
   * A manual rail's claim was decided: the transfer/gift-card was accepted and
   * the subscription is live, or it was refused and here is why. UNCAPPED for
   * the renewal warning's reason — money on the other side, and the reader has
   * been waiting on a human since they paid.
   *
   * It exists because the gateway hands its buyer a result page and these
   * rails hand theirs NOTHING: the subscription simply started, silently,
   * whenever the founder got round to the queue. The pricing page has been
   * promising «بعد از دیدن واریز… در «اطلاعیه» خبرش را می‌گیرید» the whole
   * time, with nothing on the other end of the promise.
   */
  | 'payment_result'
  /**
   * چالش: the founder ruled on a queued attempt (services/challenge.ts). Same
   * reasoning as 'support_reply' and 'des_result' — the reader wrote an
   * answer, spent their one attempt on it, and is waiting on a human for the
   * verdict. UNCAPPED in notify-policy.ts for the same reason.
   */
  | 'challenge_ruled'
  /**
   * آزمون مسیر: the founder opened a pathway's exam to this reader early
   * (services/pathway-exams.ts assignExam). A door opened for one person,
   * by a person — UNCAPPED, so a streak nudge cannot be why they never
   * learn the exam they were waiting for is there.
   */
  | 'exam_assigned'
  /**
   * آزمون مسیر: an attempt was settled — passed (with the certificate code)
   * or not. The reader sat an exam and is waiting on the result; same
   * argument as 'challenge_ruled'. UNCAPPED.
   */
  | 'exam_result'
  /**
   * گزارش ماهانه: last month's report is ready (services/monthly-report.ts
   * runMonthlyReports). CAPPED — a report we chose to send, not a reply the
   * reader is owed; on a crowded morning the push is dropped and the row still
   * lands in اطلاعیه, which is the surface the report was built for anyway.
   * Once per reader per month by construction (the sweep dedups on this row).
   */
  | 'monthly_report'
  /**
   * A reader who cannot open a pathway page is told they are within a few
   * steps of its end, or have finished it (services/pathway-exams.ts
   * runReaderPathwayNotices). CAPPED — a notice we chose to send; it always
   * lands in اطلاعیه. Once per (reader, pathway, level), a high-water mark.
   */
  | 'pathway_progress';

/**
 * A message may be a plain string (messenger text) or a structured payload.
 * Web push needs a title/body and a click target (url); messenger providers
 * flatten it to text. Keeping both shapes lets one call site serve every channel.
 */
export interface NotificationMessage {
  title: string;
  body: string;
  /** Deep-link opened when the notification is clicked (web push). */
  url?: string;
  /** Collapse key so repeats of the same thing do not stack (web push). */
  tag?: string;
}

/** Flatten any message to messenger text (title + body). */
export function messageText(message: string | NotificationMessage): string {
  if (typeof message === 'string') return message;
  return message.body ? `${message.title}\n${message.body}` : message.title;
}

export interface NotificationSender {
  readonly name: string;
  /**
   * Deliver a message to a user through the active channel. Implementations look
   * up the user's channel handle (telegram_id, push subscriptions, ...) themselves
   * and no-op QUIETLY if the user has not linked/enabled that channel. A user with
   * no destination is an expected state, never an error.
   */
  send(userId: string, message: string | NotificationMessage, kind: NotificationKind): Promise<void>;
}
