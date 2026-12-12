// /plus/pricing.html — the public price list, and the only place a subscription
// is bought.
//
// PUBLIC ON PURPOSE, and it renders the prices before it knows who is looking:
// asking someone to create an account before they can see what it costs is how
// you lose the person who was about to pay. Signing in only becomes necessary at
// the moment of purchase, which is the first moment it is actually needed.
//
// Three things can each make a plan unbuyable, and they are NOT the same thing:
//   - the gateway is not live yet (config flag) -> every plan is dark
//   - the month's regulatory ceiling has no room for THAT plan -> that one is dark
//   - the visitor is not signed in -> the button signs them in first
// Each says something different, because a customer who is told the wrong
// reason goes away for good.
import { el } from './util.js?v=270';
import { api, currentUser } from './api.js?v=270';
import { openLoginModal } from './login-modal.js?v=270';
import {
  paymentsNeedIrHost, paymentsIrUrl, PLAN_MONTHS, PLAN_PRICES_RIAL, FROM_MONTHLY_RIAL,
  GIFT_CARD, BANK_TRANSFER,
} from './config.js?v=270';
import { premiumBenefits } from './premium-benefits.js?v=270';
import { registerSW } from './pwa.js?v=270';
import { wirePageBack } from './page-back.js?v=270';

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const toFa = (s) => String(s).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);

/** Rial in, "۶٬۰۰۰٬۰۰۰" out — the site quotes toman, the API speaks rial. */
function toman(rial) {
  return toFa(Math.round(rial / 10).toLocaleString('en-US').replace(/,/g, '٬'));
}

const TERM = { 1: 'یک ماهه', 3: 'سه ماهه', 6: 'شش ماهه', 12: 'دوازده ماهه' };
const termName = (m) => TERM[m] || `${toFa(m)} ماهه`;

// Fixed on purpose (same address support-page.js uses) — the only inbox the
// Bale bot photo path does not silently swallow.
const SUPPORT_TELEGRAM_URL = 'https://t.me/dentcast_support';
const SUPPORT_TELEGRAM_ID = '@dentcast_support';

/**
 * The handle as a link whose TEXT is the address.
 *
 * A t.me link routinely fails to open for the audience this rail is for (no
 * app registered as the handler, or a redirect that does not survive
 * filtering), and on this page the cost of that is a buyer who cannot ask what
 * to transfer. Printing the handle rather than a word means a dead link still
 * leaves them something to type into Telegram's own search. Isolated for the
 * same reason the IBAN is: Latin inside an RTL line renders its «@» on the
 * wrong end otherwise.
 */
const telegramId = () => el('a', {
  class: 'dcp-tg-id', dir: 'ltr',
  href: SUPPORT_TELEGRAM_URL, target: '_blank', rel: 'noopener',
}, SUPPORT_TELEGRAM_ID);

/**
 * Which plan is highlighted: the longest one still buyable.
 *
 * Not a hardcoded "6", because the month's ceiling can take the six-month plan
 * away — and when it does, the highlight has to move rather than sit on a card
 * nobody can press.
 */
function pickFeatured(plans) {
  const buyable = plans.filter((p) => p.available);
  return buyable.length ? Math.max(...buyable.map((p) => p.months)) : null;
}

/** What one month costs inside a given plan, in rial. */
const monthlyRate = (plan) => plan.amount_rial / plan.months;

/**
 * The reference a discount is measured against: the per-month rate of the
 * SHORTEST term on offer. It is read off the list rather than fixed at "the
 * one-month plan" so the page keeps telling the truth if that plan is ever the
 * one the ceiling takes away.
 */
const baseRate = (plans) => (plans.length
  ? monthlyRate(plans.reduce((a, b) => (a.months <= b.months ? a : b)))
  : 0);

/** How much cheaper per month this plan is than the shortest, in whole percent. */
function savingPercent(plan, base) {
  if (!base) return 0;
  const off = Math.round((1 - monthlyRate(plan) / base) * 100);
  return off > 0 ? off : 0;
}

function planCard(plan, { featured, onPick, selected, base }) {
  const saving = savingPercent(plan, base);

  // The per-month rate, under the total. It is the number that makes the ladder
  // legible: three prices in isolation only say "bigger", and the reason to take
  // six months is that each of its months is the cheapest one we sell. Shown
  // only where it differs from the total, since «۱٬۲۰۰٬۰۰۰ / ماهی ۱٬۲۰۰٬۰۰۰» on
  // the one-month card is noise.
  const price = el('span', { class: 'dcp-plan-price' }, [
    // The «ستون» strikethrough: when the API personalised this plan,
    // list_amount_rial is the price everyone else pays and amount_rial the one
    // this reader will actually be charged. Both shown — a discount nobody can
    // see the size of is indistinguishable from no discount.
    plan.list_amount_rial && plan.list_amount_rial !== plan.amount_rial
      ? el('s', { class: 'dcp-plan-list' }, toman(plan.list_amount_rial))
      : null,
    el('span', {}, [
      toman(plan.amount_rial),
      el('span', { class: 'dcp-plan-unit' }, 'تومان'),
    ]),
    plan.months > 1
      ? el('span', { class: 'dcp-plan-rate' }, `ماهی ${toman(monthlyRate(plan))} تومان`)
      : null,
  ].filter(Boolean));

  const term = el('span', { class: 'dcp-plan-term' }, [
    el('span', { class: 'dcp-plan-head' }, [
      termName(plan.months),
      // ٪ before the number, as everywhere else on the site (dashboard.js,
      // reading-compass.js) — «٪۱۷», never «۱۷٪».
      saving ? el('span', { class: 'dcp-plan-save' }, `٪${toFa(saving)} ارزان‌تر`) : null,
    ].filter(Boolean)),
    featured
      ? el('span', { class: 'dcp-plan-why' }, saving
        ? 'کم‌ترین هزینه‌ی ماهانه، یک بار پرداخت'
        : 'یک بار پرداخت، خیالتان راحت')
      : null,
    !plan.available
      ? el('span', { class: 'dcp-plan-blocked' },
        plan.blocked_by === 'count'
          ? 'ظرفیت این ماه تکمیل شده است'
          : 'در ظرفیت این ماه جا نمی‌شود')
      : null,
  ].filter(Boolean));

  const card = el('button', {
    type: 'button',
    class: 'dcp-plan'
      + (featured ? ' is-featured' : '')
      + (selected ? ' is-selected' : '')
      + (plan.available ? '' : ' is-blocked'),
    'aria-pressed': selected ? 'true' : 'false',
    disabled: plan.available ? null : 'disabled',
  }, [
    featured ? el('span', { class: 'dcp-plan-tag' }, 'پیشنهاد ما') : null,
    term,
    price,
  ].filter(Boolean));

  if (plan.available) card.addEventListener('click', () => onPick(plan.months));
  return card;
}

