import { randomBytes } from 'node:crypto';
import type { FastifyRequest, FastifyReply } from 'fastify';
import { password, session, csrf, equals, sameOrigin } from './support-desk.js';

export const SUPPORT_ADMIN_PREFIX = '/support-desk';
const READ = [
  '/admin', '/admin/kpis', '/admin/spot/stats', '/admin/subscriptions',
  '/admin/subscriptions/report', '/admin/users', '/admin/users/search', '/admin/users/:id/payments',
  '/admin/payments/capacity', '/admin/score', '/admin/pillar', '/admin/discounts',
  '/admin/badges/rarity', '/admin/badges/holders', '/admin/badges/grants',
  '/admin/streak/board', '/admin/streak/presence', '/admin/streak',
  '/admin/gift/pending', '/admin/bank-transfer/pending',
  '/admin/support', '/admin/support/:id', '/admin/support/by-reference/:reference',
  '/admin/des', '/admin/des/:id', '/admin/des/by-reference/:reference',
  '/admin/challenges', '/admin/challenges/attempts', '/admin/challenges/by-reference/:reference',
  '/admin/clinic', '/admin/telegram-footer', '/admin/pathways', '/admin/pathways/catalog',
  '/admin/certificate-wishes', '/admin/content', '/admin/certificates', '/admin/certificates/draw-pool',
  '/admin/exam-forms', '/admin/exam-forms/:pathwayId', '/admin/content-questions',
  '/admin/exams', '/admin/exam-attempts', '/admin/spot/config', '/admin/spot/defaults',
  '/admin/spot/campaign', '/admin/spot/sheets', '/admin/quick-publish', '/admin/quick-publish/:id/source',
  '/admin/league', '/admin/league/top', '/admin/cabinet-fulltext',
  '/admin/streak-reminder/why',
] as const;
// Exact METHOD + registered route pattern. Unknown and future writes are
// denied. Even a forged request with valid cookie + CSRF cannot run red actions.
const WRITE = [
  '/admin/support/:id/reply', '/admin/support/messages/:messageId/publish',
  '/admin/support/:id/close', '/admin/support/:id/reopen',
  '/admin/des/:id/answer', '/admin/des/:id/reject', '/admin/des/library',
  '/admin/challenges/upsert', '/admin/challenges/attempts/:id/rule',
  '/admin/exam-attempts/:id/rule', '/admin/exam-forms/parse', '/admin/exam-forms',
  '/admin/exam-forms/questions', '/admin/exam-forms/publish', '/admin/exam-forms/unpublish',
  '/admin/content-questions', '/admin/content-questions/delete',
  '/admin/exam-forms/questions/delete', '/admin/exam-forms/delete',
  '/admin/exams', '/admin/exams/delete', '/admin/badges/grant', '/admin/badges/revoke',
  '/admin/streak/repair', '/admin/clinic', '/admin/clinic/delete',
  '/admin/telegram-footer', '/admin/content/refresh', '/admin/notices/user',
  '/admin/quick-publish/preview', '/admin/spot/campaign/reset', '/admin/spot/config/:slot/reset', '/admin/spot/sheets/reset',
] as const;
const PUT = ['/admin/spot/campaign', '/admin/spot/sheets', '/admin/spot/config/:slot'] as const;
// Settings (reversible) are yellow; media publication and emergency publishing are red.
export function allowedSupportAdmin(method: string, route: string) {
  if (!route.startsWith(SUPPORT_ADMIN_PREFIX + '/admin')) return false;
  const path = route.slice(SUPPORT_ADMIN_PREFIX.length);
  return (method === 'GET' || method === 'HEAD')
    ? (READ as readonly string[]).includes(path)
    : method === 'POST' ? (WRITE as readonly string[]).includes(path)
    : method === 'PUT' && (PUT as readonly string[]).includes(path);
}

