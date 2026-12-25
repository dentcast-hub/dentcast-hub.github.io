import { afterAll, afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { makeApp, resetDb, loginAs } from './helpers.js';
import { pool } from '../src/db.js';

const ROOT = '/support-desk';
const ORIGIN = 'https://api.dentcast.org';
const PASS = 'test-only-support-password-123456789';
const PHONE = '09121710077';
const CONTENT = 'notecast/note-1';
let app: FastifyInstance;
let reader: string;
let previous: string | undefined;
beforeEach(async () => {
  previous = process.env.SUPPORT_DESK_PASSWORD;
  process.env.SUPPORT_DESK_PASSWORD = PASS;
  await resetDb();
  if (!app) app = await makeApp();
  await loginAs(app, PHONE);
  await pool.query("update profiles set tier = 'premium' where phone = $1", [PHONE]);
  reader = await loginAs(app, PHONE);
});
afterEach(() => {
  if (previous === undefined) delete process.env.SUPPORT_DESK_PASSWORD;
  else process.env.SUPPORT_DESK_PASSWORD = previous;
});
afterAll(async () => { await app?.close(); await pool.end(); });

function post(url: string, values: Record<string, string>, cookie = '') {
  return app.inject({ method: 'POST', url, headers: { origin: ORIGIN, cookie, 'content-type': 'application/x-www-form-urlencoded' },
    payload: new URLSearchParams(values).toString() });
}
function comment(body: string) {
  return app.inject({ method: 'POST', url: '/threads', headers: { cookie: reader }, payload: { content_id: CONTENT, body } });
}
async function prepare() {
  const commentRes = await comment('سؤال درباره یک مطلب قدیمی');
  expect(commentRes.statusCode).toBe(200);
  const t = commentRes.json().ticket;
  const login = await post(ROOT + '/login', { username: 'support', password: PASS });
  expect(login.statusCode).toBe(303);
  const cookie = String(login.headers['set-cookie']).split(';')[0];
  const detail = await app.inject({ method: 'GET', url: ROOT + '/tickets/' + t.id, headers: { cookie } });
  expect(detail.statusCode).toBe(200);
  expect(detail.body).toContain('https://dentcast.org/notecast/note-1.html');
  expect(detail.body).toContain('سؤال درباره یک مطلب قدیمی');
  expect(detail.body).not.toContain(PHONE);
  const field = (name: string) => new RegExp('name="' + name + '" value="([^"]+)"').exec(detail.body)![1];
  return { id: t.id, cookie, values: { csrf: field('csrf'), last: field('last'), body: 'پاسخ خصوصی تأییدشده' } };
}
describe('support desk with real ticket records', () => {
  it('sends one private reply under the original article even on simultaneous submissions', async () => {
    const { id, cookie, values } = await prepare();
    const url = ROOT + '/tickets/' + id + '/reply';
    const results = await Promise.all([post(url, values, cookie), post(url, values, cookie)]);
    expect(results.map(r => r.statusCode).sort()).toEqual([303, 409]);
    const messages = await pool.query("select author, body, is_public from ticket_messages where ticket_id=$1 order by created_at,id", [id]);
    expect(messages.rows).toHaveLength(2);
    expect(messages.rows.filter(r => r.author === 'founder')).toEqual([{ author: 'founder', body: values.body, is_public: false }]);
    expect((await pool.query('select status from support_tickets where id=$1', [id])).rows[0].status).toBe('open');
    const mine = await app.inject({ method: 'GET', url: '/threads/mine?content_id=' + encodeURIComponent(CONTENT), headers: { cookie: reader } });
    expect(mine.body).toContain(values.body);
    const pub = await app.inject({ method: 'GET', url: '/threads/public?content_id=' + encodeURIComponent(CONTENT) });
    expect(pub.body).not.toContain(values.body);
  });
  it('refuses a stale draft when the reader adds a new message after the desk was opened', async () => {
    const { id, cookie, values } = await prepare();
    expect((await comment('توضیح تکمیلی')).statusCode).toBe(200);
    expect((await post(ROOT + '/tickets/' + id + '/reply', values, cookie)).statusCode).toBe(409);
    expect((await pool.query("select count(*)::int as n from ticket_messages where ticket_id=$1 and author='founder'", [id])).rows[0].n).toBe(0);
  });
  it('delegation can publish only explicitly selected article messages, close and reopen', async () => {
    const { id, cookie, values } = await prepare();
    const headers = { cookie, origin: ORIGIN, 'x-support-csrf': values.csrf };
    const reply = await app.inject({ method: 'POST', url: ROOT + '/admin/support/' + id + '/reply', headers, payload: {body: 'پاسخ از پیشخوان کامل'} });
    expect(reply.statusCode).toBe(200);
    const mid = reply.json().message.id;
    const publish = await app.inject({ method: 'POST', url: ROOT + '/admin/support/messages/' + mid + '/publish', headers, payload: {public:true} });
    expect(publish.statusCode).toBe(200);
    const rows = await pool.query('select author,is_public from ticket_messages where ticket_id=$1 order by created_at,id', [id]);
    expect(rows.rows).toEqual([{author:'user',is_public:false},{author:'founder',is_public:true}]);
    expect((await app.inject({method:'POST',url:ROOT+'/admin/support/'+id+'/close',headers})).statusCode).toBe(200);
    expect((await app.inject({method:'POST',url:ROOT+'/admin/support/'+id+'/reopen',headers})).statusCode).toBe(200);
  });

});