/**
 * WHAT PREMIUM ADDS.
 *
 * The list itself now lives in premium-benefits.js, because the first-visit
 * popup makes the same pitch and two hand-kept copies of nine sentences drift.
 * (The first draft of this page hand-wrote its own and led with «میز کار»,
 * which every account has had all along.)
 */
function whatYouGet() {
  // NINE NAMES, and the sentence behind each one on a tap.
  //
  // As nine title+paragraph pairs this block was 791 characters — more than
  // half the words on a page whose job is to show three prices and a button,
  // and all of it below the button, where a reader who has already decided
  // scrolls past it and a reader who has not is met with an essay. Nothing is
  // deleted: <details> keeps every sentence exactly one tap away, and the
  // page's resting state becomes a list of what you get, which is what a
  // person reads at this moment anyway.
  return el('ul', { class: 'dcp-price-list' }, premiumBenefits().map((f) => {
    const d = el('details', {}, [
      el('summary', {}, f.title),
      el('span', {}, f.hint),
    ]);
    return el('li', {}, d);
  }));
}

/**
 * The out-of-country route: a US Apple gift card, presented AS A PLAN.
 *
 * It used to sit as prose at the bottom of the page, and that was wrong twice
 * over. A reader comparing terms saw three plans and no fourth; and the one
 * thing they most need to know — that a hundred dollars buys ten months — was a
 * sentence rather than a price on a card. So it wears the same card as the rial
 * plans: term on one side, price on the other, read the same way.
 *
 * It is NOT mixed into that list, though. The list is in toman and every card in
 * it is bought with one button; this is a different currency and a different
 * process, and a $100 row sitting between ۳ ماهه and ۶ ماهه would read as a
 * fourth thing to press rather than a different way to pay.
 */
function giftPlanCard(gift) {
  return el('div', { class: 'dcp-plan is-gift' }, [
    el('span', { class: 'dcp-plan-term' }, [
      `${toFa(gift.months)} ماهه`,
      el('span', { class: 'dcp-plan-why' }, 'با گیفت‌کارت اپلِ امریکا'),
    ]),
    el('span', { class: 'dcp-plan-price' }, [
      toFa(gift.amount_usd),
      el('span', { class: 'dcp-plan-unit' }, 'دلار'),
    ]),
  ]);
}

/**
 * The step before the card, and the reason the whole thing hangs together: a
 * button that says the one thing a person abroad already knows about themselves.
 *
 * Someone in Toronto looking at three toman prices and a payment gateway they
 * cannot reach has no way to guess that a route exists for them. They do not
 * search a pricing page for "gift card" — they conclude the product is not sold
 * where they live and close the tab. «خارج از ایران هستم» is findable because it
 * describes the reader, not the mechanism.
 */
function giftToggle(gift, onOpen) {
  const btn = el('button', { class: 'dcp-gift-toggle', type: 'button' }, [
    el('span', { class: 'dcp-gift-toggle-main' }, 'خارج از ایران هستم'),
    el('span', { class: 'dcp-gift-toggle-sub' },
      `${toFa(gift.months)} ماه اشتراک با ${toFa(gift.amount_usd)} دلار گیفت‌کارت`),
  ]);
  btn.addEventListener('click', () => onOpen(btn));
  return btn;
}

function giftIntro(gift, user, onStart, offline) {
  const start = offline
    ? el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button', disabled: 'disabled' },
      'در دسترس نیست')
    : el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button' },
      user ? 'دریافت کد پیگیری' : 'ورود و دریافت کد پیگیری');
  if (!offline) start.addEventListener('click', () => onStart(start));

  return el('div', { class: 'dcp-gift' }, [
    el('h2', { class: 'dcp-price-h2' }, 'پرداخت از خارج از ایران'),
    giftPlanCard(gift),
    el('p', { class: 'dcp-gift-warn' },
      'حتماً گیفت‌کارت «امریکا» باشد. گیفت‌کارت اپل فقط در اپل‌آیدی همان کشور قابل استفاده است و کارت کشور دیگر به کار نمی‌آید.'),
    start,
    el('p', { class: 'dcp-price-fine' }, offline
      ? 'ارتباط با سرویس برقرار نشد. کمی بعد دوباره امتحان کنید.'
      : 'کد گیفت‌کارت را هیچ‌جای این سایت وارد نمی‌کنید.'),
  ]);
}

/** Once they have a tag: exactly what to do, in order. */
function giftSteps(gift, reference) {
  const steps = [
    [`یک گیفت‌کارت اپلِ امریکا به مبلغ ${toFa(gift.amount_usd)} دلار بخرید`,
      `از آمازون یا هر فروشگاه معتبر دیگری. حتماً نسخه‌ی امریکا. برابر ${toFa(gift.months)} ماه اشتراک است.`],
    ['گیرنده را این ایمیل بگذارید', gift.recipient_email],
    ['کد پیگیری بالا را در «پیام هدیه» بنویسید',
      'همین یک خط است که مشخص می‌کند کارت از طرف شماست.'],
    ['تمام — تا ۲۴ ساعت بررسی و فعال می‌شود',
      'نتیجه همین‌جا و در پیشخوان شما دیده می‌شود.'],
  ];
  return el('div', { class: 'dcp-gift' }, [
    el('h2', { class: 'dcp-price-h2' }, 'مراحل'),
    giftPlanCard(gift),
    el('div', { class: 'dcp-gift-ref' }, [
      el('span', { class: 'dcp-gift-ref-label' }, 'کد پیگیری'),
      el('code', { class: 'dcp-gift-ref-code' }, reference),
    ]),
    el('ol', { class: 'dcp-gift-steps' }, steps.map(([t, d]) => el('li', {}, [
      el('strong', {}, t), d ? el('span', {}, d) : null,
    ].filter(Boolean)))),
    el('p', { class: 'dcp-gift-warn' },
      'بدون نوشتن کد پیگیری در پیام هدیه، کارت به حساب شما وصل نمی‌شود.'),
  ]);
}

/** After the founder has answered. */
function giftStatus(r) {
  if (r.status === 'approved') {
    return el('div', { class: 'dcp-price-notice is-ok' }, [
      el('b', {}, 'گیفت‌کارت شما تأیید شد'), el('p', {}, 'اشتراک شما فعال است.')]);
  }
  if (r.status === 'rejected') {
    return el('div', { class: 'dcp-price-notice is-warn' }, [
      el('b', {}, 'گیفت‌کارت تأیید نشد'),
      el('p', {}, r.note || 'برای پیگیری با ما تماس بگیرید.')]);
  }
  return null;
}

async function copyToClipboard(text, btn, okLabel) {
  const original = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = okLabel || 'کپی شد ✓';
  } catch (_) {
    btn.textContent = 'کپی نشد';
  }
  setTimeout(() => { btn.textContent = original; }, 1600);
}

