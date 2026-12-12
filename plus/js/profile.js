// Reusable profile renderer (spec 2.7). Used by the /plus/profile.html page and
// the header overlay. Site design language; a clear, readable week strip. Nothing
// here is mandatory: the pseudonym is editable, no real name is ever required.
import { el, faNum, tehranDay, sectionIcon } from './util.js?v=270';
import { certificatesBody } from './certificates.js?v=270';
import { api, ApiError, currentUser } from './api.js?v=270';
import { remindersBlock } from './reminders.js?v=270';
import { telegramLoginEnabled, telegramCallbackUrl, telegramBotUsername, googleLoginEnabled } from './config.js?v=270';
import { mountGoogleButton } from './google-login.js?v=270';
import { baleEnabled, baleDeepLink } from './config.js?v=270';
import { leagueEntryButton } from './league.js?v=270';
import { achievementsBody, discountBody, maybeCelebrate } from './achievements.js?v=270';
import { subscriptionCta } from './premium-cta.js?v=270';
import { copyToClipboard, confirmStrip, toast } from './hl-view.js?v=270';

const JALALI_DAY = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  timeZone: 'Asia/Tehran', year: 'numeric', month: 'long', day: 'numeric',
});
const jalaliDay = (iso) => JALALI_DAY.format(new Date(iso));

