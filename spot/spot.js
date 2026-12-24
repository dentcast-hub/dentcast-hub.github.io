// DentCast Spot — central, config-driven ad system. Loaded by the loader hook
// at the end of dc-nav.js on every page that pulls in dc-nav.js — which is
// every page except the two standalone /plus/ full-page views (index.html,
// profile.html): they have their own minimal header, not the full site nav,
// so they carry the SAME small loader snippet inline instead of pulling in
// all of dc-nav.js. No page carries ad MARKUP of its own — only this loader
// snippet is ever duplicated, config-driven exactly like the primary hook.
//
// NAMING IS DELIBERATELY NEUTRAL ("spot", never "ad"): EasyList carries a
// generic element-hiding rule `##.dc-ad` (and blocks many ad-ish paths), so
// Opera's built-in blocker & co. hid the entire old dc-ad system. Never put
// "ad"/"ads" in this system's file names, URL paths, class names, ids, or
// data attributes — verify new names against EasyList before shipping.
//
// Single source of truth: /spot/spot-config.json. Turning the master switch or a
// slot off there leaves ZERO trace on the site — no DOM, no stylesheet, nothing.
//
// Visibility rule — three visitor classes, decided BEFORE anything renders:
//   anon    (signed out)        → sees ads
//   plus    (signed in, free)   → sees ads, targeted separately from anon
//   premium (tier === 'premium')→ never, anywhere (the perk is promised as
//                                 "بدون تبلیغ در مقالات", deliberately narrower
//                                 than this rule — premium-catalog.js says why)
//
// The class comes from plus.js's shared /me, plus a localStorage memory of what
// this device was LAST CONFIRMED to be (K_CLASS), written only on a real answer.
// That memory is what makes the premium promise hold on a slow API: a device
// known to be premium waits for the answer instead of rendering "as anon" and
// pulling the card afterwards — a premium user must never see the flash. A
// device known to be plus renders immediately with plus targeting instead of
// being served the anon-only "join Plus" card. A device that has never signed in
// has no memory, renders as anon at once, and a late premium answer still
// removes every card (removeAllAds) as a last resort.


//
// Rotation: rotation.sequence cycles one step per rotation unit (localStorage
// counter). Entries: "premium", "sponsor" (weighted round-robin over enabled
// sponsors), or a specific sponsor id. Missing creative at a step falls back to
// the other kind; nothing available → nothing renders.
//
// Rotation cadence (rotation.advance): "view" (default) takes one step per
// ad-showing page view. "session" takes one step per VISIT — every page opened
// within rotation.session_minutes of the previous one shows the SAME campaign,
// and the next session moves one step down the sequence. That is what makes a
// four-beat sequence like ["premium","premium","premium","sponsor"] mean "three
// whole sessions of one ad, a different one on the fourth visit".
//
// Targeting: a creative may carry "slots": [...] (where it renders) and/or
// "audience": ["anon"|"plus"] (who sees it). No field = everyone, everywhere —
// so by default signed-out and signed-in visitors see the same campaign.
//
// Measurement counts a SEEN ad, not a rendered one: a card must be at least 50%
// on screen for one continuous second in a foreground tab before it counts —
// 30% for a creative past the IAB's large-ad size, which is part of that same
// standard (see the armSeen block; tunable via `seen` in the config). Only the two classes
// that get ads can generate events at all — premium never renders one — so the
// report is exactly "how often anon and plus visitors actually saw each
// campaign". Every seen impression and click is reported TWICE — to GA4
// (ad_impression / ad_click with ad_slot, ad_creative, viewer) and to our own
// API (spot_impression / spot_click on /anon/event for guests, /activity for
// signed-in users). Our API is the source of truth because adblockers drop GA
// but not a same-site subdomain; GA stays as the cross-check. Signed-out
// visitors are measured exactly like signed-in ones — no login is involved in
// counting. Reporting recipe: .dentcast/workflows/spot-report.md.
//
// The article card is inserted at a SECTION BOUNDARY (before the middle h2/h3)
// so it can never sit inside a sentence a workbench highlight spans, and it is
// user-select:none + hidden entirely in study mode (body.dcp-study) so the
// میز کار experience stays clean.

import { findProseRoot } from '/plus/js/config.js?v=284';

const CONFIG_URL = '/spot/spot-config.json';
const SPOT_V = new URL(import.meta.url).search; // carry ?v= from the loader onto the config fetch
const TIER_TIMEOUT_MS = 3000;
// localStorage keys keep their historical names — invisible to blockers, and
// renaming them would reset every visitor's rotation position.
const K_TICK = 'dcAds.tick'; // rotation step, advances once per rotation unit
const K_RR = 'dcAds.rr'; // sponsor round-robin cursor, advances with the step
const K_SEEN = 'dcAds.seen'; // ms stamp of the last page view (session heartbeat)
const K_HELD = 'dcAds.held'; // 1 = the current session already took its step
const K_CLASS = 'dcAds.vc'; // last CONFIRMED viewer class on this device: anon|plus|premium
const DEFAULT_SESSION_MINUTES = 30; // idle gap that starts a new session

function lsGet(key) {
  try { return parseInt(localStorage.getItem(key) || '0', 10) || 0; } catch (_) { return 0; }
}
function lsSet(key, n) {
  try { localStorage.setItem(key, String(n)); } catch (_) { /* private mode */ }
}
function lsGetStr(key) {
  try { return localStorage.getItem(key) || ''; } catch (_) { return ''; }
}
function lsSetStr(key, v) {
  try { localStorage.setItem(key, v); } catch (_) { /* private mode */ }
}

function track(name, params) {
  const send = () => { if (window.gtag) window.gtag('event', name, params); };
  // GA is deferred until window load; queue the event for then if needed.
  if (window.gtag) send();
  else window.addEventListener('load', () => setTimeout(send, 0), { once: true });
}

// Viewer class carried on every ad event as the "viewer" parameter: "anon"
// (signed-out) or "plus" (signed-in, non-premium). Premium never reaches a
// track() call — those users see no ads at all — so the dimension only ever
// carries these two values and "premium = 0 impressions" is by construction,
// not something to read out of the data. Resolved at EVENT time rather than
// card-build time, so a /me answer that lands late still labels the click
// correctly (the same lazy rule the targeting layer already uses).
let viewerNow = () => 'anon';

// ── first-party content-view counter ─────────────────────────────────────────

// Authentication refreshes via /me are NOT page views. A new document counts
// once, and desktop-shell article navigation counts once more per new article.
function countContentView() {
  import('/plus/js/api.js?v=284')
    .then((m) => m.apiBase())
    .then((base) => fetch(base + '/pageview', {
      method: 'POST', credentials: 'include', cache: 'no-store', keepalive: true,
    }))
    .catch(() => {}); // telemetry must never delay an article or an ad
}

// ── first-party telemetry (our own API, alongside GA) ────────────────────────

// GA4 loses every adblocked visitor (googletagmanager.com is on EasyList; the
// Spot cards themselves are not). So the same two events also go to our own
// API, which is a same-site subdomain no filter list touches — those counters
// are the real numbers, GA is the cross-check.
//
// The server stores AGGREGATE COUNTERS keyed (day, slot, creative, viewer,
// kind), never one row per view, and it fills `viewer` itself from the session
// cookie — a client cannot mislabel its own traffic, so nothing here is
// security-relevant. Endpoint is chosen by login state only: /activity is
// behind requireAuth and 401s for a guest.
//
// Fire-and-forget, always: never block a render, never surface an error,
// never retry. A dropped impression is acceptable; a broken card is not.
// keepalive lets a click still report while the browser navigates away (the
// house ad's link is internal, so that tab really does unload).

const SPOT_EVENT = { rendered: 'spot_rendered', impression: 'spot_impression', click: 'spot_click' };
// Persist unacknowledged telemetry for a maximum of 24 hours in this browser
// tab. No names, user identifiers or browsing history are retained.
const SPOT_PENDING_KEY = 'dcSpot.pending.v1';
const SPOT_PENDING_TTL = 24 * 60 * 60 * 1000;
const SPOT_RETRY = [2000, 10000, 60000, 300000];
function spotId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  const v = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(v);
  else for (let i = 0; i < v.length; i++) v[i] = Math.floor(Math.random() * 256);
  v[6] = (v[6] & 15) | 64; v[8] = (v[8] & 63) | 128;
  const h = Array.from(v, (b) => b.toString(16).padStart(2, '0')).join('');
  return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16)
    + '-' + h.slice(16, 20) + '-' + h.slice(20);
}
function loadPending() {
  try {
    const q = JSON.parse(sessionStorage.getItem(SPOT_PENDING_KEY) || '[]');
    return Array.isArray(q) ? q.filter((t) => t && SPOT_EVENT[t.kind]
      && typeof t.id === 'string' && Date.now() - t.created < SPOT_PENDING_TTL).slice(-120) : [];
  } catch (_) { return []; }
}
const spotPending = loadPending();
const spotSending = new Set();
function savePending() {
  try { sessionStorage.setItem(SPOT_PENDING_KEY, JSON.stringify(spotPending)); } catch (_) {}
}
function forgetPending(task) {
  const i = spotPending.findIndex((t) => t.id === task.id);
  if (i !== -1) spotPending.splice(i, 1);
  savePending();
}
let reportFailureSent = false;
function reportFailed(status, slotName) {
  if (reportFailureSent) return;
  reportFailureSent = true;
  try { track('spot_report_failed', { status: String(status), ad_slot: slotName, viewer: viewerNow() }); }
  catch (_) { /* diagnostics must not disturb reading */ }
}
function sendPending(task) {
  if (!spotPending.some((t) => t.id === task.id)) return;
  if (spotSending.has(task.id) || Date.now() < (task.nextAt || 0)) return;
  spotSending.add(task.id);
  const post = (base, path, key) => fetch(base + path, {
    method: 'POST', credentials: 'include', keepalive: true, cache: 'no-store',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ [key]: SPOT_EVENT[task.kind],
      content_id: task.slot + ':' + task.creative, event_id: task.id }),
  });
  import('/plus/js/api.js?v=284').then((m) => m.apiBase()).then((base) => {
    if (viewerNow() !== 'plus') return post(base, '/anon/event', 'event');
    return post(base, '/activity', 'action')
      .then((res) => res.status === 401 ? post(base, '/anon/event', 'event') : res);
  }).then((res) => {
    if (res && res.ok) { forgetPending(task); return; }
    const status = res ? res.status : 'network';
    reportFailed(status, task.slot);
    if (res && status >= 400 && status < 500 && status !== 429) {
      forgetPending(task); return;
    }
    task.attempts = (task.attempts || 0) + 1;
    const after = status === 429 && res && res.headers
      ? Number(res.headers.get('retry-after')) * 1000 : 0;
    const delay = Math.max(SPOT_RETRY[Math.min(task.attempts - 1, 3)],
      Number.isFinite(after) ? after : 0);
    task.nextAt = Date.now() + Math.min(delay, 60 * 60 * 1000);
    savePending();
    if (document.visibilityState === 'visible')
      setTimeout(() => sendPending(task), task.nextAt - Date.now());
  }).catch(() => {
    reportFailed('network', task.slot);
    task.attempts = (task.attempts || 0) + 1;
    task.nextAt = Date.now() + SPOT_RETRY[Math.min(task.attempts - 1, 3)];
    savePending();
    import('/plus/js/api.js?v=284').then((m) => m.forgetBase()).catch(() => {});
    if (document.visibilityState === 'visible')
      setTimeout(() => sendPending(task), task.nextAt - Date.now());
  }).finally(() => { spotSending.delete(task.id); });
}
function flushPending() {
  const now = Date.now();
  for (const task of [...spotPending]) {
    if (now - task.created >= SPOT_PENDING_TTL) { forgetPending(task); continue; }
    if (task.nextAt > now) {
      if (document.visibilityState === 'visible')
        setTimeout(() => sendPending(task), task.nextAt - now);
    } else sendPending(task);
  }
}
window.addEventListener('online', flushPending);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') flushPending();
});
function report(kind, slotName, creativeId) {
  const task = { id: spotId(), kind, slot: slotName,
    creative: creativeId || 'unknown', created: Date.now(), nextAt: 0, attempts: 0 };
  spotPending.push(task);
  if (spotPending.length > 120) spotPending.shift();
  savePending();
  sendPending(task);
}

