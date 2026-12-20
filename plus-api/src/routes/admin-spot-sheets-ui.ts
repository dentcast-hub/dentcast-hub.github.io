/**
 * /admin «برگه‌های پایین صفحه» — the bottom sheets of spot.js (`dc-sheet`).
 * One ordered list: the order is the priority, at most one sheet opens per
 * page. Nothing changes on the site until «ذخیره»; «برگشتن به فهرست خود سایت»
 * resumes the published `sheets` of spot/spot-config.json. ✕ removes a sheet
 * from the list (founder's ask: a sheet made by mistake has to be removable);
 * like every other change it reaches the site only with «ذخیره».
 */
export function renderSpotSheets(): string {
  return String.raw`
  <h3 style="margin-top:26px">برگه‌های پایین صفحه</h3>
  <style>
  .sh-intro{color:#4a5f85;font-size:.92rem;line-height:1.9}
  .sh-list{margin-top:12px;border:1px solid #dce4f2;border-radius:16px;overflow:hidden;background:#fff}
  .sh-li{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid #eef2f8;flex-wrap:wrap}
  .sh-li:last-child{border-bottom:0}
  .sh-li.cur{background:#fff8e8}
  .sh-li b{font-size:.95rem;color:#0a1a33}
  .sh-li .sh-meta{flex:1;min-width:160px;color:#62779a;font-size:.82rem}
  .sh-li.off b{color:#9aa3b2}
  .sh-li button{border:1px solid #cfd9ea;background:#fff;border-radius:8px;padding:4px 10px;font:inherit;font-size:.8rem;cursor:pointer}
  .sh-li label{font-size:.82rem;color:#33476b;display:flex;gap:4px;align-items:center}
  .sh-form{margin-top:12px;padding:14px 16px;border:1px solid #dce4f2;border-radius:16px;background:#fff;display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .sh-form[hidden]{display:none}
  .sh-form h4{grid-column:1/-1;margin:0;font-size:1.02rem}
  .sh-f{min-width:0}
  .sh-li button.sh-del{border-color:#f1c4c4;color:#b42318;margin-inline-start:auto}
  @media (max-width:700px){.sh-form{grid-template-columns:1fr;padding:12px}.sh-li .sh-meta{flex-basis:100%;order:2}.sh-li label,.sh-li button{order:3}}
  .sh-f label{display:block;font-size:.82rem;color:#62779a;margin-bottom:4px}
  .sh-f input:not([type=file]):not([type=checkbox]),.sh-f textarea{width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid #cfd9ea;border-radius:10px;font:inherit;background:#fff;color:#0a1a33}
  .sh-f textarea{min-height:64px;resize:vertical}
  .sh-wide{grid-column:1/-1}
  .sh-hint{font-size:.76rem;color:#7a8aa6;margin-top:4px;line-height:1.7}
  .sh-seg{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
  .sh-seg button{border:1px solid #cfd9ea;background:#fff;border-radius:9px;padding:6px 12px;font:inherit;font-size:.84rem;cursor:pointer}
  .sh-seg button.on{background:#0a1a33;color:#fff;border-color:#0a1a33}
  .sh-seg input{width:80px!important}
  .sh-checks{display:flex;gap:14px;flex-wrap:wrap;font-size:.88rem}
  .sh-prev{grid-column:1/-1;border:1px dashed #e2c98a;border-radius:18px 18px 0 0;border-top:3px solid #f5a208;padding:12px 16px;background:#fffaf0;color:#0a1a33}
  .sh-prev .row{display:flex;gap:12px;align-items:center}
  .sh-prev img{width:60px;height:60px;border-radius:12px;object-fit:cover}
  .sh-prev small{display:inline-block;background:#fde9bf;color:#9a6a00;border-radius:999px;padding:2px 10px;font-size:.72rem;font-weight:700}
  .sh-prev strong{display:block;margin-top:4px}
  .sh-prev p{margin:.5rem 0;font-size:.88rem;line-height:1.8;color:#45526a}
  .sh-prev span.cta{display:inline-block;background:#f5a208;color:#fff;border-radius:999px;padding:7px 18px;font-weight:700;font-size:.86rem}
  .sh-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;align-items:center}
  .sh-btn{border:0;border-radius:999px;padding:10px 22px;font:inherit;font-weight:700;cursor:pointer;background:#0b5fff;color:#fff}
  .sh-btn.ghost{background:#fff;color:#0b5fff;border:1px solid #b9c7e0;font-weight:500}
  .sh-btn:disabled{opacity:.55;cursor:default}
  .sh-status{margin-top:12px;padding:10px 14px;border-radius:12px;background:#f1f5fb;color:#33476b;font-size:.9rem;line-height:1.8}
  .sh-status.ok{background:#e8f6ee;color:#17603a}
  .sh-status.err{background:#fdecec;color:#9b1c1c}
  .sh-dirty{font-size:.82rem;color:#b06a00}
  </style>
  <div class="sh-intro">برگه‌ای که چند ثانیه بعد از باز شدن سایت از پایین صفحه بالا می‌آید (تمام‌صفحه نیست). هر برگه اسم، محتوا، تاریخ و قانون‌های خودش را دارد. در هر صفحه حداکثر یک برگه باز می‌شود: اولین برگهٔ این فهرست که همهٔ قانون‌هایش برقرار باشد. کلیک روی دکمهٔ برگه، آن برگه را برای آن دستگاه تمام می‌کند؛ بستن یا «بعداً» یک بار دیدن حساب می‌شود. تا «ذخیره» را نزنی چیزی در سایت عوض نمی‌شود.</div>
  <div id="sheetSource" class="sh-hint"></div>
  <div id="sheetList" class="sh-list" hidden></div>
  <div class="sh-actions">
    <button id="sheetAdd" class="sh-btn ghost" type="button">+ برگهٔ تازه</button>
  </div>
  <form id="sheetForm" class="sh-form" hidden>
    <h4 id="sheetFormTitle">ویرایش برگه</h4>
    <div class="sh-f"><label for="shName">اسم برگه (فقط در پنل دیده می‌شود)</label><input id="shName" maxlength="100"></div>
    <div class="sh-f"><label for="shId">شناسه</label><input id="shId" maxlength="48" dir="ltr"><div class="sh-hint">حروف کوچک انگلیسی، عدد و خط تیره. آمار و شمارش هر دستگاه با همین شناسه است؛ بعد از انتشار عوضش نکن.</div></div>
    <div class="sh-f"><label for="shBadge">برچسب</label><input id="shBadge" maxlength="100"></div>
    <div class="sh-f"><label for="shImage">عکس</label><input id="shImage" dir="ltr" placeholder="/spot/img/…"><div class="sh-seg" style="margin-top:6px"><input id="shUpload" type="file" accept="image/webp,image/png,image/jpeg,image/gif" style="width:auto!important"><button id="shUploadBtn" type="button">آپلود</button></div></div>
    <div class="sh-f sh-wide"><label for="shTitle">تیتر</label><input id="shTitle" maxlength="300"></div>
    <div class="sh-f sh-wide"><label for="shText">متن</label><textarea id="shText" maxlength="2000"></textarea></div>
    <div class="sh-f"><label for="shCta">متن دکمه</label><input id="shCta" maxlength="100"></div>
    <div class="sh-f"><label for="shUrl">لینک دکمه</label><input id="shUrl" maxlength="2000" dir="ltr" placeholder="/plus/…"></div>
    <div class="sh-f"><label for="shStart">شروع (شمسی، مثلاً ۱۴۰۵/۰۹/۲۹)</label><input id="shStart" maxlength="10" placeholder="خالی = از همین حالا"></div>
    <div class="sh-f"><label for="shEnd">پایان (شمسی؛ آخرِ همین روز به وقت تهران خودش خاموش می‌شود)</label><input id="shEnd" maxlength="10" placeholder="خالی = بدون پایان"></div>
    <div class="sh-f"><label for="shDelay">چند ثانیه بعد از باز شدن صفحه</label><input id="shDelay" type="number" min="0" max="600"></div>
    <div class="sh-f"><label for="shScroll">صبر تا اسکرولِ چند درصد صفحه</label><input id="shScroll" type="number" min="0" max="90"><div class="sh-hint">۰ یعنی لازم نیست؛ مثلاً ۴۰ یعنی بعد از این‌که خواننده ۴۰٪ صفحه را پایین رفت.</div></div>
    <div class="sh-f sh-wide"><label>چند بار در هر دستگاه دیده شود</label><div class="sh-seg" id="shViewsSeg"><button type="button" data-v="1">۱ بار</button><button type="button" data-v="2">۲ بار</button><button type="button" data-v="3">۳ بار</button><span>عدد دلخواه:</span><input id="shViews" type="number" min="1" max="100"></div></div>
    <div class="sh-f"><label for="shGap">فاصلهٔ بین دو نمایش (روز)</label><input id="shGap" type="number" min="0" max="365"></div>
    <div class="sh-f"><label>بیننده‌ها</label><div class="sh-checks"><label><input type="checkbox" id="shAudAnon"> لاگین‌نکرده</label><label><input type="checkbox" id="shAudPlus"> لاگین‌کرده</label><label><input type="checkbox" id="shAudPremium"> پریمیوم</label></div></div>
    <div class="sh-f sh-wide"><label for="shExclude">صفحه‌هایی که برگه در آن‌ها باز نمی‌شود (هر خط یک مسیر)</label><textarea id="shExclude" dir="ltr"></textarea><div class="sh-hint">هر صفحه‌ای که مسیرش با یکی از این خط‌ها شروع شود؛ مثلاً /plus/pricing.html</div></div>
    <div class="sh-prev" id="shPreview"></div>
    <div class="sh-actions sh-wide"><button id="shDone" class="sh-btn ghost" type="button">بستن ویرایش</button></div>
  </form>
  <div class="sh-actions">
    <button id="sheetSave" class="sh-btn" type="button" disabled>ذخیره</button>
    <button id="sheetReset" class="sh-btn ghost" type="button">برگشتن به فهرست خود سایت</button>
    <span id="sheetDirty" class="sh-dirty" hidden>تغییرات ذخیره نشده</span>
  </div>
  <div id="sheetStatus" class="sh-status" role="status" aria-live="polite">در حال خواندن…</div>
  <script>
  (function () {
    function el(id) { return document.getElementById(id); }
    function fa(n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); }
    function request(url, opts) {
      return fetch(url, Object.assign({ credentials: 'include', cache: 'no-store' }, opts || {})).then(function (r) {
        return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status); return j; });
      });
    }
    function say(msg, kind) { var s = el('sheetStatus'); s.textContent = msg; s.className = 'sh-status' + (kind ? ' ' + kind : ''); }
    var list = [], stats = {}, cur = -1, uploading = false;
    function dirty(on) { el('sheetDirty').hidden = !on; el('sheetSave').disabled = !on; }
    function blank() {
      return { id: 'sheet-' + Date.now().toString(36), name: 'برگهٔ تازه', enabled: false, badge: '', title: '', text: '', cta: '', url: '', image: null,
        start_fa: '', end_fa: '', delay_s: 10, scroll_pct: 0, max_views: 1, gap_days: 0, audience: ['anon', 'plus'],
        exclude: ['/plus/pricing.html', '/plus/pay-result.html', '/plus/exam.html', '/plus/certificate.html', '/plus/auth-error.html'] };
    }
    function drawList() {
      var box = el('sheetList'); box.innerHTML = ''; box.hidden = !list.length;
      list.forEach(function (s, i) {
        var row = document.createElement('div');
        row.className = 'sh-li' + (i === cur ? ' cur' : '') + (s.enabled ? '' : ' off');
        var name = document.createElement('b'); name.textContent = s.name || s.id;
        var meta = document.createElement('span'); meta.className = 'sh-meta';
        var st = stats[s.id] || { views: 0, clicks: 0 };
        meta.textContent = (s.start_fa || 'از حالا') + ' تا ' + (s.end_fa || 'بدون پایان') + ' · ' + fa(s.max_views) + ' بار در هر دستگاه · دیده‌شده ' + fa(st.views) + ' · کلیک ' + fa(st.clicks);
        var on = document.createElement('label'); var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!s.enabled;
        cb.onchange = function () { s.enabled = cb.checked; dirty(true); drawList(); };
        on.append(cb, document.createTextNode(' روشن'));
        var up = document.createElement('button'); up.type = 'button'; up.textContent = '↑'; up.title = 'اولویت بالاتر'; up.disabled = i === 0;
        up.onclick = function () { var t = list[i - 1]; list[i - 1] = s; list[i] = t; if (cur === i) cur--; else if (cur === i - 1) cur++; dirty(true); drawList(); };
        var down = document.createElement('button'); down.type = 'button'; down.textContent = '↓'; down.title = 'اولویت پایین‌تر'; down.disabled = i === list.length - 1;
        down.onclick = function () { var t = list[i + 1]; list[i + 1] = s; list[i] = t; if (cur === i) cur++; else if (cur === i + 1) cur--; dirty(true); drawList(); };
        var edit = document.createElement('button'); edit.type = 'button'; edit.textContent = 'ویرایش';
        edit.onclick = function () { openForm(i); };
        var del = document.createElement('button'); del.type = 'button'; del.className = 'sh-del'; del.textContent = '✕'; del.title = 'حذف از فهرست'; del.setAttribute('aria-label', 'حذف «' + (s.name || s.id) + '»');
        del.onclick = function () {
          if (!confirm('«' + (s.name || s.id) + '» از فهرست حذف شود؟ با «ذخیره» روی سایت هم اعمال می‌شود.')) return;
          list.splice(i, 1);
          if (cur === i) { cur = -1; el('sheetForm').hidden = true; } else if (cur > i) cur--;
          dirty(true); drawList();
        };
        row.append(name, meta, on, up, down, edit, del);
        box.appendChild(row);
      });
    }
    var F = { shName: 'name', shId: 'id', shBadge: 'badge', shImage: 'image', shTitle: 'title', shText: 'text', shCta: 'cta', shUrl: 'url', shStart: 'start_fa', shEnd: 'end_fa' };
    var N = { shDelay: 'delay_s', shScroll: 'scroll_pct', shViews: 'max_views', shGap: 'gap_days' };
    function openForm(i) {
      cur = i; var s = list[i];
      Object.keys(F).forEach(function (k) { el(k).value = s[F[k]] || ''; });
      Object.keys(N).forEach(function (k) { el(k).value = s[N[k]]; });
      el('shAudAnon').checked = s.audience.indexOf('anon') >= 0;
      el('shAudPlus').checked = s.audience.indexOf('plus') >= 0;
      el('shAudPremium').checked = s.audience.indexOf('premium') >= 0;
      el('shExclude').value = (s.exclude || []).join('\n');
      el('sheetFormTitle').textContent = 'ویرایش: ' + (s.name || s.id);
      el('sheetForm').hidden = false; segs(); preview(); drawList();
    }
    function readForm() {
      if (cur < 0) return;
      var s = list[cur];
      Object.keys(F).forEach(function (k) { s[F[k]] = el(k).value.trim(); });
      if (!s.image) s.image = null;
      Object.keys(N).forEach(function (k) { s[N[k]] = Number(el(k).value); });
      s.audience = [['shAudAnon', 'anon'], ['shAudPlus', 'plus'], ['shAudPremium', 'premium']].filter(function (p) { return el(p[0]).checked; }).map(function (p) { return p[1]; });
      s.exclude = el('shExclude').value.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
    }
    function segs() {
      var v = Number(el('shViews').value);
      Array.prototype.forEach.call(el('shViewsSeg').querySelectorAll('button'), function (b) { b.classList.toggle('on', Number(b.getAttribute('data-v')) === v); });
    }
    function preview() {
      var p = el('shPreview'); p.innerHTML = '';
      var row = document.createElement('div'); row.className = 'row';
      if (el('shImage').value.trim()) { var img = document.createElement('img'); img.src = el('shImage').value.trim(); img.alt = ''; row.appendChild(img); }
      var head = document.createElement('div');
      if (el('shBadge').value.trim()) { var b = document.createElement('small'); b.textContent = el('shBadge').value.trim(); head.appendChild(b); }
      var t = document.createElement('strong'); t.textContent = el('shTitle').value.trim() || '(بدون تیتر)'; head.appendChild(t);
      row.appendChild(head); p.appendChild(row);
      if (el('shText').value.trim()) { var x = document.createElement('p'); x.textContent = el('shText').value.trim(); p.appendChild(x); }
      if (el('shCta').value.trim()) { var c = document.createElement('span'); c.className = 'cta'; c.textContent = el('shCta').value.trim(); p.appendChild(c); }
    }
    el('sheetForm').addEventListener('input', function () { readForm(); segs(); preview(); dirty(true); drawList(); });
    el('sheetForm').addEventListener('change', function () { readForm(); dirty(true); drawList(); });
    Array.prototype.forEach.call(el('shViewsSeg').querySelectorAll('button'), function (b) {
      b.onclick = function () { el('shViews').value = b.getAttribute('data-v'); readForm(); segs(); dirty(true); drawList(); };
    });
    el('shDone').onclick = function () { readForm(); cur = -1; el('sheetForm').hidden = true; drawList(); };
    el('sheetAdd').onclick = function () { readForm(); list.push(blank()); dirty(true); openForm(list.length - 1); };
    el('shUploadBtn').onclick = function () {
      var file = el('shUpload').files[0];
      if (uploading) return;
      if (!file) { say('اول یک فایل تصویر انتخاب کن، بعد «آپلود» را بزن.', 'err'); return; }
      if (file.size > 5 * 1024 * 1024 || ['image/webp', 'image/png', 'image/jpeg', 'image/gif'].indexOf(file.type) < 0) { say('نوع یا حجم تصویر مجاز نیست.', 'err'); return; }
      uploading = true; el('shUploadBtn').disabled = true; say('در حال آپلود تصویر…');
      request('/admin/spot/image', { method: 'POST', headers: { 'content-type': file.type }, body: file }).then(function (j) {
        el('shImage').value = j.image; readForm(); preview(); dirty(true);
        say('تصویر آپلود شد. چند دقیقه طول می‌کشد تا روی سایت منتشر شود؛ بعد «ذخیره» را بزن.', 'ok');
      }).catch(function (e) { say('آپلود نشد: ' + e.message, 'err'); })
        .finally(function () { uploading = false; el('shUploadBtn').disabled = false; });
    };
    function payload() {
      return { sheets: list.map(function (s) {
        return { id: s.id, name: s.name, enabled: s.enabled, badge: s.badge, title: s.title, text: s.text, cta: s.cta, url: s.url,
          image: s.image || null, start: s.start_fa || null, end: s.end_fa || null, delay_s: s.delay_s, scroll_pct: s.scroll_pct,
          max_views: s.max_views, gap_days: s.gap_days, audience: s.audience, exclude: s.exclude };
      }) };
    }
    el('sheetSave').onclick = function () {
      readForm();
      for (var i = 0; i < list.length; i++) {
        var s = list[i];
        if (!/^[a-z0-9][a-z0-9-]{0,47}$/.test(s.id)) { say('شناسهٔ «' + (s.name || s.id) + '» درست نیست: فقط حروف کوچک انگلیسی، عدد و خط تیره.', 'err'); openForm(i); return; }
        if (!s.audience.length) { say('برای «' + s.name + '» دست‌کم یک گروه بیننده انتخاب کن.', 'err'); openForm(i); return; }
        if (s.enabled && !(s.title || s.text)) { say('«' + s.name + '» روشن است ولی تیتر و متن ندارد.', 'err'); openForm(i); return; }
        if (s.cta && !s.url) { say('«' + s.name + '» متن دکمه دارد ولی لینک ندارد.', 'err'); openForm(i); return; }
      }
      el('sheetSave').disabled = true; say('در حال ذخیره…');
      request('/admin/spot/sheets', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload()) })
        .then(function () { dirty(false); el('sheetSource').textContent = 'این فهرست در پنل ذخیره شده و جای فهرست خود سایت را گرفته است.'; say('ذخیره شد. از بازدید بعدی روی سایت اعمال می‌شود.', 'ok'); return load(true); })
        .catch(function (e) { el('sheetSave').disabled = false; say(e.message === 'invalid_sheets' ? 'ذخیره نشد: یکی از برگه‌ها درست پر نشده (تاریخ شمسی، لینک، عکس یا عددها را ببین).' : 'ذخیره نشد: ' + e.message, 'err'); });
    };
    el('sheetReset').onclick = function () {
      if (!confirm('فهرستِ ذخیره‌شده در پنل کنار گذاشته شود و فهرست خود سایت (spot-config.json) برگردد؟')) return;
      request('/admin/spot/sheets/reset', { method: 'POST' }).then(function () { say('فهرست خود سایت برقرار شد.', 'ok'); return load(); })
        .catch(function (e) { say('انجام نشد: ' + e.message, 'err'); });
    };
    function load(keepStatus) {
      return request('/admin/spot/sheets').then(function (j) {
        stats = j.stats || {};
        var src = j.sheets || j.published;
        el('sheetSource').textContent = j.sheets ? 'این فهرست در پنل ذخیره شده و جای فهرست خود سایت را گرفته است.'
          : j.published ? 'این فهرستِ خود سایت است (spot-config.json). هر تغییری این‌جا با «ذخیره» جای کل آن را می‌گیرد.'
          : 'فهرست خود سایت خوانده نشد؛ چیزی که این‌جا بسازی و ذخیره کنی جای آن را می‌گیرد.';
        list = (src || []).map(function (s) { return Object.assign(blank(), s); });
        cur = -1; el('sheetForm').hidden = true; drawList(); dirty(false);
        if (!keepStatus) say(list.length ? 'آماده.' : 'هنوز برگه‌ای نیست. «+ برگهٔ تازه» را بزن.');
      }).catch(function (e) { say('خوانده نشد: ' + e.message, 'err'); });
    }
    load();
  })();
  </script>`;
}
