// DentCast Plus bootstrap. Loaded on every page by dc-nav.js as progressive
// enhancement. It decides the page type and wires only what belongs there. For
// anonymous visitors the page must look exactly as before except the two
// invitation points (spec 2.3): the workbench button and the homepage card.
import { detectContentId, findProseRoot, findProseBox, findProseEnd, rowText, SS_MODE, SS_RETURN_STUDY, isOrgHost, PROGRESS_EXCLUDE, pageSearch } from './js/config.js?v=275';
import { currentUser, api } from './js/api.js?v=275';
import { openLoginModal, openOrgNotice } from './js/login-modal.js?v=275';
import { openCollectionPicker } from './js/collections.js?v=275';
import { el, faNum } from './js/util.js?v=275';
import { initHomeCard } from './js/home-card.js?v=275';
import { initHomeFeatures } from './js/home-features.js?v=275';
import { initPremiumPanel } from './js/premium-panel.js?v=275';
import { initHomeBundles } from './js/home-bundles.js?v=275';
import { initHomeUpboard } from './js/home-upboard.js?v=275';
import { initDesTool } from './js/des-scorer.js?v=275';
import { initHeader } from './js/header.js?v=275';
import { initTourAutostart } from './js/tour.js?v=275';
import { initReadingTracker, flushPendingReads } from './js/reading.js?v=275';
import { armLateReading } from './js/late-reading.js?v=275';
import { initListeningTracker } from './js/listening.js?v=275';
import { initShareScoring, buildShareButton } from './js/share.js?v=275';
import { initHeart, buildHeartChip } from './js/votes.js?v=275';
import { mountClipControl, landOnClip } from './js/clips.js?v=275';
import { mountArticleThreads } from './js/article-threads.js?v=275';
import { mountChallenge } from './js/challenge.js?v=275';
import { mountGlossaryNotes } from './js/glossary-notes.js?v=275';
import { mountDes } from './js/des.js?v=275';
import { mountPresentation } from './js/presentation.js?v=275';
import { mountReturnTrail, markReturnTrail } from './js/return-trail.js?v=275';
import { initAudioHub } from './js/audio-hub.js?v=275';
import { initAudioFallback } from './js/audio-fallback.js?v=275';
import { getModel, freshFolders } from './js/content-index.js?v=275';
import { initLightbox } from './js/lightbox.js?v=275';

// The workbench is the one module still loaded lazily, and its import is
// stamped like every other one in this file — by tools/asset_version.py, from
// the single shared module version. It used to carry a hand-built stamp
// (`import('./js/workbench.js' + PLUS_V)`, PLUS_V read off import.meta.url)
// because article pages sit OUTSIDE the /plus/ service-worker scope and their
// module requests hit the plain browser HTTP cache, so an unversioned import
// kept serving a stale workbench.js. That reasoning was right and applied to
// every import in this file; it had simply been fixed for one of them.
const loadWorkbench = () => import('./js/workbench.js?v=275').then((m) => m.Workbench);

// Beside میزکار (always visible - no need to enter study mode) sits a second,
// single-purpose button that saves the WHOLE page to a collection. This is
// deliberately a separate control from the workbench toolbar's own
// "افزودنِ هایلایت به کالکشن" button (see workbench.js's _collectionButton) -
// one control per action, never a mode that guesses which one you meant.
// openCollectionPicker already handles anon (-> login) and free (-> premium
// upsell) on its own, so no gating logic is needed here.
function injectCollectionButton(contentId) {
  const T = rowText(contentId); // the page's language (config.js ROW_TEXT)
  const cap = el('p', { class: 'dcp-wb-cap' }, T.collectCap);
  cap.hidden = true;
  const info = el('button', {
    class: 'dcp-wb-info', type: 'button', 'aria-label': T.collectWhat, title: T.collectWhat,
    onclick: () => { cap.hidden = !cap.hidden; },
  }, T.collectMark);
  const btn = el('button', {
    class: 'dc-act dc-act-outline', type: 'button',
    onclick: () => openCollectionPicker({ contentId }),
  }, T.collect);
  return { btn, info, cap };
}

// ── THE AUX GROUP'S OTHER HALF, AND THE ToC ──
//
// dc-nav.js phase 7b/7c build these on a standalone page and the desktop shell
// strips that script, so until now the shell's aux group held only share (+ the
// DES chip mounted later) and the fetched article had no فهرست مطالب at all.
//
// The box list is deliberately NOT config.js's PROSE_SELECTORS. That list
// carries `.ep-box` for the episode card; dc-nav.js's does not, and its whole
// phase 7 is gated on `link[href^="/dc-article.css"]` — which is why a
// standalone episode page shows neither a زمان مطالعه chip nor a ToC (measured
// on /episodes/episode-161.html, and on /litecast/lite-1.html, which has no box
// at all). The fetched fragment carries no <link> to test — openContent()
// injects `extract.innerHTML` only — so the same distinction is drawn through
// the same three selectors instead of through a URL prefix: no dc-article box,
// no chip and no ToC.
const ARTICLE_BOX_SEL = '.text-box, .glass-box, .content-box';
//
// The ep-page layout (پرامپتولوژیست, پلاک صفر, تراز شواهد — one `.ep-box`
// whose prose is its `.ep-caption`) is the one TEXT layout with none of those
// three boxes, which is why its 37 part pages had an action row but neither a
// reading-time chip nor a ToC (QA, 2026-10-03). The caption is what is measured
// and scanned — the card's own section labels («کلیدواژه‌ها», «برچسب‌ها») are
// chrome, not sections — and an audio episode, which shares the shell, is told
// apart by its player, the same tell initArticle() uses. Mirrors dc-nav.js
// phase 7, which draws the same line for the standalone page.
const articleBoxes = (scope) => {
  const host = scope || document;
  const boxes = Array.from(host.querySelectorAll(ARTICLE_BOX_SEL));
  if (boxes.length || host.querySelector('#ep-audio')) return boxes;
  const ep = host.querySelector('.ep-box');
  if (!ep) return boxes;
  const caps = Array.from(ep.querySelectorAll('.ep-caption'));
  return caps.length ? caps : [ep];
};
// A ToC needs 4+ headings on an article; a part of a series is short and its
// sub-headings are the whole map of it, so 3 is enough there (the ep layout).
const tocMinFor = (boxes) => (boxes.length && !boxes[0].matches(ARTICLE_BOX_SEL) ? 3 : 4);

/**
 * «حدود N دقیقه» over the article's own boxes, at dc-nav.js's 180 wpm, with
 * its `Math.max(1, …)` floor and Persian digits. Verified against the
 * standalone pages it mirrors: insight-72 «حدود ۳ دقیقه»,
 * notecast/episode-30 «حدود ۳ دقیقه», sharehub/share-14 «حدود ۱۱ دقیقه».
 */
function buildReadingTime(boxes, T) {
  if (!boxes.length) return null;
  const words = boxes.reduce((n, b) => n + (b.textContent || '').trim().split(/\s+/).length, 0);
  return el('span', { class: 'dc-act-time' }, T.readTime(Math.max(1, Math.round(words / 180))));
}

/**
 * The auto ToC — 4+ headings, same selector and same threshold as phase 7c.
 *
 * Anchored on `anchorEl`, which is findProseBox() — the FIRST box, the one the
 * row itself hangs off. That is the third of config.js's three anchors and the
 * only correct one here: findProseRoot() is the whole body (on the 26 legacy
 * multi-box NoteCast pages that is the container, so inserting before it would
 * put the ToC outside the article shell) and findProseEnd() is the last box
 * (which would file the contents list after the article). Since ensureActionRow
 * has already inserted the row before this same element, inserting here lands
 * the ToC between the two: [action row] › [فهرست مطالب] › [prose], exactly
 * what dc-nav.js produces.
 */
