// Emergency minimal publish («انتشار حداقلی») — the founder publishes from a
// phone through /admin while GitHub is out of reach. The API writes straight to
// the Arvan bucket that serves dentcast.ir: the page (from the site's own
// quick-publish/template.html), one entry at the tail of dentcast-brain.json,
// and quick-publish/ledger.json, the list of everything published this way.
//
// The ledger is what keeps git the source of truth. tools/quick_publish.py
// imports every ledger item into the repo after the link returns, and both
// deploys refuse to sync while the bucket ledger holds something git does not —
// their `--delete` would otherwise erase these pages. Each imported item then
// goes through the full publishing workflow. Owner doc: .dentcast/quick-publish.md
import crypto, { randomUUID } from 'node:crypto';
import { one, query } from '../db.js';

const SVG = '<svg class="dc-svg-icon" viewBox="0 0 24 24" aria-hidden="true" style="width:1em;height:1em;vertical-align:-.15em;display:inline-block">';
const ICON_BOOKMARK = SVG + '<path d="M19 21 12 16l-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
const ICON_BRAIN = SVG + '<path d="M9 4a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5.2A3.5 3.5 0 0 0 8 19h1"/><path d="M15 4a3 3 0 0 1 3 3v1a3 3 0 0 1 2 5.2A3.5 3.5 0 0 1 16 19h-1"/>'
  + '<path d="M12 4v17"/><path d="M8 9h2"/><path d="M14 9h2"/><path d="M8 14h2"/><path d="M14 14h2"/></svg>';

/** The slot a Share Hub line carries until applyLanding knows the list it goes into. */
export const NUM_SLOT = '{#}';
const reEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const QP_TYPES = {
  // `landing`: every section's hand-kept index.html lists its pages newest on
  // top, one line per page in the form «<section> <number> — <title>» (see
  // ROW_LABELS and applyLanding below, which own the number).
  // `kicker`/`h1Prefix`: the section label each section's pages carry above or
  // inside the title (insight-100, chairside-46, meta-22, share-42).
  clinical: { label: 'نکات کلینیکی — Insight', folder: 'insight', stem: 'insight-', id: (n: number) => `clinical-${n}`, urlKey: 'page_url', section: 'نکات کلینیکی',
    landing: 'top', landingLabel: (n: number, title: string) => `نکتهٔ کلینیکی ${faDigits(n)} — ${title.replace(/^نکتهٔ کلینیکی\s*[\d۰-۹]*\s*[—–:-]\s*/, '') || title}`,
    kicker: (_n: number) => '', h1Prefix: (n: number) => `${ICON_BOOKMARK} نکتهٔ کلینیکی ${faDigits(n)} — `, pulseLead: 'یک نکتهٔ کلینیکی' },
  chairside: { label: 'ویزیت — کیس و تصمیم بالینی', folder: 'chairside', stem: 'chairside-', id: (n: number) => `chairside-${n}`, urlKey: 'page_url', section: 'ویزیت',
    landing: 'top', landingLabel: (n: number, title: string) => `ویزیت ${faDigits(n)} — ${title.replace(/^(?:chairside|ویزیت)\s*[\d۰-۹]*\s*[—–:-]?\s*/i, '') || title}`,
    kicker: (n: number) => `  <h2>ویزیت ${faDigits(n)}</h2>\n  `, h1Prefix: (_n: number) => '', pulseLead: 'یک ویزیت' },
  meta: { label: 'ایده‌ها — MetaNote', folder: 'metanotes', stem: 'meta-', id: (n: number) => `meta-${n}`, urlKey: 'page_url', section: 'ایده‌ها',
    landing: 'top', landingLabel: (n: number, title: string) => `ایدهٔ ${faDigits(n)} — ${title.replace(/^ایدهٔ\s*[\d۰-۹]+\s*[—–:-]\s*/, '').replace(/^(?:متانوت|ایدهٔ)[^:：]*[:：]\s*/, '') || title}`,
    kicker: (n: number) => ` <h2>${ICON_BRAIN} ایدهٔ ${faDigits(n)}</h2>\n`, h1Prefix: (_n: number) => '', pulseLead: 'یک ایده' },
  sharehub: { label: 'مرور منابع — خوانش مقاله', folder: 'sharehub', stem: 'share-', id: (n: number) => String(n), urlKey: 'url', section: 'مرور منابع',
    // Share Hub's number is the line's place in its one date-ordered list (the closed
    // DentAI/PhotoCast pages sit in it too), so applyLanding fills NUM_SLOT, not the page number.
    landing: 'top', landingLabel: (_n: number, title: string) => `مرور منابع ${NUM_SLOT} — ${title} (مطلبی از دکتر فواد شهابیان)`,
    kicker: (_n: number) => `<div class="sh-kicker">${ICON_BOOKMARK} مرور منابع</div>\n`, h1Prefix: (_n: number) => '', pulseLead: 'یک مطلب در مرور منابع' },
} as const;
export type QpType = keyof typeof QP_TYPES;

const FA_ONES = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه', 'ده', 'یازده', 'دوازده', 'سیزده',
  'چهارده', 'پانزده', 'شانزده', 'هفده', 'هجده', 'نوزده'];
