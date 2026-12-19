// Drives the «قرعه‌کشی بین گواهی‌گرفته‌ها» block the panel ACTUALLY ships — markup and
// inline script pulled out of GET /admin and run in a real DOM (the pattern of
// admin-challenge-paste.dom.test.ts). What is pinned here is the draw: it picks
// exactly as many as asked, never twice, only from the ticked rows, and each
// certificate is one chance (founder, 1405/09/28): a row weighs its count.
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { JSDOM } from 'jsdom';
import { webcrypto } from 'node:crypto';
import { makeApp, resetDb } from './helpers.js';
import { pool } from '../src/db.js';
import { config } from '../src/config.js';

let app: FastifyInstance;
let markup = '';
let script = '';
let body = '';

const basic = 'Basic ' + Buffer.from(`${config.admin.user}:${config.admin.password}`).toString('base64');

beforeAll(async () => {
  await resetDb();
  app = await makeApp();
  const page = await app.inject({ method: 'GET', url: '/admin', headers: { authorization: basic } });
  expect(page.statusCode).toBe(200);
  body = page.body;
  const start = page.body.indexOf('<form class="bc" id="cdForm"');
  expect(start).toBeGreaterThan(-1);
  const open = page.body.indexOf('<script>', start);
  const close = page.body.indexOf('</script>', open);
  markup = page.body.slice(start, open);
  script = page.body.slice(open + '<script>'.length, close);
});

afterAll(async () => { await app?.close(); await pool.end(); });

const PEOPLE = ['الف', 'ب', 'پ', 'ت', 'ث', 'ج'].map((n, i) => ({
  user_id: 'u' + i, display_name: n, phone: '0915000000' + i, holder_name: 'نام ' + i,
  certificates: 1, pathway_titles: ['مسیر'], last_issued_at: '2026-11-17T10:00:00.000Z',
}));

async function mount(rows: typeof PEOPLE = PEOPLE): Promise<Window & typeof globalThis> {
  const dom = new JSDOM('<!doctype html><body>' + markup + '</body>', { runScripts: 'outside-only' });
  const win = dom.window as unknown as Window & typeof globalThis;
  const w = win as unknown as Record<string, unknown>;
  w.fetch = () => Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ ok: true, total: rows.length, rows }),
  });
  Object.defineProperty(win, 'crypto', { value: webcrypto, configurable: true });
  // The spin is cosmetic; run its timers at once so the test waits on nothing.
  w.setTimeout = (fn: () => void) => { setImmediate(fn); return 0; };
  dom.window.eval(script);
  (win.document.getElementById('cdGo') as HTMLButtonElement).click();
  await until(() => win.document.querySelectorAll('#cdOut tbody tr').length === rows.length);
  return win;
}

async function until(cond: () => boolean): Promise<void> {
  for (let i = 0; i < 400 && !cond(); i += 1) await new Promise((r) => setImmediate(r));
  expect(cond()).toBe(true);
}

async function draw(win: Window, k: string): Promise<string[]> {
  (win.document.getElementById('cdK') as HTMLInputElement).value = k;
  const btn = win.document.getElementById('cdDrawGo') as HTMLButtonElement;
  btn.click();
  await until(() => !btn.disabled);
  return Array.from(win.document.querySelectorAll('#cdWin li')).map((li) => li.textContent ?? '');
}

describe('the certificate draw the panel ships', () => {
  it('shows the draw only once there is a list, and counts the pool', async () => {
    const win = await mount();
    expect((win.document.getElementById('cdDraw') as HTMLElement).hidden).toBe(false);
    expect(win.document.getElementById('cdPool')!.textContent).toContain('۶');
  });

  it('picks exactly the number asked for, each person once', async () => {
    const win = await mount();
    const won = await draw(win, '۳');
    expect(won).toHaveLength(3);
    expect(new Set(won).size).toBe(3);
    const marked = Array.from(win.document.querySelectorAll('#cdOut tbody tr'))
      .filter((tr) => (tr as HTMLElement).style.background !== '');
    expect(marked).toHaveLength(3);
  });

  it('never picks an unticked row', async () => {
    const win = await mount();
    const boxes = Array.from(win.document.querySelectorAll('#cdOut .cdIn')) as HTMLInputElement[];
    boxes.slice(0, 4).forEach((b) => { b.checked = false; b.dispatchEvent(new win.Event('change', { bubbles: true })); });
    expect(win.document.getElementById('cdPool')!.textContent).toContain('۲');
    for (let i = 0; i < 5; i += 1) {
      const won = await draw(win, '2');
      expect(won).toHaveLength(2);
      expect(won.every((t) => t.startsWith('ث') || t.startsWith('ج'))).toBe(true);
    }
  });

  it('refuses more winners than people, and a count that is not a number', async () => {
    const win = await mount();
    expect(await draw(win, '7')).toHaveLength(0);
    expect(win.document.getElementById('cdSpin')!.textContent).toContain('۶');
    expect(await draw(win, 'x')).toHaveLength(0);
    expect(await draw(win, '6')).toHaveLength(6);
  });

  it('gives each winner a «پیام بده» button carrying who to message', async () => {
    const win = await mount();
    await draw(win, '2');
    const buttons = Array.from(win.document.querySelectorAll('#cdWin .cdMsg')) as HTMLButtonElement[];
    expect(buttons).toHaveLength(2);
    const phones = PEOPLE.map((p) => p.phone);
    for (const b of buttons) expect(phones).toContain(b.getAttribute('data-user'));
  });

  it('gives one chance per certificate, and still one win per person', async () => {
    const rows = [
      { ...PEOPLE[0], certificates: 9 },
      { ...PEOPLE[1], certificates: 1 },
    ];
    const win = await mount(rows);
    expect(win.document.getElementById('cdPool')!.textContent).toContain('۱۰ شانس');
    let heavy = 0;
    const N = 400;
    for (let i = 0; i < N; i += 1) {
      const won = await draw(win, '1');
      expect(won).toHaveLength(1);
      if (won[0].startsWith(PEOPLE[0].display_name)) heavy += 1;
    }
    // Expected 360 of 400 (sd 6); uniform-per-person would give about 200.
    expect(heavy).toBeGreaterThan(320);
    expect(heavy).toBeLessThan(N);
    const both = await draw(win, '2');
    expect(new Set(both).size).toBe(2);
    expect(await draw(win, '3')).toHaveLength(0);
  });

  it('reaches everybody over many draws', async () => {
    const win = await mount();
    const seen = new Set<string>();
    for (let i = 0; i < 60; i += 1) (await draw(win, '1')).forEach((t) => seen.add(t));
    expect(seen.size).toBe(PEOPLE.length);
  });
});


describe('ids of the certificate draw are its own', () => {
  it('appear exactly once on the whole page', () => {
    const heading = 'قرعه‌کشی بین گواهی‌گرفته‌ها</h3>';
    const from = body.indexOf(heading);
    expect(from).toBeGreaterThan(-1);
    const block = body.slice(from, body.indexOf('<h3', from + heading.length));
    const ids = Array.from(block.matchAll(/ id="([^"]+)"/g)).map((m) => m[1]);
    expect(ids.length).toBeGreaterThanOrEqual(3);
    for (const id of ids) expect(body.split(` id="${id}"`).length - 1, id).toBe(1);
  });
});