function buildToc(boxes, anchorEl, scope, T) {
  const host = scope || document;
  if (!anchorEl || !anchorEl.parentNode || host.querySelector('#dcToc')) return;
  const heads = [];
  boxes.forEach((b) => b.querySelectorAll('h2:not(.dc-related-label), h3, h4')
    .forEach((h) => heads.push(h)));
  if (heads.length < tocMinFor(boxes)) return;
  const items = heads.map((h, i) => {
    if (!h.id) h.id = 'dc-sec-' + (i + 1);
    return el('li', {}, [el('a', { href: '#' + h.id }, (h.textContent || '').trim())]);
  });
  const toc = el('details', { class: 'dc-toc', id: 'dcToc' },
    [el('summary', {}, T.toc), el('ol', {}, items)]);
  anchorEl.parentNode.insertBefore(toc, anchorEl);
}

/**
 * Find the article's action row, or build one.
 *
 * dc-nav.js builds it on a standalone article page (phase 7b) and fills the
 * quiet group; here we fill the main one. On the desktop shell that script is
 * stripped out of the fetched article, so there is nothing to find and this
 * module builds the whole row instead — the same two-surface split
 * buildShareButton() already makes, expressed once for the container rather
 * than once per button.
 *
 * `anchorEl` is the article's opening prose box, NOT its body root: on the
 * legacy NoteCast template those differ (the root is the container holding the
 * section boxes), and hanging the row off the root would put it outside <main>,
 * above the article's own title.
 */
// Lift the space dc-theme.css reserves above the prose and show the row
// (<html>.dc-actrow-seated, «ARTICLE ACTION ROW» there). Seated only once the
// row can be drawn at its final size, which needs plus.css: dc-nav.js's loader
// records that sheet's load (or failure) as __dcPlusCssDone, and a page whose
// loader predates that flag is seated as soon as the sheet is in the CSSOM.
// Idempotent; dc-nav.js seats a row it built itself the same way, because the
// desktop shell strips that script and only this module is left to do it.
function seatActionRow() {
  const root = document.documentElement;
  if (root.classList.contains('dc-actrow-seated')) return;
  const seat = () => root.classList.add('dc-actrow-seated');
  const link = document.querySelector('link[href^="/plus/plus.css"]');
  if (window.__dcPlusCssDone || !link || link.sheet) { seat(); return; }
  link.addEventListener('load', seat, { once: true });
  link.addEventListener('error', seat, { once: true });
}

function ensureActionRow(anchorEl) {
  const found = document.getElementById('dcActionRow');
  if (found) {
    return {
      row: found,
      main: found.querySelector('.dc-actions-main'),
      aux: found.querySelector('.dc-actions-aux'),
      built: false,
    };
  }
  const main = el('div', { class: 'dc-actions-main' });
  const aux = el('div', { class: 'dc-actions-aux' });
  const row = el('div', { class: 'dc-actions', id: 'dcActionRow' }, [main, aux]);
  anchorEl.parentNode.insertBefore(row, anchorEl);
  return { row, main, aux, built: true };
}

// DES, on whichever surface is calling. Four call sites need the same two
// things — the row's aux group for the chip, the end of the prose for the card —
// so they get one line each rather than four copies of this lookup. `scope` is
// the container on the desktop shell, where a document-wide query would find the
// homepage's own row. Fire-and-forget: a missing/failed score file must never
// take an article down, and a page with no record simply gets nothing.
function mountDesHere(anchor, contentId, scope = document) {
  const row = scope.querySelector('#dcActionRow .dc-actions-aux');
  mountDes(row, anchor, contentId).catch(() => {});
}

// The article's action row: میز کار / افزودن به کالکشن / پسندیدم together in
// the main group, in that order — the thing this page is FOR, the thing you do
// with it, the thing you say about it.
function injectActionRow(anchorEl, contentId, shareTarget, scope) {
  const T = rowText(contentId);
  const btn = el('button', { class: 'dc-act dc-act-primary', type: 'button', 'aria-pressed': 'false' }, T.workbench);
  const { btn: collectBtn, info: collectInfo, cap: collectCap } = injectCollectionButton(contentId);
  const { row, main, aux, built } = ensureActionRow(anchorEl);

  // The whole quiet group belongs to whoever built the row. On a standalone
  // page dc-nav.js filled it (زمان مطالعه, then `#dcShareBtn`) and built the
  // ToC; only when we built the row ourselves — the desktop shell, where that
  // script is stripped out of the fetched article — is there none to find.
  // Order inside the group is زمان مطالعه › اشتراک‌گذاری › DES, which is what
  // the phone renders, so the chip goes in BEFORE the share button and the DES
  // chip (mounted later, by mountDesHere) lands after both.
  if (built) {
    const boxes = articleBoxes(scope);
    const timeChip = buildReadingTime(boxes, T);
    if (timeChip) aux.appendChild(timeChip);
    buildToc(boxes, anchorEl, scope, T);
  }
  if (built && shareTarget && !document.getElementById('dcShareBtn')) {
    aux.appendChild(buildShareButton(shareTarget, T));
  }
  // The heart is mounted at boot by initHeart() wherever a row already exists,
  // which on a standalone page is before this async path gets here. So build one
  // only if none arrived — on the shell, that is always.
  const heart = document.querySelector('.dcp-like')
    ? null
    : buildHeartChip(contentId, 'dc-act dc-act-heart');

  // prepend, not append: initHeart() may already have put the قلب in here, and
  // the order this row reads in is میز کار › کالکشن › پسندیدم. Prepending the
  // three of them in one call puts them ahead of it without caring whether it
  // is there.
  main.prepend(btn, collectBtn, collectInfo);
  if (heart) main.appendChild(heart);
  row.appendChild(collectCap); // full-width, below both groups
  seatActionRow();
  return btn;
}

// A second, independent میز کار + پسندیدم + افزودن‌به‌کالکشن trio at the END
// of the article — a reader who reads all the way through should never have
// to scroll back up to press any of them, and a long article is exactly where
// a reader is most likely to find something worth highlighting only once
// they reach it (support ticket T-2NJ-QEC, 2026-08-28). Each button performs
// its OWN action directly (this is not a shortcut back to the top row):
// «کالکشن» opens the same picker again, the قلب is a second buildHeartChip()
// instance kept in step with the top one via votes.js's dcp:heart-sync event,
// and میز کار toggles the SAME workbench instance as the top button —
// `workbenchCtx.bindButton` (setupWorkbench, above) keeps the two in sync
// with each other and with the toolbar's own ✕ خروج, the same way onChange
// already kept the top button honest on its own.
//
// `workbenchCtx` is omitted on the surfaces that have no workbench at all
// (an audio episode — highlighting a podcast makes no sense), so the row
// there stays just کالکشن/پسندیدم, same as the top one.
//
// Anchored directly on `anchor` (findProseEnd — the last prose box), inserted
// AFTER article-threads.js's and des.js's own afterend calls so it lands
// between the article and them: [article] › [این پیام] › [گفتگو] › [ارزیابی
// شواهد]. article-threads.js's insertion is synchronous, so its position is
// already settled by the time this runs; des.js's is not (it awaits
// plus/des-scores.json first), so it always lands after whatever is already
// sitting next to `anchor` — this call included.
//
// Idempotent per surface like its two neighbours above: on the desktop shell,
// re-mounting for a second article REPLACES the previous one's row rather
// than stacking a second one (scoped to `anchor`'s own parent, same as
// article-threads.js's `.dc-threads` lookup — a document-wide check would
// refuse to mount the second article at all).
function mountBottomActions(anchor, contentId, workbenchCtx) {
  if (!anchor || !contentId) return false;
  const host = anchor.parentNode;
  if (host) {
    const old = host.querySelector('.dc-actions-end');
    if (old) old.remove();
  }
  const { btn: collectBtn, info: collectInfo, cap: collectCap } = injectCollectionButton(contentId);
  const heart = buildHeartChip(contentId, 'dc-act dc-act-heart');
  const T = rowText(contentId);
  const lead = el('p', { class: 'dc-actions-end-lead' }, T.endLead);
  const mainChildren = [collectBtn, collectInfo, heart];
  if (workbenchCtx) {
    const wbBtn = el('button', { class: 'dc-act dc-act-primary', type: 'button', 'aria-pressed': 'false' }, T.workbench);
    workbenchCtx.bindButton(wbBtn);
    mainChildren.unshift(wbBtn); // میز کار › کالکشن › پسندیدم, same order as the top row
  }
  const main = el('div', { class: 'dc-actions-main' }, mainChildren);
  const row = el('div', { class: 'dc-actions dc-actions-end' }, [lead, main, collectCap]);
  anchor.insertAdjacentElement('afterend', row);
  return true;
}

