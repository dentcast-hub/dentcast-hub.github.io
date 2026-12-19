import { readFile } from 'node:fs/promises';
import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { makeApp, resetDb } from './helpers.js';
import { pool } from '../src/db.js';
import { config } from '../src/config.js';
import { parseSheet, parseSheets, sheetDayFa } from '../src/services/spot-sheets.js';

let app: FastifyInstance;
const headers = { authorization: 'Basic ' + Buffer.from(`${config.admin.user}:${config.admin.password}`).toString('base64') };
const base = {
  id: 'cert-prize', name: 'کمپین', enabled: true, badge: 'b', title: 'تیتر', text: 'متن', cta: 'شروع',
  url: '/plus/pathway.html?id=x', image: '/spot/img/cert-shahnameh.webp', start: '۱۴۰۵/۰۹/۲۹', end: '1405/11/30',
  delay_s: 10, scroll_pct: 0, max_views: 2, gap_days: 3, audience: ['premium', 'anon'], exclude: ['/plus/pricing.html'],
};

beforeEach(async () => {
  await resetDb();
  await pool.query('truncate spot_sheet_controls, spot_stats');
  vi.unstubAllGlobals();
  if (!app) app = await makeApp();
});
afterAll(async () => { vi.unstubAllGlobals(); await app?.close(); await pool.end(); });

describe('sheet parser', () => {
  it('turns founder-typed Jalali dates into Tehran Gregorian days and back', () => {
    const s = parseSheet(base)!;
    expect(s.start).toBe('2026-12-20');
    expect(s.end).toBe('2027-02-19');
    expect(sheetDayFa(s.end)).toBe('۱۴۰۵/۱۱/۳۰');
    expect(s.audience).toEqual(['anon', 'premium']);
  });

  it('refuses what the site could not run', () => {
    for (const bad of [
      { id: 'Bad Id' }, { url: 'javascript:alert(1)' }, { image: 'https://x.test/a.png' },
      { start: '1405/12/01', end: '1405/11/30' }, { start: '1405/13/01' }, { max_views: 0 },
      { delay_s: 9999 }, { audience: [] }, { audience: ['vip'] }, { exclude: ['no-slash'] },
      { enabled: true, title: '', text: '' }, { url: '' },
    ]) expect(parseSheet({ ...base, ...bad }), JSON.stringify(bad)).toBeNull();
    expect(parseSheets({ sheets: [base, base] }), 'duplicate id').toBeNull();
    expect(parseSheets({ sheets: Array.from({ length: 21 }, (_, i) => ({ ...base, id: 's' + i })) })).toBeNull();
  });

  it('accepts every sheet the published spot-config.json carries', async () => {
    const cfg = JSON.parse(await readFile(new URL('../../spot/spot-config.json', import.meta.url), 'utf8')) as { sheets?: unknown[] };
    expect(Array.isArray(cfg.sheets)).toBe(true);
    expect(parseSheets({ sheets: cfg.sheets })).not.toBeNull();
  });
});

describe('sheet routes', () => {
  it('requires admin credentials', async () => {
    for (const request of [
      { method: 'GET' as const, url: '/admin/spot/sheets' },
      { method: 'PUT' as const, url: '/admin/spot/sheets', payload: '{}' },
      { method: 'POST' as const, url: '/admin/spot/sheets/reset' },
    ]) expect((await app.inject(request)).statusCode).toBe(401);
  });

  it('saves an ordered list, serves it publicly, and reset resumes the published one', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 503 })));
    expect((await app.inject({ url: '/spot/config' })).json().sheets).toBeUndefined();
    const two = { sheets: [base, { ...base, id: 'second', enabled: false }] };
    expect((await app.inject({ method: 'PUT', url: '/admin/spot/sheets', headers, payload: two })).statusCode).toBe(200);
    const pub = (await app.inject({ url: '/spot/config' })).json();
    expect(pub.sheets.map((s: { id: string }) => s.id)).toEqual(['cert-prize', 'second']);
    expect(pub.sheets[0].end).toBe('2027-02-19');
    const admin = (await app.inject({ url: '/admin/spot/sheets', headers })).json();
    expect(admin.sheets[0].end_fa).toBe('۱۴۰۵/۱۱/۳۰');
    expect((await app.inject({ method: 'PUT', url: '/admin/spot/sheets', headers, payload: { sheets: [{ ...base, id: '!' }] } })).statusCode).toBe(400);
    expect((await app.inject({ method: 'POST', url: '/admin/spot/sheets/reset', headers })).statusCode).toBe(200);
    expect((await app.inject({ url: '/spot/config' })).json().sheets).toBeUndefined();
    expect((await app.inject({ url: '/admin/spot/sheets', headers })).json().sheets).toBeNull();
  });

  it('counts sheet views and clicks under the `sheet` slot and reports them per sheet', async () => {
    for (const [event, n] of [['spot_impression', 3], ['spot_click', 1]] as const) {
      for (let i = 0; i < n; i++) {
        const res = await app.inject({ method: 'POST', url: '/anon/event', payload: { event, content_id: 'sheet:cert-prize' } });
        expect(res.statusCode).toBe(204);
      }
    }
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 503 })));
    const body = (await app.inject({ url: '/admin/spot/sheets', headers })).json();
    expect(body.stats['cert-prize']).toEqual({ views: 3, clicks: 1 });
    expect(body.published).toBeNull();
  });
});
