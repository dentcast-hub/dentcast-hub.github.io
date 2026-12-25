// DentCast Plus API client. Health-checked base with failover, cookie sessions.
import * as CFG from './config.js?v=286';

const API_BASES = CFG.API_BASES;

// Read defensively: a test's stand-in for config.js may carry API_BASES only.
function isStatic() {
  try { return typeof CFG.staticMode === 'function' && CFG.staticMode() === true; } catch (_) { return false; }
}

// The health-check round trip only needs to happen ONCE per browser tab, not
// once per page load — this is a static multi-page site, so every navigation
// re-imports this module and `resolvedBase` (module-scope) resets to null. On
// a slow connection that extra /health RTT is exactly what delays the /me
// answer that gates Spot's card render (see spot.js's TIER_TIMEOUT_MS race),
// and it repeats on every single page a visitor opens. sessionStorage survives
// the navigation, so page 2+ of a visit skips straight to /me.
//
// Self-healing: a cached base that goes down mid-session must not stick for
// the rest of the tab — forgetBase() is called on any network-level failure
// (not an HTTP error status, which is a real API answer) so the very next
// request re-probes and can fail over to the other mirror.
const SS_BASE = 'dcp:api-base';

// «The API is not there» is remembered for a short while, per tab. Without it
// a dead API cost EVERY page the same wait: both probes run out (1.5s), nothing
// is learned, /me goes to the first base anyway and hangs until a timeout —
// against a Cloudflare Worker whose origin is gone, ~15s before a 522. With
// it, the first page pays that once and every page after it renders the
// «could not ask» state at once.
//
// TWO STRIKES, never one. A silent probe alone proves nothing: on a slow
// phone network a cold TLS handshake can outlast 1.5s against an API that is
// perfectly alive, and treating that as an outage would leave a signed-in
// reader looking signed-out. So a silent probe only ARMS the memory, and the
// memory is written by one of three things:
//
//   - the request sent after a silent probe ALSO fails at the network level
//     (it waited out its own deadline — 15s for /me — so it is the stronger
//     of the two knocks);
//   - a SECOND silent probe in the same tab (the strike count is kept in
//     sessionStorage, so it survives a page change) followed by one longer
//     knock, CONFIRM_TIMEOUT_MS, that nothing answers either. Without this a
//     reader who changed page faster than /me's deadline never reached the
//     second strike, and every page paid the wait again;
//   - a Cloudflare origin-unreachable status (521–524, 530): our own API
//     never produces those, so one is proof.
//
// An ordinary 4xx/5xx from our API is an answer and writes nothing; any
// success clears the memory AND the strikes. Short on purpose (two minutes),
// and a request the reader started by hand (login, logout — `pinned`; the
// account icon's /me — `force`) always goes out.
const SS_DOWN = 'dcp:api-down';
const API_DOWN_TTL_MS = 2 * 60 * 1000;
// The strike count: «n:timestamp». A strike older than this is forgotten, so
// one slow moment at the start of a visit does not shorten the next one's
// patience half an hour later.
const SS_STRIKES = 'dcp:api-strikes';
const STRIKE_TTL_MS = 5 * 60 * 1000;
// The longer knock that turns two silent probes into «the API is not there».
// A living API on a slow connection answers well inside it (a 4s round trip
// was the worst the .org walk measured); a cut answers nothing at all.
const CONFIRM_TIMEOUT_MS = 6000;
// The statuses Cloudflare itself answers when the origin behind it is gone.
// Our API never produces these, so seeing one says nothing about the reader.
const ORIGIN_DOWN = [521, 522, 523, 524, 530];

let probeSilent = false;

// A page that is going away cancels its own requests, and a cancelled request
// is not an answer about the API. On dentcast.org the API sits behind an
// international hop and can be slow, so a reader who taps a link before /me
// returns is ordinary — counting that cancellation as a second strike would
// show them signed-out on the next page for no reason.
let leaving = false;
try { window.addEventListener('pagehide', () => { leaving = true; }); } catch (_) { /* no window */ }

/** Only a real silence counts as a strike: our own deadline ran out, or the
 *  network refused. A cancellation (AbortError) or a page unloading does not. */
function isSilence(e) {
  if (leaving) return false;
  const name = e && e.name;
  return name === 'TimeoutError' || name === 'TypeError';
}

function strikes() {
  const [n, t] = ssGet(SS_STRIKES).split(':').map(Number);
  return n > 0 && Date.now() - t < STRIKE_TTL_MS ? n : 0;
}
function setStrikes(n) { ssSet(SS_STRIKES, n + ':' + Date.now()); }

function markDown() {
  ssSet(SS_DOWN, String(Date.now()));
  // Keep the count armed: once the two minutes are over, the next page goes
  // straight to the long knock instead of starting from one again.
  setStrikes(Math.max(2, strikes()));
}