function showInvitation(anchorBtn, onProceed, T = rowText()) {
  const existing = document.querySelector('.dcp-invite');
  if (existing) existing.remove();
  const proceed = el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button' }, T.signIn);
  const dismiss = el('button', { class: 'dcp-btn dcp-btn-ghost', type: 'button' }, T.later);
  const box = el('div', { class: 'dcp-invite', role: 'dialog', 'aria-label': T.inviteAria }, [
    el('p', { class: 'dcp-invite-line' }, T.invite),
    el('div', { class: 'dcp-invite-actions' }, [proceed, dismiss]),
  ]);
  anchorBtn.parentNode.insertBefore(box, anchorBtn.nextSibling);
  proceed.onclick = () => { box.remove(); onProceed(); };
  dismiss.onclick = () => box.remove();
}

// Wire the میز کار button + study mode onto a prose root. Shared by standalone
// article pages (initArticle) and the desktop 3-column viewer (mountArticleWorkbench).
async function setupWorkbench({ proseRoot, proseAnchor, contentId, shareTarget, scope, alive = null }) {
  const Workbench = await loadWorkbench();
  // The desktop shell can replace column C while the module above loads (a
  // second open before the first finished). Building on the old column would
  // hang a row off an element that is no longer in the document — the caller
  // says whether it is still the one on screen, and an overtaken mount stops.
  if (alive && !alive()) return null;
  // onChange keeps every میز کار button on the page in sync with the mode no
  // matter WHO changed it: the toolbar's own ✕ خروج, the top button, or the
  // second one mountBottomActions may add at the end of the article via
  // bindButton below. Without this the article button kept saying «خروج از
  // میز کار» after the workbench had closed some other way.
  const wb = new Workbench({ contentId, proseRoot, onChange: () => updateBtn() });
  const btn = injectActionRow(proseAnchor || proseRoot, contentId, shareTarget, scope);
  const T = rowText(contentId); // the row's words, in the page's language

  // Reading-completion signal: started only for a signed-in reader (the /activity
  // endpoint requires auth) and only once. Guarded so a mid-page login does not
  // start a second tracker.
  //
  // LiteCast is the ONE readable type excluded from the streak (product rule).
  // Today it happens to carry no prose container so it never reaches here, but we
  // guard EXPLICITLY too, so even if a LiteCast page later gains a .text-box it
  // still never fires article_completed. Every other readable type lights the
  // streak; audio episodes light it via episode_listened instead — now that
  // initEpisodeActions() also routes through setupWorkbench() (for میز کار +
  // یادداشت on the episode card), an episode reaches this function too, and
  // must stay excluded here for the exact reason LiteCast is: it already has
  // its own streak signal and must not additionally fire article_completed for
  // scrolling past a caption and a reference list.
  const streakExcluded = /^litecast\//.test(contentId) || /^episodes\//.test(contentId);
  let readingStarted = false;
  const startReading = () => {
    if (readingStarted || streakExcluded) return;
    readingStarted = true;
    initReadingTracker({ contentId, proseRoot });
  };

  // Every میز کار button bound so far — the top one always, plus whatever
  // mountBottomActions registers through bindButton. updateBtn() (and
  // therefore wb's onChange) keeps all of them in lockstep.
  const buttons = [btn];
  const updateBtn = () => {
    const on = wb.isActive();
    for (const b of buttons) {
      b.textContent = on ? T.workbenchExit : T.workbench;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('is-active', on);
    }
  };

  // Toggle behaviour — login gate, invitation card, enter/exit — shared by
  // every میز کار button on the page rather than written once per button.
  const wireToggle = (b) => {
    b.addEventListener('click', async () => {
      // .org gate (temporary): Plus login cannot work cross-site on the .org hosts,
      // so instead of the OTP flow show the dentcast.ir notice.
      if (isOrgHost()) { openOrgNotice({ source: 'workbench', contentId }); return; }
      const user = await currentUser({ refresh: true });
      if (!user) {
        api.anonEvent('workbench_button_anon_click', contentId).catch(() => {});
        showInvitation(b, async () => {
          sessionStorage.setItem(SS_RETURN_STUDY, location.pathname);
          const res = await openLoginModal({ returnTo: location.pathname + location.search });
          if (res && res.user) {
            sessionStorage.removeItem(SS_RETURN_STUDY);
            startReading();
            await wb.enter();
            updateBtn();
          }
        }, T);
        return;
      }
      if (wb.isActive()) wb.exit(); else await wb.enter();
      updateBtn();
    });
  };
  wireToggle(btn);

  // Registers a second میز کار button (mountBottomActions' end-of-article
  // one) so it toggles this same workbench and stays synced with the rest.
  const bindButton = (b) => { buttons.push(b); wireToggle(b); updateBtn(); return b; };

  const user = await currentUser();
  if (user) startReading(); // count this read for an already-signed-in visitor
  else armLateReading(startReading, alive);
  return { wb, updateBtn, bindButton };
}

// ?dcphl=<highlight_id> — "take me to THIS highlight". Every link out of the
// highlight library (/plus/highlights.html), the dashboard's recent list and a
// collection carries it, because the article page draws none of the reader's
// highlights until study mode is on: without this, following your own note
// dropped you at the top of an article that looked untouched and you had to
// press «میز کار» yourself to see anything (user report, 2026-08-05).
function deepLinkHighlightId(search = pageSearch()) {
  try { return new URLSearchParams(search).get('dcphl') || null; }
  catch (_) { return null; }
}

async function openDeepLinkedHighlight(wb, updateBtn, id) {
  if (!id) return false;
  if (!wb.isActive()) { await wb.enter(); if (updateBtn) updateBtn(); }
  // enter() has already loaded and drawn the marks, so the id resolves now.
  // A highlight whose anchor no longer matches an edited article simply does
  // not scroll — the page itself is still the right destination.
  wb.focusHighlight(id);
  return true;
}

// What opens study mode on ARRIVAL, for a standalone page — one machine for
// an article (initArticle) and an audio episode (initEpisodeActions), which
// used to have only the first half of it and so ignored both a ?dcphl= link to
// a caption highlight and the session's remembered «study» choice (the mode
// key is written by workbench.js for every content_id, episodes included; it
// was simply never read back on an episode page). In order of precedence:
// the ?dcphl= deep link (the only case where a FIRST visit opens study mode,
// and one the reader asked for by clicking), the post-login return-to-study
// funnel, then the remembered choice this session. Never auto-enters on a
// fresh visit: sessionStorage is empty then.
async function openStudyOnArrival({ wb, updateBtn, contentId }) {
  const user = await currentUser();
  if (!user) return;
  if (await openDeepLinkedHighlight(wb, updateBtn, deepLinkHighlightId())) {
    sessionStorage.removeItem(SS_RETURN_STUDY);
    return;
  }
  const returnStudy = sessionStorage.getItem(SS_RETURN_STUDY);
  if (returnStudy === location.pathname) {
    sessionStorage.removeItem(SS_RETURN_STUDY);
    await wb.enter();
    updateBtn();
  } else if (sessionStorage.getItem(SS_MODE + contentId) === 'study') {
    await wb.enter();
    updateBtn();
  }
}