// ── creative selection ───────────────────────────────────────────────────────

// Optional per-creative targeting. "slots": ["home", ...] limits WHERE a
// creative renders; "audience": ["anon"] / ["plus"] limits WHO sees it —
// "anon" = signed-out visitor, "plus" = signed-in non-premium user (premium
// users never see ads at all). A missing field = everywhere / everyone, so by
// default every visitor class sees the same campaign.
function allowedIn(creative, slotName, audience) {
  const slotOk = !Array.isArray(creative.slots) || creative.slots.includes(slotName);
  const audOk = !Array.isArray(creative.audience) || creative.audience.includes(audience);
  return slotOk && audOk;
}

// What makes a creative renderable at all. A url used to be the only answer,
// because every card was a link. An IMAGE-ONLY campaign has no action by design
// — the whole message is baked into the artwork and there is nowhere to send the
// visitor — so artwork alone is enough to render. A creative with neither is an
// empty placeholder (the `example-sponsor` stub) and still renders never.
function renderable(creative) {
  return !!(creative.url || creative.image || creative.title || creative.text);
}

// A HOUSE creative is one of ours: the premium card, or a sponsor-array entry
// that points somewhere internal / non-crawlable (the `/plus/` league card, the
// `mailto:` brand-invite placeholder). A PAID placement is by definition an
// external http(s) link (ads.md rule 2) — or, for an image-only banner, no link
// at all. Used by the `premium` rotation step: "show the house ad" must not be
// able to resolve to a paid sponsor just because the house card for THIS
// audience was targeted away (see pickCreative).
function isHouse(creative) {
  return !!creative.url && !/^https?:\/\//.test(creative.url);
}

function enabledSponsors(cfg, slotName, audience) {
  const list = (cfg.creatives && cfg.creatives.sponsors) || [];
  return list.filter((s) => s && s.enabled && renderable(s) && allowedIn(s, slotName, audience));
}

function premiumCreative(cfg, slotName, audience) {
  const p = cfg.creatives && cfg.creatives.premium;
  return p && p.enabled !== false && renderable(p) && allowedIn(p, slotName, audience) ? p : null;
}

function pickSponsor(cfg, slotName, audience, only) {
  let sponsors = enabledSponsors(cfg, slotName, audience);
  if (only) sponsors = sponsors.filter(only);
  if (!sponsors.length) return null;
  const pool = [];
  sponsors.forEach((s) => {
    const w = Math.max(1, Math.floor(s.weight) || 1);
    for (let i = 0; i < w; i++) pool.push(s);
  });
  // The cursor moves with the rotation step (advanceRotation), not per call —
  // so every slot on the page, and every page of a held session, resolves the
  // same sponsor.
  return pool[lsGet(K_RR) % pool.length];
}

function nextSponsor(cfg, slotName, audience) {
  return pickSponsor(cfg, slotName, audience);
}

function nextHouse(cfg, slotName, audience) {
  // `managed` creatives are beats the founder typed in the panel. One of them
  // with an internal link looks like a house card to isHouse(), and the house
  // beat must stay the site's own card, not another beat's content.
  return pickSponsor(cfg, slotName, audience, (s) => isHouse(s) && s.managed !== true);
}

// One creative per page view: every slot on the page shows the same campaign,
// and the rotation counter advances once (advanceRotation, after the first
// successful render) — and, in session cadence, not at all until the visitor
// comes back for a new session. A step whose creative is missing or not allowed
// in this slot / for this audience falls back to the other kind; nothing
// eligible → nothing renders.
function rotationSequence(cfg) {
  return (cfg.rotation && Array.isArray(cfg.rotation.sequence) && cfg.rotation.sequence.length)
    ? cfg.rotation.sequence
    : ['premium'];
}

/**
 * The creative a PINNED slot shows: always the FIRST entry of
 * `rotation.sequence`, whatever the tick is. That is the whole difference from
 * pickCreative() — same config, same resolution rules, no `% length`.
 *
 * A pinned slot is one that is on screen the whole time rather than once per
 * page view (the desktop sidebar is the first), so a rotating creative there
 * would be a different campaign every reload while the reader sat on the same
 * page. Reading sequence[0] rather than naming a creative is what keeps it out
 * of the code: change the sequence in spot-config.json and this follows.
 */
function pinnedCreative(cfg, slotName, audience) {
  if (cfg.slots?.[slotName]?.creative) return cfg.slots[slotName].creative;
  return resolveStep(cfg, rotationSequence(cfg)[0], slotName, audience);
}

/**
 * A PAID-ONLY slot (`slots.<name>.paid_only: true`) stands outside the rotation:
 * it shows a paid sponsor on every view and never a house card, and it spends
 * no rotation beat (see impression()). The homepage is the first (founder,
 * 2026-11-11): its slot now sits directly above the Plus invitation, so the
 * rotation's `premium` beat put two «دنت‌کست پلاس» invitations back to back.
 * With several paid sponsors enabled the usual weighted cursor picks among
 * them; with none, the slot stays empty rather than fall back to the house.
 * An explicit `creative` saved for the slot (admin panel) still wins.
 */
let paidOnlySlots = [];
function isPaidOnly(cfg, slotName) {
  return cfg.slots?.[slotName]?.paid_only === true;
}

function pickCreative(cfg, slotName, audience) {
  if (cfg.slots?.[slotName]?.creative) return cfg.slots[slotName].creative;
  const seq = rotationSequence(cfg);
  const step = seq[lsGet(K_TICK) % seq.length];
  if (isPaidOnly(cfg, slotName)) {
    // Under a schedule saved from the admin panel the slot keeps its promise —
    // a paid sponsor on every view, never the house card — but follows the beat
    // where it can: the sponsor of THIS beat when the beat is a sponsor's, any
    // scheduled sponsor on the house beat, and nothing on a beat set to show
    // nothing. Left on its own cursor it showed a different beat's sponsor than
    // the article beside it, and a card on the beat meant to be empty.
    if (cfg.rotation && cfg.rotation.managed === true) {
      if (step === 'none') return null;
      const own = enabledSponsors(cfg, slotName, audience).find((s) => s.id === step && !isHouse(s));
      if (own) return own;
    }
    return pickSponsor(cfg, slotName, audience, (s) => !isHouse(s));
  }
  return resolveStep(cfg, step, slotName, audience);
}

function resolveStep(cfg, step, slotName, audience) {
  if (step === 'none') return null;
  // A `premium` step means "this beat belongs to the house". The house card is
  // audience-split (the anon «شروع رایگان» creative vs. the signed-in «جایزهٔ
  // لیگ» one), so for the audience the premium creative is NOT targeted at, the
  // beat has to look for the other HOUSE card before it may reach a paid
  // sponsor — otherwise a campaign the config gave three beats silently wins the
  // fourth one too, for signed-in visitors only. Paid sponsors stay as the last
  // resort so a config with no house card at all still renders something.
  if (step === 'premium') {
    return premiumCreative(cfg, slotName, audience)
      || nextHouse(cfg, slotName, audience)
      || nextSponsor(cfg, slotName, audience);
  }
  if (step === 'sponsor') return nextSponsor(cfg, slotName, audience) || premiumCreative(cfg, slotName, audience);
  // a specific sponsor id
  const named = enabledSponsors(cfg, slotName, audience).find((s) => s.id === step);
  return named || nextSponsor(cfg, slotName, audience) || premiumCreative(cfg, slotName, audience);
}

// ── rotation cadence (per view vs. per session) ──────────────────────────────

// "view" (default, historical): the counters move AFTER an ad renders, so the
// next page view lands on the next step.
//
// "session": the counters move only at a SESSION BOUNDARY — never mid-visit.
// That is the whole point: the step has to stay frozen while the visitor is
// browsing, otherwise page 2 of the same visit would already show the next
// campaign. A visit ends after rotation.session_minutes without a page view
// (default 30, the usual analytics window); the heartbeat lives in
// localStorage, so it survives tab closes and is shared across tabs.
//
// K_HELD marks "the session that just ended actually showed an ad" — the new
// session steps only then. A visit where no slot ever rendered therefore burns
// no step: the campaign the visitor never saw is still waiting next time.
let sessionMode = false;
function openRotationWindow(cfg) {
  const rot = cfg.rotation || {};
  sessionMode = rot.advance === 'session';
  if (!sessionMode) {
    // Per-view cadence has the same hole holdEmptyStep closes for sessions: an
    // empty beat renders nothing, so nothing would ever move past it. It is
    // spent the same way — held now, taken when the NEXT page view opens — so
    // the page view that landed on the empty beat really is empty, rather than
    // skipping straight to the beat after it.
    if (lsGet(K_HELD) === 1) {
      lsSet(K_TICK, lsGet(K_TICK) + 1);
      lsSet(K_RR, lsGet(K_RR) + 1);
      lsSet(K_HELD, 0);
    }
    holdEmptyStep(cfg);
    return;
  }
  const m = Number(rot.session_minutes);
  const minutes = m > 0 ? m : DEFAULT_SESSION_MINUTES;
  const now = Date.now();
  const last = lsGet(K_SEEN);
  if (last && now - last <= minutes * 60000) { lsSet(K_SEEN, now); holdEmptyStep(cfg); return; } // same visit → frozen
  // New session: take the step the previous session earned, then re-arm.
  if (lsGet(K_HELD) === 1) {
    lsSet(K_TICK, lsGet(K_TICK) + 1);
    lsSet(K_RR, lsGet(K_RR) + 1);
    lsSet(K_HELD, 0);
  }
  lsSet(K_SEEN, now);
  holdEmptyStep(cfg);
}

// A step of `none` is a beat that is MEANT to show nothing. Nothing renders,
// so no impression ever marks it used — and by the rule above the rotation
// would then sit on the same empty beat for good: one beat set to nothing
// ended the schedule for every reader who reached it. An intentionally empty
// beat is delivered by taking place, so it holds its step the moment it opens.
function holdEmptyStep(cfg) {
  const seq = rotationSequence(cfg);
  if (seq[lsGet(K_TICK) % seq.length] === 'none') lsSet(K_HELD, 1);
}

let ticked = false;
function advanceRotation() {
  if (ticked) return;
  ticked = true;
  // Session cadence: don't move the counters now — just record that this visit
  // used its step; openRotationWindow spends it when the next session starts.
  if (sessionMode) { lsSet(K_HELD, 1); return; }
  lsSet(K_TICK, lsGet(K_TICK) + 1);
  lsSet(K_RR, lsGet(K_RR) + 1);
}

// Per-SLOT audience gate, independent of per-creative "audience": a slot with
// "audience": ["anon"] renders only for signed-out visitors, ["plus"] only for
// signed-in non-premium users; no field = both (default). This decides whether
// the PLACEMENT exists for this viewer at all — per-creative audience then
// decides which campaign fills it. Checked lazily (at seat/open time) so late
// /me answers still count for the DOM-driven slots.
function slotAllows(cfg, name, audience) {
  const s = cfg.slots && cfg.slots[name];
  return !!(s && s.enabled && (!Array.isArray(s.audience) || s.audience.includes(audience)));
}

// ── card styles ──────────────────────────────────────────────────────────────