const FA_TENS = ['', '', 'بیست', 'سی', 'چهل', 'پنجاه', 'شصت', 'هفتاد', 'هشتاد', 'نود'];
/** Persian digits, as every Persian-facing label on the site writes a number. */
export function faDigits(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

/** 1–99 as cardinal words («بیست‌ودو»); digits beyond. */
export function faNumberWords(n: number): string {
  if (n > 0 && n < 20) return FA_ONES[n];
  if (n >= 20 && n < 100) return FA_TENS[Math.floor(n / 10)] + (n % 10 ? '\u200cو' + FA_ONES[n % 10] : '');
  return String(n);
}

/** 1–99 as ordinal words («بیست‌ودوم», «سی‌ام»); the same rule as fa_ordinal in
 *  tools/queue_apply.py. Landing rows no longer use it: they carry digits (numberedLine). */
export function faOrdinalWords(n: number): string {
  const special: Record<number, string> = { 1: 'یکم', 2: 'دوم', 3: 'سوم', 30: 'سی\u200cام' };
  if (special[n]) return special[n];
  if (n > 0 && n < 20) return FA_ONES[n] + 'م';
  if (n >= 20 && n < 100) {
    const t = Math.floor(n / 10), u = n % 10;
    if (!u) return FA_TENS[t] + 'م';
    return FA_TENS[t] + '\u200cو' + (({ 1: 'یکم', 2: 'دوم', 3: 'سوم' } as Record<number, string>)[u] ?? FA_ONES[u] + 'م');
  }
  return String(n);
}
export const isQpType = (t: unknown): t is QpType => typeof t === 'string' && Object.hasOwn(QP_TYPES, t);

export const BRAIN_KEY = 'dentcast-brain.json';
export const LEDGER_KEY = 'quick-publish/ledger.json';
export const TEMPLATE_KEY = 'quick-publish/template.html';
export const MEDIA_PREFIX = 'quick-publish/media/';
export const MAX_QP_IMAGE_BYTES = 8 * 1024 * 1024;
const IR_ORIGIN = 'https://dentcast.ir';
const ORG_ORIGIN = 'https://dentcast.org';

// ── storage ────────────────────────────────────────────────────────────────

export interface SiteStore {
  get(key: string): Promise<Buffer | null>;
  put(key: string, body: Buffer, contentType: string): Promise<void>;
}

const enc = (s: string) => encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
const sha256 = (b: Buffer | string) => crypto.createHash('sha256').update(b).digest('hex');
const hmac = (key: Buffer | string, s: string) => crypto.createHmac('sha256', key).update(s).digest();

/** AWS Signature V4 for one S3 request; pure so it can be checked against AWS's published vector. */
export function signV4(o: { method: string; host: string; path: string; headers: Record<string, string>;
  payloadHash: string; accessKey: string; secretKey: string; region: string; amzDate: string }): string {
  const day = o.amzDate.slice(0, 8);
  const all: Record<string, string> = { ...o.headers, host: o.host, 'x-amz-date': o.amzDate, 'x-amz-content-sha256': o.payloadHash };
  const names = Object.keys(all).map(k => k.toLowerCase()).sort();
  const lower = Object.fromEntries(Object.entries(all).map(([k, v]) => [k.toLowerCase(), String(v).trim()]));
  const signed = names.join(';');
  const canonical = [o.method, o.path, '', names.map(n => `${n}:${lower[n]}\n`).join(''), signed, o.payloadHash].join('\n');
  const scope = `${day}/${o.region}/s3/aws4_request`;
  const toSign = ['AWS4-HMAC-SHA256', o.amzDate, scope, sha256(canonical)].join('\n');
  const key = hmac(hmac(hmac(hmac('AWS4' + o.secretKey, day), o.region), 's3'), 'aws4_request');
  return `AWS4-HMAC-SHA256 Credential=${o.accessKey}/${scope}, SignedHeaders=${signed}, Signature=${hmac(key, toSign).toString('hex')}`;
}

export function s3Store(c: { endpoint: string; bucket: string; accessKey: string; secretKey: string; region: string }): SiteStore {
  const base = new URL(c.endpoint);
  const request = async (method: 'GET' | 'PUT', key: string, body?: Buffer, contentType?: string) => {
    const path = '/' + enc(c.bucket) + '/' + key.split('/').map(enc).join('/');
    const payloadHash = sha256(body ?? '');
    const amzDate = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const headers: Record<string, string> = body ? { 'content-type': contentType!, 'cache-control': 'no-cache' } : {};
    const authorization = signV4({ method, host: base.host, path, headers, payloadHash, accessKey: c.accessKey, secretKey: c.secretKey, region: c.region, amzDate });
    return fetch(base.origin + path, { method, body, signal: AbortSignal.timeout(30_000),
      headers: { ...headers, 'x-amz-date': amzDate, 'x-amz-content-sha256': payloadHash, authorization } });
  };
  return {
    async get(key) {
      const r = await request('GET', key);
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(`qp_storage_http_${r.status}`);
      return Buffer.from(await r.arrayBuffer());
    },
    async put(key, body, contentType) {
      const r = await request('PUT', key, body, contentType);
      if (!r.ok) throw new Error(`qp_storage_http_${r.status}`);
    },
  };
}

let storeOverride: SiteStore | null = null;
/** Tests swap in an in-memory bucket. */
export function setSiteStore(s: SiteStore | null): void { storeOverride = s; }
export function siteStore(): SiteStore | null {
  if (storeOverride) return storeOverride;
  const e = process.env;
  if (!e.QP_S3_ENDPOINT || !e.QP_S3_BUCKET || !e.QP_S3_ACCESS_KEY || !e.QP_S3_SECRET_KEY) return null;
  return s3Store({ endpoint: e.QP_S3_ENDPOINT, bucket: e.QP_S3_BUCKET, accessKey: e.QP_S3_ACCESS_KEY,
    secretKey: e.QP_S3_SECRET_KEY, region: e.QP_S3_REGION || 'us-east-1' });
}
function requireStore(): SiteStore {
  const s = siteStore();
  if (!s) throw new QpError('storage_not_configured', 503);
  return s;
}

export class QpError extends Error {
  constructor(message: string, public status = 400) { super(message); }
}

// ── body markup ────────────────────────────────────────────────────────────

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const safeHref = (u: string) => /^(https?:\/\/|\/(?![\/\\]))[^\s"'<>]*$/.test(u);
const MEDIA_RE = /^\/quick-publish\/media\/[a-z0-9-]+\.(?:webp|png|jpe?g|gif)$/;

function inline(s: string): string {
  let out = '', i = 0;
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  for (let m: RegExpExecArray | null; (m = re.exec(s));) {
    out += esc(s.slice(i, m.index));
    if (m[1] !== undefined) out += '<strong>' + esc(m[1]) + '</strong>';
    else if (safeHref(m[3])) out += `<a href="${esc(m[3])}"${m[3].startsWith('/') ? '' : ' rel="noopener"'}>${esc(m[2])}</a>`;
    else out += esc(m[0]);
    i = m.index + m[0].length;
  }
  return out + esc(s.slice(i));
}

/**
 * A phone-typeable subset of Markdown: blank line between paragraphs, «## »/«### »
 * headings, «- » or «۱. »/«1. » lists, **bold**, [text](link), and an uploaded
 * image alone on its line as ![caption](/quick-publish/media/…). Everything
 * else is text, escaped.
 */
export function renderBody(src: string): { html: string; media: string[]; firstBlock: string | null } {
  const lines = src.replace(/\r\n?/g, '\n').split('\n');
  const out: string[] = [], media: string[] = [];
  let para: string[] = [], list: { tag: 'ul' | 'ol'; items: string[] } | null = null, firstBlock: string | null = null;
  const mark = (b: string) => { if (firstBlock === null) firstBlock = b; };
  const flush = () => {
    if (para.length) { mark('p'); out.push('<p>' + para.map(inline).join('<br>\n') + '</p>'); para = []; }
    if (list) { mark(list.tag); out.push(`<${list.tag}>\n` + list.items.map(t => '  <li>' + inline(t) + '</li>').join('\n') + `\n</${list.tag}>`); list = null; }
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^(#{2,3})\s+(.+)$/))) { flush(); mark('h'); out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); continue; }
    // The panel wraps an image line in a left-to-right isolate (U+2066…U+2069) for display only.
    if ((m = line.replace(/^[\u2066-\u2069\u200e\u200f]+|[\u2066-\u2069\u200e\u200f]+$/g, '').match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      flush();
      if (!MEDIA_RE.test(m[2])) throw new QpError('invalid_image_reference');
      media.push(m[2].slice(1)); mark('img');
      // A caption typed in the panel shows under the image, the way real pages do (meta-22).
      const img = `<img src="${esc(m[2])}" alt="${esc(m[1])}" loading="lazy" decoding="async">`;
      out.push(m[1].trim() ? `<figure>\n  ${img}\n  <figcaption>${esc(m[1].trim())}</figcaption>\n</figure>` : img);
      continue;
    }
    const ul = line.match(/^[-•*]\s+(.+)$/), ol = line.match(/^[0-9۰-۹]+[.)]\s+(.+)$/);
    if (ul || ol) {
      const tag = ul ? 'ul' : 'ol';
      if (para.length || (list && list.tag !== tag)) flush();
      (list ??= { tag, items: [] }).items.push((ul ?? ol)![1]);
      continue;
    }
    if (list) flush();
    para.push(line);
  }
  flush();
  return { html: out.join('\n\n'), media: [...new Set(media)], firstBlock };
}

// ── brain / ledger text ───────────────────────────────────────────────────

/** The brain's own line ending — it is CRLF in git (the founder's checkout is Windows); never convert it. */
export const brainEol = (text: string) => (text.endsWith('\r\n') ? '\r\n' : '\n');
/** Serialised the way the repo's brain is: two-space JSON, entries indented by two. */
export function serialiseEntry(entry: object, eol = '\n'): string {
  return JSON.stringify(entry, null, 2).split('\n').map(l => '  ' + l).join(eol);
}
/** Append at the absolute tail without re-serialising the rest of the file. */
export function appendBrainEntry(text: string, entry: object): string {
  const end = text.lastIndexOf(']');
  if (end < 0) throw new QpError('brain_unreadable', 502);
  const eol = brainEol(text);
  const head = text.slice(0, end).replace(/\s+$/, '');
  const empty = head.endsWith('[');
  const next = head + (empty ? eol : ',' + eol) + serialiseEntry(entry, eol) + eol + ']' + eol;
  JSON.parse(next);
  return next;
}
/** Swap one of OUR entries (serialised by serialiseEntry) in place; null if it is not there verbatim. */
export function replaceBrainEntry(text: string, before: object, after: object): string | null {
  const eol = brainEol(text);
  const old = serialiseEntry(before, eol);
  const at = text.indexOf(old);
  if (at < 0 || text.indexOf(old, at + 1) >= 0) return null;
  const next = text.slice(0, at) + serialiseEntry(after, eol) + text.slice(at + old.length);
  JSON.parse(next);
  return next;
}

// ── section landing ───────────────────────────────────────────────────────

/**
 * Make the brain hold `entry` for its id: append it, or swap whatever entry the
 * file has for that id now. Keyed on the file's current text, not on what we
 * last wrote, so a write that failed halfway never wedges later edits. null if
 * the current entry is not there verbatim in our serialisation (reformatted by
 * hand) — then nothing is touched.
 */
export function upsertBrainEntry(text: string, entry: Record<string, unknown>): string | null {
  const brain = JSON.parse(text) as Record<string, unknown>[];
  const current = brain.find(e => e.id === entry.id && e.type === entry.type);
  if (!current) return appendBrainEntry(text, entry);
  if (JSON.stringify(current) === JSON.stringify(entry)) return text;
  return replaceBrainEntry(text, current, entry);
}

// ── homepage Pulse ────────────────────────────────────────────────────────

/** The homepage's Pulse list always has exactly this many lines (Phase F checks it). */
export const PULSE_LINES = 7;
export interface Pulse { file: string; href: string; line: string }

/**
 * The announcement line, drafted the way the latest Pulse lines are: the section's
 * name, the title in «», the title as the link, no date, no description of the
 * piece (modules/02-routing-intake.md, question 5: the line names it, never narrates it).
 */
export function pulseFor(type: QpType, n: number, title: string): Pulse {
  const t = QP_TYPES[type];
  const href = `/${t.folder}/${t.stem}${n}.html`;
  return { file: 'index.html', href, line: `<li>${t.pulseLead} با عنوانِ «<a href="${href}">${esc(title)}</a>» منتشر شد</li>` };
}

/**
 * Pulse rule (modules/11-build-and-version.md, step 6): the new line goes at the
 * absolute top of the list and the bottom-most line leaves, so the list stays at
 * seven. A page already in the list has its line replaced in place (an edit); an
 * edit of a page that already rolled off changes nothing. null when index.html has
 * no Pulse list. tools/quick_publish.py applies the same rule to git's copy.
 */
export function applyPulse(text: string, p: Pulse, isNew: boolean): string | null {
  const open = text.match(/<ul class="dc-pulse-list">[ \t]*\r?\n/);
  if (!open) return null;
  const start = open.index! + open[0].length;
  const end = text.indexOf('</ul>', start);
  if (end < 0) return null;
  const eol = open[0].includes('\r\n') ? '\r\n' : '\n';
  const lines = text.slice(start, end).split(/\r?\n/);
  const isLi = (l: string) => l.trim().startsWith('<li>');
  const own = lines.findIndex(l => isLi(l) && l.includes(`href="${p.href}"`));
  const first = lines.findIndex(isLi);
  const indent = first >= 0 ? lines[first].match(/^[ \t]*/)![0] : '          ';
  if (own >= 0) lines[own] = lines[own].match(/^[ \t]*/)![0] + p.line;
  else if (!isNew) return text;
  else {
    lines.splice(first >= 0 ? first : 0, 0, indent + p.line);
    let count = lines.filter(isLi).length;
    for (let i = lines.length - 1; i >= 0 && count > PULSE_LINES; i--) if (isLi(lines[i])) { lines.splice(i, 1); count--; }
  }
  return text.slice(0, start) + lines.join(eol) + text.slice(end);
}

export interface Landing { file: string; href: string; line: string; order: 'top' | 'bottom' }

/** Each section's row label, by file stem: «<label> <Persian digits> — <title>». */
export const ROW_LABELS: Record<string, string> = {
  'insight-': 'نکتهٔ کلینیکی', 'chairside-': 'ویزیت', 'meta-': 'ایدهٔ', 'share-': 'مرور منابع',
};
const FA_TO_N = (s: string) => Number(s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))));

