import type { FastifyInstance, FastifyReply } from 'fastify';
import { QP_TYPES, QpError, MAX_QP_IMAGE_BYTES, publish, edit, restore, preview, status, source, uploadImage,
  setEnabled, requestWorkflow } from '../services/quick-publish.js';

// Registered INSIDE adminRoutes, after its onRequest requireAdmin hook.
// Owner doc: .dentcast/quick-publish.md
export async function adminQuickPublishRoutes(app: FastifyInstance): Promise<void> {
  const fail = (reply: FastifyReply, err: unknown) => {
    if (err instanceof QpError) return reply.code(err.status).send({ error: err.message });
    const message = (err as Error).message || '';
    if (message.startsWith('qp_storage_')) return reply.code(502).send({ error: 'storage_unavailable', detail: message });
    if (err instanceof SyntaxError) return reply.code(502).send({ error: 'brain_unreadable' });
    throw err;
  };
  const idOf = (p: unknown) => {
    const id = (p as { id?: string }).id ?? '';
    if (!/^[a-z0-9-]{1,40}$/.test(id)) throw new QpError('invalid_id');
    return id;
  };

  app.get('/admin/quick-publish', async () => ({ ...(await status()), types: Object.fromEntries(Object.entries(QP_TYPES).map(([k, t]) => [k, t.label])) }));
  app.put('/admin/quick-publish/enabled', async (request, reply) => {
    const enabled = (request.body as { enabled?: unknown } | null)?.enabled;
    if (typeof enabled !== 'boolean') return reply.code(400).send({ error: 'invalid_enabled' });
    return { ok: true, enabled, ...(await setEnabled(enabled)) };
  });
  // Nothing reaches the full workflow on its own: only what the founder picks here.
  app.post('/admin/quick-publish/workflow', async (request, reply) => {
    const b = (request.body ?? {}) as { ids?: unknown; requested?: unknown };
    if (!Array.isArray(b.ids) || !b.ids.length || b.ids.length > 200 || typeof b.requested !== 'boolean'
      || !b.ids.every(id => typeof id === 'string' && /^[a-z0-9-]{1,40}$/.test(id))) return reply.code(400).send({ error: 'invalid_request' });
    try { return { ok: true, ...(await requestWorkflow(b.ids as string[], b.requested)) }; } catch (err) { return fail(reply, err); }
  });
  app.post('/admin/quick-publish/preview', async (request, reply) => {
    try { return preview((request.body as { body?: unknown } | null)?.body); } catch (err) { return fail(reply, err); }
  });
  app.post('/admin/quick-publish', async (request, reply) => {
    try { return { ok: true, ...(await publish((request.body ?? {}) as Record<string, unknown> as never)) }; } catch (err) { return fail(reply, err); }
  });
  app.get('/admin/quick-publish/:id/source', async (request, reply) => {
    try {
      const s = await source(idOf(request.params));
      return s ?? reply.code(404).send({ error: 'not_found' });
    } catch (err) { return fail(reply, err); }
  });
  app.put('/admin/quick-publish/:id', async (request, reply) => {
    try { return { ok: true, ...(await edit(idOf(request.params), (request.body ?? {}) as never)) }; } catch (err) { return fail(reply, err); }
  });
  app.post('/admin/quick-publish/:id/restore', async (request, reply) => {
    try { return { ok: true, ...(await restore(idOf(request.params))) }; } catch (err) { return fail(reply, err); }
  });
  app.addContentTypeParser(['image/webp', 'image/png', 'image/jpeg', 'image/gif'], { parseAs: 'buffer', bodyLimit: MAX_QP_IMAGE_BYTES }, (_request, body, done) => done(null, body));
  app.post('/admin/quick-publish/media', { bodyLimit: MAX_QP_IMAGE_BYTES }, async (request, reply) => {
    if (!Buffer.isBuffer(request.body)) return reply.code(400).send({ error: 'invalid_image' });
    try { return { ok: true, path: await uploadImage(request.body, String(request.headers['content-type']).split(';')[0]) }; }
    catch (err) { return fail(reply, err); }
  });
}