// The CSS ships INLINE inside this module (a <style> tag, not a <link>): the
// dentcast.ir mirror sits behind Arvan object storage + CDN, which served the
// standalone spot.css in a way the browser refused to apply as a stylesheet
// (content-minified, wrong/nosniffed content-type) — cards rendered unstyled.
// One file, one request, nothing for a CDN or MIME guesser to break.
//
// Native look: same surfaces/typography vars as the site (dc-theme.css).
// Orange theme — the amber family (#F5A208) inherited from the site's old
// Deonet pulse ad (since removed; Pulse is news-only now): soft gradient tint,
// bold saturated border, dark body text, solid-amber CTA pill. Study mode
// (body.dcp-study) hides all cards.
const SPOT_CSS = `
.dc-spot { margin: 1.25rem 0; user-select: none; -webkit-user-select: none; }
body.dcp-study .dc-spot { display: none !important; }
.dc-spot-link {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 1rem 1.125rem;
  /* The amber tint is translucent BY DESIGN, so it must sit on an opaque card
     surface — never straight on the page. The homepage hero is a dark artwork,
     and with only the tint the card's own dark body text landed on that image
     and disappeared (desktop, light theme). Layering the gradient over
     --card-bg keeps the same look on a normal page and makes the card legible
     wherever it is dropped. */
  background:
    linear-gradient(135deg, rgba(245, 162, 8, 0.12), rgba(245, 162, 8, 0.04)),
    var(--card-bg, #ffffff);
  border: 2px solid rgba(245, 162, 8, 0.65);
  border-radius: 16px;
  text-decoration: none;
  color: var(--txt, #0a1a33);
  transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
}
/* Hover/press feedback belongs to cards that actually GO somewhere. An
   action-less banner renders as a <div>, so these are scoped to <a> — a card
   that lights up under the cursor and then does nothing when clicked is a
   broken promise, not a style. */
a.dc-spot-link:hover { border-color: #f5a208; box-shadow: 0 4px 14px rgba(245, 162, 8, 0.18); }
a.dc-spot-link:active { transform: scale(0.99); }
.dc-spot-img { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; flex: 0 0 auto; }
.dc-spot-body { flex: 1 1 auto; min-width: 0; }
.dc-spot-badge {
  display: inline-block;
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1;
  padding: 0.25rem 0.5rem;
  border-radius: 999px;
  margin-bottom: 0.375rem;
  color: #b07d00;
  background: rgba(245, 162, 8, 0.16);
  letter-spacing: 0.02em;
}
[data-theme="dark"] .dc-spot-link {
  background:
    linear-gradient(135deg, rgba(245, 162, 8, 0.12), rgba(245, 162, 8, 0.04)),
    var(--card-bg, #1e2c3a);
}
[data-theme="dark"] .dc-spot-badge { color: #f5b63e; background: rgba(245, 162, 8, 0.14); }
.dc-spot-title { display: block; font-size: 0.88rem; font-weight: 800; line-height: 1.7; color: var(--txt, #0a1a33); }
.dc-spot-text { margin: 0.25rem 0 0; font-size: 0.78rem; line-height: 1.9; color: var(--txt, #0a1a33); opacity: 0.85; }
.dc-spot-cta {
  flex: 0 0 auto;
  font-size: 0.78rem;
  font-weight: 800;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  white-space: nowrap;
  color: #fff;
  background: #f5a208;
  box-shadow: 0 2px 8px rgba(245, 162, 8, 0.35);
}
/* ── image-only banner ──────────────────────────────────────────────────────
   The advertiser's artwork carries the whole message, so the card gets out of
   its way: no flex row, no amber wash over the picture, a thin frame instead of
   the 2px border, and a quiet label above it. The image keeps its own aspect
   ratio (width:100%, height:auto) — never cropped to a fixed box, because the
   copy is inside the picture and a crop would cut words off. */
/* A wide creative keeps its own aspect ratio, so on a desktop container the
   card's WIDTH decides its height — at full container width a 1.8:1 banner
   becomes a wall of artwork that dwarfs the article around it. Cap the card
   itself and centre it: never taller than roughly a third of a laptop screen,
   identical on mobile (where the cap simply never binds). */
.dc-spot--art { max-width: 560px; margin-inline: auto; }
/* …except in the Plus views, which are built entirely out of stacked
   full-width sections (.dcp-dash-sec spans the whole ~760px column). A card
   200px narrower than the box directly above it reads as a layout bug there,
   not as a smaller ad, so these two slots opt out of the cap and match their
   neighbours exactly. Two classes, so this wins over the rule above on
   specificity regardless of order. */
.dc-spot--dashboard.dc-spot--art, .dc-spot--profile.dc-spot--art { max-width: none; }
.dc-spot--art .dc-spot-link {
  display: block;
  padding: 0.5rem;
  background: var(--card-bg, #ffffff);
  border-width: 1px;
  border-color: rgba(245, 162, 8, 0.3);
}
[data-theme="dark"] .dc-spot--art .dc-spot-link { background: var(--card-bg, #1e2c3a); }
.dc-spot--art .dc-spot-badge {
  display: block;
  margin: 0.125rem 0.25rem 0.4375rem;
  padding: 0;
  background: none;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--txt, #0a1a33);
  opacity: 0.55;
}
[data-theme="dark"] .dc-spot--art .dc-spot-badge { color: var(--txt, #e8eef5); background: none; opacity: 0.6; }
.dc-spot-art-img { display: block; width: 100%; height: auto; border-radius: 10px; }
.dc-spot--article { margin: 1.5rem 0; }
.dc-spot--article .dc-spot-text, .dc-spot--article .dc-spot-title { margin-top: 0.25rem; }
.dc-spot--dashboard, .dc-spot--profile { margin: 1.125rem 0; }
.dc-spot--search { margin: 0.75rem 0; flex-shrink: 0; }
/* Search overlay (esp. desktop) is a flex column with overflow:hidden; without
   flex-shrink:0 the card is squeezed and the artwork is cropped at the bottom.
   Keep the image's own aspect ratio — width leads, height follows — same rule
   as every other art slot. Opt out of the 560px cap so the banner matches the
   search column the way dashboard/profile match theirs. */
.dc-spot--search.dc-spot--art { max-width: none; }
.dc-spot--search .dc-spot-art-img {
  display: block;
  width: 100%;
  height: auto;
  max-height: none;
  object-fit: contain;
}
.dc-spot--search .dc-spot-link { padding: 0.75rem 1rem; }
.dc-spot--search.dc-spot--art .dc-spot-link { padding: 0.5rem; }
/* Compact the entire search creative; never create an inner scrollbar.
   Artwork scales proportionally and stays fully visible (no cropping). */
body.dc-desktop-ui.dc-search-mode .dc-spot--search {
  flex: 0 0 auto;
  margin: 0.25rem auto;
  min-height: 0;
  max-height: 230px;
  max-width: 320px;
  width: 100%;
  overflow: visible;
}
body.dc-desktop-ui.dc-search-mode .dc-spot--search .dc-spot-link {
  padding: 0.375rem 0.625rem;
  gap: 0.5rem;
}
body.dc-desktop-ui.dc-search-mode .dc-spot--search.dc-spot--art .dc-spot-link {
  display: flex;
  flex-direction: column;
  align-items: center;
}
body.dc-desktop-ui.dc-search-mode .dc-spot--search .dc-spot-art-img {
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: min(calc(17vh + 50px), 195px);
  object-fit: contain;
}
body.dc-desktop-ui.dc-search-mode .dc-spot--search .dc-spot-badge {
  font-size: 0.6rem;
  margin-bottom: 0.125rem;
}
body.dc-desktop-ui.dc-search-mode .dc-spot--search .dc-spot-img {
  width: 34px;
  height: 34px;
}
body.dc-desktop-ui.dc-search-mode .dc-spot--search .dc-spot-title {
  font-size: 0.75rem;
  line-height: 1.35;
}
body.dc-desktop-ui.dc-search-mode .dc-spot--search .dc-spot-text {
  font-size: 0.68rem;
  line-height: 1.4;
  margin-top: 0.125rem;
}
body.dc-desktop-ui.dc-search-mode .dc-spot--search .dc-spot-cta {
  font-size: 0.66rem;
  padding: 0.3rem 0.55rem;
}

.dc-spot--archive { margin: 1.25rem 0 0.75rem; }
/* The desktop sidebar is 220px wide and its rows are 203px: the card matches
   «خرید اشتراک پریمیوم» directly below it in width, radius and gutter, so the
   two read as a pair rather than as an ad dropped into a menu. The 560px cap
   the art cards carry elsewhere would do nothing here and is cleared for the
   same reason the Plus views clear it — a max-width wider than the column is
   just noise. */
.dc-spot--sidebar { margin: 0; max-width: none; }
.dc-spot--sidebar .dc-spot-link { padding: 0.4375rem; border-radius: 14px; }
.dc-spot--sidebar .dc-spot-badge { font-size: 0.58rem; margin: 0 0.125rem 0.3125rem; }
.dc-spot--sidebar .dc-spot-art-img { border-radius: 9px; }
.dc-spot--sidebar .dc-spot-title { font-size: 0.72rem; line-height: 1.6; }
.dc-spot--sidebar .dc-spot-text { font-size: 0.66rem; line-height: 1.7; }
.dc-spot--sidebar .dc-spot-cta { font-size: 0.66rem; }
.dc-spot--episodes { margin: 0.875rem 0 2.75rem; }
@media (min-width: 720px) { .dc-spot--episodes { margin: 1rem 0 4rem; } }
@media (max-width: 480px) {
  .dc-spot-link { flex-wrap: wrap; }
  .dc-spot-cta { margin-inline-start: auto; }
  /* No phone-specific sizing for the art card ON PURPOSE. A fixed max-height
     here did shorten it, but it also shrank the frame down to the image's own
     width, and a card narrower than every other card on the page reads as a
     mistake rather than as a smaller ad. The card keeps the column width like
     the rest of the boxes, and the artwork scales with it — width leads,
     height follows. The 560px cap above still holds on a laptop, where the
     column is wider than any creative needs to be. */
}
`;

// ── card DOM ─────────────────────────────────────────────────────────────────

let cssInjected = false;
function injectCss() {
  if (cssInjected) return;
  cssInjected = true;
  const style = document.createElement('style');
  style.textContent = SPOT_CSS;
  document.head.appendChild(style);
}

function isSponsor(creative) {
  return creative.id !== 'premium';
}

// A BANNER creative is artwork and nothing else: the offer, the brand and the
// call to action are all inside the image the advertiser supplied, so the card
// must not wrap it in the site's own title/text/CTA furniture. It also must not
// shrink it into the 44px square thumb — that slot exists to sit BESIDE a
// headline, and a 1280-wide banner in it is unreadable. Detected from the
// creative itself (image, no copy) rather than a new config field, so the
// existing entry schema is untouched.
function isBanner(creative) {
  return !!creative.image && !creative.title && !creative.text && !creative.cta;
}

function buildCard(creative, slotName) {
  injectCss();
  const banner = isBanner(creative);
  const aside = document.createElement('aside');
  aside.className = 'dc-spot dc-spot--' + slotName
    + (isSponsor(creative) ? ' dc-spot--sponsor' : ' dc-spot--premium')
    + (banner ? ' dc-spot--art' : '');
  aside.setAttribute('data-dc-spot', creative.id || '');

  // No url = no action, by the advertiser's choice: the card is then a plain
  // container, never an <a>. It has no href to follow, no target, no rel to get
  // right, and it emits no ad_click — an image nobody can click cannot be
  // clicked, so counting clicks on it would be inventing data.
  const linked = !!creative.url;
  const a = document.createElement(linked ? 'a' : 'div');
  a.className = 'dc-spot-link';
  if (linked) {
    a.href = creative.url;
    const external = /^https?:\/\//.test(creative.url);
    if (external) a.target = '_blank';
    // rel="sponsored" is Google link-scheme compliance — it only applies to
    // crawlable http(s) links. mailto:/internal urls (house placeholders) get none.
    a.rel = external ? (isSponsor(creative) ? 'sponsored noopener' : 'noopener') : '';
    a.addEventListener('click', () => {
      track('ad_click', { ad_slot: slotName, ad_creative: creative.id || 'unknown', viewer: viewerNow() });
      report('click', slotName, creative.id);
    });
  }

  const badge = document.createElement('span');
  badge.className = 'dc-spot-badge';
  badge.textContent = creative.badge || (isSponsor(creative) ? 'حمایت‌شده' : 'دنت‌کست پلاس');

  if (banner) {
    // Disclosure first, artwork second — the label sits ABOVE the image, never
    // over it: a badge painted onto someone's creative covers whatever is
    // underneath and reads as damage, not as a label.
    a.appendChild(badge);
    const img = document.createElement('img');
    img.className = 'dc-spot-art-img';
    img.src = creative.image;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    a.appendChild(img);
    aside.appendChild(a);
    armMounted(aside, creative, slotName);
    armSeen(aside, creative, slotName);
    return aside;
  }

  if (creative.image) {
    const img = document.createElement('img');
    img.className = 'dc-spot-img';
    img.src = creative.image;
    img.alt = '';
    img.loading = 'lazy';
    a.appendChild(img);
  }

  const body = document.createElement('div');
  body.className = 'dc-spot-body';
  body.appendChild(badge);
  if (creative.title) {
    const t = document.createElement('strong');
    t.className = 'dc-spot-title';
    t.textContent = creative.title;
    body.appendChild(t);
  }
  if (creative.text) {
    const p = document.createElement('p');
    p.className = 'dc-spot-text';
    p.textContent = creative.text;
    body.appendChild(p);
  }
  a.appendChild(body);

  if (creative.cta) {
    const cta = document.createElement('span');
    cta.className = 'dc-spot-cta';
    cta.textContent = creative.cta;
    a.appendChild(cta);
  }

  aside.appendChild(a);
  armMounted(aside, creative, slotName);
  // Every card counts itself, once it has actually been seen. Doing it here (the
  // one place a card is ever built) means no placement can be added later that
  // forgets to measure, or that measures at insertion by accident.
  armSeen(aside, creative, slotName);
  return aside;
}