/**
 * A Share Hub row for one journal paper's abstract summary carries this marker span at the
 * start of its anchor text. It is the single source of truth for the row kind: such a row has
 * no «مرور منابع N —» number, is never counted by the Share Hub counter, and the page styles it
 * (green for 60 days from data-paper-date, then gray). Generic in the journal code.
 * tools/quick_publish.py has the same constants and builder.
 */
export const PAPER_MARK = 'dc-paper-row';
const PAPER_RE = new RegExp(`<span class="[^"]*\\b${PAPER_MARK}\\b[^"]*"`);
export const PAPER_ICON_TITLE = 'خلاصهٔ ابسترکت یک مقالهٔ تازه از ژورنال؛ این مطالب جزو شماره‌گذاری مرور منابع نیستند.';
const PAPER_ICON_PATHS = '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h4"/>';
const FA_GREGORIAN_MONTHS = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];

export function isPaperLine(line: string): boolean {
  return PAPER_RE.test(line);
}

/** «<JOURNAL> | <month> <year>: <title>», no number, no credit (paper_row_line in tools/quick_publish.py). */
export function paperRowLine(href: string, journal: string, date: string, title: string): string {
  if (!/^[A-Za-z][A-Za-z0-9.-]{1,15}$/.test(journal)) throw new Error(`bad journal code ${journal}`);
  const m = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const ms = m ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : NaN;
  const chk = new Date(ms);
  if (!m || Number.isNaN(ms) || chk.getUTCFullYear() !== Number(m[1]) || chk.getUTCMonth() !== Number(m[2]) - 1 || chk.getUTCDate() !== Number(m[3])) throw new Error(`bad paper date ${date}`);
  const when = `${FA_GREGORIAN_MONTHS[Number(m[2]) - 1]} ${faDigits(m[1])}`;
  const icon = '<svg class="dc-svg-icon dc-paper-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" '
    + `style="width:1em;height:1em;vertical-align:-.15em;display:inline-block">${PAPER_ICON_PATHS}</svg>`;
  const t = title.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);
  return `<li><a href="${href}"><span class="${PAPER_MARK}" data-journal="${journal}" data-paper-date="${date}" title="${PAPER_ICON_TITLE}">${icon}</span>${journal} | ${when}: ${t}</a></li>`;
}

