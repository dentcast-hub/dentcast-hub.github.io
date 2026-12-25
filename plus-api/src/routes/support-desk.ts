import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { config } from '../config.js';
import { getContentInfo } from '../content-index.js';
import { consume, HOUR_MS } from '../services/rate-limit.js';
import { getTicket, kindTitle, messagesOf, replyToWaitingTicket, ticketQueue } from '../services/support.js';

const ROOT = '/support-desk';
const COOKIE = 'dc_support_desk';
const TTL = 7 * 24 * 60 * 60;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ORIGINS = new Set(['https://api.dentcast.org', 'https://api.dentcast.ir']);
const escape = (x: unknown) => String(x ?? '').replace(/[&<>"']/g, ch =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!);
const hash = (x: string) => createHash('sha256').update(x).digest();
export const equals = (a: string, b: string) => timingSafeEqual(hash(a), hash(b));

// Separate secret, no fallback to the founder's password. Unconfigured means
// the entire desk is disabled. Rotation also invalidates every existing cookie.
export function password(): string | null {
  const pw = process.env.SUPPORT_DESK_PASSWORD ?? '';
  return pw.length >= 24 && pw.length <= 256 && !equals(pw, config.admin.password) ? pw : null;
}
function mac(value: string, pw: string) {
  return createHmac('sha256', config.session.secret).update('support-desk\0').update(pw).update('\0').update(value).digest('base64url');
}
function newSession(pw: string) {
  const value = `${Math.floor(Date.now() / 1000) + TTL}.${randomBytes(24).toString('base64url')}`;
  return `${value}.${mac(value, pw)}`;
}
export function session(request: FastifyRequest, pw: string): string | null {
  const token = request.cookies[COOKIE] ?? '';
  const [expires, nonce, sig, extra] = token.split('.');
  if (extra !== undefined || !/^\d{10}$/.test(expires ?? '') ||
      !/^[\w-]{32}$/.test(nonce ?? '') || !/^[\w-]{43}$/.test(sig ?? '')) return null;
  const now = Math.floor(Date.now() / 1000);
  if (+expires <= now || +expires > now + TTL) return null;
  return equals(sig, mac(`${expires}.${nonce}`, pw)) ? token : null;
}
export const csrf = (token: string, pw: string) => mac('csrf:' + token, pw);
export function sameOrigin(request: FastifyRequest) {
  const origin = request.headers.origin ?? '';
  return ORIGINS.has(origin) || (!config.isProd && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
}
function cookieOptions() {
  return { path: ROOT, httpOnly: true, secure: config.isProd, sameSite: 'strict' as const };
}
function html(reply: FastifyReply, title: string, body: string, status = 200) {
  return reply.code(status).type('text/html; charset=utf-8').send(`<!doctype html>
<html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)} | دنت‌کست</title>
<style>
*{box-sizing:border-box}body{font-family:system-ui,sans-serif;background:#f3f6f9;color:#162338;margin:0;line-height:1.75}main{max-width:780px;padding:24px 16px;margin:auto}h1{font-size:24px}h2{font-size:18px}section,article,.card{background:white;border:1px solid #dfe5ec;border-radius:12px;padding:16px;margin:12px 0}label{display:block;font-weight:600;margin:8px 0}input,textarea,button{font:inherit;width:100%;padding:10px;border:1px solid #bdc9d6;border-radius:8px}textarea{min-height:180px}button{background:#176b9b;color:white;cursor:pointer;border:none;font-weight:bold;margin-top:12px}a{color:#075f92}small,.muted{color:#52657a}p{white-space:pre-wrap;overflow-wrap:anywhere}nav{display:flex;align-items:center;justify-content:space-between;gap:12px}nav button{width:auto;margin:0;background:#52657a}.error{color:#a12727}.notice{background:#e5f4ec;padding:12px;border-radius:8px}.pill{font-size:.85em;background:#dcebf8;padding:3px 8px;border-radius:7px}.reply{border-right:4px solid #176b9b}
</style><main><h1>${escape(title)}</h1>${body}</main></html>`);
}
function login(reply: FastifyReply, error = '', status = 200) {
  return html(reply, 'صندوق پشتیبانی دنت‌کست', `<section><p>ورود اختصاصی پشتیبانی با سطح دسترسی محدود</p>
  ${error ? '<p class="error">' + escape(error) + '</p>' : ''}
  <form method="post" action="${ROOT}/login">
  <label for="username">نام کاربری</label><input id="username" name="username" autocomplete="username" value="support" required>
  <label for="password">رمز پشتیبانی</label><input id="password" type="password" name="password" autocomplete="current-password" maxlength="256" required>
  <button type="submit">ورود</button></form></section>`, status);
}
function article(id: string | null) {
  if (!id) return null;
  const info = getContentInfo(id);
  const domain = id.startsWith('litecast/') ? 'https://dentcast.ir' : 'https://dentcast.org';
  // Article thread IDs are already validated by the reader route. A stale
  // index must not hide an old article; use the same path as support_reply.
  const path = info?.url || (/^[a-zA-Z0-9_/-]+$/.test(id) ? '/' + id + '.html' : '');
  if (!path) return { title: info?.title ?? id, url: null };
  try {
    const url = new URL(path, domain);
    return { title: info?.title ?? id, url: ['https://dentcast.org', 'https://dentcast.ir'].includes(url.origin) ? url.href : null };
  } catch { return { title: info?.title ?? id, url: null }; }
}
function nav(token: string, pw: string) {
  return `<nav><a href="${ROOT}">صندوق تیکت‌ها</a> · <a href="/support-desk/admin">پیشخوان کامل پشتیبانی</a><form method="post" action="${ROOT}/logout">
    <input type="hidden" name="csrf" value="${csrf(token, pw)}"><button type="submit">خروج</button></form></nav>`;
}
function form(request: FastifyRequest) {
  return (request.body ?? {}) as Record<string, string>;
}

export async function supportDeskRoutes(app: FastifyInstance) {
  // All routes, including login, are deliberately outside /admin. This
  // cookie is not a reader session or an admin credential.
  app.addContentTypeParser('application/x-www-form-urlencoded', { parseAs: 'string', bodyLimit: 20000 },
    (_request, body, done) => {
      const pairs = new URLSearchParams(String(body));
      const fields: Record<string, string> = Object.create(null);
      for (const [k, v] of pairs) {
        if (Object.hasOwn(fields, k)) return done(new Error('duplicate_form_field'), undefined);
        fields[k] = v;
      }
      done(null, fields);
    });
  app.addHook('onRequest', async (_request, reply) => {
    reply.header('Cache-Control', 'no-store').header('X-Robots-Tag', 'noindex, nofollow')
      // Keep Origin on native same-origin POST forms; no-referrer makes it null.
      .header('Referrer-Policy', 'same-origin').header('X-Content-Type-Options', 'nosniff')
      .header('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
    if (!password()) return reply.code(404).send({ error: 'not_found' });
  });
  app.post(ROOT + '/login', async (request, reply) => {
    const pw = password()!;
    if (!sameOrigin(request)) return reply.code(403).send({ error: 'forbidden' });
    if (!consume('support-desk-login:' + request.ip, 8, HOUR_MS).allowed) {
      return login(reply, 'تعداد تلاش‌ها زیاد است. بعداً دوباره امتحان کنید.', 429);
    }
    const b = form(request);
    if (b.username !== 'support' || typeof b.password !== 'string' || b.password.length > 256 || !equals(b.password, pw)) {
      return login(reply, 'نام کاربری یا رمز صحیح نیست.', 401);
    }
    reply.setCookie(COOKIE, newSession(pw), { ...cookieOptions(), maxAge: TTL });
    return reply.redirect(ROOT, 303);
  });
  app.get(ROOT, async (request, reply) => {
    const pw = password()!;
    const token = session(request, pw);
    if (!token) return login(reply);
    const page = await ticketQueue({ status: 'open', answeredLimit: 15 });
    const waiting = [...page.waiting_tickets].sort((a, b) => Number(Boolean(b.content_id)) - Number(Boolean(a.content_id)));
    const row = (t: typeof waiting[number]) => {
      const a = article(t.content_id);
      return `<article><span class="pill">${a ? 'زیر مطلب' : escape(kindTitle(t.kind))}</span>
      <h2><a href="${ROOT}/tickets/${escape(t.id)}">${escape(t.subject)}</a></h2>
      ${a ? '<p>مطلب: ' + escape(a.title) + '</p>' : ''}
      <p>${escape(t.last_excerpt)}</p><small>${escape(t.reference)} · ${escape(t.last_at.toISOString())}</small></article>`;
    };
    return html(reply, 'صندوق پشتیبانی دنت‌کست', nav(token, pw) +
      '<h2>در انتظار پاسخ (' + waiting.length + ')</h2>' + (waiting.map(row).join('') || '<p>در حال حاضر تیکت بی‌پاسخی نیست.</p>') +
      '<h2>اخیراً پاسخ داده شده</h2>' + (page.answered.map(row).join('') || '<p>—</p>'));
  });
  app.get(ROOT + '/tickets/:id', async (request, reply) => {
    const pw = password()!;
    const token = session(request, pw);
    if (!token) return reply.redirect(ROOT, 303);
    const { id } = request.params as { id: string };
    if (!UUID.test(id)) return reply.code(404).send({ error: 'not_found' });
    const ticket = await getTicket(id);
    if (!ticket) return reply.code(404).send({ error: 'not_found' });
    const entries = await messagesOf(id);
    const a = article(ticket.content_id);
    const last = entries.at(-1);
    const conversation = entries.map(m => `<article class="${m.author === 'founder' ? 'reply' : ''}"><small>${m.author === 'founder' ? 'دنت‌کست' : 'کاربر'} · ${escape(m.created_at.toISOString())} · ${m.is_public ? 'عمومی' : 'خصوصی'}</small><p>${escape(m.body)}</p></article>`).join('');
    const write = ticket.status === 'open' && last?.author === 'user' ? `<section><h2>پاسخ خصوصی</h2>
      <p class="muted">تنها پس از تأیید متن و مخاطب، دکمهٔ ارسال را بزنید. این پاسخ عمومی نمی‌شود و تیکت بسته نمی‌شود.</p>
      <form method="post" action="${ROOT}/tickets/${escape(id)}/reply"><input type="hidden" name="csrf" value="${csrf(token, pw)}">
      <input type="hidden" name="last" value="${escape(last.id)}"><label for="body">متن پاسخ</label>
      <textarea id="body" name="body" maxlength="4000" required></textarea><button type="submit">ارسال پاسخ به کاربر</button></form></section>` : '<p class="notice">این گفت‌وگو در انتظار پاسخ جدید نیست.</p>';
    const sent = (request.query as { sent?: string }).sent === '1' ? '<p class="notice">پاسخ ارسال شد؛ در ادامهٔ گفت‌وگو قابل مشاهده است.</p>' : '';
    return html(reply, ticket.subject, nav(token, pw) + sent + `<section><p>${escape(ticket.reference)}</p>
      ${a ? '<p>مطلب: ' + (a.url ? '<a href="' + escape(a.url) + '" target="_blank" rel="noopener noreferrer">' + escape(a.title) + '</a>' : escape(a.title)) + '</p>' : '<p>' + escape(kindTitle(ticket.kind)) + '</p>'}</section>`
      + conversation + write);
  });
  function authorizeWrite(request: FastifyRequest, reply: FastifyReply): boolean {
    const pw = password()!;
    const token = session(request, pw);
    if (!token) { reply.code(401).send({ error: 'unauthorized' }); return false; }
    const b = form(request);
    if (!sameOrigin(request) || typeof b.csrf !== 'string' || !equals(b.csrf, csrf(token, pw))) {
      reply.code(403).send({ error: 'forbidden' }); return false;
    }
    return true;
  }
  app.post(ROOT + '/tickets/:id/reply', async (request, reply) => {
    if (!authorizeWrite(request, reply)) return;
    const { id } = request.params as { id: string };
    const b = form(request);
    if (!UUID.test(id) || typeof b.last !== 'string' || !UUID.test(b.last) || typeof b.body !== 'string' || !b.body.trim() || b.body.length > 4000) {
      return reply.code(400).send({ error: 'invalid_input' });
    }
    const result = await replyToWaitingTicket(id, b.last, b.body);
    if (!result) return html(reply, 'گفت‌وگو تغییر کرده است', '<p>قبل از ارسال دوباره، آخرین پیام را بررسی کنید.</p><a href="' + ROOT + '/tickets/' + escape(id) + '">بازگشت به گفت‌وگو</a>', 409);
    return reply.redirect(ROOT + '/tickets/' + id + '?sent=1', 303);
  });
  app.post(ROOT + '/logout', async (request, reply) => {
    if (!authorizeWrite(request, reply)) return;
    reply.clearCookie(COOKIE, cookieOptions());
    return reply.redirect(ROOT, 303);
  });
}