const WEEKDAY_FA = ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش']; // Sun..Sat
function weekdayLetter(dayStr) {
  const [y, m, d] = dayStr.split('-').map(Number);
  return WEEKDAY_FA[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}
// The week strip shows the Persian (Shamsi) day-of-month, not the Gregorian
// one, since that's the calendar Iranian users read dates in. `dayStr` is
// already the correct Tehran calendar day ('YYYY-MM-DD', Gregorian-encoded);
// noon UTC + timeZone:'UTC' keeps that exact day fixed while re-rendering it
// in the Persian calendar (no DST/offset drift).
function dayOfMonth(dayStr) {
  const [y, m, d] = dayStr.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  const day = new Intl.DateTimeFormat('en-US-u-ca-persian', { day: 'numeric', timeZone: 'UTC' }).format(date);
  return faNum(day);
}

function section(title, body, id) {
  const attrs = { class: 'dcp-dash-sec', 'data-ico': sectionIcon(title) };
  if (id) attrs.id = id; // anchor target for deep links (e.g. #connect from the homepage chips)
  return el('section', attrs, [el('h2', { class: 'dcp-dash-h2' }, title), body]);
}

// Format/invisible characters: ZW space/ZWNJ/ZWJ, bidi marks and isolates,
// word joiner, BOM, soft hyphen, Arabic letter mark, Hangul filler.
const INVISIBLE = /[\u00AD\u061C\u115F\u1160\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFEFF\uFFA0]/g;

function pseudonymBlock(me) {
  const input = el('input', { class: 'dcp-input', value: me.display_name || '', maxlength: '40' });
  const msg = el('span', { class: 'dcp-inline-msg' });
  const save = el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button' }, 'ذخیره');
  save.addEventListener('click', async () => {
    const name = input.value.trim();
    // Count what can be SEEN: a name of only ZWNJ / zero-width / bidi marks
    // passed the length check and printed as a blank in the header and league.
    // ZWNJ inside a real name («علی‌رضا») is kept — only the count ignores it.
    if (name.replace(INVISIBLE, '').trim().length < 2) { msg.textContent = 'اسم مستعار باید حداقل ۲ حرف باشد.'; return; }
    save.disabled = true;
    msg.textContent = 'در حال ذخیره...';
    try {
      const u = await api.updateMe({ display_name: name });
      const saved = (u && u.display_name) || name;
      // Keep the shared snapshot (header menu / dashboard reuse this object) and
      // the /me cache in sync, so the new name shows everywhere without a reload.
      me.display_name = saved;
      input.value = saved;
      currentUser({ refresh: true });
      msg.textContent = 'ذخیره شد.';
    } catch (e) {
      // Surface the real reason instead of a generic error so a session/auth
      // problem is actionable (the server sends "ورود لازم است." on a 401).
      if (e instanceof ApiError && e.status === 401) msg.textContent = 'نشست شما منقضی شده؛ لطفاً دوباره وارد شوید.';
      else if (e instanceof ApiError) msg.textContent = e.message || 'خطا در ذخیره.';
      else msg.textContent = 'اتصال با سرور برقرار نشد؛ اینترنت/دامنه را بررسی کنید.';
    }
    save.disabled = false;
  });
  return el('div', {}, [
    el('div', { class: 'dcp-field-row' }, [input, save, msg]),
    el('p', { class: 'dcp-sec-hint' }, 'نام واقعی لازم نیست. همین اسم مستعار در پروفایل و لیدربورد نمایش داده می‌شود.'),
  ]);
}

function weekStrip(week) {
  const today = tehranDay();
  // Saturday is week[0]. Render right-to-left and force the order at the element
  // level (dir + inline direction) so شنبه is always the first cell on the right,
  // regardless of any cached/ltr context.
  const strip = el('div', { class: 'dcp-week-strip', dir: 'rtl', style: 'direction:rtl' });
  for (const d of week) {
    const future = d.day > today; // this week can extend past today (Sat start)
    strip.appendChild(el('div', {
      class: 'dcp-week-cell'
        + (d.day === today ? ' is-today' : '')
        + (future ? ' is-future' : ''),
      title: d.day,
    }, [
      el('span', { class: 'dcp-week-day' }, weekdayLetter(d.day)),
      el('span', { class: 'dcp-week-date' }, dayOfMonth(d.day)),
      // Completed day = the streak flame (not a colour change).
      el('span', { class: 'dcp-week-flame', 'aria-hidden': 'true' }, d.active ? '🔥' : ''),
    ]));
  }
  return strip;
}

function monthCompare(m) {
  const row = (label, a, b) => {
    const diff = a - b;
    const arrow = diff > 0 ? '▲' : diff < 0 ? '▼' : '=';
    return el('div', { class: 'dcp-cmp-row' }, [
      el('span', {}, label),
      el('span', {}, faNum(a) + ' این ماه'),
      el('span', { class: 'dcp-cmp-arrow ' + (diff >= 0 ? 'up' : 'down') }, arrow + ' ' + faNum(Math.abs(diff))),
    ]);
  };
  return el('div', { class: 'dcp-cmp' }, [
    row('هایلایت', m.highlights_this, m.highlights_last),
    row('روزهای فعال', m.active_days_this, m.active_days_last),
    el('p', { class: 'dcp-sec-hint' }, 'رقابت با خودتان، نه دیگران.'),
  ]);
}

// `plus` is the base free tier every logged-in account already has, so it is
// always shown active. `premium` reflects the REAL account state (me.tier,
// same field dashboard.js reads) — it can be true today via the league's
// weekly top-2 prize (plus-api's premium-prize.ts), not just a future paid
// plan, so a non-premium account is pointed at how to earn it instead of a
// stale "به زودی".
function planBlock(me) {
  const msg = el('span', { class: 'dcp-inline-msg' });
  const plus = el('span', { class: 'dcp-plan is-active' }, 'پلاس');
  const isPremium = me.tier === 'premium';
  const premium = isPremium
    ? el('span', { class: 'dcp-plan is-active' }, 'پریمیوم')
    : el('button', { class: 'dcp-plan is-soon', type: 'button' }, 'پریمیوم');
  if (!isPremium) {
    premium.addEventListener('click', () => {
      msg.textContent = 'با رتبه‌ی برتر در لیگِ این هفته، یک هفته پریمیوم رایگان می‌گیری.';
    });
  }

  // Until payments shipped, this row could only ever say "win it in the league"
  // — true, but not something a reader can act on today. The CTA is the missing
  // half: earn it or buy it, both in the one place a person looks when they are
  // wondering what they have.
  const cta = subscriptionCta(me, 'profile');

  // What they hold and until when, in the sentence the whole product uses. Only
  // for a real subscription: league-prize premium has no expiry of its own, and
  // pending_premium_grant already speaks for that.
  const sub = me.subscription;
  const until = sub && sub.is_founder
    ? el('p', { class: 'dcp-plan-until' }, 'اشتراک شما مادام‌العمر است.')
    : sub && sub.expires_at
      ? el('p', { class: 'dcp-plan-until' },
        `اشتراک شما تا پایان روز ${jalaliDay(sub.expires_at)} فعال است.`)
      : null;

  return el('div', { class: 'dcp-plan-block' }, [
    el('div', { class: 'dcp-plan-row' }, [plus, premium, msg]),
    until,
    cta,
  ].filter(Boolean));
}

// Messenger connection (spec 2.7). These feed the API's provider-agnostic
// notification sender (streak reminders + new-article), delivered to whatever a
// user has connected (Bale and/or web push). FREE for everyone (a connected
// messenger is the universal notification channel), never premium.
//   - Telegram (تلگرام): LOGIN ONLY. The sender still tries it — the code path is
//     intact and self-heals if the route returns — but the copy must not promise
//     delivery: api.telegram.org is filtered inside Iran, so the API container
//     cannot reach it (ArvanCloud confirmed 2026-07-27 that the window when it
//     worked was a misconfigured filtering box upstream, not a capability). A user
//     with only Telegram linked would otherwise see a green tick and receive
//     nothing. The widget is .org-only, so telegramLoginBlock returns null on .ir.
//   - Bale (بله): NOTIFICATIONS ONLY, no login widget. Connecting deep-links to the
//     Bale bot with a one-time token; the bot webhook links the chat_id. Shown on
//     both sites (domestic, unfiltered).
function messengerBlock(me) {
  const rows = [];

  // Telegram — connect / connected. telegramLoginBlock returns null where the
  // widget can't run (currently .ir).
  const tg = telegramLoginBlock(me);
  if (tg) {
    rows.push(el('div', { class: 'dcp-messenger-provider' }, [
      el('div', { class: 'dcp-messenger-name' }, 'تلگرام'),
      tg,
    ]));
  }

  // Bale — notification channel (connect / connected).
  const bale = baleBlock(me);
  if (bale) {
    rows.push(el('div', { class: 'dcp-messenger-provider' }, [
      el('div', { class: 'dcp-messenger-name' }, 'بله'),
      bale,
    ]));
  }

  return el('div', { class: 'dcp-messenger' }, rows);
}

// Bale connect/connected (notifications only — NO login). Distinct from Telegram:
// Bale has no login widget, so we cannot get the chat_id from a signed payload.
// Instead the connect button asks the API for a one-time token, opens the Bale bot
// deep link (ble.ir/<bot>?start=<token>), and polls /me until the bot webhook has
// linked the chat_id. Returns null only if Bale is force-disabled for the page.
function baleBlock(me) {
  if (!baleEnabled()) return null;

  const msg = el('span', { class: 'dcp-inline-msg' });

  if (me.bale_linked) {
    const children = [
      el('div', { class: 'dcp-tg-linked' }, [
        el('span', { class: 'dcp-tg-linked-ico', 'aria-hidden': 'true' }, '✓'),
        el('span', {}, 'حساب بله متصل است'),
      ]),
      el('p', { class: 'dcp-sec-hint' }, 'یادآوری استریک و اطلاع مطلب جدید از بله برایتان ارسال می‌شود.'),
    ];
    const unlinkBtn = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, 'قطع اتصال بله');
    unlinkBtn.addEventListener('click', async () => {
      unlinkBtn.disabled = true;
      msg.textContent = 'در حال قطع...';
      try {
        await api.unlinkBale();
        currentUser({ refresh: true });
        msg.textContent = 'بله قطع شد.';
        setTimeout(() => location.reload(), 700);
      } catch (e) {
        msg.textContent = e instanceof ApiError ? e.message : 'قطع اتصال ناموفق بود.';
        unlinkBtn.disabled = false;
      }
    });
    children.push(el('div', { class: 'dcp-field-row', style: 'margin-top:8px' }, [unlinkBtn, msg]));
    return el('div', {}, children);
  }

  const connectBtn = el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button' }, 'اتصال به بله');
  let polling = false;
  connectBtn.addEventListener('click', async () => {
    if (polling) return;
    connectBtn.disabled = true;
    msg.textContent = 'در حال ساخت لینک اتصال...';
    let token;
    try {
      const res = await api.connectBale();
      token = res && res.token;
    } catch (e) {
      msg.textContent = e instanceof ApiError ? e.message : 'ساخت لینک ناموفق بود.';
      connectBtn.disabled = false;
      return;
    }
    if (!token) { msg.textContent = 'ساخت لینک ناموفق بود.'; connectBtn.disabled = false; return; }

    // Open the bot in Bale. A pop-up blocker may stop window.open, so also show a
    // tappable fallback link that carries the same deep link.
    const link = baleDeepLink(token);
    window.open(link, '_blank', 'noopener');
    msg.replaceChildren(
      el('span', {}, 'در بله دکمه‌ی Start (شروع) را بزنید. '),
      el('a', { href: link, target: '_blank', rel: 'noopener' }, 'باز کردن بله'),
    );

    // Poll /me until the webhook links the chat_id (or the token TTL elapses).
    polling = true;
    let tries = 0;
    const MAX_TRIES = 40; // 40 x 3s = 2 min
    const timer = setInterval(async () => {
      tries += 1;
      const fresh = await currentUser({ refresh: true });
      if (fresh && fresh.bale_linked) {
        clearInterval(timer);
        polling = false;
        msg.textContent = 'بله متصل شد.';
        setTimeout(() => location.reload(), 700);
      } else if (tries >= MAX_TRIES) {
        clearInterval(timer);
        polling = false;
        connectBtn.disabled = false;
        msg.replaceChildren(
          el('span', {}, 'هنوز وصل نشد. اگر Start را زده‌اید کمی صبر کنید یا دوباره تلاش کنید. '),
          el('a', { href: link, target: '_blank', rel: 'noopener' }, 'باز کردن بله'),
        );
      }
    }, 3000);
  });

  return el('div', {}, [
    el('div', { class: 'dcp-field-row' }, [connectBtn]),
    el('p', { class: 'dcp-sec-hint' }, 'با اتصال بله، یادآوری استریک و اطلاع مطلب جدید را در پیام‌رسان بله می‌گیرید. بله جایگزین ورود نیست؛ فقط کانال دریافت نوتیف است.'),
    msg,
  ]);
}

