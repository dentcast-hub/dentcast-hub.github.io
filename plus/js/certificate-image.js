// The certificate as a downloadable image.
//
// WHY CANVAS AND NOT A LIBRARY. Two other roads were open and both are worse
// here. html2canvas (or any DOM rasteriser) is an external script, and this
// site loads none but GA — adding one for a download button is a bad trade.
// A server-rendered PNG needs an image stack in plus-api plus Persian text
// shaping in Node, which is a project, not a feature. The browser already
// has a Persian text shaper and it is reachable from ctx.fillText: set
// `direction = 'rtl'` and it shapes and orders the run exactly as the page
// does. So the drawing is by hand, and it costs no dependency at all.
//
// THE PRICE, STATED: this file is a SECOND rendering of the certificate,
// beside the DOM one in certificate-page.js. They must be changed together.
// It is deliberately the same small set of strings and the same navy/blue,
// pulled from one place (CERT_TEXT below, which certificate-page.js imports)
// so at least the WORDS cannot drift — only the layout is duplicated, and
// the layout is a dozen lines of text on a white field.
//
// Fonts are loaded by this module rather than assumed from the host page's
// CSS: the profile draws certificates too, and it has no @font-face for
// Amiri. FontFace + document.fonts.add is the whole mechanism, and a failed
// load falls back to Vazirmatn rather than to a Latin default — a certificate
// with tofu on it is worse than one in the wrong Persian face.

const NAVY = '#132b43';
const NAVY_SOFT = '#253f53';
const MUTED = '#526b80';
const FAINT = '#64798b';
const HAIR = '#d6e0e8';
const BLUE = '#1b5276';

export const CERT_TEXT = {
  brand: 'دنت‌کست',
  kicker: 'گواهی‌نامهٔ تکمیل مسیر یادگیری',
  revoked: 'باطل شده',
  intro: 'بدین‌وسیله گواهی می‌شود که',
  lead1: 'مسیر یادگیریِ',
  lead2: 'را با موفقیت به پایان رسانده و آزمون پایانی آن را گذرانده است.',
  offered: 'دنت‌کست، جامع‌ترین منبع فارسی پروتز',
  signer: 'دکتر فواد شهابیان',
  signerRole: 'بنیان‌گذار دنت‌کست',
  verified: 'گواهی تأییدشده',
  dateLabel: 'تاریخ صدور',
  host: 'dentcast.ir/plus/certificate.html',
  fine: 'دنت‌کست تکمیل این مسیر و قبولی در آزمون پایانی آن را تأیید می‌کند. این گواهی امتیاز بازآموزی یا مدرک رسمی محسوب نمی‌شود.',
};
export const CERT_TEXT_EN = {
  brand: 'DentCast',
  kicker: 'Certificate of Completion',
  revoked: 'REVOKED',
  intro: 'This is to certify that',
  lead1: 'has successfully completed the learning pathway',
  lead2: 'and passed its final assessment.',
  offered: 'DentCast • Persian-language resource for prosthodontics',
  signer: 'Dr. Foad Shahabian',
  signerRole: 'Founder, DentCast',
  verified: 'Verified certificate',
  dateLabel: 'Date of issue',
  host: CERT_TEXT.host,
  fine: 'DentCast confirms completion of this learning pathway and its final assessment. This certificate does not confer continuing education credits or a formal academic qualification.',
};

const FA_DATE = new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Tehran' });
const EN_DATE = new Intl.DateTimeFormat('en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Tehran' });
export function certificateDate(iso, language = 'fa') {
  try { return (language === 'en' ? EN_DATE : FA_DATE).format(new Date(iso)); } catch (_) { return ''; }
}
export function certificateFields(v, language = 'fa') {
  const en = language === 'en';
  if (en && (!v.holder_name_en || !v.pathway_title_en)) throw new Error('english_certificate_not_ready');
  return { en, t: en ? CERT_TEXT_EN : CERT_TEXT, name: en ? v.holder_name_en : (v.holder_name || '—'),
    pathway: en ? v.pathway_title_en : v.pathway_title_fa, date: certificateDate(v.issued_at, language) };
}

/* ------------------------------------------------------------- assets -- */

let assetsPromise = null;