// One impression per PLACEMENT per CONTENT VIEW — the standard ad-server rule,
// and the one the reporting depends on: the number a report calls "بار دیده شده"
// is the event COUNT, never the user count. A visitor who opens 20 pages
// generates 20 impressions; a page carrying three enabled slots generates three
// (one per card the visitor actually sees). The Set below only stops the SAME
// card in the SAME content view from being counted twice when an overlay watcher
// re-seats it — it never collapses repeat views.
const seenImpressions = new Set();
const mountedSpots = new Set();
function armMounted(el, creative, slotName) {
  // Count on the microtask AFTER synchronous insertion, not in rAF (which can
  // be throttled in background tabs and is unreliable in test environments).
  // This is a mounted metric, never an IAB-viewable impression.
  Promise.resolve().then(() => {
    if (!el.isConnected || adsKilled) return;
    const key = slotName + ':' + (creative.id || '');
    if (mountedSpots.has(key)) return;
    mountedSpots.add(key);
    const done = () => { if (!adsKilled && el.isConnected) report('rendered', slotName, creative.id); };
    if (!classPending) done();
    else Promise.race([classPending,
      new Promise((resolve) => setTimeout(resolve, CLASS_WAIT_MS))]).then(done);
  });
}
// The desktop shell reads ten articles inside ONE page load, so "page view"
// would silently mean "the first article, then nothing for the rest of the
// visit" — the sponsor delivered ten cards and would be billed for one. The
// shell clears the slot's key when it seats a card for a genuinely NEW article,
// which is the same event a phone reports as a page load. Nothing else may call
// this: the guard against double-counting one seated card stays intact.
function forgetImpression(slotName, creativeId) {
  seenImpressions.delete(slotName + ':' + (creativeId || ''));
  mountedSpots.delete(slotName + ':' + (creativeId || ''));
}
// Slots that are PINNED to sequence[0] instead of rotating (see
// pinnedCreative). They are on screen for the whole visit rather than once per
// page view, so they have no beat of their own — and must not spend one. If the
// desktop sidebar advanced the rotation, every desktop page view would burn a
// step whether or not the reader ever reached the rotating cards, which is
// exactly what advanceRotation()'s own rule ("a visit where no slot ever
// rendered burns no step") exists to prevent. Their impressions are still
// counted, under their own slot name, so a report can separate them.
const PINNED_SLOTS = ['sidebar'];

function impression(creative, slotName) {
  const key = slotName + ':' + (creative.id || '');
  if (seenImpressions.has(key)) return;
  seenImpressions.add(key);
  track('ad_impression', { ad_slot: slotName, ad_creative: creative.id || 'unknown', viewer: viewerNow() });
  report('impression', slotName, creative.id);
  // The rotation step belongs to a SEEN ad, not a rendered one: a visit where
  // the visitor never scrolled to the card must not burn the campaign's turn.
  if (PINNED_SLOTS.indexOf(slotName) === -1 && paidOnlySlots.indexOf(slotName) === -1) advanceRotation();
}

// ── viewability: an impression means SEEN, not rendered ──────────────────────

// A card that is inserted but never scrolled to was never delivered, and a
// sponsor report that counts it is selling air. So nothing is counted until the
// card is actually on screen: at least `seenRatio` of it visible, continuously,
// for `seenMs`, in a foreground tab — the IAB/MRC display rule, 50% of the
// pixels for one continuous second, which is what a sponsor's own agency will
// measure against. Being the SAME definition the buyer uses is the whole value
// of it: an impression count only settles an argument if both sides compute it
// the same way.
//
// THE LARGE-AD CARVE-OUT is part of that standard, not a softening of it. A
// creative at or above `seenLargePx` (242,500 px², the IAB threshold for a
// "large" display ad) is held to `seenLargeRatio` (30%) instead, because 50% of
// a very large ad can be more screen than the visitor has: the ratio an
// observer can report is capped at viewport-area ÷ element-area, so past a
// certain size a 50% rule stops measuring attention and starts measuring
// monitor height. On this site exactly two slots cross that line — `dashboard`
// and `profile`, the only ones exempt from `.dc-spot--art`'s 560px cap, whose
// banner renders about 760×385 — and they were the two being under-counted for
// a reason that had nothing to do with whether anybody looked at them.
//
// The size is read from the card's OWN box at observation time (the entry's
// boundingClientRect), never from the slot name: the same creative is narrow in
// a sidebar and wide in a dashboard, and a table of slot names would go stale
// the first time a container's width changed.
//
// Consequences worth knowing when reading a report:
//   - an article card below the fold counts only if the visitor scrolls to it,
//   - a background/prerendered tab counts nothing until it is looked at,
//   - the two homepage layouts (mobile + desktop) both get a card inserted, but
//     only the displayed one can ever become visible, so it counts once,
//   - a premium answer that lands during the dwell removes the card before the
//     timer fires, so a premium visitor cannot leave an impression behind.
//
// These four are the FALLBACKS, for a config that carries no `seen` block; the
// live numbers are spot-config.json's, and they are kept identical here so the
// two can never answer differently.
let seenRatio = 0.5;
let seenMs = 1000;
let seenLargeRatio = 0.3;
let seenLargePx = 242500;
// The /me answer, once main() has asked for it. An impression is held until it
// settles (see done()); CLASS_WAIT_MS caps that hold so a hung request can never
// swallow a visit's telemetry outright.
let classPending = null;
const CLASS_WAIT_MS = 10000;

function armSeen(el, creative, slotName) {
  // No IntersectionObserver (very old browser): fall back to counting at
  // insertion rather than losing the visitor's traffic entirely.
  if (typeof IntersectionObserver === 'undefined') { impression(creative, slotName); return; }
  let timer = null;
  let inView = false;
  const stop = () => { if (timer) { clearTimeout(timer); timer = null; } };
  const fire = () => {
    if (adsKilled) return; // a premium answer pulled the card
    io.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    impression(creative, slotName);
  };
  const done = () => {
    timer = null;
    // Never count while the visitor class is still UNCONFIRMED. On a first-ever
    // visit with a slow API the card can be rendered, seen and its dwell
    // finished before /me answers — and if that answer says premium, an
    // impression would already be on the books, filed by the server (which
    // labels from the session cookie) under `plus`. Holding until the class
    // settles closes the last hole in "premium generates no ad data".
    if (!classPending) { fire(); return; }
    Promise.race([
      classPending,
      new Promise((resolve) => setTimeout(resolve, CLASS_WAIT_MS)),
    ]).then(fire);
  };
  const start = () => {
    if (timer || !inView || document.visibilityState === 'hidden') return;
    timer = setTimeout(done, seenMs);
  };
  const onVisibility = () => { if (document.visibilityState === 'hidden') stop(); else start(); };
  // The callback fires ON the threshold, and the ratio it reports is computed
  // from fractional layout rectangles — so the very observation that says "this
  // card just reached 50%" can carry 0.49999998, fail `>= seenRatio` by a
  // rounding error, and then never fire again until the card crosses the line a
  // second time. A card parked exactly at the threshold (a permanent slot in a
  // fixed column is the likely one) would sit there counting nothing. EPS is
  // small enough to change no real judgement and large enough to absorb that.
  const EPS = 0.001;
  // Both thresholds are observed, because which one applies is not known until
  // the card has been laid out: a banner's height follows its image, which
  // arrives after the card does. Each entry then carries its own box, so the
  // rule is chosen from the size the visitor is actually looking at.
  const thresholds = seenLargeRatio < seenRatio ? [seenLargeRatio, seenRatio] : [seenRatio];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const box = e.boundingClientRect;
      const area = box ? box.width * box.height : 0;
      const need = area >= seenLargePx ? seenLargeRatio : seenRatio;
      inView = e.isIntersecting && e.intersectionRatio >= need - EPS;
    });
    if (inView) start(); else stop();
  }, { threshold: thresholds });
  io.observe(el);
  document.addEventListener('visibilitychange', onVisibility);
}

// ── page detection ───────────────────────────────────────────────────────────

function pageType() {
  const path = location.pathname;
  if (path === '/' || path === '/index.html') return 'home';
  if (path === '/player.html') return 'player';
  if (path === '/episodes.html') return 'episodes';
  // Pillar hub (/pillar/) and the per-pillar pages (/pillar/<slug>/). Both are
  // generated by tools/build_pillar.py and both open with .pillar-intro, so one
  // path check plus one anchor covers all ten. They carry no prose selector, so
  // they never reach the article branch below.
  if (path.indexOf('/pillar/') === 0 && document.querySelector('.pillar-intro')) return 'pillar';
  // Podcast episode pages are an audio shell with no prose body: the description
  // is a <div>, and the rest is a player, chips and tags. They carry .ep-box,
  // which IS one of PROSE_SELECTORS (it doubles as the workbench hook on TEXT
  // promptologist pages), so without this branch they fall into `article` — where
  // the block counter correctly finds zero body blocks and drops the card past
  // the tag list, at the very bottom of all 212 of them. Own slot, own anchor.
  // Gated on the path as well as #ep-audio: a few ShareHub pages embed a player
  // too, and those are real articles that already place correctly.
  if (path.indexOf('/episodes/') === 0 && document.getElementById('ep-audio')) return 'episode';
  if (document.querySelector('main.article-content-wrap') && findProseRoot()) return 'article';
  // LiteCast pages carry the same article-content-wrap shell but never carry
  // one of PROSE_SELECTORS on purpose — that selector doubles as the Plus
  // workbench gate (plus.js initArticle), and LiteCast is a deliberately
  // simpler, general-audience track that must never pick up
  // highlighting/study mode. Detect it by path instead, so the article slot
  // still reaches it without touching that shared selector.
  if (path.indexOf('/litecast/') === 0 && litecastProseRoot()) return 'article';
  return null;
}

// LiteCast's own prose root: a bare <article> inside the article shell, no
// PROSE_SELECTORS class. See the pageType() comment above for why this stays
// separate from findProseRoot() rather than extending PROSE_SELECTORS.
function litecastProseRoot() {
  return document.querySelector('main.article-content-wrap article');
}

// ── slot renderers (each returns true if it placed an ad) ────────────────────

function renderArticle(cfg, creative) {
  const prose = findProseRoot() || litecastProseRoot();
  if (!prose) return false;
  return placeArticleCard(cfg.slots.article, prose, buildCard(creative, 'article'));
}

// What counts as one block of body text for placement purposes. It is NOT just
// <p>: an Insight page carries its substance in a <ul> under a single opening
// paragraph, so counting paragraphs alone made a page with a real body look
// nearly empty — min_paragraphs failed and the card fell to the very end, which
// is the opposite of what "middle" asks for. Headings are deliberately absent
// here: they are labels, so they anchor the card (below) but never count as body.
const BODY_BLOCK_SEL = 'p, ul, ol, blockquote, figure, table, pre';

// The legal footer every content page carries is not body text. Counting it
// inflated every short body by one AND let placeEnd() append the card BELOW it —
// the worst position on the page, under the small print.
const NOT_BODY_SEL = '.dc-disclaimer';

// Outermost body blocks, in document order. A <p> inside an <li> or a
// <blockquote> is part of that block, not a second one.
function bodyBlocks(prose) {
  return Array.from(prose.querySelectorAll(BODY_BLOCK_SEL)).filter((el) => {
    if (el.closest(NOT_BODY_SEL)) return false;
    const outer = el.parentElement && el.parentElement.closest(BODY_BLOCK_SEL);
    return !(outer && prose.contains(outer));
  });
}

