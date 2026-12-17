// In-article image lightbox. A tap on an image inside the article's prose opens
// it full-screen on a dark backdrop; × (top corner), a tap on the backdrop, Esc
// or the phone's back button closes it. Opens only on a user tap, never on
// arrival (site invariant: no popup on entry).
//
// One delegated listener on document covers both places an article is read:
// the standalone page (main.article-content-wrap) and the desktop shell's
// column C (.dcd-content-area), where dc-nav.js is stripped but plus.js runs.
//
// Only content images qualify. Left out: images inside a link (the link wins),
// Spot ad images, the challenge block, images already hidden, and anything
// small enough to be an icon. A page can opt one out with data-no-zoom.
// Icon test: the long side must reach MIN_SIDE and the short side MIN_SHORT, so a
// wide panorama that renders short on a phone still opens.
// The styles live here rather than in plus.css: plus.css is appended
// asynchronously, and the overlay must never render unstyled.

const SCOPES = 'main.article-content-wrap, .dcd-content-area';
const PROSE = '.text-box, .glass-box, .content-box, .ep-box, figure';
const SKIP = 'a, [data-no-zoom], .dc-ch-box, [class*="dc-spot"], [data-dc-challenge-image]';
const MIN_SIDE = 120;
const MIN_SHORT = 48;

const CSS = `
.dc-lb-zoomable{cursor:zoom-in}
.dc-lb{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:stretch;
  background:#0a0c10;opacity:0;transition:opacity .18s ease;touch-action:pinch-zoom;isolation:isolate;
  padding:calc(68px + env(safe-area-inset-top)) 12px calc(14px + env(safe-area-inset-bottom))}
.dc-lb.dc-lb-on{opacity:1}
.dc-lb-scroll{flex:1 1 auto;min-height:0;width:100%;overflow:auto;display:flex;align-items:center;justify-content:center;
  -webkit-overflow-scrolling:touch;overscroll-behavior:contain}
.dc-lb-img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;
  border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.5);background:#111;cursor:zoom-out}
.dc-lb-x{position:fixed;top:max(12px,env(safe-area-inset-top));left:12px;width:44px;height:44px;
  border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}
.dc-lb-x svg{display:block;flex:none}
.dc-lb-x:hover,.dc-lb-x:focus-visible{background:rgba(255,255,255,.26);outline:2px solid #fff;outline-offset:2px}
.dc-lb-cap{flex:0 0 auto;max-width:60rem;margin:12px auto 0;color:rgba(255,255,255,.85);
  font-size:14px;line-height:1.8;text-align:center;pointer-events:none}
html.dc-lb-lock,html.dc-lb-lock body{overflow:hidden}
`;

let open = null; // { root, prevFocus, pushed }

function qualifies(img) {
  if (!img || img.tagName !== 'IMG') return false;
  if (!img.closest(SCOPES) || !img.closest(PROSE)) return false;
  if (img.closest(SKIP) || img.hidden) return false;
  const r = img.getBoundingClientRect();
  return Math.max(r.width, r.height) >= MIN_SIDE && Math.min(r.width, r.height) >= MIN_SHORT;
}

function ensureStyle() {
  if (document.getElementById('dc-lb-style')) return;
  const s = document.createElement('style');
  s.id = 'dc-lb-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}

function captionOf(img) {
  const fig = img.closest('figure');
  const fc = fig && fig.querySelector('figcaption');
  return (fc && fc.textContent.trim()) || '';
}

function close(fromPop) {
  if (!open) return;
  const { root, prevFocus, pushed } = open;
  open = null;
  document.removeEventListener('keydown', onKey, true);
  window.removeEventListener('popstate', onPop);
  document.documentElement.classList.remove('dc-lb-lock');
  root.remove();
  if (pushed && !fromPop && history.state && history.state.dcLightbox) history.back();
  if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
}

function onKey(e) {
  if (e.key === 'Escape') { e.preventDefault(); close(false); }
  else if (e.key === 'Tab' && open) { e.preventDefault(); open.root.querySelector('.dc-lb-x').focus(); }
}

function onPop() { close(true); }

function show(img) {
  ensureStyle();
  const root = document.createElement('div');
  root.className = 'dc-lb';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', img.alt || 'تصویر');

  const x = document.createElement('button');
  x.type = 'button';
  x.className = 'dc-lb-x';
  x.setAttribute('aria-label', 'بستن');
  // An SVG, not the × glyph: a font character sits off the optical centre.
  x.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4L16 16M16 4L4 16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

  const scroll = document.createElement('div');
  scroll.className = 'dc-lb-scroll';
  const big = document.createElement('img');
  big.className = 'dc-lb-img';
  big.src = img.currentSrc || img.src;
  big.alt = img.alt || '';
  scroll.appendChild(big);
  root.append(scroll, x);

  const cap = captionOf(img);
  if (cap) {
    const c = document.createElement('div');
    c.className = 'dc-lb-cap';
    c.textContent = cap;
    root.appendChild(c);
  }

  // Close on × or on any tap outside a pinch; the image itself also closes,
  // so a reader never hunts for the corner on a small phone.
  root.addEventListener('click', (e) => { e.stopPropagation(); close(false); });

  document.body.appendChild(root);
  document.documentElement.classList.add('dc-lb-lock');

  let pushed = false;
  try { history.pushState({ dcLightbox: 1 }, ''); pushed = true; } catch (_) { /* sandboxed */ }

  open = { root, prevFocus: document.activeElement, pushed };
  document.addEventListener('keydown', onKey, true);
  window.addEventListener('popstate', onPop);
  requestAnimationFrame(() => root.classList.add('dc-lb-on'));
  x.focus({ preventScroll: true });
}

function markZoomable(scope) {
  (scope || document).querySelectorAll(`${PROSE.split(', ').map((p) => `${p} img`).join(', ')}`).forEach((img) => {
    if (img.closest(SCOPES) && !img.closest(SKIP)) img.classList.add('dc-lb-zoomable');
  });
}

export function initLightbox() {
  if (document.documentElement.dataset.dcLightbox) return;
  document.documentElement.dataset.dcLightbox = '1';
  ensureStyle();
  markZoomable(document);
  // Column C swaps its content in place; mark the new article's images too.
  const area = document.querySelector('.dcd-content-area');
  if (area && 'MutationObserver' in window) {
    new MutationObserver(() => markZoomable(area)).observe(area, { childList: true });
  }
  document.addEventListener('click', (e) => {
    if (open || e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const img = e.target && e.target.closest ? e.target.closest('img') : null;
    if (!qualifies(img)) return;
    // A tap that ends a text selection is not a request to zoom.
    const sel = window.getSelection && window.getSelection();
    if (sel && !sel.isCollapsed) return;
    e.preventDefault();
    show(img);
  });
}
