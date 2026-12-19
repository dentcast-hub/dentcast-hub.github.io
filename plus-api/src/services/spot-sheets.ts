import { query } from '../db.js';
import { validSpotLink } from './spot-controls.js';
import { dayToJalali, faDigits, parseJalali } from './jalali.js';

/**
 * Bottom sheets («برگه‌های پایین صفحه»): cards that slide up from the bottom of
 * the page, drawn by spot.js (`dc-sheet`). Every sheet has the same feature
 * set; what differs is its content and its rules. The list is ORDERED: at most
 * one sheet opens per page, and it is the first one whose rules all pass.
 *
 * Stored shape (also the shape of `sheets` in spot/spot-config.json):
 *   id         slug, stable — the localStorage key and the stats key
 *   name       the founder's label in the panel (never shown on the site)
 *   enabled    on/off
 *   badge, title, text, cta, url, image   what the sheet shows
 *   start, end Gregorian 'YYYY-MM-DD' Tehran days, inclusive, or null (open)
 *   delay_s    seconds after the page opens
 *   scroll_pct 0 = no scroll needed; otherwise also wait until the reader has
 *              scrolled this far down the page
 *   max_views  how many times one device sees it
 *   gap_days   at least this many days between two showings on one device
 *   audience   any of anon / plus / premium
 *   exclude    path prefixes it never opens on
 */
export const SHEET_AUDIENCES = ['anon', 'plus', 'premium'] as const;
export type SheetAudience = typeof SHEET_AUDIENCES[number];
export const MAX_SHEETS = 20;

export interface SpotSheet {
  id: string; name: string; enabled: boolean;
  badge: string; title: string; text: string; cta: string; url: string; image: string | null;
  start: string | null; end: string | null;
  delay_s: number; scroll_pct: number; max_views: number; gap_days: number;
  audience: SheetAudience[]; exclude: string[];
}

const ID_RE = /^[a-z0-9][a-z0-9-]{0,47}$/;
const IMAGE_RE = /^\/spot\/img\/[a-z0-9][a-z0-9._-]*\.(webp|png|jpe?g|gif)$/i;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

function intIn(value: unknown, min: number, max: number): number | null {
  const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  return typeof n === 'number' && Number.isInteger(n) && n >= min && n <= max ? n : null;
}

/** A Gregorian day as is, or a founder-typed Jalali date; '' / null = open. */
function dayOf(value: unknown): string | null | undefined {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value !== 'string') return undefined;
  const v = value.trim();
  if (DAY_RE.test(v)) return Number.isNaN(Date.parse(v + 'T00:00:00Z')) ? undefined : v;
  return parseJalali(v) ?? undefined;
}

export function parseSheet(raw: unknown): SpotSheet | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const b = raw as Record<string, unknown>;
  if (typeof b.id !== 'string' || !ID_RE.test(b.id) || typeof b.enabled !== 'boolean') return null;
  const sheet = { id: b.id, enabled: b.enabled } as SpotSheet;
  for (const [key, max] of Object.entries({ name: 100, badge: 100, title: 300, text: 2000, cta: 100, url: 2000 })) {
    const v = b[key] ?? '';
    if (typeof v !== 'string' || v.length > max) return null;
    (sheet as unknown as Record<string, unknown>)[key] = v.trim();
  }
  if (!validSpotLink(sheet.url)) return null;
  if (sheet.url && !sheet.url.startsWith('/')) sheet.url = new URL(sheet.url).href;
  sheet.image = null;
  if (b.image !== null && b.image !== undefined && b.image !== '') {
    if (typeof b.image !== 'string' || !IMAGE_RE.test(b.image)) return null;
    sheet.image = b.image;
  }
  const start = dayOf(b.start), end = dayOf(b.end);
  if (start === undefined || end === undefined || (start && end && start > end)) return null;
  sheet.start = start; sheet.end = end;
  const delay = intIn(b.delay_s ?? 10, 0, 600), scroll = intIn(b.scroll_pct ?? 0, 0, 90);
  const views = intIn(b.max_views ?? 1, 1, 100), gap = intIn(b.gap_days ?? 0, 0, 365);
  if (delay === null || scroll === null || views === null || gap === null) return null;
  sheet.delay_s = delay; sheet.scroll_pct = scroll; sheet.max_views = views; sheet.gap_days = gap;
  const audience = b.audience ?? ['anon', 'plus'];
  if (!Array.isArray(audience) || !audience.length
    || audience.some(a => !(SHEET_AUDIENCES as readonly unknown[]).includes(a))) return null;
  sheet.audience = SHEET_AUDIENCES.filter(a => audience.includes(a));
  const exclude = b.exclude ?? [];
  if (!Array.isArray(exclude) || exclude.length > 30
    || exclude.some(p => typeof p !== 'string' || !/^\/[^\s\\]{0,199}$/.test(p.trim()))) return null;
  sheet.exclude = [...new Set((exclude as string[]).map(p => p.trim()))];
  // An enabled sheet has to show something and lead somewhere or say something.
  if (sheet.enabled && !(sheet.title || sheet.text)) return null;
  if (sheet.cta && !sheet.url) return null;
  return sheet;
}

export function parseSheets(body: unknown): SpotSheet[] | null {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const list = (body as Record<string, unknown>).sheets;
  if (!Array.isArray(list) || list.length > MAX_SHEETS) return null;
  const out: SpotSheet[] = [];
  for (const raw of list) {
    const sheet = parseSheet(raw);
    if (!sheet || out.some(s => s.id === sheet.id)) return null;
    out.push(sheet);
  }
  return out;
}

/** «۱۴۰۵/۱۱/۳۰» for the panel's date fields. */
export function sheetDayFa(day: string | null): string {
  if (!day) return '';
  const { jy, jm, jd } = dayToJalali(day);
  return faDigits(`${jy}/${String(jm).padStart(2, '0')}/${String(jd).padStart(2, '0')}`);
}

export async function spotSheets(): Promise<SpotSheet[] | null> {
  const r = await query<{ sheets: SpotSheet[] }>('select sheets from spot_sheet_controls where id = true and not use_default');
  return r.rows[0]?.sheets ?? null;
}

export async function saveSpotSheets(sheets: SpotSheet[]) {
  await query(`insert into spot_sheet_controls (id, sheets, use_default) values (true, $1::jsonb, false)
    on conflict (id) do update set sheets = excluded.sheets, use_default = false, updated_at = now()`,
  [JSON.stringify(sheets)]);
}

export async function resetSpotSheets() {
  await query('update spot_sheet_controls set use_default = true, updated_at = now() where id = true');
}

/** All-time views and clicks per sheet id (spot_stats, slot `sheet`). */
export async function spotSheetStats(): Promise<Record<string, { views: number; clicks: number }>> {
  const r = await query<{ creative: string; kind: string; n: string }>(
    `select creative, kind, sum(count)::text as n from spot_stats
      where slot = 'sheet' and kind in ('impression', 'click') group by creative, kind`,
  );
  const out: Record<string, { views: number; clicks: number }> = {};
  for (const row of r.rows) {
    const s = out[row.creative] ??= { views: 0, clicks: 0 };
    if (row.kind === 'impression') s.views = Number(row.n); else s.clicks = Number(row.n);
  }
  return out;
}