// A block inside a callout box (.dc-box, the presentation layer) is not a boundary of the
// body: the card goes before the whole box, never into it.
function boundary(el, prose) {
  const box = el.parentElement && el.parentElement.closest('.dc-box');
  return box && prose.contains(box) ? box : el;
}

// The placement rule itself, shared by the TWO ways an article reaches a screen:
// a real article page (renderArticle) and the desktop shell, which injects an
// article's markup into the homepage with no navigation at all
// (window.dcSpotMountArticle below). One function so the card lands in the same
// place on both — a reader on a laptop and the same reader on a phone must not
// see the ad at different points in the text.
function placeArticleCard(slot, prose, card) {
  // "The end" means the end of the BODY, not the end of the container: the
  // disclaimer stays last, always.
  const disclaimer = prose.querySelector(NOT_BODY_SEL);
  const placeEnd = () => {
    if (disclaimer && disclaimer.parentNode) disclaimer.parentNode.insertBefore(card, disclaimer);
    else prose.appendChild(card);
    return true;
  };

  if (slot.position === 'end') return placeEnd();
  if (slot.position === 'top') { prose.insertBefore(card, prose.firstChild); return true; }

  // "middle" (default): aim for the UPPER THIRD so the card is seen, not buried at
  // the end. Target a block ~target_ratio down the body, then SNAP to the
  // nearest section heading (h2/h3) at/after it within the first ~60% — a clean
  // boundary, never mid-sentence. If no heading is near, sit right before the
  // target block (still a between-blocks boundary).
  const minP = slot.min_paragraphs == null ? 3 : slot.min_paragraphs;
  const ratio = slot.target_ratio == null ? 0.33 : slot.target_ratio;
  const blocks = bodyBlocks(prose);

  // One block or none: no interior boundary exists, so this is the ONLY case
  // that still falls back per config.
  if (blocks.length < 2) return slot.fallback === 'none' ? false : placeEnd();

  // Short body (under min_paragraphs): there is no meaningful "one third down",
  // but there IS a boundary — so sit after the opening block instead of giving
  // up and dropping to the end. On an Insight page that is between the opening
  // paragraph and the case list: still the upper half, which is the whole point.
  // The same below-the-screen rule as the middle case: if that boundary is on
  // screen when the card arrives (after /me, so after the text has painted),
  // the card goes to the first block boundary below the screen, or to the end
  // of the body. Every outcome is inside the prose: the card never leaves the
  // article text (the founder's commitment to the sponsor).
  if (blocks.length < minP) {
    const shortAnchor = belowTheScreen(blocks[1], blocks);
    if (!shortAnchor) return placeEnd();
    const at = boundary(shortAnchor, prose);
    at.parentNode.insertBefore(card, at);
    return true;
  }

  // Never before the very first block (keep an intro above the card).
  const targetP = blocks[Math.min(blocks.length - 1, Math.max(1, Math.round(blocks.length * ratio)))];
  const limitP = blocks[Math.min(blocks.length - 1, Math.round(blocks.length * 0.6))];
  const FOLLOWING = 4; // Node.DOCUMENT_POSITION_FOLLOWING
  let anchor = targetP;
  for (const h of prose.querySelectorAll('h2, h3')) {
    const afterTarget = (targetP.compareDocumentPosition(h) & FOLLOWING) !== 0;
    const afterLimit = (limitP.compareDocumentPosition(h) & FOLLOWING) !== 0;
    if (afterTarget && !afterLimit) { anchor = h; break; } // earliest heading in the upper window
  }
  anchor = belowTheScreen(anchor, blocks);
  if (!anchor) return placeEnd();
  anchor = boundary(anchor, prose);
  anchor.parentNode.insertBefore(card, anchor);
  return true;
}

// The card can only be drawn after /me answers (premium sees none — the lock
// that must never loosen), so it always lands after the text has painted.
// Inserted ON the reader's screen, it pushes every line under it down: on a
// short page, where "a third of the way down" is inside the first screen, that
// was the whole layout shift (LiteCast, 2026-11-11: lite-CAST1 CLS 0.118,
// card at y=359 on a 390px phone). So an anchor whose top is on screen moves
// to the first body block that starts below the screen's bottom edge — still
// a between-blocks boundary — and with none left, to the end of the body.
// Long pages are untouched: their upper-third anchor is already off screen.
// An anchor above the screen (the reader has scrolled past it) stays: the
// browser's scroll anchoring keeps the visible text where it is.
// Returns null for "the end". Without layout (no rendered box at all) there is
// nothing to measure and the anchor stands.
function belowTheScreen(anchor, blocks) {
  const view = window.innerHeight || 0;
  const top = anchor.getBoundingClientRect().top;
  if (!view || (top === 0 && !anchor.getBoundingClientRect().height)) return anchor;
  if (top < 0 || top >= view) return anchor;
  const FOLLOWING = 4; // Node.DOCUMENT_POSITION_FOLLOWING
  for (const b of blocks) {
    if (b !== anchor && !(anchor.compareDocumentPosition(b) & FOLLOWING)) continue;
    if (b.getBoundingClientRect().top >= view) return b;
  }
  return null;
}

/**
 * Desktop shell (index.html), the article slot's second entry point.
 *
 * On a wide screen the homepage IS the app: clicking an item fetches the page,
 * strips its chrome — dc-nav.js, and therefore this file, included — and injects
 * the article's markup into #dcd-content-area. The URL never changes and nothing
 * re-runs, so spot.js (which ran once, on the homepage, and saw `home`) never
 * learned an article was on screen. That is why the in-article card was missing
 * on desktop while working on mobile: not config, not targeting — the slot's
 * trigger simply never fired.
 *
 * The shell already solves exactly this for the Plus workbench by calling a mount
 * hook after it injects; expose the same kind of hook and let it call ours. The
 * shell decides WHEN (it alone knows the fetched page was an article); we decide
 * WHERE, with the same placeArticleCard() the mobile path uses.
 *
 * Rotation is untouched: pickCreative/nextSponsor only READ the counters, so a
 * visitor opening ten articles in one shell session keeps seeing that session's
 * campaign, exactly as ten real page loads would. The card counts its own
 * impression when actually seen, like every other card.
 */
function setupShellArticleSlot(cfg, audienceNow) {
  window.dcSpotMountArticle = function (container) {
    if (!container) return false;
    if (container.querySelector('.dc-spot--article')) return false; // already seated
    countContentView();
    if (adsKilled || !slotAllows(cfg, 'article', audienceNow())) return false;
    // Scoped to the injected article. The document-wide lookup is wrong here: the
    // article sits inside #dcd-content-area while the homepage around it has
    // boxes of its own, and a document query would find one of those first and
    // drop the card outside the article entirely.
    const prose = findProseRoot(container);
    if (!prose) return false; // no prose box: the mobile path would show nothing here either
    const creative = pickCreative(cfg, 'article', audienceNow());
    if (!creative) return false;
    // A new article in the shell is a new content view, so this card is a new
    // delivery — even though the browser never left the page. Without this the
    // whole visit would report one article impression no matter how much the
    // reader read (measured: article #2 reported nothing).
    forgetImpression('article', creative.id);
    return placeArticleCard(cfg.slots.article, prose, buildCard(creative, 'article'));
  };
}

function renderHome(cfg, creative) {
  // The homepage has two layouts (mobile #mobile-body / desktop #dc-desktop-root);
  // place a card in whichever exists. Only the active layout is displayed, so at
  // most one is visible.
  //
  // Mobile shell: the card sits ABOVE «دسته‌های محتوا» (founder placement,
  // 2026-08-12) — i.e. right after the featured episode, higher up the page
  // than it used to be. The anchor is the grid's own SECTION HEADING, not the
  // grid: inserting before the grid itself would drop the card between a
  // heading and the content it labels. The Pulse card (far down the page since
  // the reorder) stays the fallback so the paid card can never disappear.
  let placed = false;
  // مسیریاب (plus/js/wayfinder.js) sits right after the featured episode too
  // (2026-08-25), between it and «دسته‌های محتوا» — exactly where this card
  // used to anchor. Prefer #dcWayfinderHome as the anchor when it's on the
  // page so the ad still renders directly ABOVE it (paid placement stays
  // first), falling back to the old heading/grid anchor otherwise so nothing
  // breaks if that element is ever removed.
  //
  // The «مسیرهای یادگیری» showcase host sits directly above مسیریاب (founder,
  // 1405/07/03), so the card anchors above THAT when it is on the page: the
  // paid card keeps its place right under the featured episode, and the
  // showcase and مسیریاب stay adjacent instead of being split by the ad. The
  // host is static HTML (present, if empty, before any module draws into it),
  // so the anchor never depends on the showcase's own fetch.
  const wf = document.querySelector('#panel-studio #dcPathwayShowcase')
    || document.querySelector('#panel-studio #dcWayfinderHome');
  const cats = document.querySelector('#panel-studio .dc-exa-cats');
  // The phone shell now carries a static, EMPTY host right under the featured
  // episode (founder, 2026-11-11: episode → sponsor → Plus invitation), with
  // the card's box reserved before first paint (index.html, .dc-spot-slot).
  // Seating the card in it moves nothing on the page. The anchors below stay
  // as the fallback chain for a page without the host.
  const slot = document.querySelector('#panel-studio #dcSpotHomeSlot');
  if (slot) {
    openHomeSlot();
    slot.appendChild(buildCard(creative, 'home'));
    placed = true;
  } else if (wf) {
    wf.parentNode.insertBefore(buildCard(creative, 'home'), wf);
    placed = true;
  } else if (cats) {
    const head = cats.previousElementSibling;
    const anchor = (head && head.classList.contains('dc-home-sec')) ? head : cats;
    anchor.parentNode.insertBefore(buildCard(creative, 'home'), anchor);
    placed = true;
  } else {
    const pulse = document.querySelector('#dcPulseCard');
    if (pulse) {
      pulse.parentNode.insertBefore(buildCard(creative, 'home'), pulse.nextSibling);
      placed = true;
    }
  }
  // Desktop shell: the SAME placement the phone uses — directly above مسیریاب,
  // which puts the card immediately under the featured episode.
  //
  // It hung off #dcdPulse.nextSibling until 2026-09-10, and that was a fair
  // answer while the desktop welcome column held four blocks and the Pulse was
  // the first of them. Then the column gained the phone's other eight, and the
  // Pulse ended up NINTH: the paid card was the tenth thing in the feed, about
  // 2400px down, below stats, the DES explainer, the DES tool, the personal
  // card, the episode hero, مسیریاب and «دسته‌های محتوا». Sponsor inventory
  // that nobody scrolls to is inventory that is not being delivered — and the
  // card only counts an impression once it is actually SEEN (armSeen), so the
  // position was costing real impressions, not just visibility.
  //
  // Same fallback chain as the phone's, one anchor at a time, so the card can
  // never disappear if a block is removed: مسیریاب → the «دسته‌های محتوا»
  // heading → the Pulse it used to sit under.
  // (The showcase host first, then مسیریاب — the phone's reasoning above.)
  const dWf = document.querySelector('#dcd-welcome-feed #dcdPathwayShowcase')
    || document.querySelector('#dcd-welcome-feed #dcdWayfinderHome');
  const dCats = document.querySelector('#dcd-welcome-feed .dc-exa-cats');
  const dPulse = document.querySelector('#dcdPulse');
  // The desktop column carries the same static, pre-sized host as the phone.
  const dSlot = document.querySelector('#dcd-welcome-feed #dcdSpotHomeSlot');
  if (dSlot) {
    openHomeSlot();
    dSlot.appendChild(buildCard(creative, 'home'));
    placed = true;
  } else if (dWf) {
    dWf.parentNode.insertBefore(buildCard(creative, 'home'), dWf);
    placed = true;
  } else if (dCats) {
    const head = dCats.previousElementSibling;
    const anchor = (head && head.classList.contains('dc-home-sec')) ? head : dCats;
    anchor.parentNode.insertBefore(buildCard(creative, 'home'), anchor);
    placed = true;
  } else if (dPulse) {
    dPulse.parentNode.insertBefore(buildCard(creative, 'home'), dPulse.nextSibling);
    placed = true;
  }
  return placed;
}

