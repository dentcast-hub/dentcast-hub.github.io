// DentCast Plus - client config and shared constants.
// Progressive enhancement only: nothing here runs for anonymous visitors until
// they choose the workbench or the homepage card. No em dashes in Persian copy.

// --- API base with failover -------------------------------------------------
// Final hostnames are set at deploy. The client tries the primary, falls back
// to the secondary (health-checked). Override in a page via window.DENTCAST_PLUS.
const OVERRIDE = (typeof window !== 'undefined' && window.DENTCAST_PLUS) || {};

function defaultBases() {
  const h = location.hostname;
  if (h === 'localhost' || h === '127.0.0.1' || h === '') {
    return ['http://localhost:8787'];
  }
  // Each site talks to its OWN api host FIRST, so the session cookie stays
  // same-site (SameSite=Lax). Order is critical: if .ir picked api.dentcast.org
  // first (once that host exists behind a Cloudflare Worker), it would be
  // cross-site and the cookie would be dropped — breaking .ir login. The other
  // host is only a fallback for read-only resilience (same container behind both).
  if (h.indexOf('dentcast.org') !== -1) return ['https://api.dentcast.org', 'https://api.dentcast.ir'];
  return ['https://api.dentcast.ir', 'https://api.dentcast.org'];
}

export const API_BASES = OVERRIDE.apiBases || defaultBases();

// --- Static mode (a cut of Iran's international link) -----------------------
// The plan for a full cut: dentcast.ir keeps serving readers inside Iran with
// everything (every dependency it has is domestic, the API included), while
// dentcast.org keeps serving readers ABROAD as a plain static site — its API
// is a Cloudflare Worker in front of a container in Iran, so during a cut it
// does not refuse, it HANGS, and every page would sit in «waiting for /me».
//
// STATIC_HOSTS is the founder's switch: put 'dentcast.org' in it and push
// (Cloudflare Pages deploys .org from GitHub, which still works during a
// cut), and on that host api.js answers every request at once with «could
// not ask» — the same 'error' state every surface already renders — so no
// page ever waits on an API that is not there. It is keyed by HOSTNAME so it
// can never reach dentcast.ir even if the same commit is deployed there.
// Empty means off, and off changes nothing. Flipping it changes this file,
// which is in the module graph: run `python3 tools/asset_version.py --bump`
// in the same commit or returning browsers keep the old copy.
// Manual: .dentcast/offline-publish.md
// ON since 2026-12-20: the API container answers Iranian IPs only, so the
// Cloudflare Worker behind api.dentcast.org gets no answer (504). Paired with
// the .org gate below. Back to [] once the container takes traffic from abroad.
export const STATIC_HOSTS = ['dentcast.org'];

export function staticMode() {
  if (OVERRIDE.staticMode === true) return true;
  const h = (typeof location !== 'undefined' && location.hostname) || '';
  return STATIC_HOSTS.some((x) => h === x || h.endsWith('.' + x));
}

// --- .org gate (RETIRED) ----------------------------------------------------
// api.dentcast.org is now wired: a Cloudflare Worker on api.dentcast.org proxies
// to the same container, so .org has a same-site API and the SameSite=Lax session
// cookie works (the API sets a host-only cookie). .org therefore runs the NATIVE
// OTP flow exactly like .ir. isOrgHost() returns false so every .org gate below
// becomes a no-op in one place; the now-dead openOrgNotice / irMirrorUrl paths and
// their call sites can be deleted later. Flip this back to the ORG_HOSTS check
// only if api.dentcast.org is ever down.
export const ORG_HOSTS = ['dentcast.org', 'www.dentcast.org'];

// RE-ENABLED 2026-12-20 (api.dentcast.org down, see STATIC_HOSTS): every Plus
// entry point on .org opens the «ادامه در dentcast.ir» notice, and a /plus/
// page opened on .org moves to the same path on .ir at once. To retire again:
// return false here, STATIC_HOSTS = [], asset_version.py --bump.
export function isOrgHost() {
  const h = (typeof location !== 'undefined' && location.hostname) || '';
  return ORG_HOSTS.indexOf(h) !== -1;
}

if (isOrgHost() && location.pathname.indexOf('/plus/') === 0) {
  location.replace(irMirrorUrl());
}

