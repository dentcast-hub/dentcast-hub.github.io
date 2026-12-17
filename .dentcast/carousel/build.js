#!/usr/bin/env node
// DentCast Instagram carousel builder.
// Usage (from the repo root): node .dentcast/carousel/build.js <spec.json> <out-dir>
// Writes slide-1.png … slide-N.png (1080x1350). The site slide is inserted in the middle
// automatically and colors follow the fixed order; a spec never sets either.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const HERE = __dirname;
const ROOT = path.resolve(HERE, '..', '..');
const BG = '#1d2229';
const COVER = '#f5cf48';
const CYCLE = ['#6fd16a', '#ec6a5c', '#5aaee8', '#f5cf48']; // green, coral, blue, yellow
const COVER_BAND = 820, PHOTO_BAND = 760;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function marks(list, color, i) {
  let out = `<defs><marker id="m${i}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker></defs>`;
  for (const m of list || []) {
    const sw = m.width || 7;
    const dash = m.solid ? '' : ` stroke-dasharray="${sw * 3} ${sw * 1.8}"`;
    if (m.circle) { const [cx, cy, r] = m.circle; out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}"${dash}/>`; }
    if (m.ellipse) { const [cx, cy, rx, ry] = m.ellipse; out += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${color}" stroke-width="${sw}"${dash}/>`; }
    if (m.line) { const [x1, y1, x2, y2] = m.line; out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>`; }
    if (m.arrow) out += `<path d="${m.arrow}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" marker-end="url(#m${i})"/>`;
    if (m.pill) {
      const [x, y, w, text, fs = 32] = m.pill; const h = fs * 1.75;
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${color}"/>`
        + `<text x="${x + w / 2}" y="${y + h / 2}" font-size="${fs}" fill="${BG}" class="lbl" text-anchor="middle" dominant-baseline="central">${esc(text)}</text>`;
    }
  }
  return out;
}

function band(s, top, h, color, i) {
  const [x0, y0, x1, y1] = s.crop;
  const src = 'file://' + path.resolve(ROOT, s.image);
  return `<div class="band" style="top:${top}px;height:${h}px"><svg viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" preserveAspectRatio="xMidYMid slice">`
    + `<image data-src="${src}" href="${src}" x="0" y="0"/>${marks(s.marks, color, i)}</svg></div>`;
}

const title = (t, color) => `<h1>${t[0]}<br><span style="color:${color}">${t[1]}</span></h1>`;

function page(body, extraClass = '') {
  return `<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><link rel="stylesheet" href="file://${path.join(HERE, 'carousel.css')}"></head>`
    + `<body class="${extraClass}"><div class="w">${body}</div>`
    + `<script>document.querySelectorAll('image[data-src]').forEach(function(el){var im=new Image();im.onload=function(){el.setAttribute('width',im.naturalWidth);el.setAttribute('height',im.naturalHeight);el.dataset.ok=1};im.src=el.dataset.src;});</script></body></html>`;
}

function cover(s, tag) {
  return page(band(s, 0, COVER_BAND, COVER, 0)
    + `<div class="fade" style="top:${COVER_BAND - 180}px"></div>`
    + `<div class="hdr" style="top:850px"><span class="tag">${esc(tag)}</span>${title(s.title, COVER)}</div>`
    + `<div class="cap" style="top:1100px;font-size:31px">${s.text}</div><div class="brand">دنت‌کست</div>`);
}

function photo(s, color, i) {
  return page(`<div class="hdr" style="top:70px">${title(s.title, color)}</div>`
    + band(s, 300, PHOTO_BAND, color, i)
    + `<div class="cap" style="top:1080px">${s.text}</div><div class="brand">دنت‌کست</div>`);
}

function text(s, color) {
  return page(`<div class="hdr" style="top:70px">${title(s.title, color)}</div>`
    + `<div class="list">${s.lines.join('<br>')}</div>`
    + `<div class="key" style="top:${s.keyTop || 820}px">${s.key.join('<br>')}</div><div class="brand">دنت‌کست</div>`);
}

function site() {
  return page(`<div class="c1"></div><div class="c2"></div><div class="q">می‌دونستی؟</div>
<h1>توی سایت <span class="hl">دنت‌کست</span><br>کلی مطلب مثل همین هست</h1>
<div class="card" style="top:480px"><div class="num">۱</div><div><b>ویزیت‌های نکته‌دار</b><span>کیس‌های واقعی با عکس و طرح درمان</span></div></div>
<div class="card" style="top:680px"><div class="num">۲</div><div><b>نکات کلینیکی</b><span>کوتاه و کاربردی برای کار روزانه</span></div></div>
<div class="btn">همه‌ش رایگان و بدون هزینه</div>
<div class="dom" style="right:80px"><small>اگه ایرانی</small><div>dentcast.ir</div></div>
<div class="dom" style="left:80px"><small>اگه خارج از ایرانی</small><div>dentcast.org</div></div>`, 'site');
}

function build(spec) {
  const [first, ...rest] = spec.slides;
  if (!first || first.type !== 'cover') throw new Error('the first slide must be type "cover"');
  const html = [cover(first, spec.tag)];
  rest.forEach((s, k) => {
    const color = CYCLE[k % CYCLE.length];
    if (s.type === 'photo') html.push(photo(s, color, k + 1));
    else if (s.type === 'text') html.push(text(s, color));
    else throw new Error(`unknown slide type: ${s.type}`);
  });
  const total = html.length + 1;
  html.splice(Math.ceil(total / 2) - 1, 0, site()); // site slide: always the middle one
  return html;
}

(async () => {
  const [specPath, outDir] = process.argv.slice(2);
  if (!specPath || !outDir) { console.error('usage: node .dentcast/carousel/build.js <spec.json> <out-dir>'); process.exit(2); }
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
  const pages = build(spec);
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const tab = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (let i = 0; i < pages.length; i++) {
    const f = path.resolve(outDir, `slide-${i + 1}.html`);
    fs.writeFileSync(f, pages[i]);
    await tab.goto('file://' + f);
    await tab.evaluate(() => document.fonts.ready);
    await tab.waitForFunction(() => [...document.querySelectorAll('image[data-src]')].every((e) => e.dataset.ok));
    await tab.screenshot({ path: path.resolve(outDir, `slide-${i + 1}.png`) });
    fs.unlinkSync(f);
  }
  await browser.close();
  console.log(`${pages.length} slides -> ${path.resolve(outDir)}`);
})();