// An audio episode gets the SAME action row an article does now — میز کار,
// افزودن به کالکشن, قلب, اشتراک‌گذاری — via the same setupWorkbench() path
// initArticle() uses below. It used to bow out of that path entirely ("no
// workbench for a podcast, because highlighting one makes no sense") and build
// a stripped-down row by hand instead; that hand-built copy was also where the
// قلب-only-at-the-bottom bug lived (initHeart() no-ops the instant any .dcp-like
// exists anywhere on the page, and the hand-built version below called
// mountBottomActions() — which always builds its own — before boot() ever
// reached step('heart')). Reusing setupWorkbench() fixes that for free, because
// injectActionRow() builds the top قلب itself rather than deferring to
// initHeart() (see its own comment). The caption and every other bit of text on
// the episode card ("درباره این اپیزود", منابع, برچسب‌ها, …) sit inside the same
// .ep-box that PROSE_SELECTORS already covers, so highlighting + the
// per-episode یادداشتِ کلی both work exactly as they do on an article — a
// listener can now mark the part of the description or references worth
// remembering, or leave a note on the episode as a whole. Nothing is added to
// the page markup here, on purpose: the episode pages are built from
// tools/episodes_template.html, and a row in the template would mean rebuilding
// 209 files for something the shared module can put there for free — the same
// reason no article page carries this markup either.
async function initEpisodeActions() {
  if (!document.getElementById('ep-audio')) return; // not an audio episode
  const box = findProseBox();
  if (!box) return;
  mountReturnTrail(box.parentNode);
  const contentId = detectContentId();
  const shareTarget = () => ({ title: document.title, url: location.href });
  const { wb, updateBtn, bindButton } = await setupWorkbench({
    proseRoot: findProseRoot() || box, proseAnchor: box, contentId, shareTarget,
  });
  // DES, for an episode too — and NOT because episodes are special. The badge is
  // driven entirely by whether plus/des-scores.json has a record: an episode that
  // cites papers (episode-161 cites three) is scored and shown; one that is only
  // a caption and an audio file has no identified paper, gets no record at
  // Question 4.8, and therefore draws nothing here. No audio test is needed.
  mountDesHere(findProseEnd() || box, contentId);
  // چالش, for an episode too — written against a content_id like DES above,
  // and let the data decide (handoff RULE 9): if this episode has no چالش in
  // plus/challenges.json, the block mounts nothing.
  mountChallenge(findProseEnd() || box, contentId);
  // گفت‌وگوی زیر مطلب, for an episode too. It reached articles only because
  // initArticle() mounts it and initArticle() bows out here — an accident of
  // where the call sat, not a decision: the whole block is written against a
  // content_id and the API gates on nothing else, so a podcast was never
  // excluded, only unreachable. findProseEnd() is the `.ep-box` here (an episode
  // has exactly one), so the conversation lands under the whole episode card and
  // above the ‹قبلی/بعدی› nav, which is page chrome rather than the episode.
  mountArticleThreads(findProseEnd() || box, contentId);
  // میز کار + پسندیدم + افزودن به کالکشن again, at the end of the episode card —
  // same reasoning as initArticle()'s own call below, and bindButton keeps this
  // second میز کار toggling the SAME workbench instance as the top one.
  mountBottomActions(findProseEnd() || box, contentId, { bindButton });
  // قطعه‌های صوتی: the «شروع قطعه» row under the page's own transport, the
  // reader's clips on its bar, and the ?dcclip= landing — clips.js.
  mountEpisodeClips(document, contentId);
  // A ?dcphl= link to a caption highlight, the post-login funnel, or the
  // session's remembered study mode — the same arrival logic as an article.
  await openStudyOnArrival({ wb, updateBtn, contentId });
}

// The clip control for an episode page's own player (standalone page or the
// desktop shell's injected copy). `scope` is the document or the injected
// root; the player is found inside it so the shell's second article never
// picks up the first one's <audio>.
// `clipId` is the shell's: the injected article's own ?dcclip= is carried in
// through mountArticleWorkbench's url (the address bar shows the homepage);
// a standalone page reads its own query string through landOnClip's default.
function mountEpisodeClips(scope, contentId, clipId = null) {
  const audioEl = scope.querySelector('#ep-audio');
  if (!audioEl) return;
  const host = audioEl.closest('.ep-player-wrap') || audioEl.parentNode;
  const seekEl = scope.querySelector('#ep-seek');
  const badge = scope.querySelector('.ep-badge');
  mountClipControl({
    audioEl, contentId, host, seekEl,
    episodeLabel: badge ? badge.textContent.trim() : null,
  });
  landOnClip({ audioEl, contentId, host, ...(clipId ? { clipId } : {}) }).catch(() => {});
}

async function initArticle() {
  const main = document.querySelector('main.article-content-wrap');
  const proseRoot = findProseRoot();
  if (!main || !proseRoot) return; // not a standalone article page
  // Audio content (episodes) shares the .ep-box shell but is wired by
  // initEpisodeActions() instead — its own reading-tracker exclusion
  // (episodes already have episode_listened) and its own set of "seen" tick,
  // میز کار and یادداشت calls, so it must not also run through this path. The
  // audio player element is the reliable tell.
  if (document.getElementById('ep-audio')) return;

  // findProseBox()'s parent, NOT `main` — on the glossary template `main` is
  // an OUTER wrapper around a second, differently-laid-out `<main class="page">`
  // (the box model that actually carries the width/padding/centering), so a
  // chip prepended to the outer element rendered full-width, offset above the
  // page entirely. findProseBox()'s parent is the properly-styled container the
  // action row already anchors to; that keeps the two consistent everywhere.
  mountReturnTrail(findProseBox()?.parentNode || main);
  const contentId = detectContentId();
  // A share target for the pages dc-nav.js's phase 7 never reaches — the 12
  // پرامپتولوژیست chapters, whose shell is `.ep-box` and which load no
  // dc-article.css, so nothing built them a share chip and they simply had none.
  // injectActionRow uses it ONLY when it had to build the row itself, so on the
  // 197 pages dc-nav.js does cover, the chip stays that script's and there is no
  // second button for the same act.
  const shareTarget = () => ({ title: document.title, url: location.href });
  const { wb, updateBtn, bindButton } = await setupWorkbench({
    proseRoot, proseAnchor: findProseBox(), contentId, shareTarget,
  });
  // چالش, under the prose, before the conversation — the block that asks the
  // reader to DO something comes above the one that shows what others said
  // (handoff RULE 9/10). Draws only if this content_id has a row in
  // plus/challenges.json; no row, no block, no apology on screen.
  // The presentation layer's run-time side: «در یک نگاه» (already built by
  // dc-nav.js on this page; find-or-create), the section pill, the glossary
  // preview. After the workbench, so a card it adds is never anchored against.
  mountPresentation(proseRoot, articleBoxes(document), document);
  mountChallenge(findProseEnd() || proseRoot, contentId);
  // گفت‌وگوی زیر مطلب, under the prose. Draws itself lazily, always visible now
  // (2026-08-19) — only the write side stays gated, and only on request.
  // findProseEnd, not findProseBox: the conversation goes UNDER the article.
  // On the 26 legacy NoteCast pages the body is a row of sibling boxes, and
  // anchoring on the first one put the block after section 1 of 8 — nobody
  // talks about a piece halfway through reading it (user report, 2026-08-12).
  mountArticleThreads(findProseEnd() || proseRoot, contentId);
  // ارزیابی شواهد, under that conversation (flipped 2026-08-19; used to lead).
  // Draws only if this content_id has a record in plus/des-scores.json — no
  // record, no badge, no apology on screen.
  mountDesHere(findProseEnd() || proseRoot, contentId);
  // «یادداشت‌های خودت درباره‌ی این مفهوم», on a دانشنامه term only — the
  // reader's own highlights about the concept, from every other page. A no-op
  // on any other content_id, and it removes itself when there is nothing to
  // show (glossary-notes.js). Mounted here, after the evidence card, so it
  // sits directly under the prose; the bottom action row below still lands
  // first because it is mounted last.
  mountGlossaryNotes(findProseEnd() || proseRoot, contentId);
  // میز کار + پسندیدم + افزودن به کالکشن again, right at the end of the
  // article — a reader who reads to the bottom should not have to scroll back
  // up for any of them. Called last so it lands directly after the prose,
  // ahead of the conversation and the evidence card above (see
  // mountBottomActions' own comment for why the ordering works out that way).
  mountBottomActions(findProseEnd() || proseRoot, contentId, { bindButton });

  // ?dcphl= deep link, post-login return-to-study (the funnel), or a
  // remembered choice this session — see openStudyOnArrival.
  await openStudyOnArrival({ wb, updateBtn, contentId });
}