function downRecently() {
  const t = Number(ssGet(SS_DOWN)) || 0;
  return t > 0 && Date.now() - t < API_DOWN_TTL_MS;
}

/** True when no request should be sent: static mode, or the API was just seen down. */
export function apiDown() {
  return isStatic() || downRecently();
}

function ssGet(key) {
  try { return sessionStorage.getItem(key) || ''; } catch (_) { return ''; }
}
function ssSet(key, v) {
  try { sessionStorage.setItem(key, v); } catch (_) { /* private mode */ }
}
function ssClear(key) {
  try { sessionStorage.removeItem(key); } catch (_) { /* private mode */ }
}

let resolvedBase = null;

// A hanging host is worse than a dead one: an unreachable base that REFUSES the
// connection fails in milliseconds and we move on, but one that simply never
// answers used to hold the whole chain open for the browser's own timeout —
// tens of seconds. That is not theoretical here: .org probes api.dentcast.org
// (Cloudflare) first, which from an Iranian mobile network is exactly the leg
// that stalls rather than refusing. Everything downstream waits on this: /me,
// and therefore Spot's card, and therefore the sponsor's impression.
//
// So each probe gets its own short deadline. It only has to answer "are you
// there", so a base that cannot manage that in PROBE_TIMEOUT_MS is not the base
// we want to spend the visit on — fail over now, not in twenty seconds.
const PROBE_TIMEOUT_MS = 1500;

// Logout's own deadline — see api.logout. Short because the server side is a
// cookie header and nothing else, and because the reader is waiting on it with
// the page in front of them.
const LOGOUT_TIMEOUT_MS = 8000;

// One deadline for an ordinary request. Reads and the login calls carry it; a
// POST that may legitimately take long (a model grading an exam, an export)
// passes none. Before this, /me had no timeout at all — on a stalled host the
// header simply stayed «guest» for as long as the browser cared to wait.
const REQUEST_TIMEOUT_MS = 30000;

// /me gets a shorter deadline of its own. It is a single indexed read that a
// healthy API answers in well under a second from anywhere in Iran, and every
// surface that knows the reader waits on it — so thirty seconds of silence is
// not a slow answer, it is no answer, and it should become «could not ask»
// while the reader is still on the page.
const ME_TIMEOUT_MS = 15000;

function signalFor(ms) {
  try {
    if (ms && typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
      return AbortSignal.timeout(ms);
    }
  } catch (_) { /* fall through */ }
  return undefined;
}

// One probe at a time. Every caller that arrives while a probe is in flight
// (Spot's apiBase(), /me, the panels' counts) shares it: each used to start
// its own probeMirrors(), so a slow line paid two /health requests per caller
// and every one of them could count a strike against the same silence.
let picking = null;
function pickBase() {
  if (resolvedBase) return Promise.resolve(resolvedBase);
  if (!picking) picking = pickBaseOnce().finally(() => { picking = null; });
  return picking;
}

async function pickBaseOnce() {
  if (resolvedBase) return resolvedBase;
  const cached = ssGet(SS_BASE);
  if (cached && API_BASES.indexOf(cached) !== -1) { resolvedBase = cached; return cached; }
  // Seen down a moment ago: do not spend another probe on it.
  if (apiDown()) { resolvedBase = API_BASES[0]; return resolvedBase; }
  // Two strikes already in this tab: skip the short knock, go to the long one.
  const before = strikes();
  let found = await probeMirrors(before >= 2 ? CONFIRM_TIMEOUT_MS : PROBE_TIMEOUT_MS);
  if (!found.base && found.silent && before < 2 && !leaving) {
    setStrikes(before + 1);
    if (before + 1 >= 2) found = await probeMirrors(CONFIRM_TIMEOUT_MS);
  }
  if (found.base) {
    ssClear(SS_STRIKES);
    resolvedBase = found.base;
    return resolvedBase;
  }
  // Remember an outage only when every mirror was SILENT — no answer at all,
  // or Cloudflare saying the origin behind it is gone. A mirror that answered
  // with any other status is there; that is a different problem, and holding
  // requests back would only hide it.
  probeSilent = found.silent;
  // The long knock went unanswered too: that is the second strike.
  if (found.silent && found.long && !leaving) markDown();
  // Fall back to the first configured base so callers still get a real error.
  resolvedBase = API_BASES[0];
  return resolvedBase;
}

