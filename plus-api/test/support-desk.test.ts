import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildServer } from '../src/server.js';
import { chromium } from 'playwright';
import { config } from '../src/config.js';
import { resetRateLimits } from '../src/services/rate-limit.js';
import { getTicket, messagesOf, replyToWaitingTicket, ticketQueue } from '../src/services/support.js';

vi.mock('../src/services/support.js', async importOriginal => {
  const actual = await importOriginal<typeof import('../src/services/support.js')>();
  return { ...actual, ticketQueue: vi.fn(), getTicket: vi.fn(), messagesOf: vi.fn(), replyToWaitingTicket: vi.fn() };
});

const ROOT = '/support-desk';
const ORIGIN = 'https://api.dentcast.org';
const PASS = 'test-only-support-password-123456789';
const ID = '00000000-0000-4000-8000-000000000001';
const MID = '00000000-0000-4000-8000-000000000002';
const DATE = new Date('2026-01-01T10:00:00Z');
const t = { id: ID, user_id: 'private-user-id', reference: 'T-ABC-DEF', kind: 'support',
  subject: '<script>subject</script>', status: 'open' as const, closed_at: null,
  created_at: DATE, content_id: 'chairside/chairside-5', has_photo: false };
const m = { id: MID, ticket_id: ID, author: 'user' as const, body: '<img src=x onerror=alert(1)>سؤال قدیمی',
  created_at: DATE, is_public: false, made_public_at: null };
let app: Awaited<ReturnType<typeof buildServer>>;
let previous: string | undefined;
beforeEach(async () => {
  previous = process.env.SUPPORT_DESK_PASSWORD;
  process.env.SUPPORT_DESK_PASSWORD = PASS;
  resetRateLimits();
  vi.clearAllMocks();
  vi.mocked(getTicket).mockResolvedValue(t);
  vi.mocked(messagesOf).mockResolvedValue([m]);
  const summary = { ...t, phone: '09120000000', display_name: 'PRIVATE_NAME', tier: 'premium',
    kind_title_fa: 'پشتیبانی', message_count: 1, last_at: DATE, last_author: 'user' as const,
    last_excerpt: m.body, awaiting: 'founder' as const, has_public_message: false };
  vi.mocked(ticketQueue).mockResolvedValue({ waiting_tickets: [summary], answered: [], answered_total: 0,
    answered_offset: 0, answered_limit: 15, tickets: [summary] });
  vi.mocked(replyToWaitingTicket).mockResolvedValue({ ...m, author: 'founder', body: 'پاسخ تأییدشده' });
  app = await buildServer();
});
afterEach(async () => {
  if (previous === undefined) delete process.env.SUPPORT_DESK_PASSWORD;
  else process.env.SUPPORT_DESK_PASSWORD = previous;
  await app.close();
});

function post(url: string, values: Record<string, string>, cookie = '', origin = ORIGIN) {
  return app.inject({ method: 'POST', url, headers: { origin, cookie, 'content-type': 'application/x-www-form-urlencoded' },
    payload: new URLSearchParams(values).toString() });
}
async function signIn() {
  const r = await post(ROOT + '/login', { username: 'support', password: PASS });
  expect(r.statusCode).toBe(303);
  expect(r.headers.location).toBe(ROOT);
  const c = String(r.headers['set-cookie']);
  expect(c).toContain('HttpOnly');
  expect(c).toContain('SameSite=Strict');
  expect(c).toContain('Path=/support-desk');
  expect(c).not.toContain(PASS);
  return c.split(';')[0];
}
function get(url: string, cookie = '') { return app.inject({ method: 'GET', url, headers: { cookie } }); }
function csrf(body: string) { return /name="csrf" value="([^"]+)"/.exec(body)![1]; }