/** Load the two faces and the mark once, and never fail the caller over it. */
function loadAssets() {
  if (assetsPromise) return assetsPromise;
  const face = async (family, url, weight) => {
    try {
      const f = new FontFace(family, `url('${url}')`, { weight });
      await f.load();
      document.fonts.add(f);
      return true;
    } catch (_) { return false; }
  };
  const logo = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = '/logo-v2.png';
  });
  assetsPromise = Promise.all([
    face('Vazirmatn', '/fonts/Vazirmatn[wght].woff2', '400'),
    face('Amiri', '/fonts/Amiri-Bold-arabic.woff2', '700'),
    logo,
  ]).then(([, amiri, mark]) => ({ amiri, mark }));
  return assetsPromise;
}

/* ------------------------------------------------------------ drawing -- */

/**
 * Text helper. Everything on this document is right-aligned (RTL) except the
 * Latin code and URL, which are drawn left-to-right at a left edge.
 */
function text(ctx, str, x, y, { size, weight = '400', family = 'Vazirmatn', color = NAVY, align = 'right', ltr = false }) {
  ctx.save();
  ctx.direction = ltr ? 'ltr' : 'rtl';
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${family}, sans-serif`;
  ctx.fillText(str, x, y);
  ctx.restore();
}

/** Break `str` into lines that fit `max` px, at the current font. */
function wrap(ctx, str, max, font) {
  ctx.save();
  ctx.font = font;
  const words = String(str).split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > max && line) { lines.push(line); line = w; }
    else line = next;
  }
  if (line) lines.push(line);
  ctx.restore();
  return lines;
}

/**
 * Draw the certificate onto `ctx` at `w`×`h`, in the same proportions and the
 * same order as the DOM sheet: mark and kicker, date, name, the claim, the
 * pathway, the institution line, then signature / verification / fine print.
 *
 * `u` is one design unit — the DOM sheet's `font-size: 1.3cqw` — so every
 * number below is the same multiple of it that the CSS uses in `em`.
 */
function drawSheet(ctx, v, { w, h, mark, amiri, square, language }) {
  const { en, t, name, pathway, date } = certificateFields(v, language);
  const u = w / 1754;
  const X = (x) => x * u;
  const Y = (y) => y * h / 1240;
  const draw = (str, x, y, opts) => text(ctx, str, X(x), Y(y), {
    ...opts, size: X(opts.size), ltr: en || opts.ltr === true,
    align: opts.align || 'center',
  });
  const poly = (pts, color) => {
    ctx.fillStyle = color; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)));
    ctx.closePath(); ctx.fill();
  };
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
  for (const [extent, depth, cut, color] of [[540, 86, 250, NAVY], [392, 63, 177, '#245475'], [194, 59, 0, '#75a6bf']]) {
    poly([[0,0],[extent,0],[cut,depth],[0,depth]],color);
    poly([[1754,0],[1754-extent,0],[1754-cut,depth],[1754,depth]],color);
  }
  for (const [extent, depth, color] of [[307,108,NAVY],[214,74,'#245475'],[105,37,'#75a6bf']]) {
    poly([[0,1240],[0,1240-depth],[extent,1240]],color);
    poly([[1754,1240],[1754,1240-depth],[1754-extent,1240]],color);
  }
  ctx.strokeStyle = HAIR; ctx.lineWidth = X(1.6); ctx.strokeRect(X(37),Y(37),w-X(74),h-Y(74));
  ctx.strokeStyle = '#e8edf1'; ctx.lineWidth = X(1); ctx.strokeRect(X(52),Y(52),w-X(104),h-Y(104));
  ctx.strokeStyle='#93aebb';ctx.lineWidth=X(2.5);ctx.beginPath();
  ctx.moveTo(X(40),Y(118));ctx.lineTo(X(40),Y(1100));
  ctx.moveTo(X(1714),Y(118));ctx.lineTo(X(1714),Y(1100));ctx.stroke();
  ctx.save();ctx.globalAlpha=.55;ctx.strokeStyle='#d7e6ed';ctx.lineWidth=X(2);
  for(const [rx,ry] of [[175,205],[132,155],[84,107]]){
    ctx.beginPath();ctx.ellipse(X(52),Y(622),X(rx),Y(ry),0,-Math.PI/2,Math.PI/2);ctx.stroke();
    ctx.beginPath();ctx.ellipse(X(1702),Y(622),X(rx),Y(ry),0,Math.PI/2,3*Math.PI/2);ctx.stroke();
  }ctx.restore();

  const fontFamily = en ? 'Vazirmatn' : (amiri ? 'Amiri' : 'Vazirmatn');
  if (mark) ctx.drawImage(mark,X(955),Y(101),X(85),X(85)*mark.height/mark.width);
  draw(t.brand,850,142,{size:en?40:43,weight:'800'});
  draw(en ? 'LEARNING PATHWAYS' : 'DENTCAST',850,176,{size:19,weight:'600',color:'#46728e',ltr:true});
  draw(v.revoked ? t.revoked : t.kicker,877,293,{size:en?54:52,weight:'800',color:v.revoked?'#8a2c2c':'#17364f'});
  if (!en) draw('CERTIFICATE OF COMPLETION',877,339,{size:19,weight:'600',color:'#516c81',ltr:true});
  ctx.strokeStyle=HAIR;ctx.lineWidth=X(2);ctx.beginPath();
  ctx.moveTo(X(727),Y(382));ctx.lineTo(X(855),Y(382));ctx.moveTo(X(899),Y(382));ctx.lineTo(X(1027),Y(382));ctx.stroke();
  poly([[877,375],[884,382],[877,389],[870,382]],'#2e7194');
  draw(t.intro,877,444,{size:31,color:MUTED});
  // One line with fitting, to keep even long passport names inside the frame.
  const fit = (str,max,preferred,min,weight,family) => {
    ctx.save();let size=preferred;
    for (;size>min;size-=1) {ctx.font=`${weight} ${X(size)}px ${family}, sans-serif`;if(ctx.measureText(str).width<=X(max))break;}
    ctx.restore();return size;
  };
  const nsize=fit(name,1450,en?86:100,44,'700',fontFamily);
  const nameLines = wrap(ctx,name,X(1450),`700 ${X(nsize)}px ${fontFamily}, sans-serif`);
  if (nameLines.length > 1) {
    const size = fit(name,2800,en?64:72,25,'700',fontFamily);
    const lines = wrap(ctx,name,X(1450),`700 ${X(size)}px ${fontFamily}, sans-serif`);
    lines.forEach((line,i)=>draw(line,877,572+(i-(lines.length-1)/2)*(size*.98),{size,weight:'700',family:fontFamily}));
  } else draw(name,877,580,{size:nsize,weight:'700',family:fontFamily});
  draw(t.lead1,877,644,{size:27,weight:'500',color:MUTED});
  const psize=fit(pathway,1400,en?53:54,28,'800','Vazirmatn');
  const lines=wrap(ctx,pathway,X(1400),`800 ${X(psize)}px Vazirmatn, sans-serif`);
  lines.slice(0,2).forEach((line,i)=>draw(line,877,711+(i-(lines.length-1)/2)*62,{size:psize,weight:'800',color:BLUE}));
  draw(t.lead2,877,793,{size:en?29:31,color:NAVY_SOFT});
  draw(t.offered,877,839,{size:23,color:FAINT});
  ctx.strokeStyle=HAIR;ctx.lineWidth=X(1.5);ctx.beginPath();ctx.moveTo(X(128),Y(911));ctx.lineTo(X(1626),Y(911));ctx.stroke();
  const signerX=en?128:1626,signerAlign=en?'left':'right';
  const codeX=en?1626:128,codeAlign=en?'right':'left';
  ctx.strokeStyle='#b0c1d0';ctx.lineWidth=X(2);ctx.beginPath();
  ctx.moveTo(X(en?128:1400),Y(944));ctx.lineTo(X(en?354:1626),Y(944));ctx.stroke();
  draw(t.signer,signerX,985,{size:29,weight:'700',align:signerAlign});
  draw(t.signerRole,signerX,1023,{size:20,color:FAINT,align:signerAlign});
  ctx.strokeStyle='#e1e8ed';ctx.lineWidth=X(1.5);ctx.beginPath();
  for(const x of [647,1107]){ctx.moveTo(X(x),Y(943));ctx.lineTo(X(x),Y(1054));}ctx.stroke();
  draw(t.dateLabel,877,965,{size:21,color:FAINT});
  draw(date,877,1011,{size:29,weight:'700'});
  if(!en){
    ctx.fillStyle=v.revoked?'#8a2c2c':BLUE;ctx.beginPath();ctx.arc(X(141),Y(961),X(13),0,Math.PI*2);ctx.fill();
    draw(v.revoked?'✕':'✓',141,967,{size:18,weight:'700',color:'#fff',ltr:true});
  }
  draw(v.revoked?t.revoked:t.verified,en?codeX:167,963,{size:22,weight:'700',align:codeAlign,color:v.revoked?'#8a2c2c':BLUE});
  draw(v.verify_code,codeX,1007,{size:30,weight:'700',align:codeAlign,ltr:true});
  draw(t.host,codeX,1041,{size:18,color:FAINT,align:codeAlign,ltr:true});
  const fine=wrap(ctx,t.fine,X(1500),`400 ${X(19)}px Vazirmatn, sans-serif`);
  fine.forEach((line,i)=>draw(line,877,1118+i*26,{size:19,color:MUTED}));
  if (v.revoked) { ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(0,0,w,h); }
}

/* -------------------------------------------------------------- public -- */

/** A4 landscape at ~150dpi, and the square for a story. */
export const FORMATS = {
  a4: { w: 1754, h: 1240, square: false, suffix: 'a4' },
  square: { w: 1400, h: 1400, square: true, suffix: 'square' },
};

/** Render the certificate to a canvas. Exported so a test can measure it. */
export async function certificateCanvas(v, format = 'a4', language = 'fa', scale = 1) {
  const f = FORMATS[format] || FORMATS.a4;
  const { mark, amiri } = await loadAssets();
  const canvas = document.createElement('canvas');
  canvas.width = f.w * scale;
  canvas.height = f.h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  drawSheet(ctx, v, { w: f.w, h: f.h, mark, amiri, square: f.square, language });
  return canvas;
}

/** `certificate-DC-K4M-7QA-a4.png` — the code is what makes the file findable. */
export function certificateFilename(v, format = 'a4', language = 'fa') {
  const f = FORMATS[format] || FORMATS.a4;
  return `dentcast-certificate-${v.verify_code}-${f.suffix}${language === 'en' ? '-en' : ''}.${format === 'pdf' ? 'pdf' : 'png'}`;
}

/** Wrap the already-shaped certificate JPEG in one exact A4 landscape PDF.
 * PDF coordinates are points (72/in). The image fills the fixed MediaBox;
 * neither Safari's paper orientation nor browser print margins can change it.
 * This intentionally embeds just one RGB bitmap, no external PDF dependency.
 * Byte offsets, including the binary image, are counted for the xref table.
 */
export function certificatePdfBlob(jpeg, width, height) {
  const pageW = 841.889764, pageH = 595.275591;
  const parts = [], offsets = [0];
  const enc = new TextEncoder();
  let length = 0;
  const append = (value) => {
    const bytes = typeof value === 'string' ? enc.encode(value) : value;
    parts.push(bytes);
    length += bytes.byteLength;
  };
  const object = (number, ...body) => {
    offsets[number] = length;
    append(`${number} 0 obj\n`);
    body.forEach(append);
    append('\nendobj\n');
  };
  append('%PDF-1.4\n');
  append(new Uint8Array([37,226,227,207,211,10]));
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  object(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Certificate 4 0 R >> >> /Contents 5 0 R >>`);
  object(4, `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.byteLength} >>\nstream\n`, jpeg, '\nendstream');
  const paint = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Certificate Do\nQ\n`;
  object(5, `<< /Length ${enc.encode(paint).byteLength} >>\nstream\n${paint}endstream`);
  const xref = length;
  append('xref\n0 6\n0000000000 65535 f \n');
  for (const offset of offsets.slice(1)) append(`${String(offset).padStart(10, '0')} 00000 n \n`);
  append(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}

/** Download the same approved sheet as PNG or a fixed, 300dpi A4 PDF. */
export async function downloadCertificate(v, format = 'a4', language = 'fa') {
  const pdf = format === 'pdf';
  const canvas = await certificateCanvas(v, pdf ? 'a4' : format, language, pdf ? 2 : 1);
  const rendered = await new Promise((resolve) => canvas.toBlob(resolve, pdf ? 'image/jpeg' : 'image/png', pdf ? 0.97 : undefined));
  if (!rendered || (pdf && rendered.type !== 'image/jpeg')) throw new Error('could_not_render');
  const blob = pdf ? certificatePdfBlob(new Uint8Array(await rendered.arrayBuffer()), canvas.width, canvas.height) : rendered;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = certificateFilename(v, format, language);
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Give mobile Safari's download/preview time to consume the URL.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return blob;
}