/** «IR11 0560 9303 8000 0825 9450 01» — grouped for reading, never for copying. */
function ibanGrouped(iban) {
  return String(iban || '').replace(/(.{4})(?=.)/g, '$1 ').trim();
}

/**
 * What everybody pays, before any personal discount.
 *
 * `/pay/plans` overwrites `amount_rial` with THIS reader's price and moves the
 * public figure to `list_amount_rial` — present only when a discount applied.
 * The bank rail needs the public one: its amount is decided by the founder,
 * not by the credit engine, so quoting a personalised figure there would show
 * a number nothing downstream honours.
 */
const planListRial = (plan) => plan.list_amount_rial || plan.amount_rial;

/**
 * The bank-transfer rail: واریز به شبا, presented for whichever rial plan is
 * currently selected above (the same `selected`/`plans` state the gateway
 * button reads — this is an ALTERNATIVE way to pay for the same plan, not a
 * second plan picker). Always visible — unlike the gift-card rail this needs
 * no toggle, since it is the domestic route and works for anyone with an
 * Iranian bank account, gateway or no gateway.
 *
 * ORDINARY TRANSFERS COORDINATE WITH NOBODY. This card used to tell every
 * buyer to agree the amount with support first, which is a step invented for
 * no one: an ordinary subscription costs the list price, computed
 * server-side, exactly what the gateway would charge. There is one amount on
 * this rail a human decides — the student rate, ٪۱۵ off, on the six-month
 * plan, earned by sending a student card — so the tick below is offered on
 * that term and no other, and it is the ONLY thing that makes a claim wait.
 */
function bankIntro(bank, plan, onStart, offline) {
  const iban = el('span', { class: 'dcp-bank-iban', dir: 'ltr' }, ibanGrouped(bank.iban));
  const copyBtn = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, 'کپی شبا');
  copyBtn.addEventListener('click', () => copyToClipboard(bank.iban, copyBtn, 'کپی شد ✓'));

  const pct = toFa(bank.student_discount_percent || 15);
  const months = toFa(bank.student_months || 6);

  // The student tick, on the one term the rate exists for. It is a real change
  // of path, not a preference: a ticked claim HOLDS instead of telling the
  // buyer to transfer, so it says out loud what it costs them (a card, and a
  // wait) before they choose it.
  const isStudentTerm = plan.months === (bank.student_months || 6);
  const studentChk = el('input', { type: 'checkbox', id: 'dcp-bank-student' });
  const studentLabel = el('label', {
    for: 'dcp-bank-student', class: 'dcp-bank-student-label',
  }, [studentChk, el('span', {}, `دانشجو هستم — ٪${pct} تخفیف می‌خواهم`)]);
  const studentNote = el('p', { class: 'dcp-gift-warn dcp-bank-student-note' }, [
    'با این تیک، ',
    el('b', {}, 'هنوز واریز نکنید'),
    '. اول عکس کارت دانشجویی را با کد پیگیری به ',
    telegramId(),
    ' بفرستید؛ مبلغ تخفیف‌خورده را همین‌جا اعلام می‌کنیم و بعد واریز کنید.',
  ]);
  studentNote.hidden = true;
  studentChk.addEventListener('change', () => { studentNote.hidden = !studentChk.checked; });

  const start = offline
    ? el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button', disabled: 'disabled' },
      'در دسترس نیست')
    : el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button' }, 'دریافت کد پیگیری');
  if (!offline) {
    start.addEventListener('click', () => onStart(start, isStudentTerm && studentChk.checked));
  }

  return el('div', { class: 'dcp-gift dcp-bank' }, [
    el('h2', { class: 'dcp-price-h2' }, 'واریز به حساب'),
    el('p', { class: 'dcp-gift-lead' },
      'برای کسی که کارت ایرانی ندارد، خارج از کشور است، یا دانشجوست.'),
    // The LIST price, and labelled as such. This card must never quote the
    // personalised figure /pay/plans returns: a per-reader discount belongs to
    // the gateway, and a discounted number here is a promise the next screen
    // contradicts.
    el('div', { class: 'dcp-bank-plan' }, [
      termName(plan.months), ' — ', toman(planListRial(plan)),
      el('span', { class: 'dcp-plan-unit' }, 'تومان (قیمت لیست)'),
    ]),
    // The one thing worth saying before the button, because it is the thing
    // this rail was getting wrong: nobody has to ask permission to pay. The
    // steps that follow are on the next screen, where they are actually
    // needed — printing them here as well is a rehearsal of a form nobody has
    // filled in yet.
    el('p', { class: 'dcp-price-fine' }, 'هماهنگی لازم نیست — همین مبلغ را واریز کنید.'),
    isStudentTerm ? studentLabel : el('p', { class: 'dcp-muted' },
      `دانشجو ٪${pct} تخفیف دارد — فقط روی اشتراک ${months} ماهه؛ همان را انتخاب کنید.`),
    isStudentTerm ? studentNote : null,
    el('div', { class: 'dcp-bank-iban-row' }, [iban, copyBtn]),
    el('p', { class: 'dcp-muted' }, `به نام ${bank.holder} — ${bank.bank_name}`),
    start,
    // Deleted, not shortened: «کارت لازم نیست، سقف کارت‌به‌کارت را ندارد, this
    // route does not spend the gateway's monthly quota» is an argument FOR a
    // rail the reader is already looking at, and the last third of it is about
    // our own regulatory ceiling, which is not their problem.
  ]);
}

/**
 * Once they have a tag: the steps, in order.
 *
 * TWO SHAPES, and which one a claim gets is decided by `student_request`
 * (migration 0051) — never by the plan and never by the amount.
 *
 *  - An ORDINARY claim is ready the moment it exists. Its amount is the list
 *    price, computed server-side, the same figure the gateway would charge —
 *    there is nothing to agree, so telling the buyer to message support first
 *    was a step invented for nobody, and one that loses the sale: somebody who
 *    has to open Telegram before paying mostly does not.
 *  - A STUDENT claim holds. The ٪۱۵ rate is earned by sending a card, so its
 *    figure genuinely is not known yet, and a buyer who transfers the list
 *    price before asking has overpaid — the one mistake on this rail that
 *    needs a refund to undo. `confirmed` (`amount_confirmed_at`, migration
 *    0050) is what releases it, and before that column existed this screen had
 *    no way to ever stop saying wait.
 */