// The same path on the .ir host, so the reader is not thrown out of their
// article (only the hostname changes; path + query + hash are preserved).
export function irMirrorUrl() {
  return 'https://dentcast.ir' + location.pathname + location.search + location.hash;
}

// --- never cross the mirror boundary ----------------------------------------
// The two sites are mirrors of the same content with SEPARATE sessions: the API
// sets a host-only cookie and each site talks to its own api host (see
// defaultBases above). So a link naming the OTHER mirror does not merely change
// the domain, it signs the reader out for the page it lands on.
//
// 2026-08-10 is why this exists. An اطلاعیه linked
// https://dentcast.ir/plus/pricing.html; every reader signed in on .org who
// followed it arrived anonymous, and the pricing page's discounts are personal
// — so they were quoted the public price with nothing on screen saying it was
// not theirs. The founder found it on their own announcement.
//
// Any link pointing at either mirror is therefore re-aimed at the mirror the
// reader is already on; path, query and hash are preserved. Anything else — a
// DOI, a Drive folder, any external site — is returned untouched. The point is
// not to rewrite links, it is to never throw somebody across a session
// boundary without telling them.
const MIRROR_HOSTS = ['dentcast.ir', 'www.dentcast.ir', 'dentcast.org', 'www.dentcast.org'];

export function sameMirrorUrl(url) {
  if (!url) return url;
  try {
    const u = new URL(url, location.href);
    if (MIRROR_HOSTS.indexOf(u.hostname) === -1) return url;
    return location.origin + u.pathname + u.search + u.hash;
  } catch (_) {
    return url; // not parseable as a URL: hand it back rather than lose the link
  }
}

// The price list, mirrored client-side.
//
// The server is the authority and its answer always wins — but the page must be
// READABLE before that answer arrives, and still readable if it never does.
// Everything a visitor came here to learn (what it costs, what the terms are,
// what they get) is static; only "can we take money today" and "does this plan
// still fit under this month's ceiling" genuinely need the API. Gating the whole
// page on that call meant a visitor saw an error instead of a price whenever the
// API was slow, down, or simply not deployed yet.
//
// The table is the price list, not a rate to multiply: since 2026-08-07 a longer
// term costs LESS per month (1,200,000 / 1,100,000 / 1,000,000 toman a month), so
// there is no single monthly figure the three prices can be derived from. Mirrors
// PAYMENT_PLAN_PRICES on the API — keep the two in step.
export const PLAN_PRICES_RIAL = {
  1: 12000000, // 1,200,000 toman
  3: 33000000, // 3,300,000 toman  (1,100,000 a month)
  6: 60000000, // 6,000,000 toman  (1,000,000 a month)
};

export const PLAN_MONTHS = Object.keys(PLAN_PRICES_RIAL).map(Number).sort((a, b) => a - b);

// The cheapest per-month rate on the list — what «از ماهی … تومان» quotes. NOT
// the one-month price, and nothing is priced from it.
export const FROM_MONTHLY_RIAL = Math.min(
  ...PLAN_MONTHS.map((m) => PLAN_PRICES_RIAL[m] / m),
);

// The out-of-country route, mirrored for the same reason as the prices above:
// the section must be READABLE before the API answers, and still readable if it
// never does. Every value here is configuration, not state — the server's copy
// wins whenever it is reachable, and this is what the page shows meanwhile.
//
// It matters more here than for the rial plans: somebody abroad has no other
// route at all, so a section that renders nothing until an API call succeeds
// renders nothing at all for the exact person it was built for.
export const GIFT_CARD = {
  months: 10,
  amount_usd: 100,
  kind: 'apple_us',
  recipient_email: 'foad.shahabian@gmail.com',
};

// The bank-transfer rail (واریز به شبا), mirrored for the same reason as
// GIFT_CARD above. Mirrors BANK_TRANSFER_* on the API — keep the two in step.
export const BANK_TRANSFER = {
  iban: 'IR110560930380000825945001',
  holder: 'فؤاد شهابیان مقدم',
  bank_name: 'بانک سامان',
  telegram: 'dentcast_support',
  // Copy, not arithmetic: the page SAYS what the student discount is, and the
  // founder writes the actual amount onto the claim. Mirrored so the sentence
  // is right even on an API that predates it.
  student_discount_percent: 15,
  student_months: 6,
};