// Pillar pages are SEO landing pages: most of their traffic arrives from a search
// engine and is therefore signed-out — the one audience the "join Plus" card is
// targeted at and actually converts on. They carried no slot at all until now,
// while still counting in the page-view denominator.
//
// The card sits directly after the intro prose, before the first subtopic card:
// the reader has just finished the framing paragraphs and is about to start
// scanning lists, so it is a real boundary rather than an interruption, and it is
// high enough on the page to be reached without a deep scroll.
function renderPillar(cfg, creative) {
  const intro = document.querySelector('.pillar-intro');
  if (!intro) return false;
  const card = buildCard(creative, 'pillar');
  intro.parentNode.insertBefore(card, intro.nextSibling);
  return true;
}

// An episode page has no body to sit inside, so the anchor is the listening
// moment itself: the card goes directly BELOW the player section — between
// «پخش اپیزود» and «کلیدواژه‌ها» — where a visitor is parked for the length of an
// episode rather than scrolling past. The old behaviour appended it to the end
// of .ep-box, under the tag list, which a listener reaches only by scrolling to
// the bottom of a page they came to listen to.
function renderEpisode(cfg, creative) {
  const player = document.querySelector('.ep-player-wrap') || document.getElementById('ep-audio');
  if (!player) return false;
  const anchor = player.closest('.ep-section') || player;
  const card = buildCard(creative, 'episode');
  anchor.parentNode.insertBefore(card, anchor.nextSibling);
  return true;
}

function renderPlayer(cfg, creative) {
  // Above the «جستجو در دنت‌کست» box; falls back to above the episode list.
  const anchor = document.querySelector('.dc-search-box') || document.getElementById('dc-list');
  if (!anchor) return false;
  const card = buildCard(creative, 'player');
  anchor.parentNode.insertBefore(card, anchor);
  return true;
}

function renderEpisodes(cfg, creative) {
  // One card right below the «اپیزود پیشنهادی» (featured) section. Fallback for
  // safety: if the featured section is ever missing, sit just above the archive.
  const card = buildCard(creative, 'episodes');
  const featured = document.getElementById('featured-episode');
  const anchor = featured && (featured.closest('section') || featured);
  if (anchor) {
    anchor.parentNode.insertBefore(card, anchor.nextSibling);
    return true;
  }
  const list = document.getElementById('episodeList');
  if (!list) return false;
  const archive = list.closest('section') || list;
  archive.parentNode.insertBefore(card, archive);
  return true;
}

// ── overlay slots (پیشخوان / پروفایل) ────────────────────────────────────────

// The dashboard and profile are client-rendered views (the standalone /plus/
// pages AND the header overlay on any page) that re-render on every open — so
// these slots are DOM-driven, not URL-driven: watch for the anchor section
// («استریک» on the dashboard, «پلن» on the profile — both .dcp-dash-sec blocks
// titled by a .dcp-dash-h2) and keep one card seated right below it. Both
// views only render for signed-in users, so in practice the audience here is
// always "plus".
function watchOverlaySlot(cfg, slotName, anchorTitle, audienceNow) {
  let creative = null;
  let card = null;
  const seat = () => {
    if (adsKilled || !slotAllows(cfg, slotName, audienceNow())) return;
    const heads = document.querySelectorAll('.dcp-dash-sec > .dcp-dash-h2');
    for (const h of heads) {
      if (h.textContent.trim() !== anchorTitle) continue;
      // The Plus 2.0 dashboard draws «استریک» as one tile of a two-column
      // bento grid; seating the card beside that tile made it a third grid
      // cell (squeezed into the narrow column, record pushed to a new row).
      // The anchor is the whole bento block when there is one.
      const sec = h.closest('.dcp-bento-wrap') || h.parentElement;
      if (card && sec.nextElementSibling === card) return;
      if (!creative) creative = pickCreative(cfg, slotName, audienceNow());
      if (!creative) return;
      if (!card) card = buildCard(creative, slotName); // arms its own seen-counter
      sec.parentNode.insertBefore(card, sec.nextSibling);
      return;
    }
  };
  let scheduled = false;
  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; seat(); });
  });
  observer.observe(document.body, { childList: true, subtree: true });
  seat();
}

// ── search-overlay slot (جستجوی سراسری) ──────────────────────────────────────

// Every page carries the global-search bottom sheet (#dcGlobalBox) in its
// static markup: title, input, .dc-filter-list (the scope buttons), then the
// #dcResults box. The card sits between the two — below the filter buttons,
// above the results. The sheet is closed on load, so the card is inserted
// (and its impression counted) only on the FIRST actual open: dc-nav.js adds
// class "open" to the box; the homepage's own overlay sets body.dc-search-mode.
function setupSearchSlot(cfg, audienceNow) {
  const box = document.getElementById('dcGlobalBox');
  const results = document.getElementById('dcResults');
  if (!box || !results || !results.parentNode) return;
  const isOpen = () => box.classList.contains('open') || document.body.classList.contains('dc-search-mode');
  const seat = () => {
    if (adsKilled || !slotAllows(cfg, 'search', audienceNow())) return;
    const creative = pickCreative(cfg, 'search', audienceNow());
    if (!creative) return;
    const card = buildCard(creative, 'search');
    const input = document.getElementById('dcSearch');
    const updatePlacement = () => {
      const desktop = document.body.classList.contains('dc-desktop-ui');
      const overlayBody = document.getElementById('dcSearchOverlayBody');
      if (desktop && overlayBody && overlayBody.contains(box)) {
        // Outside the search box, as a small footer AFTER the complete search UI.
        if (card.parentElement !== overlayBody || box.nextElementSibling !== card) box.after(card);
        card.style.display = '';
      } else {
        // Inside the shared search box. With results on screen the card sits
        // AFTER the third one (founder mockup, 2026-11-15): global-search.js
        // leaves an empty .dc-gs-spot-anchor there on every render and fires
        // `dc:search-rendered`. Re-rendering replaces #dcResults' markup and
        // detaches the card, which is why this runs on that event too. With no
        // results yet (no query) it keeps its old place above the results box.
        const anchor = results.querySelector('.dc-gs-spot-anchor');
        if (anchor && results.style.display !== 'none') {
          if (card.parentElement !== anchor) anchor.appendChild(card);
        } else if (card.parentElement !== box || results.previousElementSibling !== card) {
          results.before(card);
        }
        card.style.display = '';
      }
    };
    updatePlacement();
    input?.addEventListener('input', updatePlacement);
    document.addEventListener('dc:search-rendered', updatePlacement);
    // The same shared search sheet moves between desktop and mobile layouts.
    window.addEventListener('resize', updatePlacement);
  };
  if (isOpen()) { seat(); return; }
  const observer = new MutationObserver(() => {
    if (!isOpen()) return;
    observer.disconnect();
    seat();
  });
  observer.observe(box, { attributes: true, attributeFilter: ['class'] });
  observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

// ── archive-tab slot (تب آرشیو صفحهٔ اصلی) ───────────────────────────────────

// The homepage archive tab lists one .dc-list-card per archive; the card seats
// right below the «اپیزودهای پادکست» one. The tab is hidden until the user
// switches to it, so the card is inserted up front (it shows/hides with the
// panel) and — like every other placement now — counts only once it is really on
// screen. This slot used to be the ONLY one that checked visibility; that check
// now lives in buildCard/armSeen for all of them.
function setupArchiveSlot(cfg, audienceNow) {
  if (!slotAllows(cfg, 'archive', audienceNow())) return;
  // EVERY archive surface, not the first one. Since 2026-09-10 the site has
  // two: the phone's #panel-sharehub and the desktop shell's #dcd-archive,
  // which is the same destination in the layout that shows a tree instead of a
  // bottom nav. `find()` returned the phone's (it is earlier in the document),
  // so the desktop archive was the one surface of the site with no inventory
  // on it at all.
  //
  // ONE pickCreative for all of them, exactly as renderHome does for its own
  // two shells: the rotation belongs to the SLOT, not to a copy of the card, so
  // both surfaces show the beat this page view is on and neither can advance it
  // twice. Only the shell that is displayed ever counts an impression —
  // armSeen() is an IntersectionObserver, and a card inside a display:none
  // subtree never intersects — so the hidden copy costs the sponsor nothing.
  const anchors = Array.from(document.querySelectorAll('.dc-list-card .dc-list-card-title'))
    .filter((el) => el.textContent.trim().indexOf('اپیزودهای پادکست') === 0)
    .map((el) => el.closest('.dc-list-card'))
    .filter(Boolean);
  if (!anchors.length) return;
  const creative = pickCreative(cfg, 'archive', audienceNow());
  if (!creative) return;
  anchors.forEach((anchor) => {
    const card = buildCard(creative, 'archive');
    const before = archiveSpotOffScreen(anchor);
    if (before === undefined) anchor.parentNode.insertBefore(card, anchor.nextSibling);
    else if (before) before.parentNode.insertBefore(card, before);
    else anchor.parentNode.appendChild(card);
  });
}

// The archive card usually arrives while its tab is hidden, and moves nothing.
// But the homepage reopens the tab the reader left (a refresh, «بازگشت به تب
// آرشیو» from an article), and then the card — drawable only after /me, the
// premium lock — was inserted on screen and pushed up-board and every section
// under it down ~231px (2026-11-11, mobile CLS 0.151). The rule the in-article
// card follows (belowTheScreen): never insert ON the reader's screen. If the
// slot's own place (right under «اپیزودهای پادکست») is visible, the card goes
// before the first following section that starts below the screen's bottom
// edge; with none, at the end of the tab. Returns undefined for "the usual
// place" — a hidden tab (no box), or a place already off screen.
function archiveSpotOffScreen(anchor) {
  const view = window.innerHeight || 0;
  const r = anchor.getBoundingClientRect();
  if (!view || !r.height) return undefined;
  if (r.bottom < 0 || r.bottom >= view) return undefined;
  for (let n = anchor.nextElementSibling; n; n = n.nextElementSibling) {
    const nr = n.getBoundingClientRect();
    if (nr.height && nr.top >= view) return n;
  }
  return null;
}

/**
 * The desktop shell's sidebar (col-A), directly above «خرید اشتراک پریمیوم».
 *
 * Unlike every other slot this one is PERMANENT: the sidebar is on screen for
 * the whole visit, so the card is pinned to sequence[0] rather than rotated
 * (pinnedCreative), and it spends no rotation beat (PINNED_SLOTS).
 *
 * index.html carries an empty #dcdSpotSidebar and nothing else — no page on
 * this site holds ad markup. The slot is switchable from spot-config.json like
 * any other (`slots.sidebar.enabled`, plus an optional `audience`), and a
 * premium visitor never sees it: removeAllAds() takes every `.dc-spot` off the
 * page the moment /me confirms the tier.
 */
function setupSidebarSlot(cfg, audienceNow) {
  if (!slotAllows(cfg, 'sidebar', audienceNow())) return;
  const host = document.getElementById('dcdSpotSidebar');
  if (!host || host.querySelector('.dc-spot')) return;
  const creative = pinnedCreative(cfg, 'sidebar', audienceNow());
  if (!creative) return;
  host.appendChild(buildCard(creative, 'sidebar'));
}

// ── premium check ────────────────────────────────────────────────────────────

// The three visitor classes, and the ONLY thing that decides them. `premium`
// never sees an ad (that is the paid promise); `plus` (signed-in, free) and
// `anon` (signed-out) both do — they only differ in which campaign is targeted
// at them.
function classOf(user) {
  return user ? (user.tier === 'premium' ? 'premium' : 'plus') : 'anon';
}

// Ask /me and report WHY it answered what it answered. Shares plus.js's cached
// request (same module URL → same instance), never rejects. `status: 'error'`
// means the question could not be asked at all — treated very differently from
// a confirmed 'anon' below.
// main() reads the same module for the saved placements, so both share ONE
// import of it (apiModule) instead of racing two loads of the same URL.
let apiModuleP = null;
function apiModule() {
  if (!apiModuleP) apiModuleP = import('/plus/js/api.js?v=284');
  return apiModuleP;
}
function viewerProbe() {
  return apiModule()
    .then((m) => m.currentUser().then((user) => ({ user, status: m.meStatus() })))
    .catch(() => ({ user: null, status: 'error' }));
}

// What this device WAS, last time we got a straight answer. Written only on a
// confirmed answer, so a failed /me never overwrites a known premium with
// "anon". This is what closes the flash: the first paint of page 2 already
// knows what page 1 confirmed, instead of re-guessing "anon" every time.
function rememberClass(probe) {
  if (probe.status === 'user' || probe.status === 'anon') lsSetStr(K_CLASS, classOf(probe.user));
}
function hintedClass() {
  const h = lsGetStr(K_CLASS);
  return h === 'premium' || h === 'plus' ? h : 'anon';
}

let adsKilled = false;
function removeAllAds() {
  adsKilled = true; // stops overlay watchers from re-seating their cards
  document.querySelectorAll('.dc-spot').forEach((el) => el.remove());
  closeHomeSlotIfEmpty();
}

// The home slot's reserved box (index.html #dcSpotHomeSlot). The head script
// reads K_HOME_EMPTY before first paint and reserves nothing when the last
// visit on this device ended without a home card — premium, slot or master
// switch off, no creative for this audience — so "off leaves no trace" holds
// from the second visit on, and a card that does come back un-hides the box
// and clears the memory.
const K_HOME_EMPTY = 'dcSpot.home0';
function openHomeSlot() {
  document.documentElement.classList.remove('dc-spot-none');
  try { localStorage.removeItem(K_HOME_EMPTY); } catch (_) { /* private mode */ }
}
function closeHomeSlotIfEmpty() {
  // Two hosts, one per shell; a card is seated in both or in neither.
  const slots = document.querySelectorAll('.dc-spot-slot');
  if (!slots.length || Array.from(slots).some((slot) => slot.querySelector('.dc-spot'))) return;
  document.documentElement.classList.add('dc-spot-none');
  lsSetStr(K_HOME_EMPTY, '1');
}

// ── bottom sheets («برگه‌های پایین صفحه») ────────────────────────────────────
// A card that slides up from the bottom of the page, a third of the screen at
// most, never full-screen (founder, 1405/09/28: a full-screen popup right
// after a search landing is what Google calls an intrusive interstitial).
// Every sheet has the same feature set; only its content and rules differ:
//   start/end   Tehran days, inclusive (null = open) — past `end` it is off
//   delay_s     seconds after the page opens; scroll_pct (0 = none) also waits
//               until the reader has scrolled that far down
//   max_views   how many times ONE device sees it; gap_days between showings
//   audience    anon / plus / premium — independent of the ad rule that
//               premium sees nothing: a sheet may be for subscribers too
//   exclude     path prefixes it never opens on (checkout, exam, …)
// The list is ordered: at most one sheet per page, the first whose rules all
// pass. A click on its button ends it for that device; ✕, «بعداً», the scrim,
// Esc and a swipe down only close it (it counts as one showing).
// Published list: `sheets` in spot-config.json. A list saved in /admin
// replaces it as a whole (GET /spot/config → `sheets`).
// Called by hand: window.DcSheet.show('id'), or any element carrying
// data-dc-sheet="id" — that opens it now, past delay and frequency, but never
// outside its dates or its audience.
const K_SHEET = 'dcSheet.';
const SHEET_DAY_MS = 86400000;
let sheetList = [];
let sheetClass = 'anon';
let sheetOpen = null;

function sheetState(id) {
  try { return JSON.parse(localStorage.getItem(K_SHEET + id)) || {}; } catch (_) { return {}; }
}
function saveSheetState(id, s) {
  try { localStorage.setItem(K_SHEET + id, JSON.stringify(s)); } catch (_) { /* private mode */ }
}
function tehranDay() {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  } catch (_) { return new Date().toISOString().slice(0, 10); }
}
// Dates, audience, page — the rules a hand-called sheet still obeys.
function sheetAllowed(s) {
  if (!s || !s.enabled || !s.id || !(s.title || s.text)) return false;
  const day = tehranDay();
  if (s.start && day < s.start) return false;
  if (s.end && day > s.end) return false;
  const aud = Array.isArray(s.audience) && s.audience.length ? s.audience : ['anon', 'plus'];
  if (!aud.includes(sheetClass)) return false;
  const path = location.pathname;
  return !(Array.isArray(s.exclude) && s.exclude.some((p) => typeof p === 'string' && p && path.startsWith(p)));
}
// Frequency — the rules only the automatic opening obeys.
function sheetDue(s) {
  const st = sheetState(s.id);
  if (st.done) return false;
  if ((st.n || 0) >= Math.max(1, Number(s.max_views) || 1)) return false;
  const gap = Math.max(0, Number(s.gap_days) || 0) * SHEET_DAY_MS;
  return !(st.last && gap && Date.now() - st.last < gap);
}