/**
 * The line as it must stand in `text`: whatever label a stored line carries (the
 * current form, a ledger line from before every row was numbered, or NUM_SLOT), it
 * is rebuilt as «<label> <number> — <title>». A page already in the list keeps the
 * number its line has there; a new page gets its own number, or on Share Hub the
 * highest number in the list plus one. tools/quick_publish.py applies the same rule.
 */
export function numberedLine(text: string, l: Landing): string {
  const hm = l.href.match(/^(.*?)(\d+)\.html$/);
  const label = hm ? ROW_LABELS[hm[1]] : undefined;
  const lm = l.line.match(/^(<li><a href="[^"]*">)([\s\S]*)(<\/a><\/li>)$/);
  if (hm && label && lm && isPaperLine(l.line)) {
    // A paper-abstract row never carries a number: drop a label a stored line has, before or
    // right after the marker span, and leave the rest as written.
    const labelRe = `${reEsc(label)}\\s*(?:[0-9۰-۹]+|${reEsc(NUM_SLOT)})?\\s*[—–:-]\\s*`;
    const stripped = lm[2].replace(new RegExp(`^${labelRe}`), '').replace(new RegExp(`(</span>)${labelRe}`), '$1');
    return `${lm[1]}${stripped}${lm[3]}`;
  }
  if (!hm || !label || !lm) return l.line;
  // The page is already listed as a paper row: a plain edit line never turns it into a numbered review.
  const kept = text.match(new RegExp(`<li><a href="${reEsc(l.href)}">(?=<span class="[^"]*\\b${PAPER_MARK}\\b)[^\n]*?</li>`));
  if (kept) {
    // The row keeps its marker span and «<JOURNAL> | <month> <year>: » prefix; only the title changes.
    const row = kept[0].match(/^(<li><a href="[^"]*">[\s\S]*?<\/span>[^:<]*:\s)([\s\S]*)(<\/a><\/li>)$/);
    if (!row) return kept[0];
    let nt = lm[2].replace(new RegExp(`^${reEsc(label)}\\s*(?:[0-9۰-۹]+|${reEsc(NUM_SLOT)})?\\s*[—–:-]\\s*`), '');
    if (!/[<&]/.test(nt)) nt = nt.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);
    return `${row[1]}${nt}${row[3]}`;
  }
  let body = lm[2].replace(new RegExp(`^${reEsc(label)}\\s*(?:[0-9۰-۹]+|${reEsc(NUM_SLOT)})?\\s*[—–:-]\\s*`), '');
  if (hm[1] === 'meta-') body = body.replace(/^(?:ایدهٔ|متانوت)[^:<—]*:\s*/, '');
  const own = text.match(new RegExp(`<li><a href="${reEsc(l.href)}">${reEsc(label)} ([۰-۹]+) — `));
  let num: string;
  if (own) num = own[1];
  else if (hm[1] === 'share-') {
    const nums = [...text.matchAll(new RegExp(`<li><a href="[^"]*">${reEsc(label)} ([۰-۹]+) — `, 'g'))].map(m => FA_TO_N(m[1]));
    num = faDigits(nums.length ? Math.max(...nums) + 1 : 1);
  } else num = faDigits(Number(hm[2]));
  return `${lm[1]}${label} ${num} — ${body}${lm[3]}`;
}

export function landingFor(type: QpType, n: number, title: string, paper?: QpPaper | null): Landing {
  const t = QP_TYPES[type];
  const href = `${t.stem}${n}.html`;
  // A journal-abstract item is an unnumbered paper row, never the numbered «مرور منابع N —» label.
  if (paper) return { file: `${t.folder}/index.html`, href, line: paperRowLine(href, paper.journal, paper.date, title), order: t.landing };
  return { file: `${t.folder}/index.html`, href, line: `<li><a href="${href}">${esc(t.landingLabel(n, title))}</a></li>`, order: t.landing };
}

/**
 * Put the page's line into its section's list: replace it if the page is
 * already listed, otherwise directly above the highest-numbered page of the
 * section (every list is newest first, whatever `order` an older ledger line
 * carries), with that line's indentation and line ending; the line is numbered
 * by numberedLine first. null when no such list exists.
 * tools/quick_publish.py applies the same rule to git's copy at import.
 */
export function applyLanding(text: string, landing: Landing): string | null {
  const l = { ...landing, line: numberedLine(text, landing) };
  const own = new RegExp(`<li><a href="${reEsc(l.href)}">[^\n]*?</li>`);
  if (own.test(text)) return text.replace(own, () => l.line);
  const stem = l.href.replace(/\d+\.html$/, '');
  let best: { n: number; at: number } | null = null;
  for (const m of text.matchAll(new RegExp(`<li><a href="${reEsc(stem)}(\\d+)\\.html">`, 'g'))) {
    if (!best || Number(m[1]) > best.n) best = { n: Number(m[1]), at: m.index! };
  }
  if (!best) return null;
  const start = text.lastIndexOf('\n', best.at) + 1;
  const nl = text.indexOf('\n', best.at);
  const eol = nl > 0 && text[nl - 1] === '\r' ? '\r\n' : '\n';
  const indent = text.slice(start, best.at).match(/^[ \t]*/)![0];
  const line = indent + l.line + eol;
  return text.slice(0, start) + line + text.slice(start);
}

/** A journal-abstract item: the journal code and the paper's date, as in the row's data attributes. Share Hub only. */
export interface QpPaper { journal: string; date: string }

export interface QpItem {
  id: string; type: QpType; n: number; path: string; title: string; caption: string; date: string;
  /** Tehran date of the last edit; equal to `date` until the page is edited. */
  modified?: string;
  media: string[]; brain_entry: Record<string, unknown>; created_at: string; updated_at: string;
  /** The line this page has in its section's index.html; null if that list could not be found. */
  landing?: Landing | null;
  /** Set for a journal-abstract item: its Share Hub row is unnumbered (paperRowLine), also after an edit. */
  paper?: QpPaper;
  /** The line this page has in the homepage Pulse; null if index.html has no Pulse list. */
  pulse?: Pulse | null;
  state: 'live' | 'imported' | 'completed'; imported_at: string | null; completed_at: string | null;
  /** Set only by the founder's «بفرست تو ورک‌فلو»; nothing goes to the full workflow on its own. */
  workflow_requested_at?: string | null;
  /** The phone draft's id: a retried publish (lost response on a weak link) returns this item instead of a second page. */
  client_ref?: string;
  /** Only in status(): backed up in the API but gone from the bucket ledger (an unguarded deploy). */
  missing?: boolean;
}
/**
 * `panel_enabled` mirrors the on/off switch so the deploy guard, which reads only
 * the bucket, refuses to sync while the panel can still write.
 */
interface Ledger { version: 1; panel_enabled?: boolean; items: QpItem[] }

function parseLedger(b: Buffer | null): Ledger {
  if (!b) return { version: 1, items: [] };
  const j = JSON.parse(b.toString('utf8'));
  if (!j || !Array.isArray(j.items)) throw new QpError('ledger_unreadable', 502);
  return j as Ledger;
}
const ledgerBytes = (l: Ledger) => Buffer.from(JSON.stringify(l, null, 2) + '\n');
async function saveLedger(store: SiteStore, l: Ledger): Promise<void> {
  l.panel_enabled = await isEnabled();
  await store.put(LEDGER_KEY, ledgerBytes(l), 'application/json; charset=utf-8');
}

// ── page ───────────────────────────────────────────────────────────────────

export function tehranDate(d = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

const jsonStr = (s: string) => JSON.stringify(s).slice(1, -1).replace(/</g, '\\u003c');

export function renderPage(template: string, o: { type: QpType; n: number; path: string; title: string; caption: string; date: string; modified?: string; body: string }): string {
  const t = QP_TYPES[o.type];
  const tokens: Record<string, string> = {
    TITLE: esc(o.title), TITLE_JSON: jsonStr(o.title), DESCRIPTION: esc(o.caption), DESCRIPTION_JSON: jsonStr(o.caption),
    CANONICAL: ORG_ORIGIN + o.path, IR_URL: IR_ORIGIN + o.path, DATE: o.date, DATE_MODIFIED: o.modified ?? o.date,
    SECTION_NAME: jsonStr(t.section), SECTION_PATH: `/${t.folder}/`, BODY: o.body, KICKER: t.kicker(o.n), H1_PREFIX: t.h1Prefix(o.n),
  };
  if (!template.includes('data-qp-template') || !template.includes('{{BODY}}')) throw new QpError('template_invalid', 502);
  return template
    .replace(/<!-- qp-template:[\s\S]*?-->\n?/g, '')
    .replace(/<meta name="robots" content="noindex, nofollow" data-qp-template>/, '<meta name="robots" content="index, follow, max-image-preview:large">')
    .replace(/\{\{([A-Z0-9_]+)\}\}/g, (m, k: string) => (Object.hasOwn(tokens, k) ? tokens[k] : m));
}

/** Same key set and order as the latest entries of each type in the repo's brain (schema parity). */
export function brainEntry(type: QpType, n: number, path: string, title: string, caption: string): Record<string, unknown> {
  const t = QP_TYPES[type];
  const pillar = { primary: null, secondary: [], subtopic: null };
  if (type === 'sharehub') {
    return { type, id: t.id(n), title, caption, author: 'دکتر فواد شهابیان', source: ORG_ORIGIN,
      hashtags: [], keywords: [], url: path, pillar };
  }
  return { type, id: t.id(n), title, caption, hashtags: [], keywords: [], [t.urlKey]: path, pillar };
}

function numberFrom(entryUrl: unknown, type: QpType): number {
  const t = QP_TYPES[type];
  const m = typeof entryUrl === 'string' && entryUrl.match(new RegExp(`^/${t.folder}/${t.stem}(\\d+)\\.html$`));
  return m ? Number(m[1]) : 0;
}

// ── operations ────────────────────────────────────────────────────────────

let chain: Promise<unknown> = Promise.resolve();
/** One writer at a time: the brain and the ledger are read-modify-write. */
function serial<T>(fn: () => Promise<T>): Promise<T> {
  const run = chain.then(fn, fn);
  chain = run.catch(() => undefined);
  return run;
}

// ── on/off ────────────────────────────────────────────────────────────────

/** Off by default: this path exists for a cut, not for normal publishing. */
export async function isEnabled(): Promise<boolean> {
  return !!(await one<{ enabled: boolean }>('select enabled from quick_publish_settings where id = true'))?.enabled;
}
/**
 * Flip the switch and tell the bucket ledger, so deploys stop while the panel is
 * on. `ledger_written: false` means the bucket could not be told (not configured
 * or unreachable); the switch itself is saved either way.
 */
export function setEnabled(enabled: boolean): Promise<{ ledger_written: boolean }> {
  return serial(async () => {
    await query(`insert into quick_publish_settings (id, enabled) values (true, $1)
      on conflict (id) do update set enabled = excluded.enabled, updated_at = now()`, [enabled]);
    const store = siteStore();
    if (!store) return { ledger_written: false };
    try {
      // Never create an empty ledger here: a missing one means a wipe, and an empty
      // one would let the guard pass over items still waiting for «بازگرداندن».
      const raw = await store.get(LEDGER_KEY);
      if (!raw) return { ledger_written: false };
      await saveLedger(store, parseLedger(raw));
      return { ledger_written: true };
    } catch {
      return { ledger_written: false };
    }
  });
}
async function requireEnabled(): Promise<void> {
  if (!(await isEnabled())) throw new QpError('disabled', 403);
}

export interface QpInput { type: unknown; title: unknown; caption: unknown; body: unknown; ref?: unknown; paper?: unknown }
function validatePaper(type: QpType, p: unknown): QpPaper | null {
  if (p === undefined || p === null) return null;
  if (type !== 'sharehub') throw new QpError('paper_only_sharehub');
  if (typeof p !== 'object' || Array.isArray(p)) throw new QpError('invalid_paper');
  const { journal, date } = p as Record<string, unknown>;
  if (typeof journal !== 'string' || !/^[A-Z][A-Z0-9]{1,15}$/.test(journal)) throw new QpError('invalid_paper_journal');
  const m = typeof date === 'string' ? date.match(/^(\d{4})-(\d{2})-(\d{2})$/) : null;
  const chk = m ? new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))) : null;
  if (!m || !chk || chk.getUTCFullYear() !== Number(m[1]) || chk.getUTCMonth() !== Number(m[2]) - 1 || chk.getUTCDate() !== Number(m[3])) throw new QpError('invalid_paper_date');
  return { journal, date: date as string };
}
function validate(i: QpInput): { type: QpType; title: string; caption: string; body: string; ref: string | null; paper: QpPaper | null } {
  if (!isQpType(i.type)) throw new QpError('invalid_type');
  const title = typeof i.title === 'string' ? i.title.trim().replace(/\s+/g, ' ') : '';
  const caption = typeof i.caption === 'string' ? i.caption.trim().replace(/\s+/g, ' ') : '';
  const body = typeof i.body === 'string' ? i.body : '';
  if (title.length < 3 || title.length > 200) throw new QpError('invalid_title');
  if (caption.length < 10 || caption.length > 400) throw new QpError('invalid_caption');
  if (body.trim().length < 20 || body.length > 60_000) throw new QpError('invalid_body');
  if (i.ref !== undefined && i.ref !== null && (typeof i.ref !== 'string' || !/^[a-z0-9-]{8,64}$/.test(i.ref))) throw new QpError('invalid_ref');
  return { type: i.type, title, caption, body, ref: typeof i.ref === 'string' ? i.ref : null, paper: validatePaper(i.type, i.paper) };
}