// Telegram login-linking (dentcast.org). Distinct from the messenger block
// above (that is the future NOTIFICATION integration). This lets an account
// gain Telegram as a SECOND way to sign in:
//   - already linked -> a "connected" confirmation.
//   - not linked, on a host where the widget works (.org) -> the official Login
//     Widget. Because the session cookie rides the widget's redirect to the API
//     callback, Telegram is linked to the CURRENT account (so afterwards phone
//     AND Telegram both identify the same user). Returns null where it does not
//     apply, so the section is omitted entirely.
function telegramLoginBlock(me) {
  if (me.telegram_linked) {
    const msg = el('span', { class: 'dcp-inline-msg' });
    const children = [
      el('div', { class: 'dcp-tg-linked' }, [
        el('span', { class: 'dcp-tg-linked-ico', 'aria-hidden': 'true' }, '✓'),
        el('span', {}, 'حساب تلگرام متصل است'),
      ]),
      el('p', { class: 'dcp-sec-hint' }, 'ورود سریع با تلگرام فعال است. نوتیف اما از این مسیر نمی‌رسد؛ برای دریافت یادآوری استریک و خبر مطلب جدید، بله یا نوتیف مرورگر را وصل کنید.'),
    ];
    // Allow disconnecting ONLY when the account keeps another way in (a phone),
    // so a Telegram-only user can't lock themselves out.
    if (me.phone) {
      const unlinkBtn = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, 'قطع اتصال تلگرام');
      unlinkBtn.addEventListener('click', async () => {
        unlinkBtn.disabled = true;
        msg.textContent = 'در حال قطع...';
        try {
          await api.unlinkTelegram();
          currentUser({ refresh: true });
          msg.textContent = 'تلگرام قطع شد.';
          setTimeout(() => location.reload(), 700);
        } catch (e) {
          msg.textContent = e instanceof ApiError ? e.message : 'قطع اتصال ناموفق بود.';
          unlinkBtn.disabled = false;
        }
      });
      children.push(el('div', { class: 'dcp-field-row', style: 'margin-top:8px' }, [unlinkBtn, msg]));
    } else {
      children.push(el('p', { class: 'dcp-sec-hint', style: 'margin-top:6px' },
        'برای قطع تلگرام، اول در بخش «شماره موبایل» شماره‌ات را تأیید کن تا راه ورود دیگری داشته باشی.'));
    }
    return el('div', {}, children);
  }
  if (!telegramLoginEnabled()) return null;

  const holder = el('div', { class: 'dcp-tg-holder' });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://telegram.org/js/telegram-widget.js?22';
  s.setAttribute('data-telegram-login', telegramBotUsername());
  s.setAttribute('data-size', 'large');
  s.setAttribute('data-userpic', 'false');
  s.setAttribute('data-radius', '10');
  s.setAttribute('data-request-access', 'write');
  s.setAttribute('data-auth-url', telegramCallbackUrl('/plus/profile.html'));
  holder.appendChild(s);

  return el('div', {}, [
    holder,
    el('p', { class: 'dcp-sec-hint' }, 'با اتصال تلگرام: ورود بدون کد پیامکی. حساب فعلی و اطلاعاتتان حفظ می‌شود. نوتیف از تلگرام ارسال نمی‌شود؛ کانال نوتیف، بله یا مرورگر است.'),
  ]);
}

