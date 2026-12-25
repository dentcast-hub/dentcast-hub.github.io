import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { makeApp, resetDb } from './helpers.js';
import { config } from '../src/config.js';
import { pool } from '../src/db.js';
import { chromium } from 'playwright';
import { allowedSupportAdmin } from '../src/routes/admin-support-access.js';
import type { FastifyInstance } from 'fastify';
const ROOT = '/support-desk';
const PASS = 'test-support-admin-secret-123456789';
const ORIGIN = 'https://api.dentcast.org';
const ID = '00000000-0000-4000-8000-000000000001';
let app: FastifyInstance, cookie: string, csrf: string;
const previous = process.env.SUPPORT_DESK_PASSWORD;
const founder = 'Basic ' + Buffer.from(config.admin.user + ':' + config.admin.password).toString('base64');
beforeAll(async () => {
  process.env.SUPPORT_DESK_PASSWORD = PASS;
  await resetDb(); app = await makeApp();
  const login = await app.inject({ method: 'POST', url: ROOT+'/login',
    headers: { origin: ORIGIN, 'content-type': 'application/x-www-form-urlencoded' },
    payload: new URLSearchParams({username:'support',password:PASS}).toString() });
  expect(login.statusCode).toBe(303);
  cookie = String(login.headers['set-cookie']).split(';')[0];
  const page = await app.inject({ method: 'GET', url: ROOT+'/admin', headers: {cookie} });
  expect(page.statusCode).toBe(200);
  csrf = /var csrf = "([^"]+)"/.exec(page.body)![1];
});
afterAll(async () => {
  if(previous===undefined) delete process.env.SUPPORT_DESK_PASSWORD; else process.env.SUPPORT_DESK_PASSWORD=previous;
  await app?.close(); await pool.end();
});