export async function requireSupportAdmin(request: FastifyRequest, reply: FastifyReply) {
  reply.header('Cache-Control', 'no-store').header('X-Robots-Tag', 'noindex, nofollow')
    .header('Referrer-Policy', 'same-origin').header('X-Content-Type-Options', 'nosniff')
    .header('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'; base-uri 'none'");
  const pw = password();
  if (!pw) return reply.code(404).send({ error: 'not_found' });
  const token = session(request, pw);
  if (!token) {
    if (request.method === 'GET' && request.routeOptions.url === '/support-desk/admin')
      return reply.redirect('/support-desk', 303);
    return reply.code(401).send({ error: 'unauthorized' });
  }
  if (!allowedSupportAdmin(request.method, request.routeOptions.url ?? "")) {
    return reply.code(403).send({ error: 'founder_only', message: 'این عملیات فقط در پنل اصلی بنیان‌گذار قابل انجام است.' });
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    const header = request.headers['x-support-csrf'];
    if (!sameOrigin(request) || typeof header !== 'string' || !equals(header, csrf(token, pw))) {
      return reply.code(403).send({ error: 'forbidden' });
    }
    request.log.info({ method: request.method, route: request.routeOptions.url, role: 'support' }, 'delegated admin action');
  }
}

// Same admin markup and services. The client adapter only changes the API
// namespace, adds CSRF, labels restricted operations and prevents misleading
// successful-looking UI on a forbidden action. Server authorization above is
// independent of this script.
export function supportAdminPage(html: string, request: FastifyRequest, reply: FastifyReply) {
  const pw = password()!;
  const token = session(request, pw)!;
  const nonce = randomBytes(18).toString('base64');
  reply.header('Content-Security-Policy', "default-src 'none'; script-src 'nonce-" + nonce + "'; style-src 'unsafe-inline'; img-src 'self' https://dentcast.org https://dentcast.ir data: blob:; connect-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'");
  const adapter = `<script nonce="${nonce}">
  (function(){
    var csrf = ${JSON.stringify(csrf(token, pw))};
    var writes = ${JSON.stringify(WRITE)};
    var puts = ${JSON.stringify(PUT)};
    var rawFetch = window.fetch.bind(window);
    window.fetch = function(url, options){
      var u = new URL(url, location.href);
      if (u.origin !== location.origin || !/^\\/admin(?:\\/|$)/.test(u.pathname)) return rawFetch(url, options);
      var opt = Object.assign({}, options || {});
      var method = String(opt.method || 'GET').toUpperCase();
      if (method !== 'GET' && method !== 'HEAD') {
        var permitted = (method === 'POST' ? writes : method === 'PUT' ? puts : []).some(function(pattern){
          var a = pattern.split('/'), b = u.pathname.split('/');
          return a.length === b.length && a.every(function(p,i){return p.charAt(0) === ':' ? !!b[i] : p === b[i];});
        });
        if (!permitted) { alert('این اقدام قرمز است؛ از پنل اصلی انجام دهید.'); return Promise.reject(new Error('founder_only')); }
        opt.headers = new Headers(opt.headers || {});
        opt.headers.set('x-support-csrf', csrf);
      }
      return rawFetch('/support-desk' + u.pathname + u.search, opt);
    };
    document.addEventListener('submit', function(e){e.preventDefault();});
    var red = ['bank','gift-new','gift-day','forever','cert','cert-draw','quick-publish','notice'];
    var yellow = ['support','challenge','des','exam-queue','badge','streak','exams','live','challenge-edit','des-library','notice-user','clinic','tg-footer','spot-controls','spot-sheets'];
    document.addEventListener('DOMContentLoaded', function(){
      var selectors = '#srSend,#ntSend,#gdSend,#glSend,#ceSend,[data-ce-rev],#cdDrawGo,#bcSend,#bgPct,#qpSwitchBtn,#qpSubmit,#qpRestoreAll,#qpSend,#spotUploadButton,#shUploadBtn,[id$=UploadButton],#dca-bank [data-act]';
      function update(){
        document.querySelectorAll(selectors).forEach(function(b){b.disabled=true;b.title='فقط بنیان‌گذار';});
        document.querySelectorAll('[data-dca-go]').forEach(function(b){
          var key=b.getAttribute('data-dca-go');
          if (key==='home'||b.querySelector('.support-risk')) return;
          var level=red.indexOf(key)>=0?'🔴':yellow.indexOf(key)>=0?'🟡':'🟢';
          var mark=document.createElement('span');mark.className='support-risk';mark.textContent=' '+level;b.appendChild(mark);
        });
      }
      update();
      new MutationObserver(update).observe(document.body,{childList:true,subtree:true});
    });
  })();
  </script>`;
  return html.replace(/<script>/g, '<script nonce="' + nonce + '">')
    .replace(/ onsubmit="return false"/g, '')
    .replace('</head>', adapter + '</head>')
    .replaceAll('پیشخوان بنیان‌گذار', 'پیشخوان پشتیبانی')
    .replace('<title>KPI ادمین | دنت‌کست پلاس</title>', '<title>پشتیبانی | دنت‌کست پلاس</title>')
    .replace('<div class="wrap">', '<div class="wrap"><div class="muted" style="padding:8px"><a href="/support-desk">صندوق ساده و خروج</a> · 🟢 مشاهده · 🟡 عملیات مجاز با تأیید · 🔴 فقط مشاهده؛ عملیات در پنل اصلی</div>')
    // Drawing happens entirely in the founder's browser, with no server
    // mutation to guard. The delegated UI must not perform an official draw.
    .replace('function draw() {', 'function draw() { alert("قرعه‌کشی فقط در پنل اصلی"); return;');
}