// --- payments are .ir-only --------------------------------------------------
// NOT the same question as isOrgHost() above, which gates the whole .org site
// and is currently off. This one is a fact about the payment gateway rather
// than a policy we chose: the Zibal merchant is registered to dentcast.ir, its
// e-namad is issued for that domain, and the callback URL it will accept lives
// there. A purchase begun on .org cannot be completed, whatever the .org gate
// is set to — so it has to move BEFORE the customer picks a plan, not after.
export function paymentsHost() {
  return 'https://dentcast.ir';
}

/** True when a purchase started here could not be finished. */
export function paymentsNeedIrHost() {
  // The dev/localhost default is "fine": a local build has no gateway anyway,
  // and bouncing a developer to production would be absurd.
  const h = location.hostname;
  if (h === 'localhost' || h === '127.0.0.1' || h === '') return false;
  return h.indexOf('dentcast.ir') === -1;
}

/** Where to send them: the same page, on the host that can take the money. */
export function paymentsIrUrl(path) {
  return paymentsHost() + (path || location.pathname + location.search + location.hash);
}

// --- Web Push (VAPID) -------------------------------------------------------
// Public application-server key for browser push. Safe to embed (it is public).
// Override via window.DENTCAST_PLUS.vapidPublicKey; if left empty, the client
// fetches it from the API (/push/public-key) at subscribe time.
export const VAPID_PUBLIC_KEY = OVERRIDE.vapidPublicKey || '';

// --- Telegram Login ---------------------------------------------------------
// Each site uses its OWN bot, because a bot's /setdomain binds it to exactly ONE
// domain: @Dentcast_bot -> dentcast.org, @Dentcast_irbot -> dentcast.ir. The
// widget only renders on its bot's domain, so we pick the username by host. The
// bot username is public. The Telegram USER id is global (same across bots), so
// the same person is ONE account across both sites. The widget redirects to the
// API's /auth/telegram/callback, which verifies the payload against either bot's
// SECRET token server-side.
const TELEGRAM_BOT_USERNAME_ORG = OVERRIDE.telegramBotUsername || 'Dentcast_bot';
const TELEGRAM_BOT_USERNAME_IR = OVERRIDE.telegramBotUsernameIr || 'Dentcast_irbot';

// The bot username for the current host (.ir -> the .ir bot; else the .org bot).
export function telegramBotUsername() {
  return location.hostname.indexOf('dentcast.ir') !== -1
    ? TELEGRAM_BOT_USERNAME_IR
    : TELEGRAM_BOT_USERNAME_ORG; // .org hosts and the dev default
}

// Telegram login is shown ONLY on .org. On .ir it is deliberately hidden:
// Telegram is filtered in Iran and the widget loads from telegram.org /
// oauth.telegram.org, so the button would be broken for non-VPN users — exactly
// the .ir audience. .ir uses phone/OTP now and gets "Login with Bale" (domestic,
// unfiltered) later. The .ir bot (@Dentcast_irbot) and the multi-token backend
// stay wired, so re-enabling .ir Telegram is just widening the check below.
// Set window.DENTCAST_PLUS.forceTelegramLogin = true to preview it anywhere.
export function telegramLoginEnabled() {
  if (OVERRIDE.forceTelegramLogin) return true;
  return location.hostname.indexOf('dentcast.org') !== -1;
}

// The absolute auth-url the widget redirects to. It is a top-level navigation
// (not a fetch), so we target the primary same-site API base directly rather
// than the health-checked failover list. `origin` + `return_to` tell the
// callback where to send the browser back after it sets the session cookie.
// --- Google Login -----------------------------------------------------------
// «Sign in with Google» for the reader abroad, who has no Iranian SIM for the
// OTP and until now had Telegram alone. The client id is PUBLIC by design (it
// names our OAuth client to Google and is the `aud` the API checks on every
// token); the secret half of that client is never used anywhere, because the
// ID token is verified against Google's published keys, not exchanged.
//
// Empty = the button is never drawn and the API answers not_configured, so
// the site is unchanged until the founder's OAuth client exists. Fill it here
// (or override per page via window.DENTCAST_PLUS.googleClientId).
const GOOGLE_CLIENT_ID_DEFAULT = '890346363080-gfihhhqfu0kal44htd5eeohj0oc73atc.apps.googleusercontent.com';
export const GOOGLE_CLIENT_ID = OVERRIDE.googleClientId || GOOGLE_CLIENT_ID_DEFAULT;

