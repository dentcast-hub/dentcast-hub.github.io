import type { FastifyInstance } from 'fastify';
import { config } from '../config.js';
import { requireAuth, loadUser } from '../middleware/auth.js';
import { startPayment, settlePayment, getPaymentByTrackId, resultUrl } from '../services/payment.js';
import { getCapacity, planAmountRial } from '../services/payment-capacity.js';
import {
  pillarSeat, isPillarSeat, PILLAR_DISCOUNT_PERCENT,
} from '../services/pillar.js';
import {
  availableCredits, planPurchase, describePlan, creditPercent, discountedRial, CREDIT_CAP_PERCENT,
  type DiscountCredit,
} from '../services/discount-credits.js';
import { readCallback } from '../services/zibal.js';
import {
  startRedemption, latestRedemption, cancelRedemption,
  giftInstructions, bankTransferInstructions,
} from '../services/gift-redemption.js';
import {
  checkClaim, claimReferral, claimRefusalMessage, normalizeCode, REFERRED_DISCOUNT_PERCENT,
} from '../services/referrals.js';
import { query } from '../db.js';

/**
 * The payment surface. Three routes, and the split between them is the point:
 *
 *   GET  /pay/plans     public   — what may be bought right now, and for how much
 *   POST /pay/start     session  — open a payment, get somewhere to send the browser
 *   GET  /pay/callback  PUBLIC   — where Zibal returns the customer
 *
 * /pay/callback carries no session and must not need one. The customer comes
 * back through a bank's redirect chain, and on a phone that can easily mean a
 * different browser context than the one they left from; refusing to settle a
 * real payment because a cookie went missing would be the worst possible reason
 * to fail. It is safe to leave open because it grants nothing on its own —
 * every claim in its query string is discarded and the answer is fetched from
 * the gateway over our own connection (services/payment.ts).
 */