// Knock on every mirror at once with one deadline. Answers {base} for the
// first mirror IN ORDER that is there, else {silent, long}.
async function probeMirrors(ms) {
  // Probe every mirror CONCURRENTLY but honour them in ORDER. The distinction
  // matters in both directions:
  //
  //   - concurrent, because probing them one after another meant a slow first
  //     mirror was paid in full before the second was even contacted, and that
  //     wait sits directly in front of /me — which the ad card waits on.
  //   - in order, because the order is a correctness rule, not a preference:
  //     each site must talk to its OWN api host so the session cookie stays
  //     same-site (see defaultBases()). A plain race would hand .ir to
  //     api.dentcast.org whenever it merely answered first, and the login
  //     cookie would be dropped.
  //
  // So the second mirror is already in flight and warm by the time the first
  // one is given up on — the failover costs a timeout, not a round trip.
  const attempts = API_BASES.map((base) => fetch(base + '/health', {
    method: 'GET', credentials: 'include', cache: 'no-store', signal: signalFor(ms),
  }));
  // A rejection nobody is awaiting yet is an unhandled rejection in some
  // browsers; neutralise each one now and read the outcome below.
  const settled = attempts.map((p) => p.then((res) => res, () => null));
  for (let i = 0; i < API_BASES.length; i++) {
    const res = await settled[i];
    if (res && res.ok) {
      // Only the PRIMARY is remembered across pages. The session cookie lives
      // on the primary host alone (it is same-site there and nowhere else), so
      // a failover is a read-only detour for THIS page, never a choice the tab
      // should carry for weeks: remembered, one slow probe at the first page
      // of a visit pinned the whole tab to the mirror where the reader's
      // session does not exist — «signed in on one tab, a guest on the next».
      if (i === 0) ssSet(SS_BASE, API_BASES[i]);
      return { base: API_BASES[i] };
    }
  }
  const answers = await Promise.all(settled);
  return {
    base: null,
    silent: answers.every((r) => !r || ORIGIN_DOWN.indexOf(r.status) !== -1),
    long: ms >= CONFIRM_TIMEOUT_MS,
  };
}

// Exported so callers that build their own fetch (spot.js's telemetry, which
// bypasses request() for keepalive) can self-heal too on a network failure.
export function forgetBase() {
  resolvedBase = null;
  ssClear(SS_BASE);
}

// The resolved (health-checked, failed-over) base, for callers that must build
// their own request instead of going through request() — currently only the
// Spot telemetry emitter, which needs keepalive:true so a click still reports
// while the browser is already navigating away. Everything else should use the
// `api` object below rather than hand-rolling a fetch.
export function apiBase() {
  return pickBase();
}

export class ApiError extends Error {
  constructor(status, body) {
    super((body && body.message) || (body && body.error) || 'API error');
    this.status = status;
    this.body = body || {};
  }
}

// The host the session cookie belongs to. Everything that SETS or CLEARS the
// cookie goes here and nowhere else: a login answered by the other mirror sets
// a cookie that is cross-site for this page — Safari, Firefox strict mode and
// any «block third-party cookies» setting drop it on the floor, the server
// says 200, and the reader is a guest on the very next request.
function primaryBase() {
  return API_BASES[0];
}