export function preview(body: unknown): { html: string; warning: string | null } {
  if (typeof body !== 'string' || body.length > 60_000) throw new QpError('invalid_body');
  const r = renderBody(body);
  return { html: r.html, warning: r.firstBlock && r.firstBlock !== 'p' ? 'first_block_not_paragraph' : null };
}

async function readText(store: SiteStore, key: string, missing: string): Promise<string> {
  const b = await store.get(key);
  if (!b) throw new QpError(missing, 409);
  return b.toString('utf8');
}

/**
 * Ledger FIRST: if a later write fails, the item is still listed (so the guard
 * holds and «بازگرداندن» finishes the job from the backup) instead of a live
 * page nothing tracks, which the next deploy would silently delete.
 */
async function writeLive(store: SiteStore, item: QpItem, html: string, brainText: string, ledger: Ledger, landingText: string | null, pulseText: string | null): Promise<void> {
  await saveLedger(store, ledger);
  await store.put(BRAIN_KEY, Buffer.from(brainText), 'application/json; charset=utf-8');
  if (item.landing && landingText !== null) await store.put(item.landing.file, Buffer.from(landingText), 'text/html; charset=utf-8');
  if (item.pulse && pulseText !== null) await store.put(item.pulse.file, Buffer.from(pulseText), 'text/html; charset=utf-8');
  await store.put(item.path.slice(1), Buffer.from(html), 'text/html; charset=utf-8');
}