// Desktop 3-column viewer: the homepage loads an article IN PLACE inside
// #dcd-content-area (openContent), stripping dc-nav/plus, so the workbench must
// be mounted explicitly. openContent calls this after injecting the article.
// content_id comes from the article URL (the address bar still shows the
// homepage). Re-mounting first tears down the previous in-place workbench.
let desktopWb = null;
let desktopMountGen = 0; // bumped per shell mount; an older, slower mount sees it moved and stops
let desktopListen = null; // the column-C episode's listening tracker, stopped on the next mount
async function mountArticleWorkbench(root, url) {
  const gen = ++desktopMountGen;
  const alive = () => gen === desktopMountGen;
  if (desktopWb) { try { desktopWb.exit(); } catch (_) { /* ignore */ } desktopWb = null; }
  if (desktopListen) { try { desktopListen.stop(); } catch (_) { /* ignore */ } desktopListen = null; }
  if (!root || !url) return;
  // Scoped to the injected article: the homepage around it has boxes of its own,
  // so a document-wide lookup would find one of those first.
  const proseRoot = findProseRoot(root);
  if (!proseRoot) return; // not an article (e.g. a viewer / patients panel)
  mountReturnTrail(root);
  // The url may carry ?dcphl=<id> (a highlight deep link) and/or a hash; neither
  // is part of the content_id.
  const [path, query] = url.split('#')[0].split('?');
  const contentId = path.replace(/^\/+/, '').replace(/\.html$/i, '') || detectContentId();
  markViewed(contentId); // record the open for the landing-page "seen" ticks
  // Listening, for an episode (or a NoteCast with audio) opened in column C.
  // initListening() runs once at boot on a standalone page and never saw these,
  // so an episode heard on the desktop shell counted for nothing (1405/07/02).
  const colAudio = root.querySelector('#ep-audio') || root.querySelector('audio');
  if (colAudio) desktopListen = initListeningTracker({ contentId, audioEl: colAudio });
  // Re-aim share crediting at the article now on screen (a podcast can be
  // shared too, same as any other page).
  initShareScoring(contentId);
  // The address bar still shows the homepage here, so the article's own URL has
  // to be carried in — and stripped of ?dcphl / #hash, which are this reader's
  // private position in the page, not part of what they mean to send anyone.
  const shareUrl = new URL(path, location.origin).href;
  const shellShare = () => ({
    title: (root.querySelector('h1')?.textContent || document.title).trim(),
    url: shareUrl,
  });
  // Audio episodes used to stop here with a hand-built, workbench-less row
  // ("no workbench for a podcast"). They now go through the exact same
  // setupWorkbench() call as any article — proseRoot already resolves to the
  // episode's own .ep-box (findProseRoot() above), so میز کار + یادداشت +
  // highlighting on the caption/references work here too, in step with the
  // standalone episode page (initEpisodeActions(), same fix, same reasoning).
  const mounted = await setupWorkbench({
    proseRoot,
    proseAnchor: findProseBox(root),
    contentId,
    shareTarget: shellShare,
    // Scoped to the injected article, like findProseRoot above it: the زمان
    // مطالعه word count and the ToC's heading scan must not reach out into the
    // homepage that is still in the DOM around this column.
    scope: root,
    alive,
  });
  if (!mounted || !alive()) return; // a newer article took the column meanwhile; it mounts itself
  const { wb, updateBtn, bindButton } = mounted;
  desktopWb = wb;
  mountPresentation(proseRoot, articleBoxes(root), root); // «در یک نگاه», section pill, glossary preview
  mountChallenge(findProseEnd(root) || proseRoot, contentId, root); // چالش, above the conversation
  mountArticleThreads(findProseEnd(root) || proseRoot, contentId); // under the article, not after its first box
  mountDesHere(findProseEnd(root) || proseRoot, contentId, root);  // the score, under that conversation
  mountBottomActions(findProseEnd(root) || proseRoot, contentId, { bindButton });  // the end-of-article میز کار/پسندیدم/کالکشن trio
  // ?dcphl= / ?dcclip= come from the injected article's OWN url (carried in
  // above), never from location.search, which is still the homepage's here.
  const params = query ? new URLSearchParams(query) : null;
  mountEpisodeClips(root, contentId, params && params.get('dcclip')); // an injected episode: its own player gets the clip row too
  const hlId = params ? params.get('dcphl') : null;
  if (hlId && await currentUser()) await openDeepLinkedHighlight(wb, updateBtn, hlId);
}
if (typeof window !== 'undefined') window.dcpMountArticleWorkbench = mountArticleWorkbench;

// --- "seen" ticks (a Plus benefit; account-scoped → follows the user across
// devices). A logged-in reader opening an article records `article_viewed`; a
// landing page then greens the ticks next to content they've already seen.
// Anonymous visitors get nothing — kept purely a Plus feature.
//
// Content folders that get ticks: everything EXCEPT litecast & glossary (product
// choice). Path-based (not the taxonomy index), so it also covers content the
// brain doesn't pillar-map (sharehub, most notecast, ...) and nested content like
// dentai/promptologist/… (matched by its top folder 'dentai').
const SEEN_FOLDERS = new Set([
  'episodes', 'notecast', 'insight', 'dentai', 'chairside', 'metanotes', 'photocast', 'sharehub', 'dentcast-plus',
  // litecast joined 2026-08-11: the homepage category grid shows a seen-tick
  // slot on EVERY cell, so every cell must be earnable — a permanently grey
  // tick reads as broken, not as "out of scope".
  'litecast',
  'plak-sefr',
  'taraz',
  // No 'promptologist' entry, and none is possible: isSeenContent() below tests
  // parts[0] of the content_id, which for dentai/promptologist/prompt1-1 is
  // 'dentai'. The section already earns its ticks through its parent folder,
  // which is correct — a 'promptologist' key here would be dead code.
]);
function isSeenContent(contentId) {
  const parts = (contentId || '').split('/');
  if (!SEEN_FOLDERS.has(parts[0])) return false;
  // An /en/ mirror is not content this system knows about. It has no brain
  // entry, no Pulse line and no row in the content index — it is a reader-only
  // surface (CLAUDE.md, en-version protocol), and the fa page it mirrors is the
  // thing that gets seen. Without this, `metanotes/en/meta-1` passed the
  // folder test on parts[0] and picked up BOTH halves of this system: a ✓ tick
  // drawn onto the «English» language toggle, and an `article_viewed` row
  // written for an id no catalog contains (found 2026-09-17).
  if (parts[1] === 'en') return false;
  // a real article (folder/slug), a section index (trailing slash → ['x','']),
  // or an archive page whose id IS the bare folder name (episodes.html →
  // 'episodes') — that last one is what lets the اپیزودها grid cell earn its
  // tick like every other cell.
  return parts.length >= 2 || contentId === parts[0];
}