export async function payRoutes(app: FastifyInstance): Promise<void> {
  // --- GET /pay/plans --------------------------------------------------------
  // Public: the pricing page is readable without an account, because asking
  // someone to sign up before they can see the price is how you lose them.
  // Reports availability per plan, so the page can grey out what no longer fits
  // under this month's ceiling instead of failing at the last step.
  app.get('/pay/plans', {
    schema: {
      querystring: {
        type: 'object',
        properties: { ref: { type: 'string', maxLength: 24 } },
      },
    },
  }, async (request, reply) => {
    const capacity = await getCapacity();

    // Personalisation, not gating: the page stays public and the list is the
    // same for everyone — but the browser sends its session cookie anyway
    // (api.js always does), so when a «ستون» seat-holder is looking, quote the
    // price they will actually be charged rather than a figure /pay/start
    // would then undercut. Failure here falls back to the public answer: the
    // one thing this must never do is take the price list down.
    const user = await loadUser(request).catch(() => null);
    const seat = user ? await pillarSeat(user.id).catch(() => null) : null;
    const pillar = isPillarSeat(seat);
    // The one-time credits this person could spend on a purchase opened right
    // now — the same pick /pay/start will make, so the page never quotes a
    // figure the till would then change. Guarded like the seat lookup: the one
    // thing this route must never do is take the price list down.
    const available: DiscountCredit[] = user
      ? await availableCredits(user.id).catch(() => [])
      : [];

    // کد معرف preview: PREVIEW only — nothing is written (checkClaim(), never
    // claimReferral()) — and only for a SIGNED-IN request (decision 2.15: a
    // guest is ignored rather than checked, so this route can never be used
    // to enumerate the code space by an anonymous script). A valid code joins
    // the pick as the whole credit claimReferral() would write — checkClaim()
    // only passes an account with no paid purchase, which is exactly when the
    // referred side is whole — so it competes for the one whole slot and falls
    // into the box when it loses, the same as at POST /pay/start.
    const refParam = (request.query as { ref?: string }).ref;
    let referral:
      | { code: string; percent: number; applied_percent: number; whole: boolean }
      | { code: string; error: string }
      | null = null;
    let preview: DiscountCredit | null = null;
    let previewCode = '';
    if (user && refParam) {
      const claim = await checkClaim(user.id, refParam).catch(() => null);
      if (claim?.ok) {
        previewCode = claim.code;
        preview = {
          source: 'referral:preview', percent: REFERRED_DISCOUNT_PERCENT,
          label_fa: 'تخفیف معرفی', kind: 'referral', outside_cap: true,
        };
      } else if (claim) {
        referral = { code: normalizeCode(refParam), error: claim.reason };
      }
    }

    const plan = planPurchase(preview ? [...available, preview] : available);
    const picked = plan.whole ? [plan.whole, ...plan.box] : plan.box;
    const fromPreview = picked.filter((c) => c.source === preview?.source);
    // The account's OWN credits, without the previewed code — what the
    // pre-box `onetime_discount.percent` always meant (the code is reported in
    // `referral`, never folded into the badge notice).
    const own = picked.filter((c) => !fromPreview.includes(c));
    const creditPct = creditPercent(picked);
    if (preview) {
      referral = {
        code: previewCode,
        // The code's value — kept under its old name, because the pricing page
        // sends the code to /pay/start only while this is truthy.
        percent: REFERRED_DISCOUNT_PERCENT,
        // What the code actually takes off THIS purchase: all of it when it is
        // the purchase's whole credit, else the part the box gives it (the rest
        // waits for a later purchase).
        applied_percent: creditPercent(fromPreview),
        whole: fromPreview.some((c) => c.outside_cap),
      };
    }

    const totalPct = (pillar ? PILLAR_DISCOUNT_PERCENT : 0) + creditPct;
    const plans = totalPct > 0
      ? capacity.plans.map((p) => ({
        ...p,
        // `amount_rial` stays "what this person pays" under its old name, so a
        // browser holding a cached pricing-page.js still shows the right total;
        // the list figure rides beside it for the strikethrough.
        amount_rial: discountedRial(p.amount_rial, totalPct),
        list_amount_rial: p.amount_rial,
      }))
      : capacity.plans;
    const fromMonthly = totalPct > 0 && plans.length
      ? Math.min(...plans.map((p) => p.amount_rial / p.months))
      : config.payments.fromMonthlyRial;

    return reply.send({
      // Whether a purchase can actually be completed today. The prices below are
      // real and worth showing either way — someone deciding whether DentCast is
      // worth paying for is served by the number even on a day we cannot take it.
      enabled: config.payments.enabled,
      // The out-of-country route. Advertised separately from `enabled` because
      // the two are independent rails: the Iranian gateway being dark says
      // nothing about whether somebody abroad can send a gift card, and this one
      // has no .ir constraint at all — it works on the .org mirror, where most
      // of the people it is for actually are.
      gift_card: config.giftCard.enabled ? giftInstructions() : null,
      // The SHABA-transfer route — a second manual rail, independent of the
      // gateway and the monthly ceiling for the same reason the gift-card rail
      // is (see services/gift-redemption.ts). `null` when switched off, same
      // convention as `gift_card`.
      bank_transfer: config.bankTransfer.enabled ? bankTransferInstructions() : null,
      // The cheapest per-month rate on the list, for the «از ماهی …» line. The
      // ladder bends (a longer term is cheaper per month), so this is a FLOOR,
      // not a rate anything is priced from — every real price is in `plans`.
      from_monthly_rial: fromMonthly,
      // Same number under its old name, for a browser still holding the copy of
      // pricing-page.js that reads `monthly_rial`. Removable once that cache is
      // certainly gone.
      monthly_rial: fromMonthly,
      plans,
      // Present only for a seat-holder, so the page can say WHY its prices
      // differ from the ones a colleague's screen shows.
      pillar_discount: pillar ? { percent: PILLAR_DISCOUNT_PERCENT } : null,
      // Same job for the one-time credits: how much of the personalised price
      // is credits this purchase will CONSUME, so the page can say so before
      // the pay button rather than after. Null when the account has nothing
      // of its own to spend (a previewed code alone is `referral`'s business).
      //
      //   percent                — the account's own credits this purchase
      //                            takes (whole + box), the previewed کد معرف
      //                            NOT included (it is reported in `referral`);
      //   cap_percent            — CREDIT_CAP_PERCENT, the box's per-purchase cap;
      //   first_purchase_percent — of `percent`, the part OUTSIDE the cap: the
      //                            purchase's whole credit when it is one of the
      //                            account's own (certificate, platinum badge,
      //                            a referral claimed earlier); 0 otherwise.
      //
      // and, for a page that shows the box (same meanings as the
      // GET /achievements `discount` block, which documents them in full —
      // here they describe THIS purchase, previewed code included):
      //   box_percent, box_next_percent, whole_next, whole_waiting.
      onetime_discount: creditPercent(own) > 0
        ? {
          percent: creditPercent(own),
          cap_percent: CREDIT_CAP_PERCENT,
          first_purchase_percent: creditPercent(own.filter((c) => c.outside_cap)),
          ...describePlan(plan),
        }
        : null,
      // The کد معرف preview — echoed back so the pricing page can pre-fill and
      // confirm the code from a `?ref=` link, without this route ever writing
      // anything (see the comment above where it is computed).
      referral,
      any_plan_available: capacity.any_plan_available,
      // Deliberately NOT the remaining rial figure: how close we are to a
      // regulatory ceiling is our business, and "3 seats left" is a pressure
      // tactic rather than information.
      sold_out: !capacity.any_plan_available,
    });
  });

  // --- POST /pay/start -------------------------------------------------------
  app.post('/pay/start', {
    preHandler: requireAuth,
    schema: {
      body: {
        type: 'object',
        required: ['months'],
        properties: {
          months: { type: 'integer', minimum: 1, maximum: 60 },
          referral_code: { type: 'string', maxLength: 24 },
          student: { type: 'boolean' },
        },
      },
    },
  }, async (request, reply) => {
    const { months, referral_code: referralCode } = request.body as {
      months: number; referral_code?: string;
    };
    const user = request.user!;

    // Checked here as well as on the pricing page: the page is static and
    // cacheable, so a browser holding yesterday's copy would otherwise post
    // straight past a switch that is off.
    if (!config.payments.enabled) {
      return reply.code(503).send({
        error: 'payments_disabled',
        message: 'درگاه پرداخت هنوز فعال نیست.',
      });
    }

    const result = await startPayment({
      userId: user.id,
      months,
      // Zibal shows the customer's own number on the payment page and can bind
      // the card check to it. Ours is verified at signup, so it costs nothing.
      mobile: user.phone,
      referralCode,
    });

    if (!result.ok) {
      // 409, not 400: nothing is wrong with the request — it is the shop that
      // cannot serve it at this moment, and the client should say so rather
      // than ask the customer to correct something. A bad referral code IS a
      // mistake in the request, though (a typo, an expired first-purchase
      // window), so it stays with unknown_plan on the 400 side.
      const status = result.error === 'unknown_plan' || result.error === 'referral' ? 400 : 409;
      return reply.code(status).send({
        error: result.error, message: result.message,
      });
    }

    return reply.send({
      ok: true,
      redirect_url: result.redirectUrl,
      order_id: result.payment!.order_id,
      amount_rial: result.payment!.amount_rial,
      months,
    });
  });

  // --- GET /pay/callback -----------------------------------------------------
  // Zibal sends the customer back here. Every parameter below is untrusted:
  // `success=1` is a thing anyone can type into a URL bar. The only one used for
  // anything is trackId, and only to look up a payment WE created — the verdict
  // itself comes from settlePayment()'s server-to-server verify.
  app.get('/pay/callback', async (request, reply) => {
    const cb = readCallback(request.query as Record<string, unknown>);

    if (!cb.trackId) {
      return reply.redirect(resultUrl({ outcome: 'unknown_payment' }), 302);
    }

    // The customer pressed cancel at the bank. Still verified rather than taken
    // at its word — a cancelled-looking callback on a payment that actually
    // went through would otherwise strand the money.
    const result = await settlePayment(cb.trackId);

    if (result.needsReview) {
      // eslint-disable-next-line no-console
      console.error(
        `[pay] NEEDS REVIEW trackId=${cb.trackId} outcome=${result.outcome} `
        + `order=${result.payment?.order_id ?? '-'} user=${result.payment?.user_id ?? '-'}`,
      );
    }

    return reply.redirect(resultUrl({
      outcome: result.outcome,
      months: result.payment?.months,
      orderId: result.payment?.order_id,
    }), 302);
  });

  // --- GET /pay/status -------------------------------------------------------
  // What the result page asks once it loads, so the page itself never has to
  // trust its own query string either. Session-scoped: a payment is only ever
  // described to the account that made it.
  app.get('/pay/status', {
    preHandler: requireAuth,
    schema: {
      querystring: { type: 'object', properties: { order: { type: 'string' } } },
    },
  }, async (request, reply) => {
    const { order } = request.query as { order?: string };
    const user = request.user!;

    // `bank_ref` is the gateway's own reference (migration 0052) — the number a
    // person quotes to their own bank, so the receipt can finally print it.
    type StatusRow = {
      order_id: string; status: string; months: number | null;
      amount_rial: number; bank_ref: string | null; created_at: Date;
    };
    const COLS = 'order_id, status, months, amount_rial, bank_ref, created_at';
    const row = order
      ? (await query<StatusRow>(
        `select ${COLS} from payments where order_id = $1 and user_id = $2`,
        [order, user.id],
      )).rows[0]
      : (await query<StatusRow>(
        `select ${COLS} from payments where user_id = $1 order by created_at desc limit 1`,
        [user.id],
      )).rows[0];

    if (!row) return reply.code(404).send({ error: 'no_payment' });
    return reply.send({ ok: true, payment: row });
  });

  // --- gift cards ------------------------------------------------------------
  // For anyone outside Iran, where no gateway on either side can reach the
  // other. Submitting puts a code in a queue a human answers; nothing is
  // granted until they do.
  // POST /pay/gift — open a claim and hand back the reference tag.
  //
  // Takes no code, on purpose. A gift-card code is a bearer instrument, so the
  // flow is arranged so it goes from the shop to the founder's inbox without
  // ever passing through this API. What comes back is the tag the buyer writes
  // into the gift message, which is what matches the arriving card to them.
  app.post('/pay/gift', { preHandler: requireAuth }, async (request, reply) => {
    const r = await startRedemption(request.user!.id);

    if (r.outcome === 'disabled') {
      return reply.code(503).send({ error: r.outcome, message: r.message });
    }
    // 'already_pending' is not an error to show as one: they have a reference,
    // and the useful thing is to hand them the same one again rather than tell
    // them off for coming back.
    return reply.send({
      ...giftInstructions(),
      ok: true,
      reference: r.redemption!.reference,
      months: r.redemption!.months,
      reused: r.outcome === 'already_pending',
    });
  });

  // Where the submitter checks back. Their own only.
  app.get('/pay/gift', { preHandler: requireAuth }, async (request, reply) => {
    const row = await latestRedemption(request.user!.id);
    return reply.send({
      ...giftInstructions(),
      ok: true,
      redemption: row && {
        reference: row.reference,
        status: row.status, months: row.months, kind: row.kind,
        // The reason for a rejection travels back to the buyer; an internal
        // approval note does not.
        note: row.status === 'rejected' ? row.note : null,
        created_at: row.created_at, reviewed_at: row.reviewed_at,
      },
    });
  });

  // --- bank transfer (واریز به شبا) -------------------------------------------
  // The second manual rail, same shape as the gift-card pair above. No gateway,
  // no monthly ceiling — a human matches the transfer's «بابت» code to this
  // claim and approves from /admin.
  //
  // POST /pay/bank-transfer { months } — open a claim, hand back the reference.
  // The AMOUNT is computed here, from PLAN_PRICES_RIAL, and never taken from
  // the client — a student's discounted price is written onto the row by the
  // founder afterwards (routes/admin.ts), never posted by the browser.
  app.post('/pay/bank-transfer', {
    preHandler: requireAuth,
    schema: {
      body: {
        type: 'object', required: ['months'],
        properties: {
          months: { type: 'integer', minimum: 1, maximum: 60 },
          referral_code: { type: 'string', maxLength: 24 },
        },
      },
    },
  }, async (request, reply) => {
    const { months, referral_code: referralCode, student } = request.body as {
      months: number; referral_code?: string; student?: boolean;
    };
    const listRial = planAmountRial(months);
    if (listRial === null) {
      return reply.code(400).send({ error: 'unknown_plan', message: 'این مدت اشتراک تعریف نشده است.' });
    }

    // The student rate lives on ONE term (config.bankTransfer.studentMonths).
    // Refused rather than ignored: quietly opening a full-price claim for
    // somebody who just said they are a student is how they end up
    // transferring the wrong figure, which is the one mistake on this rail
    // that needs a refund to undo.
    if (student && months !== config.bankTransfer.studentMonths) {
      return reply.code(400).send({
        error: 'student_term',
        message: `تخفیف دانشجویی فقط روی اشتراک ${config.bankTransfer.studentMonths} ماهه است.`,
      });
    }

    // کد معرف on the manual rail (founder's call, 2026-08-13): the figure the
    // buyer is told to transfer must ALREADY be the discounted one — there is
    // no gateway here to apply a percentage later, and a buyer who transfers
    // the list price has simply overpaid.
    //
    // The referred percent applies WHOLE, the same shape it takes on a first
    // gateway purchase (services/discount-credits.ts: the referred side is a
    // whole credit while the account has never paid — and checkClaim() below
    // only passes such an account). It is held whole by the claim
    // (REFERRAL_HELD_BY_CLAIM_SQL), so it cannot also be spent at the gateway.
    //
    // Only the referral credit applies. Badge credits and «ستون» deliberately
    // stay out: on this rail the amount is what the founder announces and can
    // still overwrite by hand (support-payment-handoff decision 2.3), and
    // spending a one-time badge credit here would consume it with nothing in
    // discount_redemptions able to record that it was spent.
    //
    // Claimed BEFORE the amount is computed and outside any catch: an invalid
    // code is the customer's mistake, and telling them beats opening a claim
    // at full price that they then have to argue about.
    let referralId: string | null = null;
    let amountRial = listRial;
    if (referralCode) {
      const claim = await claimReferral(request.user!.id, referralCode);
      if (!claim.ok) {
        return reply.code(400).send({
          error: 'referral', reason: claim.reason, message: claimRefusalMessage(claim.reason),
        });
      }
      referralId = claim.referral.id;
      amountRial = discountedRial(listRial, claim.referral.referred_percent);
    }

    const r = await startRedemption(request.user!.id, 'bank_transfer', {
      months, amountRial, referralId, studentRequest: student === true,
    });

    if (r.outcome === 'disabled') {
      return reply.code(503).send({ error: r.outcome, message: r.message });
    }
    return reply.send({
      ...bankTransferInstructions(),
      ok: true,
      reference: r.redemption!.reference,
      months: r.redemption!.months,
      amount_rial: r.redemption!.amount_rial,
      // The list figure rides beside the real one so the page can strike it
      // through — same shape /pay/plans uses. Only differs when a کد معرف
      // priced this claim, or when `reused` handed back an older claim that
      // one did.
      list_amount_rial: listRial,
      referral_applied: r.redemption!.referral_id !== null,
      // Null until a human settles the figure with them (migration 0050). A
      // reused claim can already carry one, so this is not always null even on
      // the call that opens a claim.
      amount_confirmed_at: r.redemption!.amount_confirmed_at,
      // A reused claim keeps whatever it was opened as: someone who ticked
      // «دانشجو هستم» yesterday must not be told to transfer today because
      // they came back without ticking it.
      student_request: r.redemption!.student_request,
      reused: r.outcome === 'already_pending',
    });
  });

  // DELETE /pay/bank-transfer { reference } — the buyer withdrawing their own
  // open claim.
  //
  // The way out of a claim that no longer matches what they want to buy. One
  // pending claim per rail is the rule (it is what stops a queue filling with
  // duplicates of the same person), so without this the rule was a trap:
  // choose a one-month plan, press the button to see what happens, and every
  // later attempt hands back that same one-month claim until the founder
  // rejects it by hand.
  app.delete('/pay/bank-transfer', {
    preHandler: requireAuth,
    schema: {
      body: {
        type: 'object', required: ['reference'],
        properties: { reference: { type: 'string', maxLength: 32 } },
      },
    },
  }, async (request, reply) => {
    const { reference } = request.body as { reference: string };
    const row = await cancelRedemption(request.user!.id, reference);
    if (!row) {
      return reply.code(404).send({
        error: 'not_pending', message: 'درخواستِ بازی با این کد پیگیری ندارید.',
      });
    }
    return reply.send({ ok: true, reference: row.reference });
  });

  // Where the submitter checks back. Their own only.
  app.get('/pay/bank-transfer', { preHandler: requireAuth }, async (request, reply) => {
    const row = await latestRedemption(request.user!.id, 'bank_transfer');
    return reply.send({
      ...bankTransferInstructions(),
      ok: true,
      redemption: row && {
        reference: row.reference,
        status: row.status, months: row.months, amount_rial: row.amount_rial,
        // THE field the pending view turns on: until it is set, the amount
        // above is only the list price and the page must keep saying so.
        amount_confirmed_at: row.amount_confirmed_at,
        student_request: row.student_request,
        referral_applied: row.referral_id !== null,
        note: row.status === 'rejected' ? row.note : null,
        created_at: row.created_at, reviewed_at: row.reviewed_at,
      },
    });
  });

  // Retained for symmetry with the callback: a payment can be settled by asking
  // again, which is what a customer who closed the tab mid-redirect needs.
  app.post('/pay/settle', {
    preHandler: requireAuth,
    schema: {
      body: { type: 'object', required: ['order'], properties: { order: { type: 'string' } } },
    },
  }, async (request, reply) => {
    const { order } = request.body as { order: string };
    const user = request.user!;

    const row = (await query<{ ref_id: string | null }>(
      "select ref_id from payments where order_id = $1 and user_id = $2 and status = 'pending'",
      [order, user.id],
    )).rows[0];
    if (!row?.ref_id) return reply.code(404).send({ error: 'no_pending_payment' });

    const result = await settlePayment(row.ref_id);
    return reply.send({
      ok: result.outcome === 'activated' || result.outcome === 'already_settled',
      outcome: result.outcome,
      message: result.message,
    });
  });
}

export { getPaymentByTrackId };