// Google login-linking (dentcast.org; approved mockup
// .dentcast/google-login-mockup.html §4). The Telegram block's twin, with the
// one difference the provider forces: Google's button runs in POPUP mode and
// hands the page a token, so connecting is an api call here (POST /auth/google
// with the session cookie riding along -> case B, link to THIS account) and
// not a redirect. Three states:
//   - linked -> the tick, the half-hidden address, and «قطع اتصال» ONLY when the
//     account keeps another way in (a phone or Telegram) — a Google-only reader
//     must not lock themselves out.
//   - not linked, on a host where the button applies (.org) -> the button.
//   - neither -> null, so the section is omitted entirely.
function googleBlock(me) {
  if (me.google_linked) {
    const msg = el('span', { class: 'dcp-inline-msg' });
    const children = [
      el('div', { class: 'dcp-tg-linked' }, [
        el('span', { class: 'dcp-tg-linked-ico', 'aria-hidden': 'true' }, '✓'),
        el('span', {}, 'حساب گوگل متصل است'),
      ]),
    ];
    if (me.google_email) {
      children.push(el('div', { class: 'dcp-muted', dir: 'ltr', style: 'font-size:.86rem;margin-top:4px;text-align:start' }, me.google_email));
    }
    children.push(el('p', { class: 'dcp-sec-hint' },
      'ورود سریع با گوگل فعال است. ایمیل فقط برای شناختن حساب است؛ از این مسیر ایمیلی فرستاده نمی‌شود.'));
    if (me.phone || me.telegram_linked) {
      const unlinkBtn = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, 'قطع اتصال گوگل');
      unlinkBtn.addEventListener('click', async () => {
        unlinkBtn.disabled = true;
        msg.textContent = 'در حال قطع...';
        try {
          await api.unlinkGoogle();
          currentUser({ refresh: true });
          msg.textContent = 'گوگل قطع شد.';
          setTimeout(() => location.reload(), 700);
        } catch (e) {
          msg.textContent = e instanceof ApiError ? e.message : 'قطع اتصال ناموفق بود.';
          unlinkBtn.disabled = false;
        }
      });
      children.push(el('div', { class: 'dcp-field-row', style: 'margin-top:8px' }, [unlinkBtn, msg]));
    } else {
      children.push(el('p', { class: 'dcp-sec-hint', style: 'margin-top:6px' },
        'برای قطع گوگل، اول در بخش «شماره موبایل» شماره‌ات را تأیید کن تا راه ورود دیگری داشته باشی.'));
    }
    return el('div', {}, children);
  }
  if (!googleLoginEnabled()) return null;

  const holder = el('div', { class: 'dcp-google-holder', 'data-dc-google-link': '' });
  const msg = el('div', { class: 'dcp-modal-msg', role: 'status' });
  mountGoogleButton(holder, {
    text: 'continue_with',
    onCredential: async (credential) => {
      msg.textContent = 'در حال اتصال...';
      try {
        await api.googleLogin(credential, '/plus/profile.html');
        currentUser({ refresh: true });
        msg.textContent = 'حساب گوگل وصل شد.';
        setTimeout(() => location.reload(), 700);
      } catch (e) {
        msg.textContent = e instanceof ApiError ? e.message : 'اتصال ناموفق بود.';
      }
    },
    onError: () => { msg.textContent = 'دکمه‌ی گوگل بارگذاری نشد.'; },
  });
  return el('div', {}, [
    holder,
    msg,
    el('p', { class: 'dcp-sec-hint' }, 'با اتصال گوگل: ورود بدون کد پیامکی، از هر کشوری. حساب فعلی و اطلاعاتتان حفظ می‌شود.'),
  ]);
}