// Shown ONLY on .org, like Telegram, by the founder's decision (1405/07/09):
// Google is not filtered in Iran, but the .ir site misbehaves behind a VPN and
// Google misbehaves without one, so on .ir the button would ask a reader to
// toggle their VPN twice inside one login. The API accepts the token from
// either host, so widening this is the whole change if that ever flips.
// Set window.DENTCAST_PLUS.forceGoogleLogin = true to preview it anywhere.
export function googleLoginEnabled() {
  if (!GOOGLE_CLIENT_ID) return false;
  if (OVERRIDE.forceGoogleLogin) return true;
  return location.hostname.indexOf('dentcast.org') !== -1;
}

export function telegramCallbackUrl(returnTo) {
  const qs = new URLSearchParams({
    origin: location.origin,
    return_to: returnTo || '/plus/',
  });
  return API_BASES[0] + '/auth/telegram/callback?' + qs.toString();
}

// --- Bale (بله) notifications -----------------------------------------------
// Bale is a NOTIFICATION channel only — there is NO login widget and no "Login
// with Bale". A user connects it from their profile: the connect button asks the
// API for a one-time token, opens the Bale bot deep link `ble.ir/<bot>?start=<token>`,
// and once the user presses Start the bot webhook links their chat_id. The bot
// username is public. Unlike Telegram login (which is .org-only because Telegram
// is filtered in Iran), Bale is the DOMESTIC, unfiltered channel and is shown on
// BOTH sites. Override the username via window.DENTCAST_PLUS.baleBotUsername.
const BALE_BOT_USERNAME = OVERRIDE.baleBotUsername || 'dentcast_bot';

export function baleBotUsername() {
  return BALE_BOT_USERNAME;
}

// Bale is available everywhere. Kept as a function for symmetry with
// telegramLoginEnabled(), so a page can force it off via the override if needed.
export function baleEnabled() {
  return OVERRIDE.baleEnabled !== false;
}

// The deep link the connect button opens. Pressing Start in Bale sends
// `/start <token>` to the bot, whose webhook links this account to the chat_id.
export function baleDeepLink(token) {
  return 'https://ble.ir/' + baleBotUsername() + '?start=' + encodeURIComponent(token);
}

// --- content_id from the canonical URL --------------------------------------
// content_id = page path without leading slash and without ".html".
// e.g. /chairside/chairside-25.html -> "chairside/chairside-25". Unique across
// content types and reversible to the canonical URL for the tree/archive map.
export function detectContentId() {
  let path;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical && canonical.href) {
    try { path = new URL(canonical.href).pathname; } catch (_) { path = location.pathname; }
  } else {
    path = location.pathname;
  }
  return path.replace(/^\/+/, '').replace(/\.html$/i, '') || 'index';
}

// The prose container a user highlights inside. First match wins.
// .ep-box is the episode/promptologist shell. It's included so the workbench can
// mount on text promptologist pages; audio episode pages (which also use .ep-box)
// are excluded separately by the #ep-audio gate in plus.js (podcasts get the
// "seen" tick, not the workbench).
export const PROSE_SELECTORS = ['.text-box', '.glass-box', '.content-box', '.ep-box'];

// The FIRST prose box, in document order — what findProseRoot() used to return
// on its own. It stays exported because it is still the right ANCHOR: the
// میز کار bar goes immediately above the article's opening box, which is not
// necessarily the same element as the article's body (see findProseRoot below).
// `scope` is a container on the desktop shell, where the article is injected
// into the homepage and a document-wide query would find the homepage's own
// boxes first.
export function findProseBox(scope = document) {
  for (const sel of PROSE_SELECTORS) {
    const el = scope === document ? document.querySelector('main ' + sel + ', ' + sel) : scope.querySelector(sel);
    if (el) return el;
  }
  return null;
}