async function markViewed(contentId) {
  if (!isSeenContent(contentId)) return;
  const key = 'dcp:viewed:' + contentId; // fire at most once per session per article
  if (sessionStorage.getItem(key)) return;
  const user = await currentUser();
  if (!user) return; // Plus-only
  sessionStorage.setItem(key, '1');
  api.activity('article_viewed', contentId).catch(() => {});
}

// The homepage is deliberately exempt from the locked state below: it is the
// front door, it already draws a grey placeholder tick for anonymous visitors,
// and a paywall notice among the category cells would announce that the site is
// paid when none of the content is.
function isHomePage() {
  const p = location.pathname.replace(/\/+$/, '');
  return p === '' || /^\/index\.html$/i.test(p);
}

// The bar belongs on a section's own landing page and nowhere else — that is the
// one page where «۱۲ از ۷۷ مطلبِ این بخش» is a true sentence. Counting links
// was the first rule here and it was the wrong one in both directions: an
// article with a few cross-links could reach the threshold, while /photocast/
// (three items) is a real listing that never could. The folder's own root path
// answers it exactly.
const SEEN_BAR_MIN_LINKS = 2;

function isFolderRoot(folder) {
  // A folder nothing can complete gets no bar: its number would be ۰ for
  // everybody, which is the one thing this bar exists not to look like.
  if (!folder || PROGRESS_EXCLUDE.has(folder.key)) return false;
  const pre = folder.prefix || folder.key;
  const path = location.pathname.replace(/^\/+/, '').replace(/\.html$/i, '');
  return path === pre || path === pre + '/' || path === pre + '/index';
}

// Links that belong to the page's chrome rather than to its list. The ticks
// themselves are drawn on these too (they always have been — the nav's
// «نوت‌کست» earns one like any other), but they must not drag the bar's anchor
// up to <body>: every listing page here is a plain <ul> inside .wrap with the
// topbar and footer as siblings, so without this the common ancestor is the
// document itself and the bar lands above the header.
const SEEN_CHROME = 'header, footer, nav, .dc-topbar, .dc-toolbar-drawer, .dc-toolbar-drawer-inner, .radar-overlay, #dcGlobalBox, #dcResults, .dc-actions';

// Where the bar goes: immediately BEFORE the list, never inside it — a list is a
// <ul> on most of these pages and a grid of cards on others, and prepending
// would make the bar an item of it.
//
// Finding the list is two steps, because the tightest element containing every
// content link is sometimes the list (<ul> on insight/, notecast/, sharehub/)
// and sometimes the whole page wrapper (.wrap on episodes.html and
// /dentai/promptologist/, where the links sit in more than one block). The tell
// is how many of that element's own children carry a link: a list is made of
// its items, a wrapper is mostly other things. In the wrapper case we step down
// to the child that holds the most links, so the bar still lands on the list
// rather than above the page's intro.
function seenListContainer(links) {
  const body = links.filter(({ a }) => !a.closest(SEEN_CHROME));
  if (body.length < SEEN_BAR_MIN_LINKS) return null;
  let node = body[0].a.parentElement;
  while (node && node !== document.body && !body.every(({ a }) => node.contains(a))) node = node.parentElement;
  if (!node || node === document.body || !node.parentElement) return null;

  const kids = [...node.children];
  const holds = (k) => body.filter(({ a }) => k.contains(a)).length;
  // A direct child of <body> is the page wrapper however list-like it looks;
  // inserting before it would put the bar outside the page's own width. There we
  // step INTO it, to the first block that actually carries items — which is also
  // the right answer for a section listed in several groups (/dentai/promptologist/).
  if (node.parentElement === document.body) {
    return kids.find((k) => holds(k) >= SEEN_BAR_MIN_LINKS) || null;
  }
  const listy = kids.length && kids.filter((k) => holds(k) > 0).length / kids.length >= 0.6;
  if (listy) return node;
  const best = kids.reduce((a, b) => (holds(b) > holds(a) ? b : a), kids[0]);
  return best && holds(best) >= SEEN_BAR_MIN_LINKS ? best : node;
}

// Which folder's numbers the bar should show. The server sends each folder's
// content_id prefix (dentai/promptologist is the one that is not its own key),
// so the path resolves without a second fetch. No match — a pillar page, a
// search result — falls back to the site-wide pair, which is true either way.
function folderForPath(folders) {
  const path = location.pathname.replace(/^\/+/, '').replace(/\.html$/i, '');
  let best = null;
  for (const f of folders || []) {
    const pre = f.prefix || f.key;
    if (path === pre || path.startsWith(pre + '/')) {
      if (!best || pre.length > (best.prefix || best.key).length) best = f;
    }
  }
  return best;
}

function openSeenGate() {
  Promise.all([import('./js/sheet.js?v=275'), import('./js/premium-cta.js?v=275')])
    .then(([sheet, cta]) => sheet.openSheet(sheet.gateCard({
      title: 'کدام‌ها را خوانده‌ای',
      sub: 'کنارِ هر مطلب یک نشان می‌گذارد: بازش کرده‌ای، یا تا آخر خوانده‌ای. '
        + 'روی هر دستگاهی، و حتی بعد از پاک‌کردنِ تاریخچه‌ی مرورگر — این حافظه به حسابِ توست، نه به مرورگر.',
      cta: cta.premiumCta('gate-seen'),
    })));
}

// The locked bar: ONE per list, carrying the reader's own number. That number is
// the whole design — an empty column reads as something broken, and «۱۲ از ۷۷»
// cannot, because nothing broken produces a correct count. It is also the only
// amber on the page: the tick is drawn inside the <a>, right against the title,
// so an amber mark there would label the ARTICLE as premium rather than the
// state. Amber goes where it labels nothing.
function seenLockBar(folder) {
  const read = folder.read || 0;
  const total = folder.total || 0;
  if (!total) return null;
  const bar = el('button', {
    class: 'dcp-seen-lock', type: 'button',
    'aria-label': 'نشانِ خوانده‌شده‌ها ویژه‌ی پریمیوم است',
  }, [
    el('span', { class: 'dcp-seen-lock-ico', 'aria-hidden': 'true' }, '✓'),
    el('span', { class: 'dcp-seen-lock-txt' }, [
      el('b', {}, faNum(read) + ' از ' + faNum(total)),
      el('span', {}, ' مطلبِ این بخش را خوانده‌ای — دیدنِ اینکه کدام‌ها، با پریمیوم'),
    ]),
    el('span', { class: 'dcp-seen-lock-go', 'aria-hidden': 'true' }, '🔒'),
  ]);
  bar.addEventListener('click', openSeenGate);
  return bar;
}

// «فقط نخوانده‌ها» — the other half of what the tick sells, and the reason the
// gate card may promise it. Premium only: a free reader has no per-item state to
// filter by, so the control would be a button that can do nothing.
//
// It hides ITEMS, not links: each link's ancestor that is a direct child of the
// list container is the row, whatever the page calls it (<li> on most listings,
// a card <div> on /dentai/ and /episodes.html). Nothing is fetched and nothing
// is remembered — it is a view of the page in front of you, and a persisted
// filter is how somebody comes back tomorrow to a list that looks half empty.
function seenUnreadFilter(container, links, folder) {
  const items = [];
  for (const { a, cid } of links) {
    if (!container.contains(a)) continue;
    let n = a;
    while (n.parentElement && n.parentElement !== container) n = n.parentElement;
    if (n.parentElement === container) items.push({ node: n, cid });
  }
  if (!items.length) return null;

  const unread = folder.total - folder.read;
  let on = false;
  const label = el('span', {}, '');
  const btn = el('button', { class: 'dcp-seen-filter', type: 'button', 'aria-pressed': 'false' }, [
    el('span', { class: 'dcp-seen-filter-ico', 'aria-hidden': 'true' }, '◔'),
    label,
  ]);
  const paint = () => {
    label.textContent = on
      ? 'همه‌ی ' + faNum(folder.total) + ' مطلب'
      : 'فقط نخوانده‌ها' + (unread > 0 ? ' (' + faNum(unread) + ')' : '');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.classList.toggle('is-on', on);
    for (const { node } of items) {
      node.hidden = on && !!node.querySelector('.dcp-seen-tick.is-read');
    }
  };
  btn.addEventListener('click', () => { on = !on; paint(); });
  paint();
  return btn;
}