/**
 * کد معرف — services/referrals.ts. Two states: no code yet (a name input with
 * a live preview of the final code, and an explicit irreversible-commit
 * confirm — decision 2.7: this code goes out on WhatsApp/stories and can
 * never be renamed or re-minted), or an existing code (copy + share link +
 * counts-only stats, decision 2.13 — never who used it).
 */
function referralCreateBlock(me) {
  const aliasInput = el('input', {
    type: 'text', class: 'dcp-input', dir: 'ltr', maxlength: '16',
    placeholder: 'مثلاً dentmaster', autocomplete: 'off',
  });
  const digits = me.phone ? me.phone.slice(-2) : 'XX';
  const preview = el('p', { class: 'dcp-sec-hint' });
  const msg = el('span', { class: 'dcp-inline-msg' });
  const createBtn = el('button', {
    class: 'dcp-btn dcp-btn-primary', type: 'button', disabled: 'disabled',
  }, 'ساخت کد');
  const confirmArea = el('div', {});

  // A disabled «ساخت کد» with no word beside it reads as broken; when what is
  // typed cannot become a code, the preview line says which rule it misses.
  const refreshPreview = () => {
    const alias = aliasInput.value.trim().toLowerCase();
    const valid = /^[a-z]{4,16}$/.test(alias);
    createBtn.disabled = !valid;
    preview.classList.toggle('is-err-text', !valid && !!alias);
    if (valid) preview.textContent = `کد نهایی‌ات: ${alias}${digits}`;
    else if (!alias) preview.textContent = '';
    else if (/[^a-z]/.test(alias)) preview.textContent = 'فقط حروف انگلیسیِ a تا z — بدون عدد، فاصله یا حروف فارسی.';
    else preview.textContent = alias.length < 4 ? 'دست‌کم ۴ حرف لازم است.' : 'حداکثر ۱۶ حرف.';
  };
  aliasInput.addEventListener('input', refreshPreview);

  createBtn.addEventListener('click', () => {
    const alias = aliasInput.value.trim().toLowerCase();
    if (!/^[a-z]{4,16}$/.test(alias)) return;
    confirmArea.replaceChildren(confirmStrip(
      `کد «${alias}${digits}» برای همیشه ثابت می‌ماند و دیگر قابل تغییر نیست. بسازم؟`,
      async () => {
        try {
          await api.referralMint(alias);
          msg.textContent = 'کد ساخته شد.';
          setTimeout(() => location.reload(), 700);
        } catch (e) {
          msg.textContent = e instanceof ApiError ? e.message : 'ساخت کد ناموفق بود.';
          throw e; // confirmStrip re-enables its own «بله» button on throw
        }
      },
      { yesText: 'بله، بساز' },
    ));
  });

  return el('div', {}, [
    el('p', { class: 'dcp-sec-hint', style: 'margin:0 0 10px' },
      'یک نامِ لاتینِ ۴ تا ۱۶ حرفی بساز؛ دو رقم آخر موبایلت خودکار به تهش اضافه می‌شود.'),
    el('div', { class: 'dcp-field-row' }, [aliasInput, createBtn]),
    preview,
    confirmArea,
    msg,
  ]);
}

