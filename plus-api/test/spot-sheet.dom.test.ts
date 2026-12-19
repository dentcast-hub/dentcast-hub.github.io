// @vitest-environment jsdom
//
// Bottom sheets («برگه‌های پایین صفحه»), driving the REAL shipped /spot/spot.js:
// the delay, the per-device count and gap, dates, audience (premium included,
// unlike ads), excluded pages, the panel list replacing the published one,
// a click ending the sheet for the device, and the hand-called door.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const me: { user: any; status: string } = { user: null, status: 'anon' };
vi.mock('/plus/js/api.js', () => ({
  currentUser: () => Promise.resolve(me.user),
  meStatus: () => me.status,
  apiBase: () => Promise.resolve('https://api.test'),
}));

const SHEET = {
  id: 'cert-prize', name: 'کمپین', enabled: true, badge: 'b', title: 'گواهی بگیر', text: 'متن',
  cta: 'شروع', url: '/plus/pathway.html?id=x', image: null, start: null, end: null,
  delay_s: 10, scroll_pct: 0, max_views: 2, gap_days: 3,
  audience: ['anon', 'plus', 'premium'], exclude: ['/plus/pricing.html'],
};
let config: any;
let saved: any;
let posts: any[] = [];

function stubFetch() {
  globalThis.fetch = vi.fn(async (input: any, init: any) => {
    const url = String(input);
    if (url.includes('spot-config.json')) return { ok: true, json: async () => structuredClone(config) } as any;
    if (url.endsWith('/spot/config')) return { ok: true, json: async () => structuredClone(saved) } as any;
    if (init && init.body) posts.push(JSON.parse(init.body));
    return { ok: true, status: 204 } as any;
  }) as any;
}

async function boot(path = '/insight/x.html') {
  window.history.replaceState(null, '', path);
  document.body.innerHTML = '<main><p>x</p></main>';
  vi.resetModules();
  await import('/spot/spot.js');
  await vi.advanceTimersByTimeAsync(0);
}
const sheet = () => document.querySelector('.dc-sheet');
const views = () => posts.filter((b) => (b.event || b.action) === 'spot_impression' && b.content_id === 'sheet:cert-prize').length;
const clicks = () => posts.filter((b) => (b.event || b.action) === 'spot_click' && b.content_id === 'sheet:cert-prize').length;

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-12-19T09:00:00Z'));
  // Ads master switch OFF: sheets must not depend on it.
  config = { enabled: false, slots: {}, creatives: {}, sheets: [structuredClone(SHEET)] };
  saved = { slots: {} };
  posts = [];
  localStorage.clear(); sessionStorage.clear();
  me.user = null; me.status = 'anon';
  stubFetch();
});
afterEach(() => {
  document.querySelectorAll('.dc-sheet, .dc-sheet-scrim').forEach((n) => n.remove());
  vi.clearAllTimers();
  vi.useRealTimers();
});

describe('bottom sheet', () => {
  it('opens after its delay, not before, and counts one view', async () => {
    await boot();
    await vi.advanceTimersByTimeAsync(9_000);
    expect(sheet()).toBeNull();
    await vi.advanceTimersByTimeAsync(1_500);
    expect(sheet()).not.toBeNull();
    expect(sheet()!.textContent).toContain('گواهی بگیر');
    await vi.waitFor(() => expect(views()).toBe(1));
  });

  it('respects max_views and the gap between showings on one device', async () => {
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet()).not.toBeNull();
    (document.querySelector('.dc-sheet-later') as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(1_000);
    expect(sheet()).toBeNull();

    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet(), 'inside the 3-day gap').toBeNull();

    vi.setSystemTime(new Date('2026-12-23T09:00:00Z'));
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet(), 'second showing after the gap').not.toBeNull();
    (document.querySelector('.dc-sheet-x') as HTMLElement).click();

    vi.setSystemTime(new Date('2026-12-30T09:00:00Z'));
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet(), 'max_views = 2 is used up').toBeNull();
  });

  it('a click on its button ends it for the device', async () => {
    config.sheets[0].max_views = 5; config.sheets[0].gap_days = 0;
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    const a = document.querySelector('.dc-sheet-cta') as HTMLAnchorElement;
    a.addEventListener('click', (e) => e.preventDefault());
    a.click();
    await vi.waitFor(() => expect(clicks()).toBe(1));
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet()).toBeNull();
  });

  it('stays shut outside its dates', async () => {
    config.sheets[0].start = '2026-12-20';
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet(), 'before start').toBeNull();
    config.sheets[0].start = null; config.sheets[0].end = '2026-12-18';
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet(), 'after end').toBeNull();
  });

  it('follows its own audience: premium sees it when listed, not otherwise', async () => {
    me.user = { tier: 'premium' }; me.status = 'user';
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet()).not.toBeNull();
    (document.querySelector('.dc-sheet-x') as HTMLElement).click();
    localStorage.clear();
    config.sheets[0].audience = ['anon', 'plus'];
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet()).toBeNull();
  });

  it('never opens on an excluded page', async () => {
    await boot('/plus/pricing.html'); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet()).toBeNull();
  });

  it('waits for the scroll when scroll_pct is set', async () => {
    config.sheets[0].scroll_pct = 40;
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 3000, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: 1000, configurable: true });
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(sheet()).toBeNull();
    Object.defineProperty(window, 'scrollY', { value: 900, configurable: true });
    window.dispatchEvent(new Event('scroll'));
    expect(sheet()).not.toBeNull();
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });

  it('a list saved in the panel replaces the published one', async () => {
    saved = { slots: {}, sheets: [{ ...SHEET, id: 'other', title: 'از پنل', delay_s: 2 }] };
    await boot(); await vi.advanceTimersByTimeAsync(3_000);
    expect(sheet()!.textContent).toContain('از پنل');
    expect(sheet()!.getAttribute('data-dc-sheet-id')).toBe('other');
  });

  it('opens at most one sheet: the first whose rules pass', async () => {
    config.sheets = [
      { ...SHEET, id: 'first', title: 'اول', audience: ['plus'] },
      { ...SHEET, id: 'second', title: 'دوم' },
      { ...SHEET, id: 'third', title: 'سوم', delay_s: 1 },
    ];
    await boot(); await vi.advanceTimersByTimeAsync(11_000);
    expect(document.querySelectorAll('.dc-sheet')).toHaveLength(1);
    expect(sheet()!.getAttribute('data-dc-sheet-id')).toBe('second');
  });

  it('opens by hand through DcSheet.show and data-dc-sheet, past delay and count', async () => {
    config.sheets[0].delay_s = 600;
    localStorage.setItem('dcSheet.cert-prize', JSON.stringify({ n: 9, last: Date.now() }));
    await boot();
    await vi.advanceTimersByTimeAsync(10);
    expect((window as any).DcSheet.show('cert-prize')).toBe(true);
    expect(sheet()).not.toBeNull();
    (window as any).DcSheet.close();
    await vi.advanceTimersByTimeAsync(1_000);
    const btn = document.createElement('button');
    btn.setAttribute('data-dc-sheet', 'cert-prize');
    document.body.appendChild(btn);
    btn.click();
    expect(sheet()).not.toBeNull();
    expect((window as any).DcSheet.show('missing')).toBe(false);
  });
});