// The readable body of the article, as ONE element — the scope every reading
// feature measures itself against (the workbench's selections and anchors, the
// reading tracker's length + end-of-article test, the sponsor card's placement).
//
// Most pages wrap their whole body in a single box, so that box IS the article.
// But the legacy NoteCast template splits the body across SIBLING boxes — one
// `<div class="glass-box">` per section, eight of them on notecast/episode-6 —
// and returning just the first of those made the other seven invisible to every
// one of those features. The workbench drops any selection whose range is not
// inside its root, silently (workbench.js _captureSelection), so on 26 NoteCast
// pages selecting text and pressing «هایلایت» did nothing at all, with no error
// to explain it: on episode-6 only 7% of the article could be highlighted, and
// on episode-23/24 the one reachable box is «منبع و اعتبار», so none of the body
// could (user report, 2026-08-11).
//
// So: when the first box has SIBLINGS of its own kind, the article is the parent
// that holds them. The widening is deliberately confined to that one shape —
// same selector, same parent, and never past the article shell — so a page whose
// body is a single box resolves to exactly the element it always did, which is
// every page on the site but those 26.
export function findProseRoot(scope = document) {
  const first = findProseBox(scope);
  if (!first) return null;
  const parent = first.parentElement;
  if (!parent) return first;
  // Never widen out of the article: on a document-wide lookup that bound is the
  // article shell (no shell → no widening at all), and in the shell it is the
  // container the article was injected into.
  const limit = scope === document ? document.querySelector('main.article-content-wrap') : scope;
  if (!limit || !limit.contains(parent)) return first;
  const sel = PROSE_SELECTORS.find((s) => first.matches(s));
  const siblings = Array.from(parent.children).filter((c) => c.matches(sel)).length;
  return siblings > 1 ? parent : first;
}

// The LAST prose box — the element anything that belongs UNDER the article
// hangs off. The third of a set, and the distinction between the three is the
// whole point of having them:
//
//   findProseBox()  — the first box. The anchor for what goes ABOVE the article
//                     (the action row).
//   findProseRoot() — the readable body as one element, for measuring.
//   findProseEnd()  — the last box. The anchor for what goes BELOW it.
//
// On every page whose body is a single box all three agree, which is why using
// the wrong one was invisible for as long as it was: گفت‌وگوی زیر مطلب anchored
// on findProseBox() and landed correctly on 400-odd pages. On the 26 legacy
// NoteCast pages whose body is a row of SIBLING boxes it landed after box 1 of
// 8 — a conversation halfway through the article, with seven sections of it
// still to come.
//
// findProseRoot() is not the answer on those pages either: its widening returns
// the PARENT, which there is `main.article-content-wrap` itself, so inserting
// after it would put the block outside the article shell entirely.
export function findProseEnd(scope = document) {
  const first = findProseBox(scope);
  if (!first) return null;
  const root = findProseRoot(scope);
  if (root === first) return first; // one box: it is both ends of the article
  const sel = PROSE_SELECTORS.find((s) => first.matches(s));
  // Only the boxes that are the root's own children — a box nested inside one
  // of them is part of that section, not a section of its own.
  const boxes = Array.from(root.children).filter((c) => c.matches(sel));
  return boxes.length ? boxes[boxes.length - 1] : first;
}

// --- Highlighter palette + labels (Persian) ---------------------------------
export const PALETTE = [
  { key: 'yellow', fa: 'زرد', css: '#ffe08a' },
  { key: 'green', fa: 'سبز', css: '#b7e4b0' },
  { key: 'blue', fa: 'آبی', css: '#a9d3f5' },
  { key: 'pink', fa: 'صورتی', css: '#f6b8cf' },
  { key: 'red', fa: 'قرمز', css: '#ff8080' },
];

export const LABELS = [
  { key: 'important', fa: 'مهم' },
  { key: 'unclear', fa: 'مبهم' },
  { key: 'clinical_pearl', fa: 'نکته بالینی' },
];