function bankSteps(bank, plan, reference, confirmed, studentRequest, opts) {
  const pct = toFa(bank.student_discount_percent || 15);
  const holding = Boolean(studentRequest) && !confirmed;
  const o = opts || {};

  // Shared tail: what to do at the bank, once there is a figure to send.
  //
  // Three lines, each one an instruction. The fallback for a banking app with
  // no «بابت» field is real and has to be somewhere, but it is not a step —
  // most people never need it — so it sits under the list as fine print
  // instead of being the longest thing on the card.
  const transferSteps = [
    el('li', {}, 'مبلغ بالا را به شبای بالا بفرستید (پل یا پایا).'),
    el('li', {}, `کد ${reference} را در «بابت» بنویسید.`),
    el('li', {}, 'بعد از دیدن واریز، اشتراک فعال می‌شود و در «اطلاعیه» خبر می‌گیرید.'),
  ];

  // An ordinary claim needs no step of its own — the three below already say
  // everything, and «هماهنگی لازم نیست» is on the card that opened it.
  const steps = holding
    ? [
      el('li', {}, [
        `عکس کارت دانشجویی را با کد ${reference} به `,
        telegramId(),
        ' یا ',
        el('a', { href: '/plus/support.html', target: '_blank', rel: 'noopener' }, 'پشتیبانی'),
        ' بفرستید.',
      ]),
      el('li', {}, `مبلغ با ٪${pct} تخفیف را همین‌جا می‌نویسیم و خبرتان می‌کنیم.`),
      ...transferSteps,
    ]
    : transferSteps;

  const copyBtn = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, 'کپی کد');
  copyBtn.addEventListener('click', () => copyToClipboard(reference, copyBtn, 'کپی شد ✓'));

  // The claim is for a term they are no longer looking at. One pending claim
  // per rail is the rule, so pressing the button again just hands this one
  // back — and without saying so the page reads as if the button is broken:
  // «شش ماهه» is selected above and «یک ماهه» appears below it.
  const mismatch = o.selectedMonths && o.selectedMonths !== plan.months
    ? el('div', { class: 'dcp-price-notice is-warn' }, [
      el('b', {}, `درخواستِ بازِ شما برای ${termName(plan.months)} است`),
      el('p', {}, `اگر ${termName(o.selectedMonths)} می‌خواهید، اول این درخواست را لغو کنید `
        + 'و دوباره «دریافت کد پیگیری» را بزنید.'),
    ])
    : null;

  // The way out. Quiet, but always present: a buyer who pressed the button
  // once to see what it did must not be locked to that plan until somebody
  // rejects their claim by hand.
  let cancelBtn = null;
  if (o.onCancel) {
    cancelBtn = el('button', { class: 'dcp-btn dcp-btn-ghost dcp-bank-cancel', type: 'button' },
      'لغو این درخواست');
    cancelBtn.addEventListener('click', () => o.onCancel(cancelBtn, Boolean(confirmed)));
  }

  // Only a student's claim has a state worth announcing — an ordinary one has
  // never been waiting for anything, and either banner over it would be an
  // answer to a question it never asked.
  let head = null;
  if (holding) {
    head = el('div', { class: 'dcp-price-notice is-warn' }, [
      el('b', {}, 'هنوز واریز نکنید'),
      el('p', {}, `عددِ بالا هنوز قیمت لیست است؛ مبلغ با ٪${pct} تخفیف بعد از دیدن کارت این‌جا می‌نشیند.`),
    ]);
  } else if (studentRequest) {
    head = el('div', { class: 'dcp-price-notice is-ok' }, [
      el('b', {}, 'مبلغ دانشجویی تأیید شد — می‌توانید واریز کنید'),
      el('p', {}, 'کد پیگیری را در «بابت» بنویسید.'),
    ]);
  }

  return el('div', { class: 'dcp-gift dcp-bank' }, [
    el('h2', { class: 'dcp-price-h2' }, 'مراحل'),
    mismatch,
    head,
    el('div', { class: 'dcp-bank-plan' }, [
      termName(plan.months), ' — ', toman(plan.amount_rial),
      el('span', { class: 'dcp-plan-unit' }, 'تومان'),
    ]),
    // Nothing here in either state. The ordinary claim's steps already say
    // where to send the money, and the holding one's banner already says the
    // figure is not final — both had a line under the amount repeating it.
    //
    // `pct` still names the rate in the banner and in step two, which is where
    // a student needs to read it.

    el('div', { class: 'dcp-gift-ref' }, [
      el('span', { class: 'dcp-gift-ref-label' }, 'کد پیگیری'),
      el('code', { class: 'dcp-gift-ref-code' }, reference),
      copyBtn,
    ]),
    el('ol', { class: 'dcp-gift-steps' }, steps),
    // The one case the three steps do not cover, kept out of them.
    el('p', { class: 'dcp-price-fine' }, [
      'اگر اپ بانکی‌تان «بابت» ندارد، رسید را با همین کد به ',
      telegramId(),
      ' بفرستید.',
    ]),
    cancelBtn,
  ]);
}

/** After the founder has answered. */
function bankStatus(r) {
  if (r.status === 'approved') {
    return el('div', { class: 'dcp-price-notice is-ok' }, [
      el('b', {}, 'واریز شما تأیید شد'), el('p', {}, 'اشتراک شما فعال است.')]);
  }
  if (r.status === 'rejected') {
    return el('div', { class: 'dcp-price-notice is-warn' }, [
      el('b', {}, 'واریز تأیید نشد'),
      el('p', {}, r.note || 'برای پیگیری با ما تماس بگیرید.')]);
  }
  return null;
}

function notice(kind, title, body, action) {
  return el('div', { class: `dcp-price-notice is-${kind}` }, [
    el('b', {}, title),
    body ? el('p', {}, body) : null,
    action || null,
  ].filter(Boolean));
}

const REFERRAL_ERROR_FA = {
  unknown_code: 'این کد معرف معتبر نیست.',
  own_code: 'نمی‌توانید کد خودتان را وارد کنید.',
  already_referred: 'قبلاً از یک کد معرف استفاده کرده‌اید.',
  already_purchased: 'کد معرف فقط برای اولین خرید قابل استفاده است.',
};

/**
 * The کد معرف box: between the plan grid and the buy button (decision 2.10 —
 * `pricing-page.js`'s own rule that anything touching the price sits above
 * the pay button). `info.referral` — echoed back by GET /pay/plans, never
 * computed here (decision 2.11: the server is the only source of the price) —
 * drives the ✓/✗ state; `onApply` re-fetches the whole price list with the
 * new code, exactly the pattern login-modal.js's code step (dcp-input-code)
 * and collections.js's found/not-found preview already use.
 */
/**
 * The ✓ line of an applied code. `applied_percent` (what the code takes off
 * THIS purchase) is below `percent` only when another discount took this
 * purchase's one whole slot and the code fell into the discount box: then the
 * line says where the rest went, rather than promising the full figure here.
 * An older API sends no `applied_percent`, and the line reads as it always did.
 */