async function request(path, { method = 'GET', body, query, pinned = false, force = false, timeoutMs, keepalive = false, blob = false } = {}) {
  // Answer «could not ask» without touching the network: always in static
  // mode, and for background requests while the API was just seen down.
  // Status 0 is what every caller already reads as unreachable (currentUser
  // turns anything but a 401 into 'error').
  // `force` is a question the reader asked by hand (a tap on the account
  // icon re-asks /me before opening the login form): it must really be asked,
  // or the memory would answer it and the form would never open.
  if (isStatic() || (!pinned && !force && downRecently())) throw new ApiError(0, { error: 'offline' });
  const base = pinned ? primaryBase() : await pickBase();
  // The probe itself may just have confirmed the outage (the long knock went
  // unanswered): do not then send this request into the same silence.
  if (!pinned && !force && downRecently()) throw new ApiError(0, { error: 'offline' });
  let url = base + path;
  if (query) {
    // `new URLSearchParams({a: undefined})` stringifies to the literal text
    // "a=undefined" (a real bug hit by reviewDue's optional `topic`) — drop
    // null/undefined entries first so an omitted optional param is really omitted.
    const clean = {};
    for (const [k, v] of Object.entries(query)) if (v != null) clean[k] = v;
    const qs = new URLSearchParams(clean).toString();
    if (qs) url += (url.includes('?') ? '&' : '?') + qs;
  }
  // `cache: 'no-store'` so the browser never serves a STALE API response. During
  // the pre-no-store window some GETs (/me, /profile/stats) were cached with no
  // cache headers; a stale /me then read as "still logged in" after logout, and a
  // stale /profile/stats showed empty week/records. Always hitting the network
  // fixes both and keeps auth state truthful.
  const opts = { method, credentials: 'include', cache: 'no-store', headers: {} };
  // keepalive: the request outlives the page that sent it (a tap on «قسمت
  // بعدی» would otherwise cancel it mid-flight). Only for small fire-and-forget
  // writes sent while the page is going away — see reading.js.
  if (keepalive) opts.keepalive = true;
  if (body !== undefined) {
    opts.headers['content-type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const deadline = timeoutMs !== undefined ? timeoutMs : (method === 'GET' ? REQUEST_TIMEOUT_MS : 0);
  const signal = signalFor(deadline);
  if (signal) opts.signal = signal;
  let res;
  try {
    res = await fetch(url, opts);
  } catch (e) {
    // A real silence (our deadline ran out, or the network refused) may mean
    // the cached base is dead, so forget it. A cancellation is not one: when
    // the reader changes page the browser aborts whatever is still in flight,
    // and on a slow .org connection something always is — forgetting there
    // erased the base the previous answer had just remembered, and every page
    // paid the 1.5s probe again.
    if (isSilence(e)) forgetBase();
    // Second strike: the probe was silent AND this request got nothing back.
    if (probeSilent && !pinned && isSilence(e)) markDown();
    throw e;
  }
  // A 401 from the FALLBACK mirror is not an answer about the reader — the
  // session cookie is on the primary, which that mirror cannot see. Ask the
  // primary once before believing it. If the primary answers, this tab moves
  // back to it for good; if it cannot be reached, that is what is reported
  // (a network error, «could not ask»), never a false «signed out».
  if (res.status === 401 && !pinned && base !== primaryBase()) {
    forgetBase();
    const retry = await fetch(primaryBase() + url.slice(base.length), opts);
    resolvedBase = primaryBase();
    ssSet(SS_BASE, resolvedBase);
    res = retry;
  }
  if (ORIGIN_DOWN.indexOf(res.status) !== -1) {
    markDown();
    forgetBase();
  } else if (res.ok) {
    ssClear(SS_DOWN);
    ssClear(SS_STRIKES);
    probeSilent = false;
    // An answer from the primary is proof it is there, whatever the probe
    // said. Remember it, or a reader whose round trip is longer than the
    // probe's 1.5s pays that probe again on every page of the visit.
    if (base === primaryBase() && !ssGet(SS_BASE)) ssSet(SS_BASE, base);
  }
  if (res.status === 204) return null;
  // A file rather than JSON (a clip's audio): the body is the answer, and an
  // error still arrives as the usual JSON so the caller reads it the same way.
  if (blob && res.ok) return res.blob();
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data);
  return data;
}

export const api = {
  // auth
  me: ({ force = false } = {}) => request('/me', { timeoutMs: ME_TIMEOUT_MS, force }),
  updateMe: (patch) => request('/me', { method: 'PATCH', body: patch }),
  profileStats: () => request('/profile/stats'),
  // The login calls are PINNED to the primary host (see primaryBase) and
  // bounded, so a stalled SMS provider ends in a message rather than a spinner.
  requestOtp: (phone) =>
    request('/auth/otp/request', { method: 'POST', body: { phone }, pinned: true, timeoutMs: REQUEST_TIMEOUT_MS }),
  verifyOtp: (phone, code, return_to) =>
    request('/auth/otp/verify', { method: 'POST', body: { phone, code, return_to }, pinned: true, timeoutMs: REQUEST_TIMEOUT_MS }),
  // Prove a phone via OTP while logged in (e.g. a Telegram-only account), to
  // recover/merge an older phone account. Call requestOtp(phone) first.
  linkPhone: (phone, code) =>
    request('/auth/phone/link', { method: 'POST', body: { phone, code }, pinned: true, timeoutMs: REQUEST_TIMEOUT_MS }),
  // Disconnect Telegram from the current account (needs a phone fallback).
  unlinkTelegram: () => request('/auth/telegram/unlink', { method: 'POST' }),
  // «Sign in with Google»: post the ID token the Google button handed the page.
  // Signed out it signs in (or creates the account); signed in it connects
  // Google to the current account. Pinned and bounded like the OTP calls.
  googleLogin: (credential, return_to) =>
    request('/auth/google', { method: 'POST', body: { credential, return_to }, pinned: true, timeoutMs: REQUEST_TIMEOUT_MS }),
  // Disconnect Google (needs a phone or Telegram fallback, like Telegram's).
  unlinkGoogle: () => request('/auth/google/unlink', { method: 'POST' }),
  // Bale (بله) notification channel (no login flow): mint a one-time connect
  // token (the client builds the deep link from it) / disconnect.
  connectBale: () => request('/auth/bale/connect', { method: 'POST' }),
  unlinkBale: () => request('/auth/bale/unlink', { method: 'POST' }),
  // Its own, shorter deadline. Logout does no work beyond clearing a cookie —
  // measured at a fraction of a millisecond on the server — so a request still
  // open after LOGOUT_TIMEOUT_MS is not slow, it is a host that is not going to
  // answer. The 30s general deadline meant the reader pressed «خروج» and then
  // watched an unchanged page for half a minute. PINNED because the session
  // cookie lives on the primary host and nowhere else: clearing it on a mirror
  // clears nothing.
  logout: () => request('/auth/logout', { method: 'POST', pinned: true, timeoutMs: LOGOUT_TIMEOUT_MS }),

  // activity + anon
  // `earned_at` (epoch ms): when a queued completion was earned — outbox.js
  // sends it so a late delivery is dated on its own day (server-bounded).
  activity: (action, content_id, meta, { keepalive = false, earned_at } = {}) =>
    request('/activity', {
      method: 'POST',
      body: earned_at ? { action, content_id, meta, earned_at } : { action, content_id, meta },
      keepalive,
    }),
  anonEvent: (event, content_id) =>
    request('/anon/event', { method: 'POST', body: { event, content_id } }),

  // up-board (قلبِ مقاله). Reading is public on both of these — the count is
  // printed on the page for everyone, so only the pressing needs a session.
  votes: (content_id) => request('/votes', { query: { id: content_id } }),
  // `vote` carries the INTENT rather than toggling, so a retry after a dropped
  // connection repeats the press instead of silently undoing it.
  setVote: (content_id, vote) => request('/votes', { method: 'POST', body: { content_id, vote } }),
  // Public: every page's heart count, for a LIST of articles. The ranked board
  // below is premium; the counts are not, because a count belongs to the article
  // and is printed beside it for everyone.
  voteCounts: () => request('/votes/counts'),
  voteBoard: () => request('/votes/board'),

  // highlights
  listHighlights: (content_id) => request('/highlights', { query: { content_id } }),
  listTopic: (topic) => request('/highlights', { query: { topic } }),
  recentHighlights: (limit = 8) => request('/highlights/recent', { query: { limit } }),
  // premium: the whole library in one response, grouped by article (see
  // highlights.js / /plus/highlights.html).
  highlightLibrary: () => request('/highlights/library'),
  createHighlight: (h) => request('/highlights', { method: 'POST', body: h }),
  updateHighlight: (id, patch) => request('/highlights/' + id, { method: 'PATCH', body: patch }),
  deleteHighlight: (id) => request('/highlights/' + id, { method: 'DELETE' }),
  // The inverse of the line above (migration 0066 — delete is soft): the same
  // id comes back with its card and its collection pins intact. The workbench's
  // undo stack is what calls it; a live highlight answers 404.
  restoreHighlight: (id) => request('/highlights/' + id + '/restore', { method: 'POST' }),

  // قطعه‌های صوتی — audio clips (routes/clips.ts). Creating one is premium;
  // listing, editing and deleting are any-plan (a lapsed subscriber keeps them).
  listClips: (content_id) => request('/clips', { query: { content_id } }),
  getClip: (id) => request('/clips/' + encodeURIComponent(id)),
  clipLibrary: () => request('/clips/library'),
  createClip: (c) => request('/clips', { method: 'POST', body: c }),
  updateClip: (id, patch) => request('/clips/' + encodeURIComponent(id), { method: 'PATCH', body: patch }),
  deleteClip: (id) => request('/clips/' + encodeURIComponent(id), { method: 'DELETE' }),
  // premium: the clip cut out of its episode as an MP3 Blob, tagged with its
  // source. No deadline — up to ten minutes of audio on a slow line is not a
  // stalled host.
  clipAudio: (id) => request('/clips/' + encodeURIComponent(id) + '/audio', { blob: true, timeoutMs: 0 }),

  // per-article note (independent of highlights)
  getArticleNote: (content_id) => request('/article-note', { query: { content_id } }),
  saveArticleNote: (content_id, note) => request('/article-note', { method: 'PUT', body: { content_id, note } }),

  // premium: Leitner scheduled review
  reviewDue: (topic, limit) => request('/review/due', { query: { topic, limit } }),
  reviewAnswer: (highlight_id, result) => request('/review/answer', { method: 'POST', body: { highlight_id, result } }),
  reviewAnswerAi: (content_id, card_id, result) =>
    request('/review/answer-ai', { method: 'POST', body: { content_id, card_id, result } }),

  // premium: learning pathways (Phase 3)
  pathways: () => request('/pathways'),
  pathway: (id) => request('/pathways/' + encodeURIComponent(id)),
  enrollPathway: (id) => request('/pathways/' + encodeURIComponent(id) + '/enroll', { method: 'POST' }),

  // premium prize: acknowledge the "you won a week of premium" dashboard banner
  premiumGrantSeen: () => request('/premium/grant/seen', { method: 'POST' }),

  // --- payments -------------------------------------------------------------
  // payPlans is PUBLIC (no session): the pricing page renders the price before
  // it knows who is looking. payStart needs one, and asks for it at the moment
  // of purchase rather than at the door.
  // `ref` is a کد معرف preview (?ref= on the pricing page); `null`/`undefined`
  // is dropped by request()'s own query-cleaning, so an ordinary call is
  // unaffected.
  payPlans: (ref) => request('/pay/plans', { query: { ref } }),
  // `referralCode` is optional and, when omitted, is dropped by
  // JSON.stringify() the same way — an existing `api.payStart(selected)` call
  // needs no change.
  payStart: (months, referralCode) =>
    request('/pay/start', { method: 'POST', body: { months, referral_code: referralCode } }),
  payStatus: (order) => request('/pay/status', { query: { order } }),
  paySettle: (order) => request('/pay/settle', { method: 'POST', body: { order } }),
  // Gift card (outside Iran). No code is sent: this opens a claim and returns
  // the reference tag the buyer puts in the gift message.
  giftStart: () => request('/pay/gift', { method: 'POST' }),
  giftStatus: () => request('/pay/gift'),
  // Bank transfer (واریز به شبا) — second manual rail, same shape as the gift
  // card pair above. The amount is computed server-side from `months`.
  // `student` asks for the ٪۱۵ six-month rate: the claim then HOLDS until the
  // founder has seen a student card and announced a figure, instead of telling
  // the buyer to transfer the list price straight away.
  bankTransferStart: (months, referralCode, student) =>
    request('/pay/bank-transfer', {
      method: 'POST',
      body: { months, referral_code: referralCode, student: student === true },
    }),
  bankTransferStatus: () => request('/pay/bank-transfer'),
  // Withdraw an open claim. One pending claim per rail is the rule, so this is
  // the buyer's way out of one that no longer matches what they want to buy.
  bankTransferCancel: (reference) =>
    request('/pay/bank-transfer', { method: 'DELETE', body: { reference } }),

  // کد معرف — services/referrals.ts. referralGet returns my code (or null) +
  // stats; referralMint creates the one-and-only code; referralCheck is a
  // read-only preview used while the pricing page's input is being typed.
  referralGet: () => request('/referral'),
  referralMint: (alias) => request('/referral', { method: 'POST', body: { alias } }),
  referralCheck: (code) => request('/referral/check', { query: { code } }),

  // گواهی — services/certificates.ts. Mine, on any plan: earning one is
  // premium (the exam sits behind the pathway), looking at one is not.
  certificates: () => request('/certificates'),
  certificateVerify: (code) => request('/certificates/verify/' + encodeURIComponent(code)),
  certificateEnglishName: (code, holder_name_en) => request('/certificates/' + encodeURIComponent(code) + '/english-name', { method: 'POST', body: { holder_name_en } }),

  // آزمون مسیر — services/pathway-exams.ts. Premium, all three: where I
  // stand, open an attempt (draws and snapshots the questions), submit it.
  exam: (pathwayId) => request('/exams/' + encodeURIComponent(pathwayId)),
  // The real first name and family name, two fields: a certificate is never
  // issued to a pseudonym (services/holder-name.ts).
  examStart: (pathwayId, holder_first_name, holder_last_name) =>
    request('/exams/' + encodeURIComponent(pathwayId) + '/start', {
      method: 'POST', body: { holder_first_name, holder_last_name },
    }),
  examSubmit: (pathwayId, answers) =>
    request('/exams/' + encodeURIComponent(pathwayId) + '/submit', { method: 'POST', body: { answers } }),
  // «گواهی‌نامهٔ این مسیر را می‌خواهی؟» — wanted | declined; enrols if needed.
  examIntent: (pathwayId, intent) =>
    request('/exams/' + encodeURIComponent(pathwayId) + '/intent', { method: 'POST', body: { intent } }),

  // premium: reading compass — coverage report over the user's own reading,
  // cross-referenced against the taxonomy and pathways (no interest guessing)
  readingCompass: () => request('/reading-compass'),

  // premium: «گزارش ماهانه» — one Jalali month of the reader's own activity,
  // derived on request (plus-api services/monthly-report.ts). No month =
  // the last completed one, which is the one the اطلاعیه announced.
  report: (month) => request('/report/monthly' + (month ? '?month=' + encodeURIComponent(month) : '')),
  reportMonths: () => request('/report/months'),

  // premium: «نمای موضوعی هایلایت‌ها» — the reader's own highlights gathered by
  // concept across articles (plus-api services/highlight-concepts.ts). The
  // glossary door is signed-in only: a free reader gets counts, `locked: true`.
  highlightConcepts: () => request('/highlights/concepts'),
  highlightConcept: (key) => request('/highlights/concepts/' + encodeURIComponent(key)),
  glossaryNotes: (slug) => request('/glossary/' + encodeURIComponent(slug) + '/notes'),

  // premium: collections (Phase 3) - user-made freeform folders of highlights/pages
  listCollections: () => request('/collections'),
  getCollection: (id) => request('/collections/' + encodeURIComponent(id)),
  createCollection: (title) => request('/collections', { method: 'POST', body: { title } }),
  renameCollection: (id, title) => request('/collections/' + encodeURIComponent(id), { method: 'PATCH', body: { title } }),
  // A board's own identity (any subset of title/description/emoji/color; null clears one).
  updateCollection: (id, patch) => request('/collections/' + encodeURIComponent(id), { method: 'PATCH', body: patch }),
  // The board's own arrangement: the WHOLE order, every time (empty = back to newest-first).
  orderCollectionItems: (id, itemIds) =>
    request('/collections/' + encodeURIComponent(id) + '/items/order', { method: 'PUT', body: { item_ids: itemIds } }),
  deleteCollection: (id) => request('/collections/' + encodeURIComponent(id), { method: 'DELETE' }),
  addToCollection: (id, item) => request('/collections/' + encodeURIComponent(id) + '/items', { method: 'POST', body: item }),
  removeCollectionItem: (id, itemId) =>
    request('/collections/' + encodeURIComponent(id) + '/items/' + encodeURIComponent(itemId), { method: 'DELETE' }),
  // Collection pins: «متن خودم» / «رفرنس». Creating one pins it to the board in
  // the same call; editing/deleting a snippet is by its own id (independent of
  // which board(s) it is pinned to).
  // premium: which cabinet papers say this, inside their PDFs (routes/cabinet.ts)
  cabinetFulltext: (q) => request('/cabinet/fulltext', { query: { q } }),
  createSnippet: (collectionId, payload) =>
    request('/collections/' + encodeURIComponent(collectionId) + '/snippets', { method: 'POST', body: payload }),
  updateSnippet: (id, patch) => request('/snippets/' + encodeURIComponent(id), { method: 'PATCH', body: patch }),
  deleteSnippet: (id) => request('/snippets/' + encodeURIComponent(id), { method: 'DELETE' }),

  // support tickets. NOT premium-gated as a whole: the plan check is per KIND,
  // server-side (a student asking for a discount is not premium yet, and the
  // premium-only kind is the open-ended one). `ticketKinds` reports which kinds
  // this reader may actually open, so the form can show a lock instead of
  // taking a message it will refuse.
  ticketKinds: () => request('/support/kinds'),
  tickets: () => request('/support/tickets'),
  ticket: (id) => request('/support/tickets/' + encodeURIComponent(id)),
  openTicket: (body) => request('/support/tickets', { method: 'POST', body }),
  replyTicket: (id, body) =>
    request('/support/tickets/' + encodeURIComponent(id) + '/messages', { method: 'POST', body: { body } }),
  closeTicket: (id) => request('/support/tickets/' + encodeURIComponent(id) + '/close', { method: 'POST' }),
  reopenTicket: (id) => request('/support/tickets/' + encodeURIComponent(id) + '/reopen', { method: 'POST' }),

  // threads under an article. `publicThreads` is the one call in this client
  // that needs no session: a thread the founder published is part of the page.
  // Writing is premium-only, enforced server-side.
  publicThreads: (content_id) => request('/threads/public', { query: { content_id } }),
  myThread: (content_id) => request('/threads/mine', { query: { content_id } }),
  postThread: (content_id, body) => request('/threads', { method: 'POST', body: { content_id, body } }),

  // چالش. `content_id` is query/body — never a path segment. An id here is the
  // page path (`insight/insight-68`); putting it in the URL path either 404s
  // on the slash or depends on the proxy leaving `%2F` alone (votes.ts has the
  // same note). `challengeState` needs no session; writing is premium-only.
  challengeState: (content_id) => request('/challenge', { query: { content_id } }),
  submitChallenge: (content_id, answer) =>
    request('/challenge/answer', { method: 'POST', body: { content_id, answer } }),

  // dashboard (later milestones)
  tree: () => request('/tree'),
  progress: () => request('/progress'),
  // content_ids the user has seen (landing-page "seen" ticks; Plus, cross-device)
  seen: () => request('/seen'),
  exportHighlights: () => request('/export/highlights'),

  // weekly league (group view + acknowledge finalized outcome)
  // achievements — the profile's «افتخارات» shelf. Free on every plan; three of
  // the badges simply need premium tools to earn.
  achievements: () => request('/achievements'),
  // The celebration queue: badges announced but not yet acknowledged. Separate
  // from the wall above because it answers a different question — the wall is
  // "what is true", this is "what have we not told you yet" — and only the
  // second one can be spent. Mirrors leagueOutcomeSeen exactly.
  achievementsPending: () => request('/achievements/pending'),
  achievementsSeen: () => request('/achievements/seen', { method: 'POST' }),

  // اطلاعیه — the in-app inbox behind the dot on the account icon. Free on
  // every plan: these are the site's own messages to the reader, and the people
  // who cannot see them any other way are exactly the ones who never granted
  // push permission.
  notices: () => request('/notices'),
  noticesSeen: () => request('/notices/seen', { method: 'POST' }),
  noticeSeen: (id) => request('/notices/' + encodeURIComponent(id) + '/seen', { method: 'POST' }),

  // ارزیاب DES — the reader asks for a paper to be scored (routes/des.ts).
  // Premium, and deliberately human-answered: desSubmit either comes back with
  // a score the library already held (`answered: true`) or with a reference
  // code for a request the founder will read. No AI provider on either side.
  desState: () => request('/des/state'),
  desSubmit: (payload) => request('/des/submit', { method: 'POST', body: payload }),

  league: () => request('/league'),
  leagueOutcomeSeen: () => request('/league/outcome/seen', { method: 'POST' }),

  // web push (reminder delivery channel for free users)
  pushPublicKey: () => request('/push/public-key'),
  savePushSubscription: (subscription) => request('/push/subscribe', { method: 'POST', body: { subscription } }),
  deletePushSubscription: (endpoint) => request('/push/unsubscribe', { method: 'POST', body: { endpoint } }),
};

// A cached /me lookup so multiple widgets on one page share one request.
let mePromise;
let meGeneration = 0;
let meRecoveryPromise;

// WHY the last /me resolved the way it did: 'user' (a real profile came back),
// 'anon' (the API answered 401 — genuinely signed out), 'error' (we never got an
// answer: offline, DNS, CORS, 5xx), or 'unknown' (not asked yet).
// currentUser() deliberately flattens all of these to profile-or-null, which is
// right for progressive enhancement, but "we could not ask" must never be
// read as "signed out" by a login or subscription gate.
let lastMeStatus = 'unknown';
export function meStatus() { return lastMeStatus; }

// Persistent signed-in hint for NON-module scripts that run before /me can
// answer (dc-nav.js's همراهی‌سنج reads it to stay anonymous-only). Set on a
// real profile, cleared only on a definite 401 — a network error keeps the
// last known state, so a transient outage never flips a signed-in device.
function rememberSignedIn(status) {
  try {
    if (status === 'user') localStorage.setItem('dcp:signed-in', '1');
    else if (status === 'anon') localStorage.removeItem('dcp:signed-in');
  } catch (_) { /* private mode */ }
}

// A REFRESHED /me is announced on the document as `dcp:me` (detail: the
// profile, or null) so a surface painted from the snapshot can repaint without
// knowing who changed it. The writers already call currentUser({ refresh: true })
// after every PATCH (reminders.js, profile.js, home-card.js, notif-prompt.js…);
// before this, the premium tab kept saying «روشن» after the profile overlay
// had switched the SMS reminder off on the same page (founder, 1405/06/31).
// The first, un-refreshed load announces nothing — nobody painted before it.
export function currentUser({ refresh = false } = {}) {
  if (refresh) mePromise = undefined;
  if (!mePromise) {
    const announce = refresh;
    const generation = ++meGeneration;
    // Keep an actual 401 distinct from a failed lookup (including an empty
    // response). A slower, superseded lookup must never overwrite a newer
    // identity, particularly when the reader signs in while it is in flight.
    mePromise = api.me({ force: refresh })
      .then((u) => ({ user: u || null, status: u ? 'user' : 'error' }))
      .catch((e) => ({ user: null, status: (e && e.status === 401) ? 'anon' : 'error' }))
      .then(({ user, status }) => {
        if (generation !== meGeneration) return mePromise;
        lastMeStatus = status;
        rememberSignedIn(status);
        if (announce) {
          try { document.dispatchEvent(new CustomEvent('dcp:me', { detail: user })); } catch (_) { /* no document */ }
        }
        return user;
      });
  }
  return mePromise;
}

// A failed /me is not an authoritative guest result. A foreground action or a
// bounded background retry can recheck it; share that recovery request across
// both surfaces. A normal explicit refresh (e.g. after login) is still a new
// request so it cannot be tied to a request sent before the new cookie.
export function retryUnknownUser() {
  if (lastMeStatus !== 'error') return currentUser();
  if (!meRecoveryPromise) {
    meRecoveryPromise = currentUser({ refresh: true }).finally(() => { meRecoveryPromise = undefined; });
  }
  return meRecoveryPromise;
}