describe('separate support desk', () => {
  it('is disabled without a dedicated strong password, never accepts the admin password', async () => {
    delete process.env.SUPPORT_DESK_PASSWORD;
    expect((await get(ROOT)).statusCode).toBe(404);
    process.env.SUPPORT_DESK_PASSWORD = config.admin.password;
    expect((await get(ROOT)).statusCode).toBe(404);
    expect(ticketQueue).not.toHaveBeenCalled();
  });
  it('shows only login to guests; no admin or reader session grants desk access', async () => {
    const r = await get(ROOT);
    expect(r.statusCode).toBe(200);
    expect(r.body).toContain('autocomplete="current-password"');
    expect(r.headers['cache-control']).toBe('no-store');
    expect(r.headers['x-robots-tag']).toContain('noindex');
    expect(r.headers['referrer-policy']).toBe('same-origin');
    expect(r.headers['content-security-policy']).toContain("frame-ancestors 'none'");
    expect((await get(ROOT + '/tickets/' + ID, 'dcp_session=arbitrary')).statusCode).toBe(303);
    expect(ticketQueue).not.toHaveBeenCalled();
    expect((await post(ROOT + '/login', { username: 'support', password: 'bad' })).statusCode).toBe(401);
    expect((await post(ROOT + '/login', { username: 'support', password: PASS }, '', 'https://evil.example')).statusCode).toBe(403);
    expect((await post(ROOT + '/login', { username: 'support', password: PASS }, '', 'null')).statusCode).toBe(403);
  });
  it('returns waiting tickets and the actual article link, but not account PII or unsafe HTML', async () => {
    const c = await signIn();
    const r = await get(ROOT, c);
    expect(r.body).toContain('در انتظار پاسخ (1)');
    expect(r.body).toContain('زیر مطلب');
    expect(r.body).not.toContain('09120000000');
    expect(r.body).not.toContain('PRIVATE_NAME');
    expect(r.body).not.toContain('private-user-id');
    expect(r.body).not.toContain('<script>subject</script>');
    const detail = await get(ROOT + '/tickets/' + ID, c);
    expect(detail.body).toContain('https://dentcast.org/chairside/chairside-5.html');
    expect(detail.body).toContain('سؤال قدیمی');
    expect(detail.body).not.toContain('<img src=x');
    expect(detail.body).toContain('پاسخ خصوصی');
    expect((await get('/admin/kpis', c)).statusCode).toBe(401);
    expect((await get('/admin/support', c)).statusCode).toBe(401);
  });
  it('requires explicit POST, valid CSRF and same origin; never exposes publish or close', async () => {
    const c = await signIn();
    const detail = await get(ROOT + '/tickets/' + ID, c);
    const form = { csrf: csrf(detail.body), last: MID, body: 'پاسخ تأییدشده' };
    const dest = ROOT + '/tickets/' + ID + '/reply';
    expect((await post(dest, form)).statusCode).toBe(401);
    expect((await post(dest, { ...form, csrf: 'invalid' }, c)).statusCode).toBe(403);
    expect((await post(dest, form, c, 'https://dentcast.org')).statusCode).toBe(403);
    expect((await post(dest, { ...form, body: '  ' }, c)).statusCode).toBe(400);
    expect(replyToWaitingTicket).not.toHaveBeenCalled();
    expect((await post(dest, form, c)).statusCode).toBe(303);
    expect(replyToWaitingTicket).toHaveBeenCalledWith(ID, MID, 'پاسخ تأییدشده');
    expect((await post('/admin/support/' + ID + '/close', form, c)).statusCode).toBe(401);
    expect((await post('/admin/support/messages/' + MID + '/publish', form, c)).statusCode).toBe(401);
    vi.mocked(replyToWaitingTicket).mockResolvedValueOnce(null);
    expect((await post(dest, form, c)).statusCode).toBe(409);
  });
  it('rejects tampered, rotated and over-limit sessions', async () => {
    const c = await signIn();
    expect((await get(ROOT + '/tickets/' + ID, c + 'x')).statusCode).toBe(303);
    process.env.SUPPORT_DESK_PASSWORD = PASS + '-new';
    expect((await get(ROOT + '/tickets/' + ID, c)).statusCode).toBe(303);
    for (let i = 0; i < 7; i++) await post(ROOT + '/login', { username: 'support', password: 'bad' });
    expect((await post(ROOT + '/login', { username: 'support', password: 'bad' })).statusCode).toBe(429);
  });
});


// Exercise a real HTML form, not a crafted app.inject request that supplies
// Origin manually. The browser calculates Origin from Referrer-Policy.
it.skipIf(process.env.SUPPORT_DESK_BROWSER_TEST !== '1')('signs in through a native browser form with the correct Origin', async () => {
  const base = await app.listen({ host: '127.0.0.1', port: 0 });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(base + ROOT);
    await page.locator('#password').fill(PASS);
    const originCheck = page.waitForRequest(r => r.url() === base + ROOT + '/login' && r.method() === 'POST');
    await page.getByRole('button', { name: 'ورود', exact: true }).click();
    const req = await originCheck;
    expect((await req.allHeaders()).origin).toBe(base);
    await page.getByRole('heading', { name: 'در انتظار پاسخ (1)' }).waitFor();
    expect(await page.locator('body').innerText()).toContain('زیر مطلب');
  } finally { await browser.close(); }
}, 30_000);