function referralOkLine(ref) {
  const applied = typeof ref.applied_percent === 'number' ? ref.applied_percent : ref.percent;
  const head = `✓ کد «${ref.code}» فعال شد، `;
  if (applied >= ref.percent) return head + `٪${toFa(ref.percent)} تخفیف روی این خرید`;
  // A larger whole credit took this purchase and smaller box credits filled
  // the cap: nothing of the code is spent now. «٪۰ روی این خرید» read as a
  // refusal of a code that was in fact accepted.
  if (applied <= 0) return head + `٪${toFa(ref.percent)} به صندوقچهٔ تخفیفت اضافه می‌شود و در خریدهای بعد کم می‌شود`;
  return head + `٪${toFa(applied)} روی این خرید و ٪${toFa(ref.percent - applied)} `
    + 'در صندوقچهٔ تخفیفت برای خریدهای بعد';
}

function referralInput(info, value, onApply) {
  const input = el('input', {
    type: 'text', inputmode: 'text', class: 'dcp-input dcp-input-code',
    placeholder: 'کد معرف (اختیاری)', dir: 'ltr', maxlength: '24', value: value || '',
  });
  const applyBtn = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, 'اعمال');
  const msg = el('p', { class: 'dcp-price-fine dcp-referral-msg', role: 'status' }, [
    info?.referral?.percent
      ? referralOkLine(info.referral)
      : info?.referral?.error
        ? `✗ ${REFERRAL_ERROR_FA[info.referral.error] || 'این کد معرف قابل استفاده نیست.'}`
        : '',
  ]);
  msg.classList.toggle('is-ok-text', !!info?.referral?.percent);
  msg.classList.toggle('is-err-text', !!info?.referral?.error);

  async function submit() {
    const code = input.value.trim();
    if (!code) {
      // A press that does nothing reads as a broken button.
      msg.textContent = '✗ اول کدِ معرف را بنویسید، بعد «اعمال» را بزنید.';
      msg.classList.remove('is-ok-text');
      msg.classList.add('is-err-text');
      input.focus();
      return;
    }
    applyBtn.disabled = true;
    const original = applyBtn.textContent;
    applyBtn.textContent = 'در حال بررسی…';
    try {
      await onApply(code);
    } finally {
      applyBtn.disabled = false;
      applyBtn.textContent = original;
    }
  }
  applyBtn.addEventListener('click', submit);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });

  // What the field does, for the person standing in front of it — one line.
  //
  // It used to be four sentences, three of which were about somebody else: the
  // ٪۵ credited to whoever gave you the code, that it works on a first purchase
  // only, and where to mint your own. None of that helps a buyer decide whether
  // to type something into this box, and the last of them is an invitation to
  // leave the page one tap above the pay button. The referrer's half is
  // explained where it can be acted on, in the profile.
  const about = el('p', { class: 'dcp-price-fine' },
    'کدِ کسی را دارید؟ بنویسید و «اعمال» را بزنید تا تخفیفش همین‌جا حساب شود.');

  return el('div', { class: 'dcp-referral' }, [
    el('label', { class: 'dcp-label' }, 'کد معرف داری؟'),
    el('div', { class: 'dcp-field-row' }, [input, applyBtn]),
    msg,
    about,
  ]);
}