/** Phone-first panel section. Filed by the admin shell under its H3. */
export function renderQuickPublish(): string {
  return String.raw`
  <h3 style="margin-top:26px">انتشار حداقلی (اضطراری)</h3>
  <div class="muted">برای وقتی که GitHub در دسترس نیست. مطلب مستقیم روی dentcast.ir منتشر می‌شود: صفحه، یک ردیف ته brain، و یک خط در دفتر انتشار حداقلی. بعد از وصل شدن اینترنت، هر مطلبِ این فهرست وارد گیت و ورک‌فلوی کامل می‌شود (انگلیسی، کراس‌لینک، پیلار، DES، هشتگ، Pulse …) و تا آن موقع دیپلوی‌ها جلوی پاک شدنش را می‌گیرند.</div>
  <div id="qpSwitch" class="card qp-switch" hidden>
    <div id="qpSwitchText"></div>
    <button id="qpSwitchBtn" type="button"></button>
  </div>
  <div id="qpStatus" role="status" aria-live="polite" style="margin:10px 0">در حال خواندن…</div>
  <span id="qpWaiting" hidden></span>
  <form id="qpForm" class="qp-form" hidden>
    <input id="qpEditing" type="hidden">
    <div id="qpEditBanner" class="card" hidden></div>
    <label for="qpType">بخش</label><select id="qpType"></select>
    <div id="qpPaperBox" hidden>
      <label><input type="checkbox" id="qpPaper"> خلاصهٔ ابسترکت مقاله</label>
      <div id="qpPaperFields" hidden>
        <label for="qpPaperJournal">کد ژورنال</label><input id="qpPaperJournal" maxlength="16" autocomplete="off" dir="ltr" placeholder="JPD">
        <label for="qpPaperDate">تاریخ مقاله (YYYY-MM-DD)</label><input id="qpPaperDate" maxlength="10" autocomplete="off" dir="ltr" placeholder="2026-01-31">
      </div>
    </div>
    <fieldset class="qp-ask"><legend>این مطلب عکس دارد؟</legend>
      <label><input type="radio" name="qpHasImages" value="yes"> بله</label>
      <label><input type="radio" name="qpHasImages" value="no"> نه</label>
    </fieldset>
    <div id="qpImageBox" hidden>
      <label class="qp-file"><input id="qpImage" type="file" accept="image/webp,image/png,image/jpeg,image/gif" multiple hidden><span>انتخاب عکس‌ها از گوشی</span></label>
      <div class="muted">WebP، PNG، JPEG یا GIF، هر کدام تا ۸ مگابایت. هر عکس بعد از آپلود این‌جا می‌ماند؛ «درج در متن» آن را جای مکان‌نمای متن می‌گذارد. عکسی که در متن درج نکنی، موقع انتشار ته متن می‌آید.</div>
      <div id="qpImages"></div>
    </div>
    <label for="qpTitle">عنوان</label><input id="qpTitle" maxlength="200" autocomplete="off">
    <label for="qpCaption">توضیح کوتاه (کپشن و توضیح متا — ۱ تا ۲ جمله)</label><textarea id="qpCaption" maxlength="400" rows="3"></textarea>
    <label for="qpBody">متن</label>
    <details class="muted"><summary>راهنمای نوشتن</summary>
      <div>بین دو پاراگراف یک خط خالی. «## » اول خط = تیتر. «- » یا «۱. » اول خط = فهرست. **پررنگ**. [متن لینک](/glossary/…). متن باید با یک پاراگراف شروع شود.</div>
    </details>
    <textarea id="qpBody" rows="16" style="width:100%;font-size:16px;line-height:1.9"></textarea>
    <div class="qp-row">
      <button id="qpPreviewBtn" type="button">پیش‌نمایش</button>
    </div>
    <div id="qpDraftNote" class="muted"></div>
    <div id="qpPreview" class="card" hidden></div>
    <div class="qp-row">
      <button id="qpSubmit" type="submit">انتشار روی dentcast.ir</button>
      <button id="qpCancelEdit" type="button" hidden>انصراف از ویرایش</button>
    </div>
    <div id="qpResult" role="status" aria-live="polite"></div>
  </form>
  <h4 style="margin-top:20px">دفتر انتشار حداقلی</h4>
  <div class="muted">بعد از وصل شدن اینترنت هیچ چیز خودبه‌خود به ورک‌فلو نمی‌رود. مطالبی را که می‌خواهی کامل شوند تیک بزن و «بفرست تو ورک‌فلو» را بزن؛ بقیه همان‌طور حداقلی می‌مانند.</div>
  <div id="qpList"></div>
  <div class="qp-row" id="qpRestoreAllRow" hidden>
    <button id="qpRestoreAll" type="button">بازگرداندن همهٔ مطالبی که روی سایت نیستند</button>
  </div>
  <div class="qp-row" id="qpSendRow" hidden>
    <button id="qpSend" type="button">بفرست تو ورک‌فلو</button>
  </div>
  <style>
    .qp-form label{display:block;margin-top:12px}
    .qp-form input,.qp-form select,.qp-form textarea{width:100%;box-sizing:border-box;font-size:16px;font-family:inherit}
    .qp-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
    .qp-row>*{flex:1 1 140px;min-height:44px}
    .qp-row[hidden]{display:none}
    .qp-file span{display:flex;align-items:center;justify-content:center;min-height:44px;border:1px dashed currentColor;border-radius:10px;cursor:pointer}
    #qpPreview img{max-width:100%;height:auto}
    .qp-item{border:1px solid rgba(127,127,127,.35);border-radius:12px;padding:10px 12px;margin:8px 0}
    .qp-item b{display:block}
    .qp-chip{display:inline-block;font-size:.8rem;border-radius:999px;padding:1px 8px;margin-inline-start:6px;border:1px solid currentColor}
    .qp-item .qp-row button{min-height:38px}
    .qp-switch{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:12px 0}
    .qp-switch>div{flex:1 1 220px}
    .qp-switch button{min-height:44px;flex:0 0 auto}
    .qp-item.qp-on{outline:2px solid rgba(11,95,255,.5)}
    .qp-pick{display:flex;gap:8px;align-items:center;margin-top:6px;min-height:36px}
    .qp-pick input{width:auto}
    .qp-ask{margin-top:14px;border:1px solid rgba(127,127,127,.35);border-radius:12px;padding:8px 12px}
    .qp-ask label{display:inline-flex;gap:6px;align-items:center;margin:4px 0 4px 18px;min-height:36px}
    .qp-ask input{width:auto}
    .qp-img{display:flex;gap:10px;align-items:center;flex-wrap:wrap;border:1px solid rgba(127,127,127,.35);border-radius:12px;padding:8px;margin:8px 0}
    .qp-img img{width:84px;height:84px;object-fit:cover;border-radius:8px}
    .qp-img .qp-img-main{flex:1 1 180px}
    .qp-img .qp-row{margin-top:6px}
    .qp-img .qp-in{font-size:.85rem}
  </style>
  <script>
  (function () {
    function el(id) { return document.getElementById(id); }
    var ERR = {
      storage_not_configured: 'دسترسی API به باکت آروان تنظیم نشده (QP_S3_*).',
      storage_unavailable: 'باکت آروان جواب نداد؛ چند لحظه بعد دوباره امتحان کن.',
      template_missing: 'قالب صفحه روی باکت نیست — این قابلیت هنوز یک بار روی dentcast.ir دیپلوی نشده.',
      template_invalid: 'قالب صفحه روی باکت خراب است.', brain_missing: 'dentcast-brain.json روی باکت پیدا نشد.',
      brain_unreadable: 'dentcast-brain.json روی باکت خوانا نیست؛ چیزی منتشر نشد.', ledger_unreadable: 'دفتر انتشار حداقلی خوانا نیست.',
      invalid_type: 'بخش را انتخاب کن.', invalid_title: 'عنوان بین ۳ تا ۲۰۰ حرف.', invalid_caption: 'توضیح کوتاه بین ۱۰ تا ۴۰۰ حرف.',
      invalid_body: 'متن خیلی کوتاه یا خیلی بلند است.', first_block_not_paragraph: 'متن باید با یک پاراگراف معمولی شروع شود، نه تیتر، فهرست یا تصویر.',
      invalid_image_reference: 'یک خط تصویر به فایلی اشاره می‌کند که از این پنل آپلود نشده.', image_not_uploaded: 'تصویری که در متن هست آپلود نشده.',
      invalid_image: 'فقط WebP، PNG، JPEG یا GIF تا ۸ مگابایت.', no_free_address: 'نشانی آزادی برای صفحه پیدا نشد.', id_taken: 'این شناسه در brain هست.',
      not_found: 'پیدا نشد.', already_imported: 'این مطلب وارد گیت شده؛ ویرایشش از این‌جا ممکن نیست.', type_locked: 'بخش مطلب منتشرشده عوض نمی‌شود.',
      brain_entry_moved: 'ردیف این مطلب در brain دست خورده؛ ویرایش از این‌جا ممکن نیست.',
      disabled: 'انتشار حداقلی خاموش است. فقط در قطعی روشنش کن.', ledger_missing: 'دفتر انتشار حداقلی از روی سایت پاک شده؛ اول «بازگرداندن همه» را بزن.', image_too_large: 'عکس بزرگ‌تر از ۸ مگابایت است.', invalid_paper: 'اطلاعات مقاله نامعتبر است.', invalid_paper_journal: 'کد ژورنال فقط حروف بزرگ انگلیسی و رقم باشد (مثلاً JPD).', invalid_paper_date: 'تاریخ مقاله را به شکل YYYY-MM-DD و واقعی بنویس.', paper_only_sharehub: 'خلاصهٔ ابسترکت فقط برای مرور منابع است.', invalid_ref: 'شناسهٔ پیش‌نویس نامعتبر است؛ صفحه را دوباره باز کن.', already_completed: 'این مطلب قبلاً در ورک‌فلو کامل شده.'
    };
    var STATE = { live: 'زنده — منتظر ورود به گیت', imported: 'در گیت — منتظر ورک‌فلوی کامل', completed: 'کامل شد' };
    function msg(e) { return ERR[e] || ('خطا: ' + e); }
    function request(url, opts) {
      return fetch(url, Object.assign({ credentials: 'include', cache: 'no-store' }, opts || {})).then(function (r) {
        // A gateway or Fastify's own 413/415 is not our JSON: name it instead of a parse error.
        return r.json().catch(function () { return { error: r.status === 413 ? 'image_too_large' : r.status === 415 ? 'invalid_image' : 'HTTP ' + r.status }; })
          .then(function (j) {
            if (!r.ok) throw new Error(j.error === 'Payload Too Large' || r.status === 413 ? 'image_too_large' : r.status === 415 ? 'invalid_image' : (j.error || 'HTTP ' + r.status));
            return j;
          });
      });
    }
    function json(method, url, body) { return request(url, { method: method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); }
    function text(tag, value, cls) { var n = document.createElement(tag); n.textContent = value; if (cls) n.className = cls; return n; }

    var form = el('qpForm'), body = el('qpBody'), DRAFT = 'dc-qp-draft', images = [];
    // The phone's own copy for the thumbnail: a just-uploaded file is not worth a round trip to the site.
    var shown = {};
    function hasImages() { var r = form.querySelector('input[name="qpHasImages"]:checked'); return r ? r.value : ''; }
    function setHasImages(v) {
      Array.prototype.forEach.call(form.querySelectorAll('input[name="qpHasImages"]'), function (r) { r.checked = r.value === v; });
      el('qpImageBox').hidden = v !== 'yes';
    }
    // One id per draft, sent with the publish: a retry after a lost response returns the same page.
    var ref = '';
    function newRef() { return 'd' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10); }
    // The abstract-summary box exists only for Share Hub; paper is sent only when it is checked.
    function paperShown() { var on = el('qpType').value === 'sharehub'; el('qpPaperBox').hidden = !on; el('qpPaperFields').hidden = !(on && el('qpPaper').checked); }
    function paperOf() { return el('qpType').value === 'sharehub' && el('qpPaper').checked ? { journal: el('qpPaperJournal').value.trim().toUpperCase(), date: el('qpPaperDate').value.trim() } : undefined; }
    function fields() { var f = { type: el('qpType').value, title: el('qpTitle').value, caption: el('qpCaption').value, body: body.value }, p = paperOf(); if (p) f.paper = p; return f; }
    function fill(v) {
      ref = v.ref || newRef();
      el('qpType').value = v.type || el('qpType').value; el('qpTitle').value = v.title || ''; el('qpCaption').value = v.caption || ''; body.value = v.body || '';
      el('qpPaper').checked = !!v.paper; el('qpPaperJournal').value = v.paper ? v.paper.journal : ''; el('qpPaperDate').value = v.paper ? v.paper.date : ''; paperShown();
      images = Array.isArray(v.images) ? v.images : []; setHasImages(v.hasImages || ''); drawImages();
    }
    function inBody(img) { return body.value.indexOf('](' + img.path + ')') >= 0; }
    // Isolated left-to-right (U+2066 … U+2069) so the image line reads straight in the right-to-left
    // textarea instead of the path scrambled around the caption; the server ignores the two marks.
    function cleanAlt(img) { return (img.alt || '').replace(/[\[\]\n]/g, ' ').trim(); }
    function line(img) { return '\u2066![' + cleanAlt(img) + '](' + img.path + ')\u2069'; }
    // A caption typed after «درج در متن» goes into the line already in the text; the line is what gets published.
    function relabel(img) {
      var at = body.value.indexOf('](' + img.path + ')'), open = at < 0 ? -1 : body.value.lastIndexOf('![', at);
      if (open < 0 || /[\]\n]/.test(body.value.slice(open + 2, at))) return;
      body.value = body.value.slice(0, open + 2) + cleanAlt(img) + body.value.slice(at);
    }
    function drawImages() {
      var box = el('qpImages'); box.textContent = '';
      images.forEach(function (img, i) {
        var card = document.createElement('div'); card.className = 'qp-img';
        var t = document.createElement('img'); t.src = shown[img.path] || ('https://dentcast.ir' + img.path); t.alt = ''; card.appendChild(t);
        var main = document.createElement('div'); main.className = 'qp-img-main';
        var alt = document.createElement('input'); alt.placeholder = 'زیرنویس عکس (اختیاری؛ زیر عکس دیده می‌شود)'; alt.maxLength = 200; alt.value = img.alt || '';
        alt.addEventListener('input', function () { img.alt = alt.value; relabel(img); saveDraft(); });
        main.appendChild(alt);
        main.appendChild(text('div', inBody(img) ? 'در متن درج شده' : 'هنوز در متن نیست — اگر درج نکنی ته متن می‌آید', 'muted qp-in'));
        var row = document.createElement('div'); row.className = 'qp-row';
        var put = text('button', 'درج در متن (جای مکان‌نما)'); put.type = 'button';
        put.onclick = function () { if (!inBody(img)) insert('\n\n' + line(img) + '\n\n'); drawImages(); };
        var drop = text('button', 'حذف از فهرست'); drop.type = 'button';
        drop.onclick = function () { if (inBody(img)) { alert('اول خطِ این عکس را از متن پاک کن.'); return; } images.splice(i, 1); saveDraft(); drawImages(); };
        row.appendChild(put); row.appendChild(drop); main.appendChild(row); card.appendChild(main); box.appendChild(card);
      });
    }
    Array.prototype.forEach.call(form.querySelectorAll('input[name="qpHasImages"]'), function (r) {
      r.addEventListener('change', function () { setHasImages(r.value); saveDraft(); });
    });
    function saveDraft() {
      if (el('qpEditing').value) return;
      try { localStorage.setItem(DRAFT, JSON.stringify(Object.assign(fields(), { images: images, hasImages: hasImages(), ref: ref }))); el('qpDraftNote').textContent = 'پیش‌نویس روی همین گوشی ذخیره شد.'; } catch (e) {}
    }
    ['qpType', 'qpTitle', 'qpCaption', 'qpPaperJournal', 'qpPaperDate'].forEach(function (id) { el(id).addEventListener('input', saveDraft); });
    ['qpType', 'qpPaper'].forEach(function (id) { el(id).addEventListener('change', function () { paperShown(); saveDraft(); }); });
    body.addEventListener('input', function () { saveDraft(); drawImages(); });

    function insert(snippet) {
      var s = body.selectionStart != null ? body.selectionStart : body.value.length, e = body.selectionEnd != null ? body.selectionEnd : s;
      body.value = body.value.slice(0, s) + snippet + body.value.slice(e);
      body.selectionStart = body.selectionEnd = s + snippet.length; saveDraft();
    }
    // Phone photos are often 5–15 MB, or HEIC: redraw anything big or unsupported as a JPEG
    // at most 2000px wide before upload. Smaller files go up as they are.
    var OK_TYPES = ['image/webp', 'image/png', 'image/jpeg', 'image/gif'];
    function prepare(f) {
      if (OK_TYPES.indexOf(f.type) >= 0 && f.size <= 2500000) return Promise.resolve(f);
      if (typeof createImageBitmap !== 'function') return Promise.resolve(f);
      return createImageBitmap(f).then(function (bmp) {
        var scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
        var c = document.createElement('canvas');
        c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
        c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
        return new Promise(function (resolve) { c.toBlob(function (b) { resolve(b || f); }, 'image/jpeg', 0.85); });
      }).catch(function () { return f; });
    }
    el('qpImage').addEventListener('change', function () {
      var files = Array.prototype.slice.call(this.files || []); this.value = '';
      var note = el('qpImageBox').querySelector('.muted'), done = 0, failed = [];
      if (!files.length) return;
      // One at a time: a phone on a weak link should not race eight uploads.
      (function next() {
        var f = files.shift();
        if (!f) {
          note.textContent = done.toLocaleString('fa-IR') + ' عکس آپلود شد' + (failed.length ? ' · ناموفق: ' + failed.join('، ') : '') + '. «درج در متن» هر عکس را جای مکان‌نمای متن می‌گذارد.';
          return;
        }
        note.textContent = 'در حال آپلود ' + f.name + '…';
        prepare(f).then(function (up) {
          return request('/admin/quick-publish/media', { method: 'POST', headers: { 'content-type': up.type }, body: up }).then(function (j) {
            try { shown[j.path] = URL.createObjectURL(up); } catch (e) {}
            return j;
          });
        }).then(function (j) {
          images.push({ path: j.path, alt: '' }); done++; saveDraft(); drawImages();
        }).catch(function (e) { failed.push(f.name + ' (' + msg(e.message) + ')'); }).then(next);
      })();
    });
    function finalBody() {
      var extra = images.filter(function (img) { return !inBody(img); }).map(line);
      return extra.length ? body.value.replace(/\s+$/, '') + '\n\n' + extra.join('\n\n') + '\n' : body.value;
    }
    el('qpPreviewBtn').onclick = function () {
      json('POST', '/admin/quick-publish/preview', { body: finalBody() }).then(function (j) {
        // The panel is not served from dentcast.ir: point uploaded images at the phone's copy or the live site.
        var p = el('qpPreview'); p.hidden = false;
        p.innerHTML = j.html.replace(/src="(\/quick-publish\/media\/[^"]+)"/g, function (m, path) { return 'src="' + (shown[path] || 'https://dentcast.ir' + path) + '"'; });
        if (j.warning) p.insertBefore(text('p', msg(j.warning), 'muted'), p.firstChild);
      }).catch(function (e) { el('qpResult').textContent = msg(e.message); });
    };
    function stopEditing() {
      el('qpEditing').value = ''; el('qpEditBanner').hidden = true; el('qpCancelEdit').hidden = true; el('qpType').disabled = false; el('qpPaper').disabled = false; el('qpPaperJournal').disabled = false; el('qpPaperDate').disabled = false;
      el('qpSubmit').textContent = 'انتشار روی dentcast.ir';
      try { fill(JSON.parse(localStorage.getItem(DRAFT) || '{}')); } catch (e) { fill({}); }
    }
    el('qpCancelEdit').onclick = stopEditing;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var editing = el('qpEditing').value, v = fields();
      if (!editing) v.ref = ref;
      if (!hasImages()) { alert('اول بگو این مطلب عکس دارد یا نه.'); form.querySelector('.qp-ask').scrollIntoView({ behavior: 'smooth' }); return; }
      if (hasImages() === 'yes' && !images.length && !/!\[[^\]]*\]\(/.test(body.value)) {
        if (!confirm('گفتی عکس دارد ولی هنوز عکسی آپلود نشده. بدون عکس منتشر شود؟')) return;
      }
      var tail = images.filter(function (img) { return !inBody(img); }).length;
      v.body = finalBody();
      if (!confirm((editing ? 'نسخهٔ تازه جای صفحهٔ زنده بنشیند؟' : 'روی dentcast.ir منتشر شود؟') + (tail ? '\n' + tail + ' عکسِ درج‌نشده ته متن می‌آید.' : ''))) return;
      el('qpSubmit').disabled = true; el('qpResult').textContent = 'در حال انتشار…';
      (editing ? json('PUT', '/admin/quick-publish/' + encodeURIComponent(editing), v) : json('POST', '/admin/quick-publish', v)).then(function (j) {
        var r = el('qpResult'); r.textContent = (editing ? 'به‌روز شد: ' : 'منتشر شد: ');
        var a = text('a', j.url); a.href = j.url; a.target = '_blank'; a.rel = 'noopener'; r.appendChild(a);
        if (!editing) { try { localStorage.removeItem(DRAFT); } catch (e) {} fill({}); el('qpPreview').hidden = true; }
        else stopEditing();
        load();
      }).catch(function (e) { el('qpResult').textContent = msg(e.message); })
        .then(function () { el('qpSubmit').disabled = false; });
    });

    function row(it) {
      var box = document.createElement('div'); box.className = 'qp-item';
      var b = text('b', it.title); b.appendChild(text('span', it.missing ? 'روی سایت نیست — «بازگرداندن» را بزن' : (STATE[it.state] || it.state), 'qp-chip')); box.appendChild(b);
      box.appendChild(text('div', it.id + ' · ' + it.date + ' · ' + it.path, 'muted'));
      if (it.state !== 'completed' && !it.missing) {
        if (it.workflow_requested_at) {
          var sent = document.createElement('div'); sent.className = 'qp-pick';
          sent.appendChild(text('span', 'فرستاده‌شده به ورک‌فلو — ' + new Date(it.workflow_requested_at).toLocaleDateString('fa-IR'), 'qp-chip'));
          var undo = text('button', 'پس گرفتن'); undo.type = 'button';
          undo.onclick = function () { if (confirm('«' + it.title + '» از ورک‌فلو پس گرفته شود؟ همان‌طور حداقلی می‌ماند.')) sendToWorkflow([it.id], false); };
          sent.appendChild(undo); box.appendChild(sent);
        } else {
          var pick = document.createElement('label'); pick.className = 'qp-pick';
          var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!picked[it.id];
          cb.onchange = function () { picked[it.id] = cb.checked; box.className = 'qp-item' + (cb.checked ? ' qp-on' : ''); drawSend(); };
          pick.appendChild(cb); pick.appendChild(text('span', 'انتخاب برای ورک‌فلو')); box.appendChild(pick);
          if (cb.checked) box.className = 'qp-item qp-on';
        }
      }
      var actions = document.createElement('div'); actions.className = 'qp-row';
      var open = text('a', 'باز کردن'); open.href = 'https://dentcast.ir' + it.path; open.target = '_blank'; open.rel = 'noopener'; actions.appendChild(open);
      if (it.state === 'live' && !it.missing) {
        var ed = text('button', 'ویرایش'); ed.type = 'button'; ed.hidden = !enabledNow;
        ed.onclick = function () {
          request('/admin/quick-publish/' + encodeURIComponent(it.id) + '/source').then(function (s) {
            var found = [], re = /!\[([^\]]*)\]\(([^)\s]+)\)/g, m;
            while ((m = re.exec(s.body))) found.push({ path: m[2], alt: m[1] });
            fill({ type: s.item.type, title: s.item.title, caption: s.item.caption, body: s.body, images: found, hasImages: found.length ? 'yes' : 'no', paper: s.item.paper });
            el('qpEditing').value = it.id; el('qpType').disabled = true; el('qpPaper').disabled = true; el('qpPaperJournal').disabled = true; el('qpPaperDate').disabled = true; el('qpCancelEdit').hidden = false;
            var banner = el('qpEditBanner'); banner.hidden = false; banner.textContent = 'در حال ویرایش ' + it.id + ' — نشانی، شماره و تاریخ انتشار عوض نمی‌شوند؛ «آخرین بازبینی» تاریخ امروز می‌شود.';
            el('qpSubmit').textContent = 'ذخیرهٔ نسخهٔ تازه'; form.scrollIntoView({ behavior: 'smooth' });
          }).catch(function (e) { el('qpResult').textContent = msg(e.message); });
        };
        actions.appendChild(ed);
      }
      if (it.state !== 'completed') {
        var rs = text('button', 'بازگرداندن روی سایت'); rs.type = 'button';
        rs.title = 'اگر دیپلوی‌ای صفحه یا ردیف brain را پاک کرده، از نسخهٔ پشتیبان API برمی‌گرداند.';
        rs.onclick = function () {
          json('POST', '/admin/quick-publish/' + encodeURIComponent(it.id) + '/restore', {}).then(function (j) {
            el('qpResult').textContent = j.restored[0] === 'git_owned'
              ? 'این صفحه در گیت است و نسخهٔ روی سایت از گیت آمده؛ نسخهٔ حداقلی رویش نوشته نشد.'
              : j.restored.length ? ('برگردانده شد: ' + j.restored.join('، ')) : 'همه‌چیز سر جایش بود.';
            load();
          }).catch(function (e) { el('qpResult').textContent = msg(e.message); });
        };
        actions.appendChild(rs);
      }
      box.appendChild(actions);
      return box;
    }
    var picked = {}, items = [], enabledNow = false;
    function pickedIds() { return items.filter(function (it) { return picked[it.id] && !it.workflow_requested_at && it.state !== 'completed'; }).map(function (it) { return it.id; }); }
    function drawSend() {
      var n = pickedIds().length;
      el('qpSendRow').hidden = !n;
      el('qpSend').textContent = 'بفرست تو ورک‌فلو (' + n.toLocaleString('fa-IR') + ' مطلب)';
    }
    function sendToWorkflow(ids, requested) {
      if (requested && !confirm(ids.length.toLocaleString('fa-IR') + ' مطلب برای تکمیل در ورک‌فلوی کامل علامت بخورد؟\nبعد به ایجنت بگو «مطالب انتشار حداقلی که فرستادم رو کامل کن».')) return;
      json('POST', '/admin/quick-publish/workflow', { ids: ids, requested: requested }).then(function () {
        ids.forEach(function (id) { delete picked[id]; });
        el('qpResult').textContent = requested ? 'علامت خورد. ورک‌فلو فقط وقتی شروع می‌شود که به ایجنت بگویی.' : 'از ورک‌فلو پس گرفته شد.';
        load();
      }).catch(function (e) { el('qpResult').textContent = msg(e.message); });
    }
    el('qpRestoreAll').onclick = function () {
      var ids = items.filter(function (it) { return it.missing; }).map(function (it) { return it.id; });
      if (!ids.length || !confirm(ids.length.toLocaleString('fa-IR') + ' مطلب از نسخهٔ پشتیبان روی سایت برگردد؟')) return;
      var done = [], skipped = [];
      (function next() {
        var id = ids.shift();
        if (!id) {
          el('qpResult').textContent = 'برگشت: ' + (done.join('، ') || '—') + (skipped.length ? ' · در گیت بود و دست نخورد: ' + skipped.join('، ') : '');
          load(); return;
        }
        json('POST', '/admin/quick-publish/' + encodeURIComponent(id) + '/restore', {}).then(function (j) {
          (j.restored[0] === 'git_owned' ? skipped : done).push(id);
        }).catch(function (e) { skipped.push(id + ' (' + msg(e.message) + ')'); }).then(next);
      })();
    };
    el('qpSend').onclick = function () { var ids = pickedIds(); if (ids.length) sendToWorkflow(ids, true); };
    el('qpSwitchBtn').onclick = function () {
      var on = el('qpSwitchBtn').getAttribute('data-on') !== '1';
      if (on && !confirm('انتشار حداقلی فقط برای وقتی است که GitHub در دسترس نیست. روشن شود؟')) return;
      json('PUT', '/admin/quick-publish/enabled', { enabled: on }).then(function (j) {
        if (!j.ledger_written) alert('کلید ذخیره شد ولی باکت آروان خبردار نشد؛ تا وقتی خبردار نشود، قفل دیپلوی از روشن بودن پنل خبر ندارد. چند لحظه بعد صفحه را دوباره باز کن.');
        load();
      }).catch(function (e) { el('qpStatus').textContent = msg(e.message); });
    };
    function load() {
      request('/admin/quick-publish').then(function (j) {
        var st = el('qpStatus'), sel = el('qpType');
        if (!sel.options.length) {
          Object.keys(j.types).forEach(function (k) { var o = text('option', j.types[k]); o.value = k; sel.appendChild(o); });
          if (!el('qpEditing').value) { try { fill(JSON.parse(localStorage.getItem(DRAFT) || '{}')); } catch (e) { fill({}); } }
        }
        var sw = el('qpSwitch'), btn = el('qpSwitchBtn');
        sw.hidden = false; btn.setAttribute('data-on', j.enabled ? '1' : '0');
        el('qpSwitchText').textContent = j.enabled
          ? 'روشن — حالت قطعی. بعد از وصل شدن اینترنت خاموشش کن.'
          : 'خاموش. در حالت عادی هر مطلب از ورک‌فلوی کامل منتشر می‌شود؛ این مسیر فقط برای قطعی است.';
        btn.textContent = j.enabled ? 'خاموش کردن' : 'روشن کردن (فقط در قطعی)';
        if (!j.configured) st.textContent = msg('storage_not_configured');
        else if (j.error) st.textContent = msg('storage_unavailable') + ' (' + j.error + ')';
        else if (!j.template) st.textContent = msg('template_missing');
        else st.textContent = j.enabled ? 'آماده. هر انتشار مستقیم روی dentcast.ir می‌نشیند.' : '';
        form.hidden = !(j.enabled && j.configured && j.template && !j.error);
        items = j.items; enabledNow = !!j.enabled;
        el('qpRestoreAllRow').hidden = !j.items.some(function (it) { return it.missing; });
        var open = j.items.filter(function (it) { return it.state !== 'completed' && !it.workflow_requested_at; });
        el('qpWaiting').textContent = String(open.length);
        var list = el('qpList'); list.textContent = '';
        if (!j.items.length) list.appendChild(text('p', 'هنوز چیزی با انتشار حداقلی منتشر نشده.', 'muted'));
        j.items.slice().reverse().forEach(function (it) { list.appendChild(row(it)); });
        drawSend();
      }).catch(function (e) { el('qpStatus').textContent = msg(e.message); });
    }
    load();
  })();
  </script>`;
}