/** The section list with this page's line in it; marks the item landing-less when the list is not there. */
async function withLanding(store: SiteStore, item: QpItem): Promise<string | null> {
  const l = landingFor(item.type, item.n, item.title, item.paper);
  const current = await store.get(l.file);
  const next = current ? applyLanding(current.toString('utf8'), l) : null;
  // Keep the line as written (numbered), never the NUM_SLOT draft: the ledger, the API
  // answer and the git import all show the founder's row, not a placeholder.
  item.landing = next === null || !current ? null : { ...l, line: numberedLine(current.toString('utf8'), l) };
  return next;
}

/** index.html with this page's Pulse line in it; marks the item pulse-less when the list is not there. */
async function withPulse(store: SiteStore, item: QpItem, isNew: boolean): Promise<string | null> {
  const p = pulseFor(item.type, item.n, item.title);
  const current = await store.get(p.file);
  const next = current ? applyPulse(current.toString('utf8'), p, isNew) : null;
  item.pulse = next === null ? null : p;
  return next;
}

async function backup(item: QpItem, html: string, body: string): Promise<void> {
  await query(`insert into quick_publications (id, type, record, html) values ($1, $2, $3, $4)
    on conflict (id) do update set record = excluded.record, html = excluded.html, updated_at = now()`,
  [item.id, item.type, JSON.stringify({ ...item, body }), html]);
}