function injectSheetCss() {
  if (document.getElementById('dc-sheet-css')) return;
  const style = document.createElement('style');
  style.id = 'dc-sheet-css';
  style.textContent = `
.dc-sheet-scrim { position: fixed; inset: 0; z-index: 9000; background: rgba(10, 26, 51, 0.18); opacity: 0; transition: opacity 0.25s ease; }
.dc-sheet-scrim.is-open { opacity: 1; }
.dc-sheet {
  position: fixed; z-index: 9001; left: 0; right: 0; bottom: 0; margin: 0 auto; max-width: 560px;
  max-height: 46vh; overflow-y: auto; box-sizing: border-box; direction: rtl;
  padding: 0.75rem 1.25rem calc(1.25rem + env(safe-area-inset-bottom));
  background: linear-gradient(135deg, rgba(245, 162, 8, 0.12), rgba(245, 162, 8, 0.04)), var(--card-bg, #ffffff);
  border-top: 3px solid #f5a208; border-radius: 24px 24px 0 0;
  box-shadow: 0 -10px 30px rgba(10, 26, 51, 0.18); color: var(--txt, #0a1a33);
  font-family: inherit; transform: translateY(105%); transition: transform 0.3s cubic-bezier(.2,.8,.2,1);
}
.dc-sheet.is-open { transform: translateY(0); }
@media (prefers-reduced-motion: reduce) { .dc-sheet, .dc-sheet-scrim { transition: none; } }
[data-theme="dark"] .dc-sheet { background: linear-gradient(135deg, rgba(245, 162, 8, 0.12), rgba(245, 162, 8, 0.04)), var(--card-bg, #1e2c3a); }
.dc-sheet-grab { width: 44px; height: 5px; border-radius: 3px; background: rgba(120, 100, 60, 0.3); margin: 0 auto 0.75rem; }
.dc-sheet-x { position: absolute; top: 0.75rem; left: 1rem; width: 32px; height: 32px; border: 0; border-radius: 50%; background: rgba(245, 162, 8, 0.16); color: inherit; font: inherit; font-size: 1rem; line-height: 1; cursor: pointer; }
.dc-sheet-row { display: flex; gap: 0.875rem; align-items: center; padding-left: 2.25rem; }
.dc-sheet-img { width: 68px; height: 68px; border-radius: 14px; object-fit: cover; flex: 0 0 auto; }
.dc-sheet-badge { display: inline-block; font-size: 0.72rem; font-weight: 700; line-height: 1; padding: 0.3rem 0.6rem; border-radius: 999px; margin-bottom: 0.375rem; color: #b07d00; background: rgba(245, 162, 8, 0.16); }
[data-theme="dark"] .dc-sheet-badge { color: #f5b63e; background: rgba(245, 162, 8, 0.14); }
.dc-sheet-title { display: block; font-size: 1rem; font-weight: 800; line-height: 1.7; margin: 0; }
.dc-sheet-text { margin: 0.625rem 0 0; font-size: 0.86rem; line-height: 1.9; opacity: 0.88; }
.dc-sheet-btns { display: flex; gap: 0.625rem; align-items: center; margin-top: 0.875rem; }
.dc-sheet-cta { flex: 1 1 auto; text-align: center; font-size: 0.92rem; font-weight: 800; padding: 0.75rem 1rem; border-radius: 999px; color: #fff; background: #f5a208; text-decoration: none; box-shadow: 0 2px 8px rgba(245, 162, 8, 0.35); }
.dc-sheet-later { flex: 0 0 auto; border: 0; background: transparent; color: inherit; opacity: 0.65; font: inherit; font-size: 0.86rem; padding: 0.75rem 0.875rem; cursor: pointer; }
`;
  document.head.appendChild(style);
}

function closeSheet(how) {
  const open = sheetOpen;
  if (!open) return;
  sheetOpen = null;
  document.removeEventListener('keydown', open.onKey);
  open.box.classList.remove('is-open');
  open.scrim.classList.remove('is-open');
  setTimeout(() => { open.box.remove(); open.scrim.remove(); }, 320);
  if (how !== 'click') {
    try { track('spot_sheet_close', { sheet: open.id, how, viewer: viewerNow() }); } catch (_) { /* never disturb reading */ }
  }
}

function openSheet(s) {
  if (sheetOpen || !document.body) return false;
  injectSheetCss();
  const st = sheetState(s.id);
  saveSheetState(s.id, { ...st, n: (st.n || 0) + 1, last: Date.now() });

  const scrim = document.createElement('div');
  scrim.className = 'dc-sheet-scrim';
  const box = document.createElement('aside');
  box.className = 'dc-sheet';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', s.title || s.badge || 'دنت‌کست');
  box.setAttribute('data-dc-sheet-id', s.id);

  const grab = document.createElement('div');
  grab.className = 'dc-sheet-grab';
  const x = document.createElement('button');
  x.type = 'button'; x.className = 'dc-sheet-x'; x.setAttribute('aria-label', 'بستن'); x.textContent = '✕';
  const row = document.createElement('div');
  row.className = 'dc-sheet-row';
  if (s.image) {
    const img = document.createElement('img');
    img.className = 'dc-sheet-img'; img.src = s.image; img.alt = '';
    row.appendChild(img);
  }
  const head = document.createElement('div');
  if (s.badge) {
    const b = document.createElement('span');
    b.className = 'dc-sheet-badge'; b.textContent = s.badge;
    head.appendChild(b);
  }
  if (s.title) {
    const t = document.createElement('strong');
    t.className = 'dc-sheet-title'; t.textContent = s.title;
    head.appendChild(t);
  }
  row.appendChild(head);
  box.append(grab, x, row);
  if (s.text) {
    const p = document.createElement('p');
    p.className = 'dc-sheet-text'; p.textContent = s.text;
    box.appendChild(p);
  }
  const btns = document.createElement('div');
  btns.className = 'dc-sheet-btns';
  if (s.url && s.cta) {
    const a = document.createElement('a');
    a.className = 'dc-sheet-cta'; a.href = s.url; a.textContent = s.cta;
    if (/^https?:\/\//.test(s.url)) { a.target = '_blank'; a.rel = 'noopener'; }
    a.addEventListener('click', () => {
      saveSheetState(s.id, { ...sheetState(s.id), done: true });
      report('click', 'sheet', s.id);
      try { track('spot_sheet_click', { sheet: s.id, viewer: viewerNow() }); } catch (_) { /* never disturb reading */ }
      closeSheet('click');
    });
    btns.appendChild(a);
  }
  const later = document.createElement('button');
  later.type = 'button'; later.className = 'dc-sheet-later'; later.textContent = 'بعداً';
  btns.appendChild(later);
  box.appendChild(btns);

  x.addEventListener('click', () => closeSheet('x'));
  later.addEventListener('click', () => closeSheet('later'));
  scrim.addEventListener('click', () => closeSheet('scrim'));
  const onKey = (e) => { if (e.key === 'Escape') closeSheet('esc'); };
  document.addEventListener('keydown', onKey);
  let y0 = null;
  box.addEventListener('touchstart', (e) => { y0 = box.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  box.addEventListener('touchmove', (e) => {
    if (y0 === null) return;
    const dy = e.touches[0].clientY - y0;
    if (dy > 0) box.style.transform = 'translateY(' + dy + 'px)';
  }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (y0 === null) return;
    const dy = (e.changedTouches[0] ? e.changedTouches[0].clientY : y0) - y0;
    y0 = null;
    box.style.transform = '';
    if (dy > 70) closeSheet('swipe');
  });

  document.body.append(scrim, box);
  sheetOpen = { id: s.id, box, scrim, onKey };
  // Two frames: the closed position has to be painted before the slide starts.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    box.classList.add('is-open'); scrim.classList.add('is-open');
  }));
  report('impression', 'sheet', s.id);
  try { track('spot_sheet_view', { sheet: s.id, viewer: viewerNow() }); } catch (_) { /* never disturb reading */ }
  return true;
}