// --- reading completion -----------------------------------------------------
// Folders whose content cannot earn a completion, so no surface may show them a
// progress number. LiteCast is excluded from `article_completed` by name in
// plus.js (it has its own streak signal) and has no audio for
// `episode_listened`; PhotoCast has no article body at all. For both, the only
// route into «خوانده‌شده» is a highlight, so a percentage over them measures
// nothing and reads as broken — «۰ از ۳۶» on the LiteCast landing page for
// everybody, forever.
//
// Lived in dashboard.js as PROGRESS_EXCLUDE until the seen-tick bar needed the
// same answer. One list, because two would drift and only one of them would be
// noticed.
export const PROGRESS_EXCLUDE = new Set(['photocast', 'litecast']);

// The client emits `article_completed` (a qualifying streak + scoring action)
// only when BOTH hold: the reader reached the end of the prose AND spent enough
// *visible* time on the page. This is what makes plain reading — not just
// highlighting — earn a score, an active day and the streak.
//
// The dwell threshold scales with ARTICLE LENGTH: estimated full reading time =
// words / READ_WPM, and the reader must stay for READ_FRACTION of it, clamped
// between READ_MIN_MS and READ_MAX_MS. So a short note needs the floor while a
// long article needs proportionally more. Visible time only — a backgrounded tab
// or a locked phone does not count.
export const READ_WPM = 200;         // Persian words/minute (technical prose reads slower than casual)
export const READ_FRACTION = 0.5;    // must dwell at least half the estimated read time
export const READ_MIN_MS = 30000;    // floor: even a tiny stub needs 30s
export const READ_MAX_MS = 240000;   // cap: a very long article never demands > 4 min

// The LISTEN threshold is the audio analogue of READ: the listener must hear
// LISTEN_FRACTION of the episode's real duration, clamped between LISTEN_MIN_S
// and LISTEN_MAX_S. Only ACTUAL played seconds count (seeking to the end does
// not) — measured from real playback progress, so it is the audio twin of the
// visible-dwell rule for reading.
//
// Deliberately LOWER than READ_FRACTION (0.2 vs 0.5, changed 2026-08-10). The
// two look like the same knob and are not: a reader's dwell is continuous, but
// a podcast is listened to in pieces — every ±15s button and every scrub is a
// seek, which credits nothing, and playedS is not carried across page loads.
// At half an episode (median 21 min → 10.5 min of unbroken forward play) a
// listener who skipped the intro could not reach the threshold at all, however
// long they listened. A fifth is what an interrupted, skipping listener
// actually accumulates.
export const LISTEN_FRACTION = 0.2;  // must hear at least a fifth of the episode
export const LISTEN_MIN_S = 60;      // floor: even a short clip needs 60s of real play
export const LISTEN_MAX_S = 1200;    // cap: a very long episode never demands > 20 min

// --- the page's own query string ---------------------------------------------
// ?dcphl=<id> and ?dcclip=<id> are read from here, not from location.search
// directly. On a standalone page the two are the same thing. On the desktop
// shell they are not: the address bar still shows the homepage while the
// article (with ITS query string) is fetched and injected into column C, so a
// reader following «شنیدن در اپیزود ›» there was landed on nothing. The shell
// publishes the injected article's search string as `window.__dcdInjectedSearch`
// around the injection (index.html, openContent) and this reads it first.
export function pageSearch() {
  try {
    const s = typeof window !== 'undefined' ? window.__dcdInjectedSearch : null;
    if (typeof s === 'string' && s) return s;
  } catch (_) { /* fall through */ }
  try { return location.search; } catch (_) { return ''; }
}