function referralCodeBlock(stats) {
  const codeEl = el('code', { dir: 'ltr' }, stats.code);
  const copyBtn = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, 'کپی کد');
  copyBtn.addEventListener('click', (e) => copyToClipboard(stats.code, e.currentTarget, 'کپی شد ✓'));

  const shareBtn = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, 'کپی لینک اشتراک‌گذاری');
  shareBtn.addEventListener('click', (e) => copyToClipboard(
    `https://dentcast.ir/plus/pricing.html?ref=${stats.code}`, e.currentTarget, 'کپی شد ✓',
  ));

  return el('div', {}, [
    el('div', { class: 'dcp-referral-code-row' }, [codeEl, copyBtn, shareBtn]),
    el('div', { class: 'dcp-records' }, [
      el('div', {}, [el('b', {}, faNum(stats.purchased_count)), el('span', {}, 'خرید قطعی‌شده')]),
      el('div', {}, [el('b', {}, faNum(stats.used_count)), el('span', {}, 'استفاده از کد')]),
      // Earned, not available: the two differ the moment a purchase spends
      // some, and the sentence below is what reports what is left.
      el('div', {}, [el('b', {}, '٪' + faNum(stats.earned_percent)), el('span', {}, 'اعتبار کسب‌شده')]),
    ]),
    el('p', { class: 'dcp-sec-hint' },
      !stats.earned_percent
        ? 'هر کس با این کد در صفحهٔ پرداخت مشترک شود، ٪۲۰ از اولین خریدش کم می‌شود و ٪۱۰ به صندوقچهٔ تخفیف تو اضافه می‌شود.'
        : stats.available_percent
          ? `٪${faNum(stats.available_percent)} از اعتبار معرفی‌ات هنوز در صندوقچهٔ تخفیف است. `
            // The box, not this one source, decides what a purchase takes, so
            // the sentence states the box's rule rather than a figure.
            + `هر خرید تا ٪${faNum(10)} از کل صندوقچه برمی‌دارد.`
          : 'همهٔ اعتبار معرفی‌ات مصرف شده. معرفی بعدی دوباره صندوقچه را پر می‌کند.'),
  ]);
}

/**
 * What the code IS and what it is worth — shown in BOTH states, above the
 * form and above the code alike.
 *
 * Neither state said it before: the create form explained only how to spell a
 * code («یک نامِ لاتینِ ۴ تا ۱۶ حرفی بساز») and the minted state jumped
 * straight to counters. So the one question a reader actually has — «این به
 * چه دردم می‌خورد؟» — went unanswered on the only surface that could answer
 * it, and a person with no answer does not go and share a code.
 *
 * All four lines matter and none is decoration: the ٪۲۰ is what makes the
 * code worth sending, the ٪۱۰ is what makes it worth YOUR while, the box's
 * per-purchase cap is the thing that would otherwise read as a broken promise
 * the first time ٪۲۵ of credit took ٪۱۰ off a purchase, and the last line is
 * the one most readers get wrong: a free account earns and keeps credit
 * exactly like a paid one, which is precisely the reader this program needs
 * to reach.
 */
function referralAbout() {
  return el('div', { class: 'dcp-referral-about' }, [
    el('p', {}, 'کد معرف، کدِ شخصیِ توست برای دعوتِ همکارها و دوستانت.'),
    el('ul', {}, [
      el('li', {}, `هر کس کدت را در صفحهٔ پرداخت وارد کند، ٪${faNum(20)} از اولین خریدش کم می‌شود.`),
      el('li', {}, `به‌ازای هر کسی که با کدت واقعاً مشترک شود، ٪${faNum(10)} اعتبار به صندوقچهٔ تخفیفت اضافه می‌شود.`),
      el('li', {}, `صندوقچه سقف جمع‌شدن ندارد. هر خرید تا ٪${faNum(10)} از آن برمی‌دارد و باقی‌اش، حتی بخشی از یک اعتبار، برای خریدهای بعد می‌ماند.`),
      el('li', {}, 'لازم نیست خودت پریمیوم باشی. اعتبار در صندوقچه می‌ماند تا روزی که خودت خرید کنی.'),
    ]),
  ]);
}

/**
 * The section always renders, even when /referral could not be reached.
 *
 * It used to be dropped entirely on any failure (`referral ? [section] : []`
 * over a `.catch(() => null)`), which is how the whole feature stayed
 * invisible after it shipped: the API container had not been rebuilt, every
 * call 404'd, and the profile said nothing at all — so «ساخته نشده» and
 * «سرویس بالا نیست» looked identical from the outside, including to the
 * founder. Same argument as premium-cta.js's `unreachableGate`: "we could not
 * ask" is a third answer and must never be rendered as one of the other two.
 */