function scrolledPct() {
  const doc = document.documentElement;
  const max = Math.max(1, doc.scrollHeight - window.innerHeight);
  return Math.min(100, (window.scrollY / max) * 100);
}

function scheduleSheet(s) {
  let timeUp = false;
  const need = Math.max(0, Math.min(90, Number(s.scroll_pct) || 0));
  const tryOpen = () => {
    if (!timeUp || (need && scrolledPct() < need)) return;
    window.removeEventListener('scroll', tryOpen);
    // Re-checked at the moment of opening: another tab may have used it up.
    if (sheetAllowed(s) && sheetDue(s)) openSheet(s);
  };
  setTimeout(() => { timeUp = true; tryOpen(); }, Math.max(0, Math.min(600, Number(s.delay_s) || 0)) * 1000);
  if (need) window.addEventListener('scroll', tryOpen, { passive: true });
}

function showSheetById(id) {
  const s = sheetList.find((x) => x && x.id === id);
  return !!(s && sheetAllowed(s) && openSheet(s));
}

async function startSheets(cfg, probe) {
  const list = Array.isArray(cfg && cfg.sheets) ? cfg.sheets.filter((s) => s && typeof s.id === 'string') : [];
  sheetList = list;
  // The hand-called door exists even when no sheet opens on its own.
  window.DcSheet = { show: showSheetById, close: () => closeSheet('api') };
  document.addEventListener('click', (e) => {
    const el = e.target && e.target.closest ? e.target.closest('[data-dc-sheet]') : null;
    if (!el) return;
    if (showSheetById(el.getAttribute('data-dc-sheet'))) e.preventDefault();
  });
  if (!list.length) return;
  // The audience is a real answer, not a guess: a sheet waits seconds anyway.
  const p = await probe;
  sheetClass = p && p.status !== 'error' ? classOf(p.user) : hintedClass();
  const first = list.find((s) => sheetAllowed(s) && sheetDue(s));
  if (first) scheduleSheet(first);
}

// ── boot ─────────────────────────────────────────────────────────────────────

async function main() {
  // Viewer classification starts FIRST: it gates all ad rendering. The
  // independent view counter runs alongside it, never delaying that gate.
  const probe = viewerProbe();
  classPending = probe;
  probe.then(rememberClass);
  countContentView();
  flushPending(); // replay previously unacknowledged events across navigations
  // A desktop article can replace the document's content without navigation.
  // This counting-only hook remains if Spot is disabled or the user is premium.
  // The normal ad-mount hook replaces it when an eligible slot is active.
  if (document.getElementById('dcd-content-area')) {
    window.dcSpotMountArticle = (container) => {
      if (!container) return false;
      countContentView();
      return false;
    };
  }

  // Untouched placements retain the checked-in rotation and targeting. Only
  // explicitly saved placements have a database override. Public read, no login.
  // The two reads are independent, so they are asked AT ONCE: the card waits
  // for the slower of the two, not for their sum. Asked one after the other,
  // the API round trip sat behind the config file on every view, and on the
  // homepage this card is the largest paint (PageSpeed mobile, 2026-12-16:
  // LCP 8.6 s). The override is still applied only after the file has arrived,
  // exactly as before; a failed or slow API still leaves the published config.
  const savedReq = apiModule()
    .then(({ apiBase }) => apiBase())
    .then((base) => fetch(base + '/spot/config', { cache: 'no-store', signal: AbortSignal.timeout(2500) }))
    .catch(() => null);
  let cfg;
  try {
    const res = await fetch(CONFIG_URL + SPOT_V, { cache: 'no-store' });
    if (!res.ok) return;
    cfg = await res.json();
  } catch (_) { return; }
  try {
    const response = await savedReq;
    if (response && response.ok) {
      const saved = await response.json();
      for (const [name, value] of Object.entries(saved.slots || {})) {
        if (!cfg.slots?.[name] || typeof value.enabled !== 'boolean') continue;
        cfg.slots[name] = { ...cfg.slots[name], enabled: value.enabled, creative: value.creative };
      }
      // A schedule saved from the admin panel stands in for the published
      // rotation, beat for beat: each entry is one beat — the founder's own
      // content, the site's house card (`house`), or nothing. Only WHAT each
      // beat shows is replaced; how the rotation advances (rotation.advance)
      // stays whatever spot-config.json says, so the panel controls the four
      // beats as they are rather than a different rotation.
      //
      // The published PAID sponsors leave the pool while a schedule is live:
      // the schedule is what replaced them, and a paid-only slot or a fallback
      // must not bring one back. Published HOUSE cards stay — they are what the
      // house beat shows.
      // A sheet list saved in the panel replaces the published one whole.
      if (Array.isArray(saved.sheets)) cfg.sheets = saved.sheets;
      const sessions = saved.campaign && saved.campaign.sessions;
      if (Array.isArray(sessions) && sessions.length >= 1 && sessions.length <= 8
        && sessions.every((s) => s && typeof s.enabled === 'boolean' && s.creative)) {
        const stepId = (i) => 'managed-session-' + (i + 1);
        const managed = [];
        sessions.forEach((s, i) => {
          if (s.enabled && s.house !== true) managed.push({ ...s.creative, id: stepId(i), enabled: true, managed: true });
        });
        cfg.creatives = cfg.creatives || {};
        cfg.creatives.sponsors = (cfg.creatives.sponsors || []).filter((c) => c && isHouse(c)).concat(managed);
        cfg.rotation = { ...(cfg.rotation || {}), managed: true,
          sequence: sessions.map((s, i) => !s.enabled ? 'none' : s.house === true ? 'premium' : stepId(i)) };
      }
    }
  } catch (_) { /* API unavailable: retain the published configuration. */ }
  // Bottom sheets are their own list, outside the ad master switch and outside
  // «premium sees no ads» (each sheet names its own audience). Never awaited:
  // they open seconds later and must not hold the cards up.
  startSheets(cfg, probe).catch(() => {});
  if (!cfg || !cfg.enabled) return; // master off → zero trace
  paidOnlySlots = Object.keys(cfg.slots || {}).filter((name) => isPaidOnly(cfg, name));

  // Decide up front whether this page view may move the rotation, and keep the
  // session heartbeat alive on every page (not just ad-showing ones), so a
  // visitor browsing pages without slots doesn't get counted as a new session.
  openRotationWindow(cfg);

  // Viewability thresholds are config, not code (a sponsor contract may specify
  // its own). Defaults mirror the shipped config and the shipped config is the
  // IAB display rule — see the armSeen block above, including why the large-ad
  // pair is the standard rather than an exception to it.
  const seenCfg = cfg.seen || {};
  if (Number(seenCfg.ratio) > 0 && Number(seenCfg.ratio) <= 1) seenRatio = Number(seenCfg.ratio);
  if (Number(seenCfg.ms) >= 0) seenMs = Number(seenCfg.ms);
  if (Number(seenCfg.large_ratio) > 0 && Number(seenCfg.large_ratio) <= 1) seenLargeRatio = Number(seenCfg.large_ratio);
  if (Number(seenCfg.large_px) > 0) seenLargePx = Number(seenCfg.large_px);

  const slots = cfg.slots || {};
  const slotOn = (name) => slots[name] && slots[name].enabled;
  const type = pageType();
  const pageSlot = type && slotOn(type) ? type : null;
  const overlaySlots = [];
  if (slotOn('dashboard')) overlaySlots.push(['dashboard', 'استریک']);
  if (slotOn('profile')) overlaySlots.push(['profile', 'پلن']);
  const searchOn = slotOn('search');
  const archiveOn = slotOn('archive');
  // The desktop shell injects whole articles into the homepage without a
  // navigation, so the article slot has to be mountable on demand HERE, on a page
  // whose own type is `home`. Gated on the shell's container so no other page
  // pays for a hook it can never use.
  const shellArticle = slotOn('article') && !!document.getElementById('dcd-content-area');
  // The desktop sidebar is the one slot that belongs to no page type: it lives in
  // index.html's col-A and is reached through its own host, not through
  // pageType(). It was missing from the guard below, which is a slot switched on
  // in the config being silenced by an UNRELATED slot being switched off —
  // masked today only because the homepage's own `home` slot happens to be on.
  // Turning `home` off (or a future page whose type carries no slot) would have
  // taken the permanent sidebar card down with it, with nothing in the config
  // saying so.
  const sidebarOn = slotOn('sidebar') && !!document.getElementById('dcdSpotSidebar');
  if (!pageSlot && !overlaySlots.length && !searchOn && !archiveOn && !shellArticle && !sidebarOn) return;

  // Resolve the viewer class ONCE, before anything renders. It decides two
  // things: whether an ad may exist at all (premium: never), and which campaign
  // is targeted (anon vs plus). `probe` was already started above, in parallel
  // with the config fetch.
  //
  // The old rule — "assume anon after TIER_TIMEOUT_MS, undo later if premium" —
  // guessed wrong in both directions on a slow /me: a premium visitor saw an ad
  // flash before it was pulled, and a signed-in free visitor was served the
  // anon-targeted "join Plus" card (and that mismatch is visible in the
  // reporting: the server labels the impression `plus` from the session cookie
  // while the client had picked an `anon` creative). The device hint fixes the
  // common case; waiting fixes the premium case.
  const hint = hintedClass();
  const premiumHides = cfg.premium_hides_ads !== false;

  // A device last confirmed as PREMIUM waits for the real answer — no timeout,
  // no fallback render. The wait is bounded anyway: the probe never rejects, it
  // resolves with status 'error' when the API is unreachable. Everyone else
  // keeps first paint independent of the API.
  const early = (premiumHides && hint === 'premium')
    ? await probe
    : await Promise.race([
      probe,
      new Promise((resolve) => setTimeout(() => resolve(null), TIER_TIMEOUT_MS)),
    ]);

  // No answer (timed out) or no way to ask (status 'error') → trust what this
  // device was last confirmed to be. A never-signed-in device has no hint and
  // stays 'anon', exactly as before.
  let viewerClass = (early && early.status !== 'error') ? classOf(early.user) : hint;

  if (premiumHides && viewerClass === 'premium') return; // zero trace, no impression

  // Safety net for the one case the hint cannot cover: a device signing in as
  // premium for the FIRST time here. The answer lands late, the ads come down.
  if (premiumHides) {
    probe.then((p) => { if (p.status === 'user' && classOf(p.user) === 'premium') removeAllAds(); });
  }
  // Late answers still sharpen targeting for overlay slots, which pick their
  // creative only when their section actually appears in the DOM.
  probe.then((p) => { if (p.status !== 'error') viewerClass = classOf(p.user); });
  const audienceNow = () => (viewerClass === 'anon' ? 'anon' : 'plus');
  viewerNow = audienceNow; // same answer drives targeting AND the measurement label

  if (pageSlot && slotAllows(cfg, pageSlot, audienceNow())) {
    const creative = pickCreative(cfg, pageSlot, audienceNow());
    if (creative) {
      const renderers = {
        article: renderArticle, home: renderHome, player: renderPlayer,
        episodes: renderEpisodes, episode: renderEpisode, pillar: renderPillar,
      };
      // Placement only. The card counts itself (and moves the rotation) when the
      // visitor actually sees it — see armSeen.
      renderers[pageSlot](cfg, creative);
    }
  }

  overlaySlots.forEach(([name, title]) => watchOverlaySlot(cfg, name, title, audienceNow));
  if (searchOn) setupSearchSlot(cfg, audienceNow);
  if (archiveOn) setupArchiveSlot(cfg, audienceNow);
  if (sidebarOn) setupSidebarSlot(cfg, audienceNow);
  if (shellArticle) setupShellArticleSlot(cfg, audienceNow);
}

// However main() ends — card seated, premium, switched off, config unreachable —
// an empty home slot gives its reserved box back.
const boot = () => main().catch(() => {}).then(closeHomeSlotIfEmpty);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