export function publish(input: QpInput): Promise<{ item: QpItem; url: string }> {
  const v = validate(input);
  const rendered = renderBody(v.body);
  if (rendered.firstBlock !== 'p') throw new QpError('first_block_not_paragraph');
  return serial(async () => {
    await requireEnabled();
    const store = requireStore();
    const template = await readText(store, TEMPLATE_KEY, 'template_missing');
    let brainText = await readText(store, BRAIN_KEY, 'brain_missing');
    const brain = JSON.parse(brainText) as Record<string, unknown>[];
    const rawLedger = await store.get(LEDGER_KEY);
    const ledger = parseLedger(rawLedger);
    if (v.ref) {
      const again = ledger.items.find(x => x.client_ref === v.ref)
        ?? (await one<{ record: QpItem }>(`select record from quick_publications where record->>'client_ref' = $1`, [v.ref]))?.record;
      if (again) {
        // The first try may have stopped halfway (lost response, failed write — even the
        // very first ledger write): finish it from the backup before saying «منتشر شد».
        await restoreNow(again.id);
        return { item: again, url: IR_ORIGIN + again.path };
      }
    }
    // A missing ledger with backups in the API means a wipe: restore first, or a new
    // ledger holding only this page would let the guard pass over the others.
    if (!rawLedger && (await one('select 1 from quick_publications limit 1'))) throw new QpError('ledger_missing', 409);
    await ensureMedia(store, rendered.media);
    const t = QP_TYPES[v.type];
    // The API's own backups count too: an item a deploy wiped from the bucket (page, brain
    // entry and ledger line) still owns its number, or a new page would take its id and
    // overwrite the only copy of it.
    const backedUp = (await query<{ n: number | null }>(`select (record->>'n')::int as n from quick_publications where type = $1`, [v.type])).rows;
    let n = Math.max(0, ...brain.filter(e => e.type === v.type).map(e => numberFrom(e[t.urlKey] ?? e.url ?? e.page_url, v.type)),
      ...ledger.items.filter(x => x.type === v.type).map(x => x.n), ...backedUp.map(r => r.n ?? 0)) + 1;
    // A page already at that address means the bucket and its brain disagree;
    // never overwrite someone else's page — take the next free number.
    for (let tries = 0; await store.get(`${t.folder}/${t.stem}${n}.html`); tries++) {
      if (tries >= 5) throw new QpError('no_free_address', 409);
      n++;
    }
    const path = `/${t.folder}/${t.stem}${n}.html`;
    const now = new Date().toISOString();
    const entry = brainEntry(v.type, n, path, v.title, v.caption);
    const item: QpItem = { id: entry.id as string, type: v.type, n, path, title: v.title, caption: v.caption, date: tehranDate(),
      media: rendered.media, brain_entry: entry, created_at: now, updated_at: now, state: 'live', imported_at: null, completed_at: null,
      ...(v.ref ? { client_ref: v.ref } : {}), ...(v.paper ? { paper: v.paper } : {}) };
    if (brain.some(e => e.id === item.id && e.type === item.type)) throw new QpError('id_taken', 409);
    const html = renderPage(template, { ...item, body: rendered.html });
    brainText = appendBrainEntry(brainText, entry);
    const landingText = await withLanding(store, item);
    const pulseText = await withPulse(store, item, true);
    ledger.items.push(item);
    await backup(item, html, v.body);
    await writeLive(store, item, html, brainText, ledger, landingText, pulseText);
    return { item, url: IR_ORIGIN + path };
  });
}

export function edit(id: string, input: QpInput): Promise<{ item: QpItem; url: string }> {
  const v = validate(input);
  const rendered = renderBody(v.body);
  if (rendered.firstBlock !== 'p') throw new QpError('first_block_not_paragraph');
  return serial(async () => {
    await requireEnabled();
    const store = requireStore();
    const template = await readText(store, TEMPLATE_KEY, 'template_missing');
    let brainText = await readText(store, BRAIN_KEY, 'brain_missing');
    const ledger = parseLedger(await store.get(LEDGER_KEY));
    const at = ledger.items.findIndex(x => x.id === id);
    if (at < 0) throw new QpError('not_found', 404);
    const old = ledger.items[at];
    if (old.state !== 'live') throw new QpError('already_imported', 409);
    if (old.type !== v.type) throw new QpError('type_locked');
    await ensureMedia(store, rendered.media);
    const entry = brainEntry(old.type, old.n, old.path, v.title, v.caption);
    const swapped = upsertBrainEntry(brainText, entry);
    if (swapped === null) throw new QpError('brain_entry_moved', 409);
    brainText = swapped;
    const item: QpItem = { ...old, title: v.title, caption: v.caption, media: rendered.media, brain_entry: entry,
      modified: tehranDate(), updated_at: new Date().toISOString() };
    const html = renderPage(template, { ...item, body: rendered.html });
    const landingText = await withLanding(store, item);
    const pulseText = await withPulse(store, item, false);
    ledger.items[at] = item;
    await backup(item, html, v.body);
    await writeLive(store, item, html, brainText, ledger, landingText, pulseText);
    return { item, url: IR_ORIGIN + item.path };
  });
}

/** Put a backed-up record back on the bucket: page, images, brain entry, ledger line. Idempotent. */
export function restore(id: string): Promise<{ restored: string[] }> {
  return serial(() => restoreNow(id));
}

/** restore() without taking the writer lock — for callers already holding it. */
async function restoreNow(id: string): Promise<{ restored: string[] }> {
    const store = requireStore();
    const row = await one<{ record: QpItem; html: string }>('select record, html from quick_publications where id = $1', [id]);
    if (!row) throw new QpError('not_found', 404);
    const { body: _body, ...rest } = row.record as QpItem & { body?: string };
    // jsonb does not keep key order; the brain entry must keep the repo's (schema parity).
    const item: QpItem = { ...rest, brain_entry: brainEntry(rest.type, rest.n, rest.path, rest.title, rest.caption) };
    const restored: string[] = [];
    const listed = parseLedger(await store.get(LEDGER_KEY)).items.find(x => x.id === item.id);
    const onBucket = await store.get(item.path.slice(1));
    // Not in the ledger, yet a different page sits at the address: the ledger was wiped
    // after this item went into git, and the page there is git's (possibly completed).
    // Never put the minimal version back over it.
    if (!listed && onBucket && onBucket.toString('utf8') !== row.html) return { restored: ['git_owned'] };
    // While the item is still live, the backup is the founder's last word: a page left
    // behind by a half-failed edit is replaced too, not only a missing one. Once
    // imported, git owns the page and only a missing one is put back.
    if (!onBucket || ((!listed || listed.state === 'live') && onBucket.toString('utf8') !== row.html)) {
      await store.put(item.path.slice(1), Buffer.from(row.html), 'text/html; charset=utf-8'); restored.push('page');
    }
    for (const m of item.media) {
      if (await store.get(m)) continue;
      const media = await one<{ content_type: string; data: Buffer }>('select content_type, data from quick_publish_media where path = $1', [m]);
      if (media) { await store.put(m, media.data, media.content_type); restored.push(m); }
    }
    // Past import, git owns the section list, the Pulse, the brain entry and the ledger
    // line (the full workflow may have rewritten all of them): only a missing page or
    // image is put back, the minimal entry never replaces git's.
    if (listed && listed.state !== 'live') return { restored };
    if (item.landing) {
      const current = (await store.get(item.landing.file))?.toString('utf8');
      if (current !== undefined && !current.includes(`<li><a href="${item.landing.href}">`)) {
        const next = applyLanding(current, item.landing);
        if (next !== null) { await store.put(item.landing.file, Buffer.from(next), 'text/html; charset=utf-8'); restored.push('landing'); }
      }
    }
    if (item.pulse) {
      const current = (await store.get(item.pulse.file))?.toString('utf8');
      if (current !== undefined && !current.includes(`href="${item.pulse.href}"`)) {
        // Only the newest minimal publication goes back on top: an older one may have
        // legitimately rolled off the seven lines, and the order would be wrong anyway.
        const newest = await one<{ id: string }>('select id from quick_publications order by created_at desc limit 1');
        const next = newest?.id === item.id ? applyPulse(current, item.pulse, true) : null;
        if (next !== null) { await store.put(item.pulse.file, Buffer.from(next), 'text/html; charset=utf-8'); restored.push('pulse'); }
      }
    }
    const brainText = await readText(store, BRAIN_KEY, 'brain_missing');
    const nextBrain = upsertBrainEntry(brainText, item.brain_entry);
    if (nextBrain === null) throw new QpError('brain_entry_moved', 409);
    if (nextBrain !== brainText) {
      await store.put(BRAIN_KEY, Buffer.from(nextBrain), 'application/json; charset=utf-8'); restored.push('brain');
    }
    const ledger = parseLedger(await store.get(LEDGER_KEY));
    const at = ledger.items.findIndex(x => x.id === item.id);
    if (at < 0) {
      ledger.items.push(item);
      await saveLedger(store, ledger); restored.push('ledger');
    } else if (ledger.items[at].state === 'live' && ledger.items[at].updated_at !== item.updated_at) {
      // A failed edit left the ledger behind the backup; the backup is the founder's last word.
      ledger.items[at] = { ...item, workflow_requested_at: ledger.items[at].workflow_requested_at ?? null };
      await saveLedger(store, ledger); restored.push('ledger');
    }
    return { restored };
}