function referralBlock(me, referral) {
  if (!referral) {
    return el('p', { class: 'dcp-sec-hint', style: 'margin:0' },
      'کد معرف فعلاً در دسترس نیست. کمی بعد دوباره سر بزن.');
  }
  return el('div', {}, [
    referralAbout(),
    referral.code ? referralCodeBlock(referral) : referralCreateBlock(me),
  ]);
}

// Phone section. For an account that already has a phone, just show it. For a
// phone-LESS account (typically Telegram-only, since Telegram never gives us the
// phone), offer an OTP step to prove a phone and RECOVER/MERGE an older phone
// account — reuniting a Telegram login with a pre-existing streak/history.
function phoneBlock(me) {
  if (me.phone) return el('div', { dir: 'ltr', class: 'dcp-phone' }, me.phone);

  const phoneInput = el('input', {
    type: 'tel', inputmode: 'numeric', class: 'dcp-input',
    placeholder: '09xxxxxxxxx', dir: 'ltr', autocomplete: 'tel',
  });
  const msg = el('span', { class: 'dcp-inline-msg' });
  const sendBtn = el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button' }, 'دریافت کد');
  const codeArea = el('div', {});

  const container = el('div', {}, [
    el('p', { class: 'dcp-sec-hint', style: 'margin:0 0 10px' },
      'اتصال شماره موبایل اختیاری است و لازم نیست. فقط اگر قبلاً با شماره موبایل (ایران) حساب و استریک داشتی، برای یکی‌شدنِ حساب‌ها و بازگشتِ پیشرفت، شماره‌ات را تأیید کن.'),
    el('div', { class: 'dcp-field-row' }, [phoneInput, sendBtn]),
    codeArea,
    msg,
  ]);

  let phone = '';
  sendBtn.addEventListener('click', async () => {
    phone = phoneInput.value.trim();
    if (!phone) { msg.textContent = 'شماره را وارد کن.'; return; }
    sendBtn.disabled = true;
    msg.textContent = 'در حال ارسال کد...';
    try {
      const res = await api.requestOtp(phone);
      msg.textContent = '';
      buildCodeStep(res && res.dev_code);
    } catch (e) {
      msg.textContent = e instanceof ApiError ? e.message : 'ارسال کد ناموفق بود.';
      sendBtn.disabled = false;
    }
  });

  function buildCodeStep(devCode) {
    codeArea.replaceChildren();
    const codeInput = el('input', {
      type: 'text', inputmode: 'numeric', class: 'dcp-input',
      placeholder: 'کد پیامک‌شده', dir: 'ltr', maxlength: '6', autocomplete: 'one-time-code',
    });
    const verifyBtn = el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button' }, 'تأیید و ادغام');
    codeArea.append(
      el('div', { class: 'dcp-field-row', style: 'margin-top:8px' }, [codeInput, verifyBtn]),
      devCode ? el('div', { class: 'dcp-modal-devhint' }, 'کد تست: ' + faNum(devCode)) : el('span', {}),
    );
    setTimeout(() => codeInput.focus(), 30);

    verifyBtn.addEventListener('click', async () => {
      const code = codeInput.value.trim();
      if (!code) { msg.textContent = 'کد را وارد کن.'; return; }
      verifyBtn.disabled = true;
      msg.textContent = 'در حال بررسی...';
      try {
        const res = await api.linkPhone(phone, code);
        currentUser({ refresh: true });
        msg.textContent = res && res.merged
          ? 'حساب قبلی‌ات پیدا و یکی شد؛ پیشرفتت برگشت.'
          : 'شماره ثبت شد.';
        setTimeout(() => location.reload(), 900);
      } catch (e) {
        msg.textContent = e instanceof ApiError ? e.message : 'تأیید ناموفق بود.';
        verifyBtn.disabled = false;
      }
    });
  }

  return container;
}