async function initSeenTicks() {
  const user = await currentUser();
  if (!user) return; // Plus-only: no ticks for anonymous visitors
  const here = detectContentId();
  const links = [];
  document.querySelectorAll('a[href]').forEach((a) => {
    // The fa↔en toggle is chrome, not a link into the catalog: it points at the
    // SAME document in the other language. A ✓ on it answers a question nobody
    // asked and reads as a checkbox on a control — «✓ English» / «✓ فارسی».
    // The en side of it is already excluded by isSeenContent; this is what
    // keeps the tick off the en page's «فارسی» button, whose target really is
    // an article the reader may have seen.
    if (a.closest('.lang-btn')) return;
    // The phone's side drawer is a menu, not a list: a ✓ there pushed its
    // rows out of line («آرشیو اپیزودها», the «اخیراً دیده‌شده» titles), and
    // «recently seen» does not need to be told it was seen (2026-11-15).
    if (a.closest('.dc-sd-panel')) return;
    let cid;
    try {
      const u = new URL(a.getAttribute('href'), location.href);
      if (u.origin !== location.origin) return;
      cid = u.pathname.replace(/^\/+/, '').replace(/\.html$/i, '');
    } catch (_) { return; }
    if (cid !== here && isSeenContent(cid)) links.push({ a, cid });
  });
  if (links.length < 2) return; // not a list/landing page → skip
  // The part the reader just left may still be in the outbox (its request was
  // cut off by this very navigation) — deliver it before asking what was read,
  // or «بازگشت به فهرست» shows a count one short of the truth.
  await flushPendingReads().catch(() => {});
  let data;
  try { data = await api.seen(); } catch (_) { return; }
  // An unanswerable /me or /seen must draw nothing at all — never the locked
  // state, which is an upsell, and never to a subscriber whose network blinked.
  if (!data) return;
  // Re-based on the published index, never on the API's own copy of it alone —
  // see freshFolders(). The fetch is the one the dashboard already shares.
  data.folders = freshFolders(data.folders, await Promise.resolve().then(() => getModel()).catch(() => null));

  if (data.locked) {
    // The locked column and its bar are ONE thing, and the column may never
    // appear without it. A uniform grey tick is only legible as «قفل است» while
    // the bar above says so; on an article, a pillar page or a section nothing
    // can complete, the same column reads in the premium vocabulary instead —
    // grey means «ندیده‌ای» — so it would be a statement, and a false one.
    // Where the bar cannot go, a free reader gets exactly what an anonymous
    // visitor gets: nothing.
    const folder = folderForPath(data.folders);
    if (isHomePage() || !isFolderRoot(folder)) return;
    for (const { a } of links) {
      if (a.querySelector('.dcp-seen-tick')) continue;
      const tick = el('span', {
        class: 'dcp-seen-tick is-off', 'aria-hidden': 'true',
        title: 'نشانِ خوانده‌شده‌ها ویژه‌ی پریمیوم است',
      }, '✓');
      // A control inside a link: the click is a pointer affordance only (the
      // tick is aria-hidden, and the bar below is the real, focusable door).
      tick.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openSeenGate(); });
      a.insertBefore(tick, a.firstChild);
    }
    if (!document.querySelector('.dcp-seen-lock')) {
      const list = seenListContainer(links);
      const bar = list && seenLockBar(folder);
      if (bar) list.parentElement.insertBefore(bar, list);
    }
    return;
  }

  const completed = new Set(data.completed || []);
  const viewed = new Set(data.viewed || data.seen || []);
  const tickFor = (cid) => el('span', {
    class: 'dcp-seen-tick' + (completed.has(cid) ? ' is-read' : viewed.has(cid) ? ' is-seen' : ''),
    'aria-hidden': 'true',
    title: completed.has(cid) ? 'تا آخر خوانده‌اید' : viewed.has(cid) ? 'بازش کرده‌اید' : 'هنوز ندیده‌اید',
  }, '✓');
  for (const { a, cid } of links) {
    if (a.querySelector('.dcp-seen-tick')) continue; // already decorated
    a.insertBefore(tickFor(cid), a.firstChild);
  }
  paintDesktopList(tickFor);

  const folder = folderForPath(data.folders);
  if (isFolderRoot(folder) && !document.querySelector('.dcp-seen-filter')) {
    const list = seenListContainer(links);
    const btn = list && seenUnreadFilter(list, links, folder);
    if (btn) list.parentElement.insertBefore(btn, list);
  }
}

// The desktop shell's column B (index.html `#dcd-b-list`) is the section list a
// desktop reader actually browses — NoteCast, Insight, … as `.dcd-item` rows
// with a `data-url`, rebuilt by the shell on every sidebar click. They are not
// links, so the scan above never saw them, and a subscriber met the ticks on
// the phone's section pages and in the iframe but not on the list in front of
// them (2026-09-21). Painted from the same /seen answer, and re-painted on
// every rebuild through a MutationObserver rather than a hook in the shell —
// the shell renders content and knows nothing about accounts. The locked
// column stays off here for the reason the branch above gives: its bar has
// nowhere to go, so a free reader gets what an anonymous one gets.
function paintDesktopList(tickFor) {
  const colB = document.getElementById('dcd-b-list');
  if (!colB || typeof MutationObserver !== 'function') return;
  const paint = () => {
    colB.querySelectorAll('.dcd-item[data-url]').forEach((row) => {
      if (row.querySelector('.dcp-seen-tick')) return;
      const cid = (row.dataset.url || '').replace(/^\/+/, '').replace(/\.html$/i, '');
      if (!isSeenContent(cid)) return;
      const title = row.querySelector('.dcd-item-title') || row;
      title.insertBefore(tickFor(cid), title.firstChild);
    });
  };
  paint();
  new MutationObserver(paint).observe(colB, { childList: true });
}

// The per-folder flashcard section on landing pages was removed for the free
// version. Highlighting (میز کار) stays; the review/flashcard system moves to the
// premium scheduled-review layer later. No landing-page flashcard injection.

// The workbench (میز کار) and its login now run on ALL viewports — the old
// desktop-off gate is removed. The static reading layout is untouched: on an
// article page Plus only ADDS the میز کار button above the prose and the header
// person/streak icons (the login entry), exactly as on mobile. In study mode the
// desktop/mobile difference is purely CSS — the TOC/notes panels are
// viewport-fixed side rails in the empty article margins on desktop (see
// plus.css min-width 1100) and toggled bottom sheets on mobile — both respond to
// resize live, so no reload is needed when the viewport crosses the breakpoint.
//
// The homepage home card renders on every viewport. It was previously kept
// mobile-only, which left desktop showing the plain static homepage without the
// personal Plus card. The card slot (#dcPlusHomeCard) lives in the shared
// #mobile-body column that desktop shows too, so initializing it everywhere just
// fills that slot on desktop as well.