const IMAGE_TYPES: Record<string, string> = { 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif' };
export function imageExtension(buffer: Buffer, contentType: string): string | null {
  const ext = IMAGE_TYPES[contentType];
  if (!ext || buffer.length < 12 || buffer.length > MAX_QP_IMAGE_BYTES) return null;
  const sig = buffer.subarray(0, 12);
  const ok = ext === 'png' ? sig.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
    : ext === 'jpg' ? sig[0] === 0xff && sig[1] === 0xd8 && sig[2] === 0xff
    : ext === 'gif' ? sig.subarray(0, 4).toString('latin1') === 'GIF8'
    : sig.subarray(0, 4).toString('latin1') === 'RIFF' && sig.subarray(8, 12).toString('latin1') === 'WEBP';
  return ok ? ext : null;
}

export async function uploadImage(buffer: Buffer, contentType: string): Promise<string> {
  const ext = imageExtension(buffer, contentType);
  if (!ext) throw new QpError('invalid_image');
  await requireEnabled();
  const store = requireStore();
  const key = `${MEDIA_PREFIX}${tehranDate().replace(/-/g, '')}-${randomUUID().slice(0, 8)}.${ext}`;
  await query('insert into quick_publish_media (path, content_type, data) values ($1, $2, $3)', [key, contentType, buffer]);
  await store.put(key, buffer, contentType);
  return '/' + key;
}

/** Every image the body names is on the bucket — put back from the backup if a deploy removed it. */
async function ensureMedia(store: SiteStore, media: string[]): Promise<void> {
  for (const m of media) {
    if (await store.get(m)) continue;
    const saved = await one<{ content_type: string; data: Buffer }>('select content_type, data from quick_publish_media where path = $1', [m]);
    if (!saved) throw new QpError('image_not_uploaded');
    await store.put(m, saved.data, saved.content_type);
  }
}

/**
 * The founder's pick, after the link returns: which minimal publications go
 * through the full workflow. Writes only the flag; content and updated_at stay,
 * so an already-imported page is not re-imported, but the deploy guard still
 * holds until git has the flag too (tools/quick_publish.py import carries it).
 */
export function requestWorkflow(ids: string[], requested: boolean): Promise<{ changed: string[] }> {
  return serial(async () => {
    const store = requireStore();
    const ledger = parseLedger(await store.get(LEDGER_KEY));
    const byId = new Map(ledger.items.map(x => [x.id, x]));
    for (const id of ids) {
      const it = byId.get(id);
      if (!it) throw new QpError('not_found', 404);
      if (it.state === 'completed') throw new QpError('already_completed', 409);
    }
    const changed: string[] = [], now = new Date().toISOString();
    for (const id of ids) {
      const it = byId.get(id)!;
      if (!!it.workflow_requested_at === requested) continue;
      it.workflow_requested_at = requested ? now : null;
      changed.push(id);
    }
    if (changed.length) {
      // The API's copy first: it is what status() heals the bucket ledger back to.
      await query(`update quick_publications set record = jsonb_set(record, '{workflow_requested_at}', coalesce(to_jsonb($2::text), 'null'::jsonb)), updated_at = now()
        where id = any($1)`, [changed, requested ? now : null]);
      await saveLedger(store, ledger);
    }
    return { changed };
  });
}

export async function status(): Promise<{ enabled: boolean; configured: boolean; template: boolean; items: QpItem[]; error?: string }> {
  const enabled = await isEnabled();
  const store = siteStore();
  if (!store) return { enabled, configured: false, template: false, items: [] };
  try {
    const [template, raw] = await Promise.all([store.get(TEMPLATE_KEY), store.get(LEDGER_KEY)]);
    let ledger = parseLedger(raw);
    const backups = async () => (await query<{ record: QpItem }>('select record from quick_publications order by created_at')).rows.map(r => r.record);
    let rows = await backups();
    // A deploy that overwrote the bucket ledger mid-sync can drop a pick: the API's
    // copy is the founder's last word, so put it back (the guard then holds until git has it).
    const healPicks = (l: Ledger, from: QpItem[]): boolean => {
      const byId = new Map(l.items.map(x => [x.id, x]));
      let changed = false;
      for (const r of from) {
        const it = byId.get(r.id);
        if (it && it.state !== 'completed' && (it.workflow_requested_at ?? null) !== (r.workflow_requested_at ?? null)) {
          it.workflow_requested_at = r.workflow_requested_at ?? null; changed = true;
        }
      }
      return changed;
    };
    if (raw && (healPicks(ledger, rows) || (ledger.panel_enabled ?? false) !== enabled)) {
      // Under the writer lock and on a fresh read: the copy read above may be older than a
      // publish that ran meanwhile, and writing it back would drop that publish's line.
      await serial(async () => {
        const fresh = await store.get(LEDGER_KEY);
        if (!fresh) return;
        ledger = parseLedger(fresh);
        rows = await backups();
        healPicks(ledger, rows);
        await saveLedger(store, ledger);
      });
    }
    const byId = new Map(ledger.items.map(x => [x.id, x]));
    const missing = rows.filter(r => !byId.has(r.id)).map(({ body: _b, ...r }: QpItem & { body?: string }) => ({ ...r, missing: true }));
    return { enabled, configured: true, template: !!template, items: [...ledger.items, ...missing] };
  } catch (err) {
    return { enabled, configured: true, template: false, items: [], error: (err as Error).message };
  }
}

/** The body as it was typed, for editing; the backup keeps it alongside the page. */
export async function source(id: string): Promise<{ item: QpItem; body: string } | null> {
  const row = await one<{ record: QpItem & { body?: string } }>('select record from quick_publications where id = $1', [id]);
  return row ? { item: row.record, body: row.record.body ?? '' } : null;
}