export async function renderProfile(root, { me: preMe } = {}) {
  root.replaceChildren(el('div', { class: 'dcp-loading' }, 'در حال بارگذاری...'));
  const [me, stats, league, achievements, referral, certs] = await Promise.all([
    preMe ? Promise.resolve(preMe) : api.me().catch(() => null),
    api.profileStats().catch(() => ({ week: [], month_vs_month: null, records: {} })),
    api.league().catch(() => null),
    // Every other block on this page survives its own request failing; this one
    // does too. A profile that will not load because the trophy shelf is down
    // would be a poor trade for a decoration.
    api.achievements().catch(() => null),
    // کد معرف. Same rule: a down /referral must not cost the rest of the page.
    api.referralGet().catch(() => null),
    // گواهی‌ها. Same rule again; and an empty list renders no section at all.
    api.certificates().catch(() => null),
  ]);
  if (!me) { root.replaceChildren(el('div', { class: 'dcp-gate' }, 'برای دیدن پروفایل وارد شوید.')); return; }

  const achBody = achievementsBody(achievements);
  const discBody = discountBody(achievements);
  const certBody = certificatesBody(certs);

  // Same contract as the account menu's «خروج» (header.js): say something while
  // it runs, and never navigate away on a failure — the session cookie is
  // httpOnly, so a logout that did not reach the server has cleared nothing and
  // the homepage would simply show the reader signed in again.
  const logoutBtn = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, 'خروج از حساب');
  logoutBtn.addEventListener('click', async () => {
    if (logoutBtn.disabled) return;
    logoutBtn.disabled = true;
    const label = logoutBtn.textContent;
    logoutBtn.textContent = 'در حال خروج…';
    try {
      await api.logout();
    } catch (_) {
      logoutBtn.disabled = false;
      logoutBtn.textContent = label;
      toast('خروج انجام نشد؛ ارتباط با سرور برقرار نشد.', { icon: '⚠️' });
      return;
    }
    location.href = '/';
  });

  const googleBody = googleBlock(me);

  root.replaceChildren(
    // Plus 2.0 skin: the heading wears the reader's avatar (first letter of
    // the display name) and the name itself, both drawn by CSS from these two
    // attributes; the word «پروفایل» stays the element's text.
    el('div', { class: 'dcp-dash-hello', 'data-initial': (me.display_name || '').trim().slice(0, 1), 'data-name': me.display_name || '' }, 'پروفایل'),
    section('نام مستعار', pseudonymBlock(me)),
    // Directly under the pseudonym (founder's call, 2026-08-13): the code is
    // built FROM a name the reader chooses, so it reads as the second half of
    // the same act. id:'referral' is the deep-link anchor. Never conditional —
    // see referralBlock().
    section('کد معرف', referralBlock(me, referral), 'referral'),
    section('پلن', planBlock(me)),
    // «صندوقچهٔ تخفیف» is its own section and not a strip inside
    // «افتخارات»: a money box under a trophy heading announced one subject
    // and showed another. It sits beside «پلن» because that is the question
    // it answers, and it renders only when there is a position to report
    // (discountBody returns null otherwise). The title is also the icon key
    // in util.js SECTION_ICONS, which matches it exactly.
    ...(discBody ? [section('صندوقچهٔ تخفیف', discBody, 'discounts')] : []),
    section('هفته شما', stats.week && stats.week.length ? weekStrip(stats.week) : el('div', { class: 'dcp-muted' }, '—')),
    section('رکوردها', el('div', { class: 'dcp-records' }, [
      el('div', {}, [el('b', {}, faNum(stats.records?.current_streak || 0)), el('span', {}, 'استریک فعلی')]),
      el('div', {}, [el('b', {}, faNum(stats.records?.longest_streak || 0)), el('span', {}, 'بلندترین استریک')]),
    ])),
    // «افتخارات» sits between رکوردها and لیگ من on purpose: records are the raw
    // numbers it is built from, and the league is where its two medals are won.
    ...(achBody ? [section('افتخارات', achBody, 'achievements')] : []), // #achievements: report.js's badge tiles + the GATE map land here
    // Directly under «افتخارات», and drawn in the same wall vocabulary: a
    // certificate is the other thing this reader has to show for the work,
    // and the two shelves are read together (founder, 2026-09-12).
    ...(certBody ? [section('گواهی‌نامه‌ها', certBody, 'certificates')] : []),
    ...(league ? [section('لیگ من', leagueEntryButton(league))] : []),
    section('مقایسه ماه به ماه', stats.month_vs_month ? monthCompare(stats.month_vs_month) : el('div', { class: 'dcp-muted' }, '—')),
    section(me.phone ? 'شماره موبایل' : 'شماره موبایل (اختیاری)', phoneBlock(me), 'phone'),
    // Google login (dentcast.org): connect / connected. Omitted where it does
    // not apply, so .ir readers see exactly the page they saw before.
    ...(googleBody ? [section('حساب گوگل', googleBody, 'google')] : []),
    // Telegram (login + notifications) + Bale (notifications only). `connect` is the
    // deep-link anchor the homepage Bale/Telegram chips scroll to.
    section('اتصال به پیام‌رسان‌ها', messengerBlock(me), 'connect'),
    section('یادآوری‌ها', remindersBlock(me), 'reminders'), // #reminders: the پریمیوم tab's پیامک card lands here
    el('div', { class: 'dcp-dash-sec' }, [logoutBtn]),
  );

  // A calm surface: the reader opened this themselves, so a card in front of it
  // is not an interruption. Deliberately AFTER the page is painted — landing on
  // a loading spinner with a celebration over it would be the wrong order — and
  // never on an article page, where the dot on the account icon is the whole
  // announcement.
  maybeCelebrate(me);
}