describe('delegated full admin panel', () => {
  it('reuses all founder navigation and emits valid nonced scripts, with no change to founder page', async () => {
    const page = await app.inject({url: ROOT+'/admin', headers:{cookie}});
    const original = await app.inject({url:'/admin', headers:{authorization: founder}});
    expect(original.statusCode).toBe(200);
    expect(page.headers['cache-control']).toBe('no-store');
    expect(page.headers['content-security-policy']).toContain("script-src 'nonce-");
    for (const section of ['صندوق‌ها','نمای کلی','کاربران و اشتراک','مسیر، آزمون، گواهی','محتوا و چالش','گزارش‌ها','اطلاع‌رسانی و مطب']) {
      expect(page.body).toContain(section); expect(original.body).toContain(section);
    }
    const scripts = [...page.body.matchAll(/<script nonce="[^"]+">([\s\S]*?)<\/script>/g)];
    expect(scripts.length).toBeGreaterThan(20);
    for(const s of scripts) expect(()=>new Function(s[1])).not.toThrow();
    expect(page.body).toContain('قرعه‌کشی فقط در پنل اصلی');
    expect(original.body).not.toContain('قرعه‌کشی فقط در پنل اصلی');
    expect(original.body).not.toContain('x-support-csrf');
  });
  it('keeps both auth boundaries separate and supports ordinary reads', async () => {
    expect((await app.inject({url:ROOT+'/admin'})).statusCode).toBe(303);
    expect((await app.inject({url:ROOT+'/admin/kpis',headers:{authorization:founder}})).statusCode).toBe(401);
    expect((await app.inject({url:'/admin/kpis',headers:{cookie}})).statusCode).toBe(401);
    for(const path of ['/admin/kpis','/admin/support','/admin/league','/admin/certificates','/admin/bank-transfer/pending','/admin/content','/admin/users']) {
      expect((await app.inject({url:ROOT+path,headers:{cookie}})).statusCode, path).toBe(200);
    }
  });
  it('blocks red actions even with a valid session and CSRF before validation or database changes', async () => {
    const red = [
      ['POST','/admin/subscriptions/grant-days'],['POST','/admin/subscriptions/grant-lifetime'],
      ['POST','/admin/subscriptions/revoke'],['POST','/admin/subscriptions/reduce-days'],
      ['POST','/admin/subscriptions/gift-never-tried'],['POST','/admin/discounts/grant'],
      ['POST','/admin/bank-transfer/approve-with-badge'],['POST','/admin/bank-transfer/amount'],
      ['POST','/admin/gift/approve'],['POST','/admin/gift/reject'],['POST','/admin/payments/reconcile'],
      ['POST','/admin/certificates/issue'],['POST','/admin/certificates/revoke'],
      ['POST','/admin/notices/broadcast'],['POST','/admin/notices/'+ID+'/push'],
      ['POST','/admin/pathways/run-alerts'],['POST','/admin/quick-publish'],
      ['PUT','/admin/quick-publish/enabled'],['POST','/admin/quick-publish/workflow'],
      ['PUT','/admin/quick-publish/test'],['POST','/admin/quick-publish/test/restore'],
      ['POST','/admin/quick-publish/media'],['POST','/admin/spot/image'],
      ['POST','/admin/league/set-tier'],['POST','/admin/cabinet-fulltext/delete'],
      ['POST','/admin/articles/backfill'],['POST','/admin/notify/test'],
    ] as const;
    for(const [method,path] of red) {
      const r=await app.inject({method,url:ROOT+path,headers:{cookie,origin:ORIGIN,'x-support-csrf':csrf},payload:{}});
      expect(r.statusCode,path).toBe(403);
      expect(r.json().error,path).toBe('founder_only');
    }
    expect(allowedSupportAdmin('POST',ROOT+'/admin/unknown-future-operation')).toBe(false);
  });
  it('blocks CSRF and mixed badge-with-money operation; permits yellow request to reach its normal handler', async () => {
    const url=ROOT+'/admin/support/'+ID+'/close';
    expect((await app.inject({method:'POST',url,headers:{cookie,origin:ORIGIN}})).statusCode).toBe(403);
    expect((await app.inject({method:'POST',url,headers:{cookie,origin:'https://example.com','x-support-csrf':csrf}})).statusCode).toBe(403);
    expect((await app.inject({method:'POST',url,headers:{cookie,origin:ORIGIN,'x-support-csrf':csrf}})).statusCode).toBe(404);
    const badge=await app.inject({method:'POST',url:ROOT+'/admin/badges/grant',
      headers:{cookie,origin:ORIGIN,'x-support-csrf':csrf},payload:{user:ID,badge:'hamrah',discount_percent:5}});
    expect(badge.statusCode).toBe(403);expect(badge.json().error).toBe('founder_only');
  });
  it.skipIf(process.env.SUPPORT_DESK_BROWSER_TEST !== '1')('opens the actual delegated page from the login form and routes its browser requests', async () => {
    const base=await app.listen({host:'127.0.0.1',port:0});
    const browser=await chromium.launch({channel:'chrome',headless:true});
    try {
      const page=await browser.newPage({viewport:{width:390,height:844}});
      const requests:string[]=[];
      page.on('request', r=>requests.push(r.url()));
      await page.goto(base+ROOT);
      await page.locator('#password').fill(PASS);
      await page.getByRole('button',{name:'ورود',exact:true}).click();
      await page.getByRole('link',{name:'پیشخوان کامل پشتیبانی'}).click();
      await page.locator('.dca-brand').waitFor();
      expect(await page.locator('.dca-brand').innerText()).toContain('پیشخوان پشتیبانی');
      await page.waitForFunction(()=>!!document.querySelector('.support-risk'));
      expect(requests.some(r=>r.includes(ROOT+'/admin/support'))).toBe(true);
      expect(requests.some(r=>r.startsWith(base+'/admin/'))).toBe(false);
      expect(await page.locator('#cdDrawGo').isDisabled()).toBe(true);
      const status=await page.evaluate(async ()=>(await fetch('/admin/exam-forms/parse',{method:'POST',headers:{'content-type':'application/json'},body:'{}'})).status);
      expect(status).toBe(400); // schema reached, proving real browser CSRF worked
    } finally {await browser.close();}
  }, 30_000);

});
