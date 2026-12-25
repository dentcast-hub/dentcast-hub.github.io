/**
 * Temporary browser smoke test. Serve the checked-out static website exactly
 * as-is and isolate its existing API via Playwright. No live accounts, network
 * requests, production credentials or source modifications.
 * Install: cd plus-api && npm ci
 * Run: CHROME_BIN=/usr/bin/google-chrome node onboarding-browser.mjs
 */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(process.env.DENTCAST_STATIC_ROOT || path.join(here, '..'));
const output = path.resolve(process.env.DENTCAST_SCREENSHOTS || path.join(root, 'onboarding-browser-artifacts'));
await fs.mkdir(output, { recursive: true });
const TYPES = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.mjs':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml', '.webp':'image/webp',
  '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.woff2':'font/woff2',
  '.woff':'font/woff', '.ico':'image/x-icon', '.xml':'application/xml', '.mp3':'audio/mpeg' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let filename = path.resolve(root, '.' + pathname);
    if (!filename.startsWith(root + path.sep) && filename !== root) return res.writeHead(403).end();
    const stat = await fs.stat(filename);
    if (stat.isDirectory()) filename = path.join(filename, 'index.html');
    const data = await fs.readFile(filename);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(filename)] || 'application/octet-stream',
      'Cache-Control':'no-store' }).end(data);
  } catch { res.writeHead(404).end('not found'); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = 'http://127.0.0.1:' + server.address().port;
const meta = { tests: [], errors: [], unknownApi: [], blockedExternalOrigins: [] };
let browser;
const article = '/chairside/chairside-5.html';
const contentId = 'chairside/chairside-5';
const marker = 'dcp-fake-test-user';
const check = (text) => { meta.tests.push(text); console.log('PASS:', text); };
function fixture(existing = false, fail = false) {
  const state = { fail, posts: 0, rows: [], existing, blocked: new Set(), unknown: new Set() };
  if (existing) state.rows.push({
    id:'existing-other-article', content_id:'insight/insight-1', exact:'نمونهٔ ذخیره‌شده',
    prefix:'', suffix:'', underline:false, color:'yellow', label:'important', cloze_markers:[],
    created_at:'2026-01-01T10:00:00Z' });
  const activity = () => state.existing || state.rows.length > 0;
  state.handler = (p, method, query, payload) => {
    const active = activity();
    const streak = active ? 1 : 0;
    if (p === '/health') return [200, { ok:true }];
    if (p === '/me') return [200, { id:marker, display_name:'کاربر آزمایشی', tier:'free', phone:null,
      longest_streak:streak, current_streak:streak, last_active_day:active?'2026-12-25':null,
      settings:{tour_seen:1}, active_pathway:null, pending_premium_grant:null, subscription:null,
      unread_notices:0, pending_achievements:0, telegram_linked:false, bale_linked:false }];
    if (p === '/progress') return [200, { current_streak:streak, longest_streak:streak,
      total_highlights:state.rows.length, articles_with_highlights:state.rows.length,
      last_content_id:active?state.rows.at(-1)?.content_id||contentId:null, folder_progress:[],
      score:active?10:0, score_active_days:streak, score_content_completed:0,
      score_challenges_correct:0, freezes:{available:0}, rank:active?1:null }];
    if (p === '/highlights/recent') return [200, {
      highlights:state.rows.slice(-Number(query.get('limit')||8)).reverse(),
      total:state.rows.length, article_count:new Set(state.rows.map(r=>r.content_id)).size }];
    if (p === '/highlights' && method === 'GET') return [200, {
      highlights:state.rows.filter(r=>r.content_id === query.get('content_id')) }];
    if (p === '/highlights' && method === 'POST') {
      state.posts++;
      if (state.fail) return [400,{error:'mock_rejected_save'}];
      if (!payload?.exact || payload.content_id !== contentId) return [400,{error:'bad_test_payload'}];
      const highlight = { ...payload, id:'fake-highlight-'+state.posts, created_at:new Date().toISOString() };
      state.rows.push(highlight);
      return [201,{highlight}];
    }
    if (p === '/article-note') return [200,{note:null}];
    if (p === '/activity' || p === '/anon/event') return [200,{ok:true}];
    if (p === '/votes') return [200,{count:0,voted:false}];
    if (p === '/seen') return [200,{seen:[]}];
    if (p.includes('threads')) return [200,{threads:[],thread:null,messages:[]}];
    if (p === '/achievements/pending') return [200,{achievements:[]}];
    // Optional, unrelated GET surfaces are unavailable instead of inventing
    // API shapes. Their normal error paths should not affect this test.
    state.unknown.add(method+' '+p);
    return [404,{error:'not_mocked'}];
  };
  return state;
}
async function freshPage(state) {
  const context = await browser.newContext({
    viewport:{width:390,height:844}, deviceScaleFactor:2, hasTouch:true, isMobile:true,
    locale:'fa-IR', serviceWorkers:'block',
  });
  // The actual config supports API override; same-origin fixture also avoids
  // a synthetic login cookie. A catch-all request block prevents even an
  // accidentally hardcoded request from reaching production or analytics.
  await context.addInitScript(() => { window.DENTCAST_PLUS = { apiBases:[location.origin+'/__mock_api'] }; });
  await context.route('**/*', async route => {
    const request = route.request();
    const u = new URL(request.url());
    if (u.origin !== origin) {
      state.blocked.add(u.origin);
      return route.abort('blockedbyclient');
    }
    if (!u.pathname.startsWith('/__mock_api/')) return route.continue();
    let payload;
    try { payload=request.postDataJSON(); } catch {}
    const [status,data]=state.handler(u.pathname.slice('/__mock_api'.length),request.method(),u.searchParams,payload);
    return route.fulfill({ status, contentType:'application/json', body:JSON.stringify(data) });
  });
  const page=await context.newPage();
  page.on('pageerror', e => { const msg=String(e.stack || e.message); meta.errors.push(msg); console.error('PAGE ERROR:',msg); });
  page.on('console', m => {
    if (m.type()==='warning' && /\[plus\].*failed/.test(m.text())) {
      meta.errors.push(m.text()); console.error('PLUS ERROR:',m.text());
    }
  });
  return {context,page};
}
async function closeCase(context,state) {
  meta.unknownApi.push(...state.unknown);
  meta.blockedExternalOrigins.push(...state.blocked);
  await context.close();
}
async function dashboard(page) {
  await page.goto(origin+'/plus/', { waitUntil:'domcontentloaded' });
  await page.locator('.dcp-dash-hello').waitFor({state:'visible', timeout:20000});
  await page.locator('#dcp-recent-highlights').waitFor({state:'attached'});
}
async function enterFromCTA(page) {
  await Promise.all([
    page.waitForURL('**'+article),
    page.locator('.dcp-first-action a.dcp-btn-primary').click(),
  ]);
  await page.locator('.dcp-toolbar').waitFor({state:'visible',timeout:20000});
  await page.locator('.dcp-first-hint').waitFor({state:'visible',timeout:10000});
}
async function selectArticleLine(page) {
  const p=page.locator('.text-box > p').first();
  await p.scrollIntoViewIfNeeded();
  const exact=await p.evaluate(node=>{
    const range=document.createRange();
    range.selectNodeContents(node);
    const selection=window.getSelection();
    selection.removeAllRanges(); selection.addRange(range);
    node.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}));
    return selection.toString().trim();
  });
  await page.waitForFunction(()=>document.querySelector('.dcp-first-hint')?.textContent.includes('جمله انتخاب شده'));
  return exact;
}
async function save(page,state) {
  await Promise.all([
    page.waitForResponse(r=>r.url().includes('/__mock_api/highlights')&&r.request().method()==='POST'),
    page.locator('.dcp-toolbar button[title="هایلایت"]').click(),
  ]);
  await page.waitForFunction(()=>!!document.querySelector('.dcp-first-hint.is-saved') || !!document.querySelector('.dcp-toast'));
}
try {
  const executablePath=process.env.CHROME_BIN || '/usr/bin/google-chrome';
  browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});

  // Scenario 1: a genuinely new signed-in fake reader enters via the primary
  // link, creates a real mark through real toolbar code, and returns to their
  // recent-highlights dashboard. Nothing touches a real API.
  {
    const state=fixture(); const {page,context}=await freshPage(state);
    try {
      await dashboard(page);
      const card=page.locator('.dcp-first-action');
      await card.waitFor({state:'visible'});
      assert.match(await card.textContent(),/از همین‌جا شروع کن/);
      assert.equal(await card.locator('a.dcp-first-pathway').getAttribute('href'),'/plus/pathway.html?id=evidence-literacy');
      await page.screenshot({path:path.join(output,'01-fresh-dashboard.png')});
      check('New reader sees first action card and free pathway');
      await enterFromCTA(page);
      assert.match(await page.locator('.dcp-first-hint').textContent(),/اولین هایلایت شما/);
      check('Dashboard CTA opens actual article with workbench and contextual guide');
      const exact=await selectArticleLine(page);
      assert.ok(exact.includes('بیمار'));
      assert.equal(state.posts,0);
      await page.screenshot({path:path.join(output,'02-selection.png')});
      await save(page,state);
      await page.locator('.dcp-first-hint.is-saved').waitFor({state:'visible'});
      assert.equal(state.posts,1); assert.equal(state.rows.length,1);
      assert.equal(state.rows[0].exact,exact);
      assert.match(await page.locator('mark.dcp-hl').first().textContent(),/بیمار/);
      assert.match(await page.locator('.dcp-first-hint').textContent(),/اولین هایلایت ثبت شد/);
      await page.screenshot({path:path.join(output,'03-confirmed-highlight.png')});
      check('Exactly one API fixture POST resulted in actual marked prose and confirmation');
      await Promise.all([page.waitForURL('**/plus/#dcp-recent-highlights'),page.locator('.dcp-first-hint a').click()]);
      const recent=page.locator('#dcp-recent-highlights .dcp-recent-text').first();
      await recent.waitFor({state:'visible',timeout:20000});
      assert.ok((await recent.textContent()).includes(exact.slice(0,40)));
      assert.equal(await page.locator('.dcp-first-action').count(),0);
      await page.screenshot({path:path.join(output,'04-recent-dashboard.png')});
      check('Saved highlight appears in recent dashboard; starter card disappears');
    } finally { await closeCase(context,state); }
  }
  // Existing reader has a mark in a DIFFERENT article. The account-level
  // count must prevent both starter card and first-mark guide.
  {
    const state=fixture(true); const {page,context}=await freshPage(state);
    try {
      await dashboard(page);
      assert.equal(await page.locator('.dcp-first-action').count(),0);
      await page.goto(origin+article,{waitUntil:'domcontentloaded'});
      await Promise.all([
        page.waitForResponse(r=>r.url().includes('/__mock_api/highlights/recent')),
        page.locator('button.dc-act-primary').first().click({timeout:20000}),
      ]);
      await page.locator('.dcp-toolbar').waitFor({state:'visible'});
      await page.waitForTimeout(100);
      assert.equal(await page.locator('.dcp-first-hint').count(),0);
      check('Existing reader gets normal dashboard and workbench, no guide');
    } finally { await closeCase(context,state); }
  }
  {
    const state=fixture(false,true); const {page,context}=await freshPage(state);
    try {
      await dashboard(page); await enterFromCTA(page); await selectArticleLine(page); await save(page,state);
      await page.locator('.dcp-toast').waitFor({state:'visible'});
      assert.match(await page.locator('.dcp-toast').textContent(),/ثبت هایلایت ناموفق بود/);
      assert.equal(state.posts,1); assert.equal(state.rows.length,0);
      assert.equal(await page.locator('.dcp-first-hint.is-saved').count(),0);
      assert.equal(await page.locator('mark.dcp-hl').count(),0);
      await page.screenshot({path:path.join(output,'05-failed-save.png')});
      check('Rejected save shows error, no mark, no false success');
    } finally { await closeCase(context,state); }
  }
  assert.deepEqual(meta.errors,[], 'No uncaught page errors or Plus feature exceptions');
  check('No uncaught page errors or Plus feature exceptions');
} catch (e) {
  meta.failure=String(e.stack||e); console.error(meta.failure); process.exitCode=1;
} finally {
  if(browser) await browser.close();
  await new Promise(resolve=>server.close(resolve));
  meta.unknownApi=[...new Set(meta.unknownApi)].sort();
  meta.blockedExternalOrigins=[...new Set(meta.blockedExternalOrigins)].sort();
  await fs.writeFile(path.join(output,'result.json'),JSON.stringify(meta,null,2));
  console.log(JSON.stringify(meta,null,2));
}