// --- storage keys -----------------------------------------------------------
// Mode choice is remembered per session only (never auto-enter across sessions).
export const SS_MODE = 'dcp:mode:'; // + contentId -> 'study'
export const SS_RETURN_STUDY = 'dcp:return-study'; // path to auto-enter after login
export const SS_READ_DONE = 'dcp:read:'; // + contentId -> Tehran day ('YYYY-MM-DD') article_completed last landed this session
// Listening is the one signal that REPEATS: re-hearing an episode pays again
// (once per league week, decided server-side in score.ts / league.ts). So its
// key is a localStorage TIMESTAMP, not a session flag — a session flag both
// forgot too early (a new tab re-posts the same listen the same day) and
// remembered too long (a pinned mobile tab keeps one session alive for weeks,
// which is exactly the reader who re-listens and is told they earned nothing).
// The client only de-duplicates; what a repeat is WORTH is the server's call.
//
// The gate is the Tehran DAY of that stamp, not a 20-hour window (changed
// 1405/09). The window skipped a real day whenever the gap between two
// sittings was under 20 hours across midnight — heard at 22:00, picked up
// again at 15:00 the next day — and that next day, the listener's only
// activity, went to a shield. One post per episode per streak day is exactly
// the de-dup the server needs.
export const LS_LISTEN_AT = 'dcp:listen:'; // + contentId -> epoch ms of the last episode_listened
// Played seconds carried ACROSS page loads (1405/09). playedS used to start at
// zero on every page, so an episode heard in sittings shorter than its
// threshold — a few minutes at a time, or interrupted by a page change and
// resumed from «ادامه‌ی شنیدن» — never counted however much of it was heard.
// The threshold is unchanged; only real forward play is ever added here, and
// the bank is emptied when the listen is reported.
export const LS_LISTEN_ACC = 'dcp:listen-acc:'; // + contentId -> {"s": seconds heard, "t": epoch ms last added}
export const LISTEN_ACC_MAX_AGE_MS = 30 * 24 * 3600 * 1000; // an untouched bank older than this is dropped

// One-sentence invitation shown to anonymous users at the workbench button.
export const INVITE_LINE =
  'هایلایت، یادداشت و پیگیری پیشرفت، رایگان. برای شروع وارد شوید.';

// --- The action row's own words, in the page's language ----------------------
//
// An /en/ mirror is a standalone English page (`<html lang="en" dir="ltr">`),
// and the row above its prose — میز کار / افزودن به کالکشن / پسندیدم /
// اشتراک‌گذاری / «حدود ۱۲ دقیقه» — plus the «فهرست مطالب» card were built in
// Persian regardless (QA, 2026-10-03). Scope is exactly that row, its twin at
// the end of the article, and the ToC: the sheets and modals behind the
// buttons stay as they are.
//
// Two signals, because the two surfaces carry different ones. A standalone
// page says it on <html lang>. On the desktop shell the article arrives as
// innerHTML — no <html>, no <main> attributes, and the host document is `fa` —
// so the only thing left is its path: every en mirror lives at
// /{type}/en/{file} (CLAUDE.md, en-version protocol), which is the same
// `parts[1] === 'en'` rule plus.js's isSeenContent() already keys on.
// dc-nav.js cannot import this (a classic script), and does not need to: every
// en mirror opts out of the shared header (`data-dc-no-header`), and that
// script's phase 7 lives inside injectSharedHeader(), so on those pages the
// row is always plus.js's.
// Persian digits, the way util.js's faNum writes them — local rather than
// imported, because util.js imports this module and a cycle is not worth a
// one-line map.
const faDigits = (n) => String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]);