async function main() {
  registerSW();
  wirePageBack();
  const root = document.getElementById('dcp-root');
  if (!root) return;

  // Which gate sent them here — so we can learn what people actually pay for.
  const params = new URLSearchParams(location.search);
  const from = params.get('from') || '';
  // A plan chosen on the OTHER host. The rial gateway lives on .ir, so a visitor
  // who picked «شش ماهه» on .org has to cross domains to pay — and arriving to
  // find the choice reset to the default is how a two-host purchase starts
  // feeling like two purchases.
  const asked = Number(params.get('plan'));
  // A کد معرف carried in from a shared link (?ref=dens61) or typed into the
  // box below — read once here, mutated as the reader types (decision 2.12).
  let refInputValue = params.get('ref') || '';

  // What we can say without asking anyone. The API refines this below; it does
  // not gate it. A page whose entire content sits behind a network call shows an
  // error instead of a price every time that call is slow, blocked, or — as on
  // the day this shipped — simply not deployed yet.
  const fallback = {
    enabled: false,
    from_monthly_rial: FROM_MONTHLY_RIAL,
    any_plan_available: true,
    plans: PLAN_MONTHS.map((months) => ({
      months, amount_rial: PLAN_PRICES_RIAL[months], available: true, blocked_by: null,
    })),
    // Present in the fallback, not only in the live answer. Leaving it out is
    // what made the whole out-of-country section vanish whenever the API was
    // unreachable — for the one group of people who have no other way to pay.
    gift_card: GIFT_CARD,
    // Same rule as gift_card above: present in the fallback too, so the rail a
    // domestic reader without a working card is most likely to need does not
    // vanish the moment the API is slow.
    bank_transfer: BANK_TRANSFER,
    // Same rule again, a third time: a کد معرف box that vanishes offline
    // would silently drop the one field this API answer usually carries.
    referral: null,
    offline: true,
  };

  const [live, user] = await Promise.all([
    api.payPlans(refInputValue || undefined).catch(() => null),
    currentUser().catch(() => null),
  ]);
  // The server's answer wins wherever it exists; where it does not, the page is
  // still the page.
  let info = live ? { ...live, offline: false } : fallback;

  // A founder has nothing to buy here; say so and send them back rather than
  // showing a price list that means nothing to them.
  if (user && user.subscription && user.subscription.is_founder) {
    root.replaceChildren(el('div', { class: 'dcp-gate' }, [
      el('p', {}, 'اشتراک شما مادام‌العمر است.'),
      el('a', { class: 'dcp-btn dcp-btn-primary', href: '/plus/' }, 'رفتن به پیشخوان'),
    ]));
    return;
  }

  const needIr = paymentsNeedIrHost();
  let featured = pickFeatured(info.plans);
  let selected = info.plans.some((p) => p.months === asked && p.available) ? asked : featured;

  const msg = el('p', { class: 'dcp-price-msg' });
  const action = el('div', { class: 'dcp-price-action' });
  const grid = el('div', { class: 'dcp-plans' });

  let base = baseRate(info.plans);
  // Threaded through onPick below (defined further down, safe — same pattern
  // drawAction already uses) so switching plans updates the bank rail's amount.
  let bankClaim = null;

  const drawPlans = () => {
    grid.replaceChildren(...info.plans.map((p) => planCard(p, {
      featured: p.months === featured,
      selected: p.months === selected,
      base,
      onPick: (m) => { selected = m; drawPlans(); drawAction(); drawBank(bankClaim); },
    })));
  };

  /** The same page on .ir, carrying the plan they just picked and where from. */
  const irPricingUrl = () => {
    const qs = new URLSearchParams();
    if (from) qs.set('from', from);
    if (selected) qs.set('plan', String(selected));
    // Carried across the org->ir jump the same as from/plan — the two hosts
    // keep SEPARATE sessions, so a code typed on .org would otherwise vanish
    // the moment the reader lands on .ir to actually pay.
    if (refInputValue) qs.set('ref', refInputValue);
    const tail = qs.toString();
    return paymentsIrUrl('/plus/pricing.html' + (tail ? `?${tail}` : ''));
  };

  const buy = async () => {
    msg.textContent = '';
    // Sign-in is asked for HERE, not at the door: they have now chosen a plan,
    // so the interruption is one they understand the reason for.
    let who = user;
    if (!who) {
      // A typed کد معرف lives only in this closure's `refInputValue` — the
      // reload two lines down would burn it to nothing unless it is written
      // into the URL FIRST, so the page reads it straight back out of ?ref=.
      persistReferralInUrl();
      const res = await openLoginModal({ returnTo: location.pathname + location.search });
      if (!res || !res.user) return;
      location.reload();
      return;
    }
    const btn = action.querySelector('button');
    if (btn) { btn.disabled = true; btn.textContent = 'در حال اتصال به درگاه…'; }
    try {
      const res = await api.payStart(selected, info.referral?.percent ? refInputValue : undefined);
      // Leave for the bank. No success message here — nothing has happened yet.
      location.href = res.redirect_url;
    } catch (err) {
      if (btn) { btn.disabled = false; btn.textContent = 'پرداخت و فعال‌سازی'; }
      msg.textContent = (err && err.message) || 'ارتباط با درگاه برقرار نشد.';
    }
  };

  /** Write the currently-typed کد معرف into `?ref=`, without a navigation. */
  function persistReferralInUrl() {
    if (!refInputValue) return;
    const url = new URL(location.href);
    url.searchParams.set('ref', refInputValue);
    history.replaceState(null, '', url);
  }

  const drawAction = () => {
    // The rial gateway is registered to dentcast.ir and cannot complete a
    // payment anywhere else. Said here rather than by bouncing the whole page,
    // because the gift-card route below works perfectly well on this host and
    // bouncing would take it away from exactly the people it is for.
    if (needIr) {
      action.replaceChildren(
        el('a', { class: 'dcp-btn dcp-btn-primary', href: irPricingUrl() },
          'پرداخت ریالی در dentcast.ir'),
        el('p', { class: 'dcp-price-fine' },
          'درگاه ریالی به دامنه‌ی dentcast.ir ثبت شده است. همان طرح و همان قیمت آنجا '
          + 'باز می‌شود؛ چون دامنه فرق دارد، یک بار همان‌جا وارد می‌شوید و پرداخت را '
          + 'تمام می‌کنید. اشتراک روی همان حساب فعال می‌شود و در هر دو سایت کار می‌کند.'),
      );
      return;
    }
    if (info.offline) {
      // Prices shown, purchase not attemptable: saying "buy" and then failing
      // is worse than saying we cannot reach the payment service right now.
      action.replaceChildren(
        el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button', disabled: 'disabled' },
          'در دسترس نیست'),
        el('p', { class: 'dcp-price-fine' },
          'ارتباط با سرویس پرداخت برقرار نشد. کمی بعد دوباره امتحان کنید.'),
      );
      return;
    }
    if (!info.enabled) {
      action.replaceChildren(
        el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button', disabled: 'disabled' },
          'هنوز فعال نیست'),
        el('p', { class: 'dcp-price-fine' },
          'زمان فعال شدن، از کانال تلگرام دنت‌کست اعلام می‌شود.'),
      );
      return;
    }
    if (!info.any_plan_available) {
      action.replaceChildren(el('p', { class: 'dcp-price-fine' },
        'باز شدن ظرفیت از کانال تلگرام دنت‌کست اعلام می‌شود.'));
      return;
    }
    const btn = el('button', { class: 'dcp-btn dcp-btn-primary dc-plus-cta', type: 'button' },
      user ? 'پرداخت و فعال‌سازی' : 'ورود و پرداخت');
    btn.addEventListener('click', buy);
    action.replaceChildren(btn, msg, el('p', { class: 'dcp-price-fine' },
      'پرداخت امن از طریق درگاه زیبال'));
  };

  // ONE line above the prices, and it is the only sales sentence on this page.
  //
  // There used to be two, and the first of them — «از ماهی … تومان، هرچه مدت
  // بلندتر، ماه ارزان‌تر» — explained in prose exactly what the three cards
  // underneath it already show: each carries its own price, its per-month rate
  // and a «٪۱۷ ارزان‌تر» chip. Copy that narrates the table below it is not
  // information, it is a delay between somebody arriving and seeing what things
  // cost. What is left says what the product is, once, in nine words.
  const head = [
    el('h1', { class: 'dcp-price-title' }, 'اشتراک پریمیوم'),
    el('p', { class: 'dcp-price-sub' },
      'ابزارهای مطالعه و مقاله‌های بدون تبلیغ.'),
  ];

  const notices = [];
  // Rendered between the plan grid and the buy button — see below.
  let studentLine = null;
  if (info.offline) {
    // Deliberately silent here: "the gateway is not active yet" would be a
    // claim, and when we could not reach the server we do not have one. The
    // action area says the true thing — that we could not ask.
  } else if (!info.enabled) {
    notices.push(notice('off', 'درگاه پرداخت هنوز فعال نیست'));
  } else if (!info.any_plan_available) {
    notices.push(notice('warn', 'ظرفیت فروش این ماه تکمیل شده است',
      'از اول ماه آینده دوباره باز می‌شود. اشتراک فعلی شما تحت تأثیر نیست.'));
  } else if (info.plans.some((p) => !p.available)) {
    notices.push(notice('warn', 'ظرفیت این ماه رو به پایان است',
      'طرح‌های بلندتر در سقف این ماه جا نمی‌شوند؛ طرح‌های کوتاه‌تر در دسترس‌اند.'));
  }

  // EVERY discount on this page is personal, and an anonymous /pay/plans carries
  // none of them: `pillar_discount` and `onetime_discount` are both null, the
  // prices are the list prices, and the page says nothing. On screen that is
  // indistinguishable from "you have no discount" — so a reader with credit
  // in their discount box sees the full price, believes it, and the credit is
  // never spent. Nothing else on the site would tell them otherwise: the badge wall
  // is behind the same login.
  //
  // It is not only the signed-out visitor. The two mirrors keep SEPARATE
  // sessions (the API sets a host-only cookie, and config.js points each site
  // at its own api host), so a reader signed in on .org who follows a
  // dentcast.ir link — which is what the اطلاعیه sends — arrives anonymous and
  // is quoted the public price with no hint that it is not theirs.
  //
  // Silence is the bug; this is the fix. `offline` is excluded because then we
  // did not fail to identify them, we failed to ask at all, and the page
  // already says so.
  if (!user && !info.offline) {
    const signIn = el('button', { class: 'dcp-btn dcp-btn-ghost dcp-price-login', type: 'button' }, 'ورود به حساب');
    signIn.addEventListener('click', async () => {
      const res = await openLoginModal({ returnTo: location.pathname + location.search });
      if (res && res.user) location.reload();
    });
    notices.push(notice('ok', 'این قیمت‌ها قیمتِ عمومی است',
      'تخفیف‌ها شخصی‌اند و فقط بعد از ورود اعمال می‌شوند: صندوقچهٔ تخفیف (نشان‌ها، '
      + 'هدیه‌ها و معرفی‌ها) و تخفیف دائمی «ستون». اگر تخفیفی داشته باشید، بعد از ورود '
      + 'روی همین قیمت‌ها می‌نشیند و همین‌جا نوشته می‌شود.', signIn));
  }

  // A «ستون» seat-holder's prices are already 20% down, silently — and a
  // discount that does not say why it is there reads as a pricing mistake.
  // ٪ before the number, as everywhere else on the site.
  if (info.pillar_discount) {
    notices.push(notice('ok', 'تخفیف دائمی «ستون» فعال است',
      `به‌عنوان یکی از پنجاه خریدار اول، همه‌ی قیمت‌های این صفحه برای شما `
      + `٪${toFa(info.pillar_discount.percent)} ارزان‌تر محاسبه شده‌اند — همیشه و در هر قیمتی.`));
  }

  // The credits already folded into the personalised prices above: what this
  // purchase takes from the discount box (badge levels, grants, referrals) and
  // the one whole credit, if any. Said out loud for two reasons: a discount
  // with no visible cause reads as a pricing mistake, and «با همین خرید مصرف
  // می‌شود» must be on screen BEFORE the pay button, so spending is never a
  // surprise. Stacks under the pillar notice, so a seat-holder can read ٪۳۰
  // as ٪۲۰ + ٪۱۰.
  // A whole credit sits OUTSIDE the box's cap, so it gets its own card;
  // folded into the one below it would print ٪۲۰ beside «تا ٪۱۰» and
  // contradict itself.
  // A whole credit is no longer only a certificate (a platinum badge level, or
  // a کد معرف claimed earlier, can be it too), so the card names it from
  // `whole_next` when the API sends one; an older API falls back to the
  // certificate wording it always meant.
  const firstPct = (info.onetime_discount && info.onetime_discount.first_purchase_percent) || 0;
  const wholeNext = info.onetime_discount && info.onetime_discount.whole_next;
  if (firstPct > 0) {
    notices.push(wholeNext && wholeNext.kind !== 'grant'
      ? notice('ok', 'تخفیف یک‌جای شما اعمال شد',
        `٪${toFa(firstPct)} ${wholeNext.kind === 'referral' ? 'تخفیفِ کد معرف' : `تخفیفِ نشانِ «${wholeNext.label_fa}»`} یک‌جا روی قیمت‌های این `
        + 'صفحه اعمال شده و با همین خرید مصرف می‌شود.')
      : notice('ok', 'تخفیف گواهی‌نامهٔ شما اعمال شد',
        `٪${toFa(firstPct)} تخفیف گواهی‌نامه، ویژهٔ اولین خریدِ اشتراک، یک‌جا روی قیمت‌های این `
        + 'صفحه اعمال شده و با همین خرید مصرف می‌شود.'));
  }
  const cappedPct = info.onetime_discount ? info.onetime_discount.percent - firstPct : 0;
  if (info.onetime_discount && cappedPct > 0) {
    notices.push(notice('ok', 'تخفیف صندوقچهٔ شما اعمال شد',
      `٪${toFa(cappedPct)} از صندوقچهٔ تخفیفت (نشان‌ها، هدیه‌ها و معرفی‌ها) روی قیمت‌های این `
      + 'صفحه اعمال شده و با همین خرید مصرف می‌شود. '
      // «از صندوقچه», never «سقف این تخفیف»: the pillar notice is a SEPARATE
      // card above this one, so an unowned «این» let a seat-holder read the
      // ceiling as covering their permanent ٪۲۰ too. It does not — payment.ts
      // adds the pillar percent (and a whole credit) on top of the box.
      + `هر خرید تا ٪${toFa(info.onetime_discount.cap_percent)} از صندوقچه برمی‌دارد؛ `
      + 'باقی‌مانده، حتی بخشی از یک تخفیف، برای خریدهای بعد می‌ماند.'));
  }

  // An existing subscriber is buying MORE time, not a first subscription — and
  // it must be clear that the days they already hold are added to, not replaced.
  if (user && user.subscription && user.subscription.expires_on) {
    notices.push(notice('ok', 'شما اشتراک فعال دارید',
      'مدت تازه به انتهای اشتراک فعلی اضافه می‌شود؛ روزهای باقی‌مانده از بین نمی‌رود.'));
  }

  // The student rate lives ONLY on the bank rail, and this is the one place a
  // student can lose it: the gateway has no student concept — startPayment
  // knows «ستون» and badge credits and nothing else — so a student who presses
  // «پرداخت و فعال‌سازی» is charged the full price, and the difference can only
  // be handed back as a gifted month. Said ABOVE the buy button, because after
  // it there is nothing left to say. Shown to everyone: we cannot know who is
  // a student, and the ones who are must not have to already know this to find
  // it.
  //
  // ONE line, and it is deliberately not a card at the top of the page any
  // more. As a full notice above the plan grid it pushed the prices — the one
  // thing everybody came for — below the fold, for a discount most visitors
  // cannot claim. It now sits directly above the buy button, which is where
  // the mistake it prevents actually happens: buying at the gateway costs a
  // student the rate, and nothing downstream can give it back.
  if (info.bank_transfer) {
    const bankPct = toFa(info.bank_transfer.student_discount_percent || 15);
    const bankMonths = toFa(info.bank_transfer.student_months || 6);
    studentLine = el('p', { class: 'dcp-price-fine dcp-price-student' },
      `دانشجو هستید؟ ٪${bankPct} تخفیف روی ${bankMonths} ماهه — از «واریز به حساب» پایین صفحه، نه از درگاه.`);
  }

  drawPlans();
  drawAction();

  // --- کد معرف ----------------------------------------------------------------
  // Between the plan grid and the buy button (decision 2.10). Applying a code
  // re-fetches the WHOLE price list from the server (decision 2.11 — never
  // multiply a percentage in this file) and redraws only the plans and the
  // action, exactly as the handoff specifies; the notices built above are not
  // rebuilt, which is why the referral box carries its own ✓/✗ line.
  const referralWrap = el('div', {});
  const onReferralApply = async (code) => {
    refInputValue = code;
    const live2 = await api.payPlans(code).catch(() => null);
    if (live2) {
      info = { ...live2, offline: false };
      base = baseRate(info.plans);
      featured = pickFeatured(info.plans);
      if (!info.plans.some((p) => p.months === selected && p.available)) selected = featured;
    }
    drawPlans();
    drawAction();
    drawReferral();
  };
  const drawReferral = () => {
    referralWrap.replaceChildren(referralInput(info, refInputValue, onReferralApply));
  };
  drawReferral();

  // --- the bank-transfer rail ------------------------------------------------
  // An ALTERNATIVE way to pay for the plan already selected above, not a
  // second plan picker — sits right under the gateway button since it is the
  // route most readers on this page (already choosing a rial plan) can use.
  const bankWrap = el('div', {});
  const bank = info.bank_transfer;

  const drawBank = (claim) => {
    bankClaim = claim;
    if (!bank) { bankWrap.replaceChildren(); return; }

    if (claim && claim.status === 'pending') {
      bankWrap.replaceChildren(
        bankSteps(
          bank, { months: claim.months, amount_rial: claim.amount_rial },
          claim.reference, Boolean(claim.amount_confirmed_at), Boolean(claim.student_request),
          {
            // What they have selected ABOVE, so the card can say when the two
            // disagree instead of looking broken.
            selectedMonths: selected,
            onCancel: async (btn, announced) => {
              const warn = announced
                ? 'مبلغ این درخواست اعلام شده. اگر واریز کرده‌اید لغو نکنید — به پشتیبانی بگویید.\n\nلغو شود؟'
                : 'این درخواست لغو شود؟ بعدش می‌توانید درخواست تازه بگیرید.';
              if (!window.confirm(warn)) return;
              btn.disabled = true;
              btn.textContent = 'در حال لغو…';
              try {
                await api.bankTransferCancel(claim.reference);
                drawBank(null);
              } catch (err) {
                btn.disabled = false;
                btn.textContent = 'لغو این درخواست';
                msg.textContent = (err && err.message) || 'لغو انجام نشد.';
              }
            },
          },
        ),
      );
      return;
    }
    const done = claim ? bankStatus(claim) : null;
    const plan = info.plans.find((p) => p.months === selected) || info.plans[0];
    if (!plan) { bankWrap.replaceChildren(...[done].filter(Boolean)); return; }

    bankWrap.replaceChildren(...[done, bankIntro(bank, plan, async (btn, student) => {
      if (!user) {
        const res = await openLoginModal({ returnTo: location.pathname + location.search });
        if (res && res.user) location.reload();
        return;
      }
      btn.disabled = true;
      btn.textContent = 'در حال ثبت…';
      try {
        // The same validated code the gateway path uses. On this rail there is
        // no gateway to apply a percentage later, so the discount has to be in
        // the figure the buyer is told to transfer — a buyer who sends the list
        // price has simply overpaid, and getting it back is a conversation.
        const r = await api.bankTransferStart(
          plan.months, info.referral?.percent ? refInputValue : undefined, student,
        );
        drawBank({
          status: 'pending', reference: r.reference, months: r.months, amount_rial: r.amount_rial,
          // A REUSED claim can already be confirmed, and keeps whatever it was
          // opened as — so neither of these is always what this call asked for.
          amount_confirmed_at: r.amount_confirmed_at || null,
          student_request: Boolean(r.student_request),
          referral_applied: r.referral_applied,
        });
      } catch (err) {
        btn.disabled = false;
        btn.textContent = 'دریافت کد پیگیری';
        msg.textContent = (err && err.message) || 'ثبت درخواست انجام نشد.';
      }
    }, info.offline)].filter(Boolean));
  };

  drawBank(null);

  // --- the out-of-country rail ----------------------------------------------
  // Independent of everything above: no Zibal, no monthly ceiling, no .ir. It
  // sits directly under the rial plans rather than at the foot of the page,
  // because it is an ALTERNATIVE to them and belongs where the choice is made.
  const giftWrap = el('div', {});
  const gift = info.gift_card;

  const drawGift = (claim, opened) => {
    if (!gift) { giftWrap.replaceChildren(); return; }

    if (claim && claim.status === 'pending') {
      giftWrap.replaceChildren(giftSteps(gift, claim.reference));
      return;
    }
    const done = claim ? giftStatus(claim) : null;

    // Collapsed behind one button on .ir, where almost every visitor pays in
    // rial and this would be noise — and open from the start where the rial
    // gateway cannot serve them anyway, because there it is the only route.
    if (!opened && !needIr) {
      giftWrap.replaceChildren(...[done, giftToggle(gift, () => drawGift(claim, true))]
        .filter(Boolean));
      return;
    }

    giftWrap.replaceChildren(...[done, giftIntro(gift, user, async (btn) => {
      if (!user) {
        const res = await openLoginModal({ returnTo: location.pathname + location.search });
        if (res && res.user) location.reload();
        return;
      }
      btn.disabled = true;
      btn.textContent = 'در حال ثبت…';
      try {
        const r = await api.giftStart();
        drawGift({ status: 'pending', reference: r.reference }, true);
      } catch (err) {
        btn.disabled = false;
        btn.textContent = 'دریافت کد پیگیری';
        msg.textContent = (err && err.message) || 'ثبت درخواست انجام نشد.';
      }
    }, info.offline)].filter(Boolean));
  };

  drawGift(null, false);

  root.replaceChildren(el('div', { class: 'dcp-pricing' }, [
    ...head, ...notices, grid, studentLine, referralWrap, action, bankWrap, giftWrap,
    el('h2', { class: 'dcp-price-h2' }, 'با پریمیوم چه چیزی اضافه می‌شود'),
    whatYouGet(),
  ]));

  if (from && window.gtag) window.gtag('event', 'pricing_view', { from });

  // --- "do I already have a claim open?" -------------------------------------
  // Deliberately AFTER the page is painted, and wrapped: a returning buyer must
  // land on their own claim rather than a button that would open a second one,
  // but that is a REFRESH of one rail — it may never be able to cost the page
  // its render. `.catch()` alone does not cover it: if `api` is an older cached
  // copy without these methods, the call throws SYNCHRONOUSLY, and up here that
  // is a rail that fails to update instead of a blank price list.
  try {
    if (bank && user) {
      api.bankTransferStatus()
        .then((r) => { if (r && r.redemption) drawBank(r.redemption); })
        .catch(() => {});
    }
    if (gift && user) {
      api.giftStatus()
        .then((r) => { if (r && r.redemption) drawGift(r.redemption, true); })
        .catch(() => {});
    }
  } catch (_) { /* an un-refreshed rail is survivable; an unrendered page is not */ }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', main);
else main();