// Listening signal (audio twin of the reading tracker). Two entry points:
//  1. An audio content page carries its own <audio> and its URL IS the episode,
//     so we attach here using the page's own content_id. Podcast episode pages
//     tag it #ep-audio because their custom transport needs the handle; NoteCast
//     pages ship a bare native <audio controls> with NO id, so the id lookup
//     alone found nothing there and listening earned nothing on 40 pages. Hence
//     the fallback to the first <audio> inside <main>.
//     Scoped to <main> deliberately: player.html's shared <audio id="dc-audio">
//     sits OUTSIDE <main> (.dc-wrapper > .dc-main-player), so the fallback can
//     never grab it and mislog every episode under the content_id "player" — it
//     wires itself through entry point 2 instead.
//     #ep-audio stays first so episode pages resolve exactly as before, and the
//     separate #ep-audio gate in initArticle is deliberately NOT relaxed:
//     NoteCast keeps its میز کار (it is a text page that also has audio) and
//     merely gains the listening signal it was missing.
//  2. The shared player (player.html) plays many episodes over its lifetime from
//     one <audio> element, so it calls window.dcpTrackListening(contentId, audio)
//     on each episode switch; we tear down the previous tracker and start a fresh
//     one for the new content_id.
function initListening() {
  const audioEl = document.getElementById('ep-audio') || document.querySelector('main audio');
  if (!audioEl) return; // no page-owned audio here (the shared player wires itself)
  initListeningTracker({ contentId: detectContentId(), audioEl });
}

let sharedListen = null;
function trackListening(contentId, audioEl) {
  if (sharedListen && sharedListen.stop) { try { sharedListen.stop(); } catch (_) { /* ignore */ } }
  sharedListen = initListeningTracker({ contentId, audioEl });
  // The same hook carries the clip control onto the shared player: one row
  // under its transport, re-targeted on every episode switch (clips.js keeps
  // one control per <audio> and updates it rather than stacking a second).
  try {
    const doc = audioEl.ownerDocument || document;
    const host = audioEl.closest('.dc-main-player');
    const num = doc.getElementById('dc-current-epnum');
    if (host) {
      mountClipControl({
        audioEl, contentId, host, seekEl: doc.getElementById('dc-seek'),
        episodeLabel: num && num.textContent.trim() ? 'اپیزود ' + num.textContent.trim() : null,
      });
    }
  } catch (e) { if (window.console) console.warn('[plus] clip control failed', e); }
}
if (typeof window !== 'undefined') {
  window.dcpTrackListening = trackListening;
  // Drain the episode the shared player loaded BEFORE this module finished
  // evaluating. dc-nav.js injects plus.js as an async module while player.html's
  // inline script runs during parse, so loadEpisode routinely wins that race and
  // used to find no hook at all — leaving the restored/default episode (the one
  // the user usually just presses play on) untracked until they picked another
  // from the list. Draining in the same statement that defines the hook closes
  // the window in both orders: whichever side runs first, the tracker attaches.
  const pending = window.dcpPendingListen;
  if (pending && pending.contentId && pending.audioEl) {
    window.dcpPendingListen = null; // consumed; the player calls the hook directly from now on
    trackListening(pending.contentId, pending.audioEl);
  }
}

// فهرست موضوعی (pillar) pages are static HTML generated by
// tools/build_pillar.py — there is no per-link JS creation site to hang an
// onclick off of, unlike the other six return-trail sources. One delegated
// listener (loaded on every page already, via this file) catches a click on
// any `.pillar-item-link` instead: cheap, and a no-op on the 99% of pages
// that have none. The pillar's own name comes from its <h1> (e.g. «سرامیک»)
// rather than a data attribute, so build_pillar.py needs no changes either.
function initReturnTrailWriters() {
  document.body.addEventListener('click', (e) => {
    const a = e.target.closest('.pillar-item-link');
    if (!a) return;
    const title = document.querySelector('h1')?.textContent.trim();
    markReturnTrail({
      url: location.pathname + location.search,
      eyebrow: 'فهرست موضوعی',
      title: title || 'فهرست موضوعی',
      iconId: 'icon-book',
    });
  });
}

/**
 * Run one feature's init, and never let it take the others down with it.
 *
 * boot() used to be a single try around every init call in sequence, which
 * reads as "never break the page" but does something much worse: the FIRST
 * one to throw silently cancels every feature listed AFTER it. The page keeps
 * working, the console has one warning nobody is looking at, and the missing
 * features are indistinguishable from features that were never deployed —
 * which is exactly how a broken homepage tab gets diagnosed as a bad deploy.
 *
 * Each feature is independent, so each one gets its own boundary and names
 * itself in the warning.
 */
function step(name, fn) {
  try {
    fn();
  } catch (e) {
    // Progressive enhancement: never break the page, and never take a
    // neighbouring feature down either.
    if (window.console) console.warn(`[plus] ${name} failed`, e);
  }
}

function boot() {
  // Read once, and behind the same guard as everything else: it is the one
  // call three features share, so an exception here (rather than inside one
  // of them) would be the single point that takes all three down.
  let contentId = null;
  step('detect-content-id', () => { contentId = detectContentId(); });
  step('header', () => initHeader());
  // The two builders of the article action row. Whatever they end up doing —
  // a row, or none on a page that matched neither path — the space
  // dc-theme.css holds for one is released once BOTH are done (each bows out
  // of the other's pages at once, so seating after either alone would lift it
  // before the real builder had run).
  const rowBuilders = [];
  step('article', () => { rowBuilders.push(initArticle()); });
  step('listening', () => initListening()); // episode-page audio → episode_listened
  step('audio-hub', () => initAudioHub()); // one resume record + lock screen + «ادامه‌ی شنیدن» bar for every episode player
  step('audio-fallback', () => initAudioFallback()); // «پخش شروع نشد؟» → Castbox, only after a failed play
  step('home-card', () => initHomeCard()); // homepage personal card on all viewports (desktop + mobile)
  step('home-features', () => initHomeFeatures()); // homepage premium section, under the ad card (both layouts)
  step('premium-panel', () => initPremiumPanel()); // homepage «پریمیوم» tab: the full catalog, locked or live (both layouts)
  step('home-bundles', () => initHomeBundles()); // homepage "از کجا شروع کنم؟" starter-bundle rail (both layouts)
  step('home-upboard', () => initHomeUpboard()); // homepage مطالب box: the «بالاترین» tab + /up-board/ door
  step('des-tool', () => initDesTool()); // homepage ارزیاب DES tab, right under the DES explainer box
  step('flush-reads', () => flushPendingReads()); // completions a previous page earned but could not deliver (reading.js outbox)
  step('mark-viewed', () => markViewed(contentId)); // mark THIS content page seen on open (any folder, incl. episodes)
  // Credit shares of THIS page. Wired at boot rather than inside the article
  // path on purpose: dc-nav.js puts its share chip on every page built on the
  // shared article layer, including the episode pages initArticle() bows out
  // of, and a chip whose taps nobody listens for is worse than no chip.
  step('share-scoring', () => initShareScoring(contentId));
  step('episode-actions', () => { rowBuilders.push(initEpisodeActions()); }); // audio episodes: the short row (قلب + اشتراک‌گذاری)
  Promise.allSettled(rowBuilders).then(seatActionRow);
  // The قلب, in the article's action row above the prose. Wired at boot for
  // the same reason share is: the row exists on every page built on the shared
  // article layer, including the audio episodes initArticle() bows out of —
  // and an episode is as votable as an article. Called AFTER the line above,
  // which is what puts a row on those pages for it to mount into.
  // initHeart() no-ops wherever the row is absent (the homepage, /plus/, the
  // desktop shell), so this is safe on every page.
  step('heart', () => initHeart(contentId));
  step('seen-ticks', () => initSeenTicks()); // landing pages: green ticks next to already-seen content
  step('return-trail-writers', () => initReturnTrailWriters()); // فهرست موضوعی click → sets مسیر بازگشت for the article it opens
  step('tour', () => initTourAutostart()); // /?tour=1 handoff: start the guided tour on the homepage
  step('lightbox', () => initLightbox()); // tap an in-article image → full-screen view with ×
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