export function pageLang(contentId) {
  if (/(^|\/)en\//.test(contentId || '')) return 'en';
  if (typeof document !== 'undefined' && document.documentElement.lang === 'en') return 'en';
  return 'fa';
}

// The Persian column is the founder's copy as it was in each builder before
// this table existed, byte for byte (Hard Rule 16); only the English column is
// new. Latin digits in English, Persian digits in Persian.
export const ROW_TEXT = {
  fa: {
    workbench: 'میز کار',
    workbenchExit: 'خروج از میز کار',
    collect: 'افزودن به کالکشن',
    collectWhat: 'کالکشن یعنی چی؟',
    collectMark: '؟',
    collectCap: 'با این دکمه، کلِ همین صفحه (نه یک هایلایتِ خاص) به یکی از کالکشن‌های خودت اضافه می‌شود.',
    heart: 'پسندیدم',
    heartUndo: 'برداشتن پسند',
    heartDo: 'پسندیدن این مطلب',
    heartCount: (n) => faDigits(n) + ' نفر پسندیده‌اند',
    num: (n) => faDigits(n),
    share: 'اشتراک‌گذاری',
    copied: 'لینک کپی شد ✓',
    copyByHand: 'کپی نشد — لینک را دستی کپی کنید:',
    readTime: (mins) => 'حدود ' + faDigits(mins) + ' دقیقه',
    toc: 'فهرست مطالب',
    endLead: 'این مطلب به کارتان آمد؟',
    invite: INVITE_LINE,
    inviteAria: 'دعوت به میز کار',
    signIn: 'ورود',
    later: 'بعدا',
  },
  en: {
    workbench: 'Workbench',
    workbenchExit: 'Exit workbench',
    collect: 'Add to collection',
    collectWhat: 'What is a collection?',
    collectMark: '?',
    collectCap: 'This button adds this whole page (not one particular highlight) to one of your own collections.',
    heart: 'Like',
    heartUndo: 'Remove like',
    heartDo: 'Like this article',
    heartCount: (n) => String(n) + (n === 1 ? ' person liked this' : ' people liked this'),
    num: (n) => String(n),
    share: 'Share',
    copied: 'Link copied ✓',
    copyByHand: 'Could not copy — copy the link by hand:',
    readTime: (mins) => '~' + String(mins) + ' min read',
    toc: 'Contents',
    endLead: 'Was this useful?',
    invite: 'Highlights, notes and progress tracking, free. Sign in to start.',
    inviteAria: 'Workbench invitation',
    signIn: 'Sign in',
    later: 'Later',
  },
};

export function rowText(contentId) {
  return ROW_TEXT[pageLang(contentId)];
}

// --- premium features (shared) -----------------------------------------------
// The LIVE premium features' title + short hint. One place to edit so the
// dashboard's own sections, the "you won a week of premium" banner, and the
// league "stayed" teaser (league.js) never drift apart.
export const PREMIUM_FEATURES = [
  { title: 'برای مرور امروز', hint: 'هایلایت‌هایی که امروز نوبتِ مرورشونه.' },
  { title: 'مسیر یادگیری', hint: 'مسیرهای آماده، از پایه تا پیشرفته؛ فقط بخون.' },
  { title: 'کالکشن‌ها', hint: 'هایلایت‌ها و مقاله‌هاتو تو پوشه‌های دلخواهِ خودت بریز.' },
  { title: 'قطب‌نمای مطالعه', hint: 'وضعیت خواندن‌هایتان را نسبت به کل محتوای سایت و مسیرهای یادگیری می‌سنجد.' },
  // Appended at the END on purpose: dashboard.js addresses entries 0..3 and 5 by
  // index and league.js shows slice(0, 3), so a new feature only ever goes
  // last. This one has no section of its own — it lives in the dashboard's
  // «هایلایت‌های اخیر» footer — but it belongs in every "what premium gives
  // you" list (the prize banner reads the whole array).
  { title: 'دفترچه‌ی هایلایت‌ها', hint: 'همه‌ی هایلایت‌هایت یکجا، با یادداشت‌ها و جستجو.' },
  // Index 5 — «گزارش ماهانه» (/plus/report.html). Appended last for the same
  // reason as the entry above.
  { title: 'گزارش ماهانه', hint: 'اول هر ماه: چی خوندی، کجای هر پیلار ایستادی، کدوم حوزه یک ماهه دست‌نخورده مونده.' },
  // Index 6 — «هایلایت‌های صوتی» (the clip button under every episode player,
  // played back from the دفترچه). Appended last, same reason as above.
  { title: 'هایلایت‌های صوتی', hint: 'مثل هایلایت متن، ولی روی پادکست: تکه‌ای که به کارت اومد رو نگه دار، بعداً از دفترچه پخشش کن.' },
  // Index 7 — «مسیرِ منظم تا گواهی‌نامه» (founder, 1405/06/29; renamed
  // 1405/07/03). Appended last for the same reason as the two above. It was
  // «گواهی‌نامهٔ تکمیل مسیر» while EARNING one was premium; since the exam
  // opens to whoever finished a pathway with their own reading, what premium
  // buys is the road — the order, the progress, which step is left — so the
  // title names that. It has no dashboard section of its own (the wall lives in
  // the profile, under «افتخارات»), which is the same shape index 4 has.
  { title: 'مسیرِ منظم تا گواهی‌نامه', hint: 'مسیر را به ترتیب درست بخوان، ببین کدام قدم مانده، و در پایان آزمون بده؛ گواهی به نام خودت با کد یکتا.' },
];
