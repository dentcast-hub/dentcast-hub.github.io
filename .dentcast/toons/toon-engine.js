// DentCast toon engine: fixed cast, clinic sets, props, captions.
// Load from a clip page with <script src="toon-engine.js"></script>, then build the
// scene SVG string and define render(t) and END (see template.html).
// Coordinates: stage 1080x1920. Character local frame: hip at (0,0), head centre (0,-265), r=100.

// ---------- helpers ----------
const OL = '#1d1b22', SK = '#f4f4f2';
const $ = id => document.getElementById(id);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, b) => cl((t - a) / (b - a));              // progress of t inside [a,b]
const eo = x => 1 - Math.pow(1 - x, 3), ei = x => x * x * x;
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const back = x => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, p) => a + (b - a) * p;
const at = (id, k, v) => { const e = $(id); if (e) e.setAttribute(k, v); };
const tf = (id, v) => at(id, 'transform', v);
const op = (id, v) => { const e = $(id); if (e) e.style.opacity = v; };
const FA = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
let rs = 7; const rnd = () => { rs = (rs * 16807) % 2147483647; return rs / 2147483647; };
function place(id, x, y, s = 1, r = 0) { tf(id, `translate(${x} ${y}) rotate(${r}) scale(${s})`); }
// camera: world point (fx,fy) shown at screen (sx,sy) with zoom z
function cam(id, fx, fy, z, sx = 540, sy = 860) { tf(id, `translate(${sx} ${sy}) scale(${z}) translate(${-fx} ${-fy})`); }

function stk(id, pts, col, w) {
  const s = pts.map(p => p.join(',')).join(' ');
  return `<polyline id="${id}o" points="${s}" fill="none" stroke="${OL}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<polyline id="${id}i" points="${s}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function setStk(id, pts) { const s = pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '); at(id + 'o', 'points', s); at(id + 'i', 'points', s); if ($(id + 'h')) at(id + 'h', 'points', s); }

// ---------- body ----------
const HY = -265, HR = 100, SHY = -150;
const SHX = {}, PERSON_FACE = {};
function person(id, o) {
  PERSON_FACE[id] = o.face || null;
  let s = `<g id="${id}">` + (o.cape || '');   // cape: drawn behind the legs
  if (o.legs !== false) {
    s += stk(id + '_lgL', [[-24, -4], [-28, 170]], o.pants, 24) + stk(id + '_lgR', [[24, -4], [28, 170]], o.pants, 24);
    if (o.foot) s += `<g id="${id}_shL">${o.foot}</g><g id="${id}_shR"><g transform="scale(-1 1)">${o.foot}</g></g>`;   // custom footwear (left foot, mirrored)
    else {
    s += `<path id="${id}_shL" d="M-62 172 Q-62 152 -36 154 L-14 156 Q-8 186 -20 188 L-58 188 Q-66 186 -62 172Z" fill="${o.shoe || '#f4f4f2'}" stroke="${OL}" stroke-width="7"/>`;
    s += `<path id="${id}_shR" d="M62 172 Q62 152 36 154 L14 156 Q8 186 20 188 L58 188 Q66 186 62 172Z" fill="${o.shoe || '#f4f4f2'}" stroke="${OL}" stroke-width="7"/>`;
    }
  }
  s += o.behind || '';
  s += `<path d="${o.body || 'M-48 -168 Q0 -178 48 -168 Q70 -160 76 -126 L58 -116 L62 0 L-62 0 L-58 -116 L-76 -126 Q-70 -160 -48 -168Z'}" fill="${o.shirt}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>`;
  s += o.torso || '';
  s += `<g id="${id}_head"><g>${o.headBack || ''}</g>${o.headShape || `<circle cx="0" cy="${HY}" r="${HR}" fill="${SK}" stroke="${OL}" stroke-width="8"/>`}<g>${o.headSkin || ''}</g><g id="${id}_f"></g><g>${o.headX || ''}</g></g>`;
  for (const sd of ['L', 'R']) {
    SHX[id] = o.shoulder || 56; const x = sd == 'L' ? -SHX[id] : SHX[id];   // o.shoulder: wider frame (default 56)
    s += `<g id="${id}_arm${sd}">` + stk(id + '_a' + sd, [[x, SHY], [x, -60], [x, -20]], o.arm || SK, 12) +
      (o.hairyArms ? `<defs><pattern id="hairTex" width="11" height="9" patternUnits="userSpaceOnUse"><path d="M2 7 Q4 3 3 1 M7 8 Q9 5 9 2" fill="none" stroke="#3a2a22" stroke-width="1.8" stroke-linecap="round"/></pattern></defs><polyline id="${id}_a${sd}h" points="${x},${SHY} ${x},-60 ${x},-20" fill="none" stroke="url(#hairTex)" stroke-width="12" stroke-linecap="round"/>` : '') +
      `<circle id="${id}_hd${sd}" cx="${x}" cy="-20" r="20" fill="${o.hand || SK}" stroke="${OL}" stroke-width="7"/>` +
      (o.rings ? `<g id="${id}_rg${sd}" transform="translate(${x} -20)"><ellipse cx="0" cy="11" rx="14" ry="6" fill="#e0b43a" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="6" r="5" fill="#fff6c8" stroke="${OL}" stroke-width="2"/>
 <path id="${id}_sp${sd}" d="M16 -26 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z" fill="#fff6c8" stroke="#e0b43a" stroke-width="2"/></g>` : '') + `</g>`;
  }
  s += `<g id="${id}_held"></g>`;
  return s + '</g>';
}
// arm: shoulder -> hand target (local coords) with an elbow; bend 1 or -1 picks the elbow side
function arm(id, sd, hx, hy, bend = 1, L = 135) {
  const sw = SHX[id] || 56, sx = sd == 'L' ? -sw : sw, sy = SHY, dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy) || 1;
  let ex, ey;
  if (d >= L) { ex = sx + dx / 2; ey = sy + dy / 2; }
  else { const h = Math.sqrt((L / 2) ** 2 - (d / 2) ** 2); ex = sx + dx / 2 - dy / d * h * bend; ey = sy + dy / 2 + dx / d * h * bend; }
  setStk(id + '_a' + sd, [[sx, sy], [ex, ey], [hx, hy]]); at(id + '_hd' + sd, 'cx', hx); at(id + '_hd' + sd, 'cy', hy); if ($(id + '_rg' + sd)) tf(id + '_rg' + sd, `translate(${hx} ${hy})`);
}
// legs: len 170 standing, about 80 seated; swing/lift animate walking (swing=sin(t*12)*.35, lift=t*12)
function legs(id, len = 170, swing = 0, lift = 0) {
  const fL = [-28 + swing * 60, -4 + len - Math.max(0, Math.sin(lift)) * 25], fR = [28 - swing * 60, -4 + len - Math.max(0, -Math.sin(lift)) * 25];
  setStk(id + '_lgL', [[-24, -4], fL]); setStk(id + '_lgR', [[24, -4], fR]);
  tf(id + '_shL', `translate(${fL[0] + 28} ${fL[1] - 170})`); tf(id + '_shR', `translate(${fR[0] - 28} ${fR[1] - 170})`);
}

// ---------- faces ----------
// expressions: neutral think shock yawn sleepy happy relief worried panic sus pain confused bite proud
// lx, ly in -1..1 move the pupils (gaze); extra is SVG appended to the face (e.g. sweat()).
const EXPRESSIONS = ['neutral', 'think', 'shock', 'yawn', 'sleepy', 'happy', 'relief', 'worried', 'panic', 'sus', 'pain', 'confused', 'bite', 'proud'];
function face(id, e, lx = 0, ly = 0, extra = '') {
  if (PERSON_FACE[id]) { const f = $(id + '_f'); if (f) f.innerHTML = PERSON_FACE[id](e, lx, ly, extra); return; }
  const Y = HY, ey = Y - 12;
  const eye = (x, r = 21) => `<circle cx="${x}" cy="${ey}" r="${r}" fill="#fff" stroke="${OL}" stroke-width="6"/><circle cx="${x + lx * 9}" cy="${ey + ly * 9}" r="${r * .43}" fill="${OL}"/>`;
  const hap = x => `<path d="M${x - 18} ${ey + 4} Q${x} ${ey - 18} ${x + 18} ${ey + 4}" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>`;
  const shut = x => `<path d="M${x - 18} ${ey} Q${x} ${ey + 10} ${x + 18} ${ey}" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>`;
  const half = x => `<circle cx="${x}" cy="${ey}" r="20" fill="#fff" stroke="${OL}" stroke-width="6"/><circle cx="${x + lx * 8}" cy="${ey + 5}" r="8" fill="${OL}"/><path d="M${x - 22} ${ey - 2} L${x + 22} ${ey - 2}" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M${x - 21} ${ey - 4} A21 21 0 0 1 ${x + 21} ${ey - 4}Z" fill="${SK}"/>`;
  const xe = x => `<path d="M${x - 14} ${ey - 14} L${x + 10} ${ey} L${x - 14} ${ey + 14}" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" transform="${x < 0 ? '' : `rotate(180 ${x} ${ey})`}"/>`;
  const br = (x, a, dy = 0) => `<line x1="${x - 17}" y1="${ey - 40 + dy}" x2="${x + 17}" y2="${ey - 40 + dy}" stroke="${OL}" stroke-width="10" stroke-linecap="round" transform="rotate(${x < 0 ? a : -a} ${x} ${ey - 40 + dy})"/>`;
  const M = {
    flat: `<path d="M-20 ${Y + 48} L20 ${Y + 48}" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`,
    smile: `<path d="M-32 ${Y + 36} Q0 ${Y + 40} 32 ${Y + 36} Q26 ${Y + 78} 0 ${Y + 80} Q-26 ${Y + 78} -32 ${Y + 36}Z" fill="${OL}"/><path d="M-14 ${Y + 66} Q0 ${Y + 58} 14 ${Y + 66} Q8 ${Y + 78} 0 ${Y + 79} Q-8 ${Y + 78} -14 ${Y + 66}Z" fill="#d9534f"/>`,
    frown: `<path d="M-26 ${Y + 62} Q0 ${Y + 34} 26 ${Y + 62}" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`,
    o: `<ellipse cx="0" cy="${Y + 56}" rx="15" ry="20" fill="${OL}"/>`,
    yawn: `<ellipse cx="0" cy="${Y + 56}" rx="22" ry="34" fill="${OL}"/><ellipse cx="0" cy="${Y + 74}" rx="12" ry="10" fill="#d9534f"/>`,
    wavy: `<path d="M-30 ${Y + 54} Q-15 ${Y + 42} 0 ${Y + 54} Q15 ${Y + 66} 30 ${Y + 54}" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`,
    smirk: `<path d="M-24 ${Y + 52} Q4 ${Y + 60} 26 ${Y + 44}" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`,
    teeth: `<path d="M-30 ${Y + 44} L30 ${Y + 44} L26 ${Y + 68} L-26 ${Y + 68}Z" fill="#fff" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><line x1="-28" y1="${Y + 56}" x2="28" y2="${Y + 56}" stroke="${OL}" stroke-width="4"/>`,
    closed: `<path d="M-22 ${Y + 52} L22 ${Y + 52}" stroke="${OL}" stroke-width="12" stroke-linecap="round"/>`,
  };
  let s = '';
  switch (e) {
    case 'neutral': s = eye(-36) + eye(36) + M.flat; break;
    case 'think': s = half(-36) + half(36) + br(-36, 14, 6) + br(36, 14, 6) + M.flat.replace('-20', '-6'); break;
    case 'shock': s = eye(-38, 27) + eye(38, 27) + br(-38, -12, -14) + br(38, -12, -14) + M.o; break;
    case 'yawn': s = shut(-36) + shut(36) + M.yawn; break;
    case 'sleepy': s = half(-36) + half(36) + M.flat; break;
    case 'happy': s = hap(-36) + hap(36) + M.smile; break;
    case 'relief': s = shut(-36) + shut(36) + br(-36, -16, -4) + br(36, -16, -4) + M.smile; break;
    case 'worried': s = eye(-36) + eye(36) + br(-36, -20, -6) + br(36, -20, -6) + M.wavy; break;
    case 'panic': s = eye(-38, 26) + eye(38, 26) + br(-38, -22, -14) + br(38, -22, -14) + M.teeth; break;
    case 'sus': s = half(-36) + eye(36, 19) + br(-36, 16, 4) + br(36, -14, -10) + M.smirk; break;
    case 'pain': s = xe(-36) + xe(36) + br(-36, -18, -4) + br(36, -18, -4) + M.frown; break;
    case 'confused': s = eye(-36) + eye(36, 17) + br(-36, 0, -8) + br(36, -24, -14) + M.wavy; break;
    case 'bite': s = eye(-36) + eye(36) + M.closed; break;
    case 'proud': s = hap(-36) + hap(36) + M.smirk; break;
  }
  const f = $(id + '_f'); if (f) f.innerHTML = s + extra;
}
// cached face: call every frame, redraws only on change
const _lastFace = {};
function F(id, e, lx = 0, ly = 0, extra = '') { const k = e + lx.toFixed(2) + ly.toFixed(2) + extra; if (_lastFace[id] === k) return; _lastFace[id] = k; face(id, e, lx, ly, extra); }
const sweat = (x = 70, y = HY - 40) => `<path d="M${x} ${y} Q${x + 14} ${y + 22} ${x + 8} ${y + 30} Q${x} ${y + 36} ${x - 6} ${y + 28} Q${x - 8} ${y + 18} ${x} ${y}Z" fill="#8ed3f0" stroke="${OL}" stroke-width="5"/>`;

// ---------- the fixed cast (README.md: character sheet) ----------
// دکتر اصغر: blue scrubs, light blue gloves, dark hair, loupes on the forehead (class .loupe, can be lowered)
const DR_ASGHAR = {
  shirt: '#3e6a8a', pants: '#3e6a8a', hand: '#8fd0ea', shoe: '#f4f4f2',
  headX: `<path d="M-92 ${HY - 30} Q-96 ${HY - 104} 0 ${HY - 104} Q96 ${HY - 104} 92 ${HY - 30} Q70 ${HY - 70} 0 ${HY - 72} Q-70 ${HY - 70} -92 ${HY - 30}Z" fill="#2b2b33" stroke="${OL}" stroke-width="7"/>
 <g class="loupe"><rect x="-58" y="${HY - 80}" width="116" height="12" rx="6" fill="#55565e" stroke="${OL}" stroke-width="5"/><rect x="-46" y="${HY - 92}" width="30" height="34" rx="6" fill="#2b2b33" stroke="${OL}" stroke-width="5"/><rect x="16" y="${HY - 92}" width="30" height="34" rx="6" fill="#2b2b33" stroke="${OL}" stroke-width="5"/></g>`,
  torso: `<path d="M-40 -170 Q0 -150 40 -170 L36 -150 Q0 -132 -36 -150Z" fill="#a8d8ec" stroke="${OL}" stroke-width="6"/><line x1="0" y1="-160" x2="0" y2="-125" stroke="${OL}" stroke-width="5"/>`
};
// آقا محمود: brown jacket, bald with grey side tufts, grey mustache, bag strap across the chest
const MAHMOUD = {
  shirt: '#8a5a3c', pants: '#4a5866',
  headX: `<path d="M-100 ${HY + 6} Q-108 ${HY - 34} -86 ${HY - 56} Q-80 ${HY - 26} -96 ${HY + 12}Z" fill="#b9b9b9" stroke="${OL}" stroke-width="6"/><path d="M100 ${HY + 6} Q108 ${HY - 34} 86 ${HY - 56} Q80 ${HY - 26} 96 ${HY + 12}Z" fill="#b9b9b9" stroke="${OL}" stroke-width="6"/>
 <path d="M-46 ${HY + 34} Q-30 ${HY + 16} 0 ${HY + 26} Q30 ${HY + 16} 46 ${HY + 34} Q40 ${HY + 44} 0 ${HY + 38} Q-40 ${HY + 44} -46 ${HY + 34}Z" fill="#9a9a9a" stroke="${OL}" stroke-width="6"/><path d="M-40 ${HY - 82} Q-20 ${HY - 92} 0 ${HY - 90}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".9"/>`,
  torso: `<path d="M-6 -168 L-26 -120 L0 -96 L26 -120 L6 -168Z" fill="#e8dcc6" stroke="${OL}" stroke-width="6"/><line x1="-40" y1="-166" x2="50" y2="-10" stroke="#5a3a26" stroke-width="10"/>`
};
// عباس آقا: آقا محمود's brother, a recurring side character who makes irrelevant or wrong requests; flat cap,
// thick black mustache, black sideburns, olive jacket. The main patient stays آقا محمود.
const ABBAS = {
  shirt: '#4e6b4a', pants: '#3a3a44', shoe: '#2e2b2b',
  headX: `<path d="M-100 ${HY + 4} Q-106 ${HY - 26} -90 ${HY - 40} Q-82 ${HY - 16} -94 ${HY + 10}Z" fill="#2b2b33" stroke="${OL}" stroke-width="5"/><path d="M100 ${HY + 4} Q106 ${HY - 26} 90 ${HY - 40} Q82 ${HY - 16} 94 ${HY + 10}Z" fill="#2b2b33" stroke="${OL}" stroke-width="5"/>
 <path d="M-98 ${HY - 34} Q-100 ${HY - 106} 0 ${HY - 108} Q92 ${HY - 106} 100 ${HY - 46} L156 ${HY - 34} Q158 ${HY - 18} 98 ${HY - 24} Q0 ${HY - 44} -98 ${HY - 34}Z" fill="#6b5f55" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M-60 ${HY - 72} Q0 ${HY - 90} 70 ${HY - 70}" fill="none" stroke="#5a5048" stroke-width="6"/>
 <path d="M-58 ${HY + 36} Q-34 ${HY + 10} 0 ${HY + 24} Q34 ${HY + 10} 58 ${HY + 36} Q48 ${HY + 54} 0 ${HY + 42} Q-48 ${HY + 54} -58 ${HY + 36}Z" fill="#2b2b33" stroke="${OL}" stroke-width="5"/>`,
  torso: `<path d="M-30 -170 L0 -128 L30 -170" fill="#e8dcc6" stroke="${OL}" stroke-width="6"/><line x1="0" y1="-128" x2="0" y2="-10" stroke="${OL}" stroke-width="5"/><rect x="18" y="-110" width="30" height="24" rx="4" fill="#45603f" stroke="${OL}" stroke-width="4"/>`
};
// سلطان: a fake dentist with no licence ("نادندانپزشک"), more confident than anyone; dirty white coat buttoned
// every other button, bald with a thin comb-over, stubble, pencil behind the ear. Works in SET.basement.
const SOLTAN = {
  shirt: '#d8d2c0', pants: '#5a5048',
  // dirty blue slippers over white socks
  foot: `<path d="M-40 136 L-16 136 L-14 166 L-42 166Z" fill="#f2f2ee" stroke="${OL}" stroke-width="6"/>
 <path d="M-70 185 Q-70 178 -60 178 L-8 178 Q-2 185 -8 192 L-62 192 Q-72 190 -70 185Z" fill="#4f78a0" stroke="${OL}" stroke-width="6"/>
 <path d="M-64 179 Q-64 156 -40 158 L-14 160 Q-8 170 -12 179Z" fill="#f2f2ee" stroke="${OL}" stroke-width="6"/>
 <path d="M-66 180 Q-64 160 -48 158 L-38 159 Q-32 168 -30 180Z" fill="#4f78a0" stroke="${OL}" stroke-width="6"/>
 <circle cx="-50" cy="186" r="3" fill="#5e5540"/><circle cx="-24" cy="186" r="3" fill="#5e5540"/><circle cx="-54" cy="170" r="3" fill="#5e5540"/>`,
  headX: `<path d="M-98 ${HY + 14} Q-108 ${HY - 20} -90 ${HY - 44} Q-82 ${HY - 16} -88 ${HY + 18}Z M98 ${HY + 14} Q108 ${HY - 20} 90 ${HY - 44} Q82 ${HY - 16} 88 ${HY + 18}Z" fill="#2b2b33" stroke="${OL}" stroke-width="5"/><g fill="none" stroke="#2b2b33" stroke-width="4" stroke-linecap="round"><path d="M-92 ${HY - 30} Q-40 ${HY - 90} 50 ${HY - 80} Q74 ${HY - 74} 88 ${HY - 48}"/><path d="M-94 ${HY - 20} Q-36 ${HY - 76} 46 ${HY - 66} Q70 ${HY - 60} 80 ${HY - 40}"/><path d="M-90 ${HY - 36} Q-50 ${HY - 92} 20 ${HY - 88}"/></g>
 ${[[-60, 58], [-48, 70], [-34, 78], [-18, 84], [0, 86], [18, 84], [34, 78], [48, 70], [60, 58], [-40, 60], [40, 60], [-24, 72], [24, 72], [-70, 40], [70, 40]].map(([x, y]) => `<circle cx="${x}" cy="${HY + y}" r="3" fill="#6b6b70"/>`).join('')}
 <g transform="rotate(-62 96 ${HY - 40})"><rect x="60" y="${HY - 48}" width="80" height="14" rx="3" fill="#e0b43a" stroke="${OL}" stroke-width="5"/><path d="M140 ${HY - 48} L156 ${HY - 41} L140 ${HY - 34}Z" fill="#f0c9b8" stroke="${OL}" stroke-width="4"/></g>`,
  torso: `<path d="M-40 -168 L-6 -118 L-6 0 M40 -168 L6 -118 L6 0" fill="none" stroke="#b8b09a" stroke-width="6"/>
 <path d="M-6 -118 L6 -118 L6 -96 L-6 -96Z M-6 -70 L6 -70 L14 -40 L-14 -40Z" fill="#4a4a50" stroke="${OL}" stroke-width="4"/>
 <path d="M-6 -96 Q8 -84 -6 -70" fill="none" stroke="${OL}" stroke-width="4"/>
 <circle cx="0" cy="-108" r="6" fill="#efe9d8" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-84" r="6" fill="#efe9d8" stroke="${OL}" stroke-width="3"/>
 <circle cx="20" cy="-52" r="6" fill="#efe9d8" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-20" r="6" fill="#efe9d8" stroke="${OL}" stroke-width="3"/>
 <path d="M-46 -60 Q-34 -70 -28 -56 Q-36 -46 -46 -52Z M26 -140 Q38 -146 42 -132 Q32 -126 26 -132Z M-30 -20 Q-18 -28 -12 -16 Q-22 -8 -30 -14Z" fill="#a08a5c" opacity=".75"/>
 <rect x="-50" y="-150" width="30" height="34" rx="3" fill="none" stroke="#b8b09a" stroke-width="4"/>`
};
// آرشام: سلطان's investor, who pushes him into needless treatment so his money comes back (never deals with دکتر اصغر); a huge man (place him at scale 1.15) with a giant curled black mustache,
// buzz-cut head, tight dark T-shirt with a gold chain. Wider frame: shoulder 84.
const ARSHAM = {
  shirt: '#3d3f46', pants: '#2f2f36', shoe: '#1f1f24', shoulder: 84,
  body: 'M-74 -174 Q0 -186 74 -174 Q108 -164 114 -124 L92 -112 L94 0 L-94 0 L-92 -112 L-114 -124 Q-108 -164 -74 -174Z',
  headX: `<path d="M-94 ${HY - 26} Q-84 ${HY - 98} 0 ${HY - 102} Q84 ${HY - 98} 94 ${HY - 26} Q62 ${HY - 70} 0 ${HY - 72} Q-62 ${HY - 70} -94 ${HY - 26}Z" fill="#8f8f98" opacity=".6"/>
 <path d="M0 ${HY + 28} Q-40 ${HY + 14} -72 ${HY + 30} Q-98 ${HY + 44} -102 ${HY + 18} Q-118 ${HY + 62} -72 ${HY + 60} Q-30 ${HY + 58} 0 ${HY + 46} Q30 ${HY + 58} 72 ${HY + 60} Q118 ${HY + 62} 102 ${HY + 18} Q98 ${HY + 44} 72 ${HY + 30} Q40 ${HY + 14} 0 ${HY + 28}Z" fill="#1f1f26" stroke="${OL}" stroke-width="5"/>`,
  torso: `<path d="M-36 -176 Q0 -112 36 -176" fill="none" stroke="#e0b43a" stroke-width="7"/><circle cx="0" cy="-138" r="9" fill="#e0b43a" stroke="${OL}" stroke-width="4"/>
 <path d="M-20 -168 q4 -8 8 0 q4 -8 8 0 q4 -8 8 0 q4 -8 8 0" fill="none" stroke="${OL}" stroke-width="4"/>
 <path d="M-60 -60 Q-40 -50 -30 -70 M40 -40 Q56 -30 66 -50" fill="none" stroke="#2e3036" stroke-width="5"/>`
};
// سامی بلاگر (always called by this full name): a male blogger who takes money for fake ads; tall glossy quiff with a blond streak, sunglasses pushed up on the
// hair, short hatched beard that also covers the mustache, hot-pink shirt unbuttoned low with chest hair and a shiny gold chain on it, hairy arms, a shiny gold ring on each hand (twinkle with
// bling(id, t)), white sneakers. Usually holds selfieStick() in one hand.
const SAMI = {
  shirt: '#e0679a', pants: '#2f3e5c', shoe: '#ffffff', hairyArms: true, rings: true,
  headX: `<path d="M-92 ${HY - 22} Q-104 ${HY - 92} -40 ${HY - 112} Q10 ${HY - 170} 86 ${HY - 140} Q60 ${HY - 128} 70 ${HY - 110} Q100 ${HY - 80} 94 ${HY - 24} Q78 ${HY - 70} 0 ${HY - 74} Q-70 ${HY - 70} -92 ${HY - 22}Z" fill="#3a2a22" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>
 <defs><pattern id="beardTex" width="10" height="9" patternUnits="userSpaceOnUse"><path d="M1 8 L3 2 M6 9 L8 3" stroke="#3a2a22" stroke-width="1.7" stroke-linecap="round"/></pattern></defs><path d="M-97 ${HY + 4} Q-92 ${HY + 70} -50 ${HY + 90} Q0 ${HY + 108} 50 ${HY + 90} Q92 ${HY + 70} 97 ${HY + 4} Q80 ${HY + 24} 46 ${HY + 26} Q20 ${HY + 18} 0 ${HY + 24} Q-20 ${HY + 18} -46 ${HY + 26} Q-80 ${HY + 24} -97 ${HY + 4}Z M-34 ${HY + 56} Q-34 ${HY + 38} 0 ${HY + 38} Q34 ${HY + 38} 34 ${HY + 56} Q34 ${HY + 84} 0 ${HY + 84} Q-34 ${HY + 84} -34 ${HY + 56}Z" fill="url(#beardTex)" fill-rule="evenodd"/>
 <path d="M-30 ${HY - 116} Q20 ${HY - 160} 74 ${HY - 136}" fill="none" stroke="#e8c86a" stroke-width="12" stroke-linecap="round"/>
 <g><rect x="-74" y="${HY - 98}" width="62" height="30" rx="12" fill="${OL}"/><rect x="12" y="${HY - 98}" width="62" height="30" rx="12" fill="${OL}"/><line x1="-12" y1="${HY - 86}" x2="12" y2="${HY - 86}" stroke="${OL}" stroke-width="6"/><path d="M-62 ${HY - 90} L-40 ${HY - 90}" stroke="#6a7a8a" stroke-width="4"/></g>`,
  torso: `<path d="M-34 -170 L0 -88 L34 -170Z" fill="${SK}" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M-14 -144 Q-13 -149 -12 -151 M0 -162 Q-5 -169 -4 -169 M11 -137 Q11 -137 8 -144 M-3 -127 Q2 -131 1 -133 M-18 -156 Q-22 -161 -21 -166 M-3 -123 Q-6 -129 -3 -130 M-2 -120 Q-3 -126 -4 -129 M3 -112 Q2 -113 1 -121 M-4 -116 Q-3 -117 0 -122 M-1 -156 Q-1 -159 -6 -164 M-2 -106 Q-1 -111 0 -115 M7 -109 Q3 -112 6 -119 M12 -122 Q13 -124 15 -129 M-2 -164 Q-7 -166 -5 -171 M-12 -157 Q-16 -163 -14 -168 M11 -129 Q11 -134 15 -138 M15 -142 Q14 -147 19 -148 M-1 -150 Q-4 -155 0 -158 M2 -141 Q5 -144 8 -149 M-10 -120 Q-4 -122 -5 -129 M-4 -139 Q-9 -147 -8 -148 M-15 -152 Q-20 -158 -17 -159 M-7 -159 Q-9 -166 -13 -168 M-7 -149 Q-4 -149 -8 -156 M-1 -134 Q-4 -139 -4 -141 M-5 -110 Q-8 -117 -11 -119" fill="none" stroke="#3a2a22" stroke-width="3" stroke-linecap="round"/>
 <path d="M-34 -170 L-56 -132 L-16 -146Z M34 -170 L56 -132 L16 -146Z" fill="#f08cb4" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>
 <path d="M-28 -168 Q0 -78 28 -168" fill="none" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M-28 -168 Q0 -78 28 -168" fill="none" stroke="#e0b43a" stroke-width="6" stroke-dasharray="7 3" stroke-linecap="round"/>
 <path d="M-9 -124 L9 -124 L0 -106Z" fill="#e0b43a" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
 <path class="blingC" d="M16 -128 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#fff6c8" stroke="#e0b43a" stroke-width="2"/>
 <circle cx="0" cy="-66" r="5" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-30" r="5" fill="#fff" stroke="${OL}" stroke-width="3"/>`};
// selfie stick with a phone recording (red dot); local coords, origin at the hand, pointing up. Put it in a group and
// place it at the hand: place(gid, rootX + hx, rootY + hy, scale, rotation).
const selfieStick = id => `<g id="${id}"><line x1="0" y1="0" x2="0" y2="-230" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="-230" stroke="#9aa3ab" stroke-width="6" stroke-linecap="round"/>
 <rect x="-34" y="-300" width="68" height="110" rx="12" fill="#2b2b33" stroke="${OL}" stroke-width="6"/><rect x="-26" y="-290" width="52" height="88" rx="6" fill="#5fa8c9"/><circle cx="14" cy="-280" r="7" fill="#d9534f"/></g>`;
// مژی (a beauty seeker, always called «مژی»): lip filler (big glossy pink lips), a tiny nose, long lashes, drawn arched brows, rouge,
// long brown hair with blond ends, a pale pink shawl pushed far back on the head, gold earrings, tight purple top with a
// belted waist, black leggings, pink stiletto heels. Her lips cover the face mouth, so lip sync
// uses lipsAt(id, voiceLevel(T, [[start,end],...])) every frame instead of speak(); lipsAt(id, 1) shows the mouth wide open.
const _mzLash = x => { const s = x < 0 ? -1 : 1, ey = HY - 12; return `<path d="M${x - 14 * s} ${ey - 17} l${-15 * s} -21 M${x - 2 * s} ${ey - 21} l${-3 * s} -25 M${x + 10 * s} ${ey - 19} l${7 * s} -23 M${x + 19 * s} ${ey - 12} l${18 * s} -16" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`; };
const _mzLips = `<g transform="translate(0 ${HY + 66}) scale(1.32) translate(0 ${-HY - 64})"><g class="mzG" opacity="0"><ellipse cx="0" cy="${HY + 60}" rx="30" ry="6" fill="${OL}"/><ellipse cx="0" cy="${HY + 74}" rx="14" ry="6" fill="#d9534f"/></g>
 <path d="M-46 ${HY + 58} Q-34 ${HY + 28} -9 ${HY + 38} Q0 ${HY + 31} 9 ${HY + 38} Q34 ${HY + 28} 46 ${HY + 58} Q0 ${HY + 52} -46 ${HY + 58}Z" fill="#e0507a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M-22 ${HY + 42} Q-14 ${HY + 38} -8 ${HY + 44}" fill="none" stroke="#ffd0de" stroke-width="5" stroke-linecap="round"/>
 <g class="mzL"><path d="M-46 ${HY + 58} Q0 ${HY + 64} 46 ${HY + 58} Q36 ${HY + 98} 0 ${HY + 100} Q-36 ${HY + 98} -46 ${HY + 58}Z" fill="#e0507a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M-16 ${HY + 80} Q0 ${HY + 76} 14 ${HY + 80}" fill="none" stroke="#ffd0de" stroke-width="7" stroke-linecap="round"/></g></g>`;
const MOZHI = {
  shirt:'#a54bd0', pants:'#2b2633', shoulder:62,
  foot:`<path d="M-66 168 Q-60 150 -36 152 L-16 156 Q-10 170 -20 176 Q-38 170 -52 180 Q-68 180 -66 168Z" fill="#e0507a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><line x1="-20" y1="176" x2="-18" y2="198" stroke="${OL}" stroke-width="7" stroke-linecap="round"/>`,
  body:'M-46 -170 Q0 -180 46 -170 Q66 -164 70 -146 Q78 -126 74 -104 Q70 -86 58 -76 Q48 -64 48 -46 Q48 -26 56 -12 Q64 0 62 6 L-62 6 Q-64 0 -56 -12 Q-48 -26 -48 -46 Q-48 -64 -58 -76 Q-70 -86 -74 -104 Q-78 -126 -70 -146 Q-66 -164 -46 -170Z',
  torso:`<path d="M-32 -171 Q0 -138 32 -171" fill="${SK}" stroke="${OL}" stroke-width="6"/><path d="M-62 -100 Q-34 -86 -6 -102 M62 -100 Q34 -86 6 -102" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-48 -48 L48 -48" stroke="#e0b43a" stroke-width="8"/>`,
  behind:`<path d="M-104 ${HY-20} Q-118 ${HY-120} 0 ${HY-122} Q118 ${HY-120} 104 ${HY-20} Q120 ${HY+90} 128 ${HY+170} Q90 ${HY+190} 60 ${HY+160} L-60 ${HY+160} Q-90 ${HY+190} -128 ${HY+170} Q-120 ${HY+90} -104 ${HY-20}Z" fill="#6b4226" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-118 ${HY+110} Q-124 ${HY+150} -128 ${HY+170} Q-90 ${HY+190} -66 ${HY+166} Q-80 ${HY+130} -112 ${HY+100}Z M118 ${HY+110} Q124 ${HY+150} 128 ${HY+170} Q90 ${HY+190} 66 ${HY+166} Q80 ${HY+130} 112 ${HY+100}Z" fill="#e4c47a"/><path d="M-104 ${HY-24} Q-124 ${HY+80} -150 ${HY+200} L-112 ${HY+206} Q-96 ${HY+90} -84 ${HY+40}Z M104 ${HY-24} Q124 ${HY+80} 146 ${HY+190} L110 ${HY+196} Q96 ${HY+90} 84 ${HY+40}Z" fill="#f2b8cf" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`,
  headX:`<path d="M-98 ${HY+6} Q-112 ${HY-110} 10 ${HY-108} Q104 ${HY-104} 98 ${HY-10} Q74 ${HY-70} 20 ${HY-78} Q-40 ${HY-60} -98 ${HY+6}Z" fill="#6b4226" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M-60 ${HY-50} Q-10 ${HY-96} 60 ${HY-86}" fill="none" stroke="#e4c47a" stroke-width="10" stroke-linecap="round"/>
 <path d="M-104 ${HY-24} Q-116 ${HY-136} 0 ${HY-138} Q116 ${HY-136} 104 ${HY-24} Q86 ${HY-92} 0 ${HY-96} Q-86 ${HY-92} -104 ${HY-24}Z" fill="#f2b8cf" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M-70 ${HY-104} Q0 ${HY-128} 70 ${HY-104}" fill="none" stroke="#e48fb0" stroke-width="5" stroke-linecap="round"/>
 ${_mzLash(-36)}${_mzLash(36)}<path d="M-60 ${(HY-12)-40} Q-40 ${(HY-12)-62} -14 ${(HY-12)-46} M60 ${(HY-12)-40} Q40 ${(HY-12)-62} 14 ${(HY-12)-46}" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>
 <ellipse cx="-64" cy="${HY+28}" rx="17" ry="10" fill="#f08cb4" opacity=".7"/><ellipse cx="64" cy="${HY+28}" rx="17" ry="10" fill="#f08cb4" opacity=".7"/>
 <path d="M-3 ${HY+2} Q6 ${HY+10} 0 ${HY+14}" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
 ${_mzLips}<circle cx="-100" cy="${HY+30}" r="8" fill="#e0b43a" stroke="${OL}" stroke-width="3"/><circle cx="100" cy="${HY+30}" r="8" fill="#e0b43a" stroke="${OL}" stroke-width="3"/>`
};
// lips of MOZHI: e = 0 closed .. 1 wide open (lower lip drops, dark mouth shows between the lips)
function lipsAt(id, e) {
  e = Math.round(cl(e) * 4) / 4; const r = document.querySelector('#' + id + ' .mzL'), g = document.querySelector('#' + id + ' .mzG');
  if (!r) return; r.setAttribute('transform', `translate(0 ${26 * e})`); g.setAttribute('opacity', e > 0 ? 1 : 0);
  g.firstElementChild.setAttribute('ry', 4 + 16 * e); g.firstElementChild.setAttribute('cy', HY + 60 + 12 * e); g.lastElementChild.setAttribute('cy', HY + 66 + 20 * e);
}
// صغرا (secretary): chubby, round belly, dark navy maghnae, pink cheeks, bulbous nose, joined brows, hairy mole, double chin, mauve manteau
const SOGHRA = {
  shirt: '#9a6b8f', pants: '#3a3a44', shoe: '#2e2b2b',
  body: 'M-58 -172 Q0 -184 58 -172 Q100 -162 118 -116 Q140 -60 128 -10 Q120 16 84 18 L-84 18 Q-120 16 -128 -10 Q-140 -60 -118 -116 Q-100 -162 -58 -172Z',
  headBack: `<path d="M-120 ${HY + 30} Q-128 ${HY - 124} 0 ${HY - 126} Q128 ${HY - 124} 120 ${HY + 30} Q118 ${HY + 96} 86 ${HY + 128} L-86 ${HY + 128} Q-118 ${HY + 96} -120 ${HY + 30}Z" fill="#2c2f45" stroke="${OL}" stroke-width="8"/>`,
  headX: `<path d="M-100 ${HY - 6} Q-104 ${HY - 108} 0 ${HY - 108} Q104 ${HY - 108} 100 ${HY - 6} Q92 ${HY - 62} 0 ${HY - 64} Q-92 ${HY - 62} -100 ${HY - 6}Z" fill="#2c2f45" stroke="${OL}" stroke-width="7"/>
 <ellipse cx="-62" cy="${HY + 22}" rx="20" ry="13" fill="#e88a8a" opacity=".75"/><ellipse cx="62" cy="${HY + 22}" rx="20" ry="13" fill="#e88a8a" opacity=".75"/>
 <ellipse cx="0" cy="${HY + 22}" rx="17" ry="14" fill="#f0c9b8" stroke="${OL}" stroke-width="5"/><rect x="-22" y="${HY - 60}" width="44" height="11" rx="5" fill="${OL}"/>
 <circle cx="46" cy="${HY + 50}" r="8" fill="#5a3a26"/><circle cx="50" cy="${HY + 46}" r="2" fill="#5a3a26"/><path d="M-46 ${HY + 90} Q0 ${HY + 116} 46 ${HY + 90}" fill="none" stroke="${OL}" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
  torso: `<path d="M-30 -170 L0 -136 L30 -170" fill="#2c2f45" stroke="${OL}" stroke-width="6"/><circle cx="0" cy="-100" r="6" fill="#e0b43a" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-60" r="6" fill="#e0b43a" stroke="${OL}" stroke-width="3"/>`
};
// کاپیتان دنت‌کست: DentCast's own hero (never a copy of an existing superhero). Navy suit in the logo colour
// #112b48, white clinic-coat cape, white eye mask band, chest badge with the DentCast D-and-microphone mark.
// He flies in at the end of a patient-awareness clip and says the correct, sourced message.
const CAPTAIN = {
  shirt: '#112b48', pants: '#112b48', hand: '#f4f4f2', arm: '#112b48', shoe: '#0b1d33',
  cape: `<path d="M-58 -170 Q-104 -60 -96 70 Q-30 90 20 76 Q70 96 124 60 Q104 -50 58 -170Z" fill="#f4f4f2" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-78 50 Q-70 -20 -56 -90 M96 40 Q84 -20 66 -90" fill="none" stroke="#c9d3dc" stroke-width="6" stroke-linecap="round"/>`,
  headSkin: `<path d="M-92 ${HY - 36} Q0 ${HY - 52} 92 ${HY - 36} L96 ${HY + 8} Q0 ${HY - 6} -96 ${HY + 8}Z" fill="#112b48"/>`,
  headX: `<path d="M-90 ${HY - 38} Q-96 ${HY - 106} 0 ${HY - 106} Q96 ${HY - 106} 90 ${HY - 38} Q60 ${HY - 70} 10 ${HY - 66} Q30 ${HY - 92} -20 ${HY - 70} Q-70 ${HY - 68} -90 ${HY - 38}Z" fill="#1f1d24" stroke="${OL}" stroke-width="7"/>`,
  torso: `<path d="M-60 -168 Q-44 -150 -34 -120 M60 -168 Q44 -150 34 -120" fill="none" stroke="#f4f4f2" stroke-width="12" stroke-linecap="round"/>
 <circle cx="0" cy="-96" r="38" fill="#f4f4f2" stroke="${OL}" stroke-width="6"/>
 <path d="M-20 -122 L4 -122 Q30 -122 30 -96 Q30 -70 4 -70 L-6 -70 Q8 -78 10 -88 L-20 -88Z" fill="#112b48"/>
 <rect x="-6" y="-116" width="12" height="20" rx="6" fill="#f4f4f2"/><path d="M-12 -104 Q-12 -90 0 -90 Q12 -90 12 -104" fill="none" stroke="#f4f4f2" stroke-width="3"/>
 <rect x="-62" y="-26" width="124" height="16" rx="4" fill="#f4f4f2" stroke="${OL}" stroke-width="5"/><rect x="-12" y="-30" width="24" height="24" rx="5" fill="#5fc9a4" stroke="${OL}" stroke-width="5"/>`
};
// entrance effects for the captain: speed lines (rotate the group to the flight direction) and a landing flash
const speedLines = id => `<g id="${id}" opacity="0" stroke="#f4f4f2" stroke-width="10" stroke-linecap="round">${[-90, -40, 10, 60, 110].map((y, i) => `<line x1="${-60 - i * 14}" y1="${y}" x2="${-60 - i * 14}" y2="${y - 260 - i * 30}"/>`).join('')}</g>`;
const heroFlash = id => `<g id="${id}" opacity="0"><circle r="170" fill="#f2d27a" opacity=".35"/>${[...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return `<line x1="${Math.cos(a) * 120}" y1="${Math.sin(a) * 120}" x2="${Math.cos(a) * 220}" y2="${Math.sin(a) * 220}" stroke="#f2d27a" stroke-width="12" stroke-linecap="round"/>`; }).join('')}</g>`;

// پدر تشریفات ایران — fixed recurring caricature, approved portrait reference:
// protocol-father-reference.webp. No borrowed voice or real photo is needed for animation.
// Opt-in face renderer; all pre-existing characters retain the original round head and face().
const PROTOCOL_SK = '#f9c9a6', PROTOCOL_HAIR = '#b7a99a';
function protocolFatherFace(e, lx = 0, ly = 0, extra = '') {
  const shut = ['happy','relief','yawn','pain'].includes(e);
  const wide = ['shock','panic','confused','worried'].includes(e);
  const rx = wide ? 22 : 20, ry = wide ? 15 : 10;
  const eye = x => shut
    ? `<path d="M${x-19} -13 Q${x} -25 ${x+19} -13" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="-13" rx="${rx}" ry="${ry}" fill="#f4f4f2" stroke="${OL}" stroke-width="5"/><circle cx="${x+lx*6}" cy="${-13+ly*4}" r="7" fill="${OL}"/>${wide?'':`<path d="M${x-20} -17 Q${x} -27 ${x+20} -17 L${x+19} -15 L${x-19} -15Z" fill="${PROTOCOL_SK}" stroke="${OL}" stroke-width="3"/>`}`;
  const browTilt = ['think','sus'].includes(e) ? -5 : wide ? -8 : 0;
  let mouth = `<path d="M-25 46 Q0 57 25 46" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-10 63 Q0 66 10 63" fill="none" stroke="${OL}" stroke-width="2.8" stroke-linecap="round"/>`;
  if (['shock','yawn','panic'].includes(e)) mouth = `<ellipse cx="0" cy="51" rx="${e==='yawn'?17:10}" ry="${e==='yawn'?24:15}" fill="${OL}"/>`;
  else if (['pain','worried','confused'].includes(e)) mouth = '<path d="M-24 52 Q0 40 24 52" fill="none" stroke="#1d1b22" stroke-width="5" stroke-linecap="round"/>';
  else if (['bite','sleepy'].includes(e)) mouth = '<path d="M-22 49 L22 49" stroke="#1d1b22" stroke-width="5" stroke-linecap="round"/>';
  return `<g transform="translate(0 ${HY})">
    <g fill="#877763" stroke="${OL}" stroke-width="3" stroke-linejoin="round"><path transform="translate(0 ${browTilt})" d="M-67 -39 Q-43 -53 -17 -42 L-16 -32 Q-44 -40 -65 -33Z"/><path transform="translate(0 ${wide?browTilt:0})" d="M17 -42 Q43 -53 67 -39 L65 -33 Q42 -40 16 -32Z"/></g>
    ${eye(-40)}${eye(40)}
    <g stroke="${OL}" stroke-width="2.9" fill="none" stroke-linecap="round"><path d="M-57 7 Q-39 16 -23 7 M23 7 Q39 16 57 7 M-63 -15 l-13 -2 M-62 -7 l-11 3 M63 -15 l13 -2 M62 -7 l11 3"/></g>
    <path d="M-7 -16 C-9 5 -19 13 -20 20 Q-18 31 0 32 Q19 31 20 20 C19 13 9 5 7 -16" fill="${PROTOCOL_SK}" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
    <path d="M-28 25 Q-43 38 -39 53 M28 25 Q43 38 39 53" fill="none" stroke="${OL}" stroke-width="3.1" stroke-linecap="round"/>
    ${mouth}</g>` + extra.replaceAll('fill="'+SK+'"', 'fill="'+PROTOCOL_SK+'"');
}
const PROTOCOL_FATHER = {
  shirt: '#37363f', pants: '#383740', arm: '#37363f', hand: PROTOCOL_SK, shoe: '#27262d', shoulder: 62,
  body: 'M-48 -170 Q0 -179 48 -170 Q68 -161 75 -127 L62 -114 L62 0 L-62 0 L-62 -114 L-75 -127 Q-68 -161 -48 -170Z',
  headShape: `<g transform="translate(0 ${HY})"><ellipse cx="-91" cy="-2" rx="12" ry="25" fill="${PROTOCOL_SK}" stroke="${OL}" stroke-width="6"/><ellipse cx="91" cy="-2" rx="12" ry="25" fill="${PROTOCOL_SK}" stroke="${OL}" stroke-width="6"/><path d="M-83 -73 Q-39 -101 0 -99 Q59 -99 83 -70 L88 -18 Q100 20 91 45 Q81 67 52 80 Q29 94 0 94 Q-29 94 -52 80 Q-81 67 -91 45 Q-100 20 -88 -18Z" fill="${PROTOCOL_SK}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/></g>`,
  headX: `<g transform="translate(0 ${HY})"><path d="M-88 -11 Q-106 -39 -95 -79 Q-76 -118 -14 -118 Q45 -120 75 -98 Q105 -99 99 -51 L88 -11 Q80 -26 81 -60 Q68 -76 59 -86 Q30 -66 -24 -75 Q-66 -80 -76 -44 L-84 -12Z" fill="${PROTOCOL_HAIR}" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><g stroke="#76695d" stroke-width="4" fill="none" stroke-linecap="round"><path d="M-91 -70 Q-42 -117 32 -105 Q56 -102 70 -91"/><path d="M-91 -54 Q-37 -96 54 -94"/><path d="M-86 -34 Q-40 -83 61 -87"/><path d="M77 -84 Q95 -65 95 -42"/><path d="M82 -71 Q90 -50 88 -25"/></g></g>`,
  face: protocolFatherFace,
  torso: `<g stroke="#77737e" stroke-width="2.7" opacity=".8"><path d="M-49 -154L-49 -3 M-37 -160L-37 -3 M-24 -164L-24 -3 M24 -164L24 -3 M37 -160L37 -3 M49 -154L49 -3"/></g>
    <path d="M-36 -167 L0 -118 L36 -167 L29 -18 L-29 -18Z" fill="#a5a4a9" stroke="${OL}" stroke-width="5"/>
    <path d="M-37 -167 L-51 -128 L-28 -118 L-43 -98 L-16 -47 L-29 -155Z M37 -167 L51 -128 L28 -118 L43 -98 L16 -47 L29 -155Z" fill="#2e2f37" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-18 -169 Q0 -156 18 -169 L20 -136 L0 -117 L-20 -136Z" fill="#242630" stroke="${OL}" stroke-width="5"/><g fill="none" stroke="#96939b" stroke-width="2.5" stroke-linecap="round"><path d="M-8 -156 Q-20 -142 -3 -139 Q7 -145 -3 -151 M9 -151 Q22 -137 4 -133 Q-4 -139 7 -142"/></g>
    <g fill="#f4f4f2"><circle cx="0" cy="-102" r="4.3"/><circle cx="0" cy="-80" r="4.3"/><circle cx="0" cy="-58" r="4.3"/></g>
    <path d="M31 -100 L39 -114 L44 -106 L49 -114 L55 -100Z" fill="#8f344b" stroke="${OL}" stroke-width="3"/><path d="M28 -99 L56 -99" stroke="${OL}" stroke-width="5"/>
  `
};

// extras for one-off roles (never a recurring character): recolour with {...EXTRA, shirt:'#...'}
const EXTRA_HOODIE = {
  shirt: '#d9823b', pants: '#3a4f6a',
  headBack: `<path d="M-118 ${HY + 40} Q-130 ${HY - 120} 0 ${HY - 124} Q130 ${HY - 120} 118 ${HY + 40} Q60 ${HY + 100} 0 ${HY + 96} Q-60 ${HY + 100} -118 ${HY + 40}Z" fill="#d9823b" stroke="${OL}" stroke-width="8"/>`
};
const EXTRA_PLAIN = { shirt: '#5f8f6e', pants: '#3a3a44' };
// café waiter (one-off extra): dark uniform, white apron, red bow tie
const EXTRA_WAITER = {...EXTRA_PLAIN,shirt:'#2f2f36',pants:'#2f2f36',torso:`<path d="M-44 -120 L44 -120 L50 0 L-50 0Z" fill="#f4f4f2" stroke="${OL}" stroke-width="6"/><path d="M-20 -176 L0 -160 L20 -176 L0 -150Z" fill="#d9534f" stroke="${OL}" stroke-width="4"/>`};

// ---------- props ----------
const mirror = (id, s = 1) => `<g id="${id}"><g transform="scale(${s})"><line x1="0" y1="0" x2="0" y2="70" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="70" stroke="#b8c2c8" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-18" r="22" fill="#dfeaf0" stroke="${OL}" stroke-width="7"/><path d="M-10 -26 L-2 -32" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></g>`;
const turbine = `<g><path d="M-80 -10 L40 -10 Q52 -10 52 2 L52 6 Q52 18 40 18 L-80 18Z" fill="#c9d0d6" stroke="${OL}" stroke-width="7"/><rect x="36" y="-26" width="30" height="40" rx="10" fill="#aab3bb" stroke="${OL}" stroke-width="7"/><line x1="51" y1="14" x2="51" y2="40" stroke="${OL}" stroke-width="6"/><rect x="-96" y="-14" width="20" height="36" rx="5" fill="#8a949c" stroke="${OL}" stroke-width="6"/></g>`;
const sprayCan = `<g><rect x="-26" y="-40" width="52" height="96" rx="10" fill="#d9534f" stroke="${OL}" stroke-width="7"/><rect x="-14" y="-62" width="28" height="22" rx="4" fill="#c9d0d6" stroke="${OL}" stroke-width="6"/><rect x="-18" y="-10" width="36" height="34" rx="4" fill="#f2d27a" stroke="${OL}" stroke-width="5"/></g>`;
const articPaper = `<rect x="-70" y="-10" width="120" height="22" rx="4" fill="#3b7dd8" stroke="${OL}" stroke-width="5"/>`;
const idCard = `<g><rect x="-50" y="-34" width="100" height="68" rx="8" fill="#fff" stroke="${OL}" stroke-width="6"/><rect x="-34" y="-18" width="68" height="8" fill="${OL}"/><rect x="-34" y="0" width="50" height="7" fill="#9fb0bc"/></g>`;
const patientBag = `<g><path d="M10 -70 L130 -70 L140 10 L0 10Z" fill="#6b4a2f" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M0 -40 L140 -40" stroke="${OL}" stroke-width="6"/><rect x="58" y="-46" width="24" height="18" rx="4" fill="#e0b43a" stroke="${OL}" stroke-width="5"/></g>`;
const oilDrop = id => `<path id="${id}" d="M0 -16 Q12 2 0 12 Q-12 2 0 -16Z" fill="#e0a526" stroke="${OL}" stroke-width="4"/>`;
const qmark = (id, fs = 120) => `<g id="${id}" opacity="0"><text x="0" y="0" font-size="${fs}" fill="#5fb0d9" stroke="${OL}" stroke-width="6" text-anchor="middle">؟</text></g>`;
const burst = (id, text) => `<g id="${id}" opacity="0"><path d="M0 -120 L28 -40 L110 -60 L50 0 L120 60 L30 40 L0 120 L-30 40 L-120 60 L-50 0 L-110 -60 L-28 -40Z" fill="#f2d27a" stroke="${OL}" stroke-width="9"/><text x="0" y="26" font-size="84" fill="${OL}" text-anchor="middle">${text}</text></g>`;
const tag = (id, text, col = '#5fc9a4', w = 300) => `<g id="${id}" opacity="0"><rect x="${-w / 2}" y="-50" width="${w}" height="100" rx="24" fill="${col}" stroke="${OL}" stroke-width="8"/><text x="0" y="22" font-size="54" fill="${OL}" text-anchor="middle">${text}</text></g>`;
const spark = id => `<g id="${id}" opacity="0" fill="#fff6c8" stroke="${OL}" stroke-width="5"><path d="M0 -50 L12 -12 L50 0 L12 12 L0 50 L-12 12 L-50 0 L-12 -12Z"/></g>`;
// small objects that fly out of a bag (keys, tissue, receipt, apple, phone, sangak bread, pen, coin, wallet)
const BAG_ITEMS = [
  `<g><circle cx="0" cy="0" r="16" fill="none" stroke="${OL}" stroke-width="12"/><circle cx="0" cy="0" r="16" fill="none" stroke="#e0b43a" stroke-width="6"/><rect x="12" y="-6" width="40" height="12" fill="#e0b43a" stroke="${OL}" stroke-width="5"/></g>`,
  `<path d="M-30 -20 Q0 -40 30 -20 Q40 10 20 26 Q-10 36 -30 20 Q-42 0 -30 -20Z" fill="#fff" stroke="${OL}" stroke-width="6"/>`,
  `<g><rect x="-22" y="-34" width="44" height="68" fill="#fff" stroke="${OL}" stroke-width="5"/><line x1="-12" y1="-16" x2="12" y2="-16" stroke="#9fb0bc" stroke-width="5"/><line x1="-12" y1="0" x2="12" y2="0" stroke="#9fb0bc" stroke-width="5"/><line x1="-12" y1="16" x2="6" y2="16" stroke="#9fb0bc" stroke-width="5"/></g>`,
  `<circle r="26" fill="#d9534f" stroke="${OL}" stroke-width="6"/>`,
  `<rect x="-22" y="-40" width="44" height="80" rx="10" fill="#2b2b33" stroke="${OL}" stroke-width="6"/>`,
  `<path d="M-80 -18 Q0 -34 80 -18 Q90 0 80 18 Q0 34 -80 18 Q-90 0 -80 -18Z" fill="#c9965a" stroke="${OL}" stroke-width="6"/>`,
  `<rect x="-36" y="-6" width="72" height="12" rx="6" fill="#3b7dd8" stroke="${OL}" stroke-width="5"/>`,
  `<circle r="16" fill="#e0b43a" stroke="${OL}" stroke-width="5"/>`,
  `<g><rect x="-30" y="-22" width="60" height="44" rx="8" fill="#6aa86b" stroke="${OL}" stroke-width="5"/><circle r="10" fill="#fff" stroke="${OL}" stroke-width="4"/></g>`,
];

// café props: FOOD items (coffee, cake, croissant, donut, pizza, ice cream), each drawn on a plate: `${PLATE}${FOOD[i]}`; menu card
const PLATE = `<ellipse cx="0" cy="22" rx="52" ry="11" fill="#fff" stroke="${OL}" stroke-width="5"/>`;
const FOOD = [
 `<path d="M-26 -30 L26 -30 L20 20 L-20 20Z" fill="#f4f4f2" stroke="${OL}" stroke-width="6"/><path d="M24 -18 Q44 -16 40 2 Q36 14 22 10" fill="none" stroke="${OL}" stroke-width="7"/><ellipse cy="-30" rx="26" ry="7" fill="#6b4226" stroke="${OL}" stroke-width="5"/>`,
 `<path d="M-34 20 L34 20 L34 -14 L-34 6Z" fill="#f2d27a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-34 6 L34 -14 L34 -26 L-34 -4Z" fill="#e58a9a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><circle cx="20" cy="-32" r="9" fill="#d9534f" stroke="${OL}" stroke-width="4"/>`,
 `<path d="M-44 14 Q-34 -30 0 -32 Q34 -30 44 14 Q22 0 0 -2 Q-22 0 -44 14Z" fill="#e0a526" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-14 -28 Q-10 -10 -12 0 M14 -28 Q10 -10 12 0" stroke="${OL}" stroke-width="4" fill="none"/>`,
 `<circle r="30" cy="-4" fill="#c9965a" stroke="${OL}" stroke-width="6"/><circle r="24" cy="-6" fill="#e58a9a"/><circle r="9" cy="-4" fill="#6b4a3a" stroke="${OL}" stroke-width="4"/>`,
 `<path d="M-34 -26 L34 -26 L0 26Z" fill="#f2c45a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-36 -26 L36 -26" stroke="#c9965a" stroke-width="12" stroke-linecap="round"/><circle cx="-10" cy="-12" r="6" fill="#d9534f"/><circle cx="10" cy="-6" r="6" fill="#d9534f"/><circle cx="0" cy="6" r="5" fill="#d9534f"/>`,
 `<path d="M-18 -6 L0 36 L18 -6Z" fill="#e0b43a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><circle cy="-18" r="20" fill="#f4f0e6" stroke="${OL}" stroke-width="6"/><circle cx="-8" cy="-34" r="14" fill="#e58a9a" stroke="${OL}" stroke-width="5"/>`,
];
const MENU_CARD = `<g><rect x="-50" y="-70" width="100" height="140" rx="8" fill="#7a2e2e" stroke="${OL}" stroke-width="6"/><text x="0" y="-20" font-size="26" fill="#f2d27a" text-anchor="middle">منو</text><rect x="-32" y="0" width="64" height="6" fill="#f2d27a"/><rect x="-32" y="18" width="64" height="6" fill="#f2d27a"/><rect x="-32" y="36" width="50" height="6" fill="#f2d27a"/></g>`;

// speech bubble in world coords; tailX = x the tail points to. Call fitBubble(id) each frame after it is visible.
const bubble = (id, text, x, y, fs = 54, tailX = x + 100) => `<g id="${id}" opacity="0"><rect id="${id}_r" x="${x}" y="${y}" width="300" height="${fs * 1.9}" rx="30" fill="#fff" stroke="${OL}" stroke-width="7"/><path id="${id}_t" d="" fill="#fff" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><rect id="${id}_c" x="0" y="0" width="0" height="0" fill="#fff"/><text id="${id}_x" x="${x}" y="${y + fs * 1.32}" font-size="${fs}" fill="${OL}" text-anchor="middle" direction="rtl" data-tail="${tailX}">${text}</text></g>`;
function fitBubble(id) {
  const x = $(id + '_x'); if (!x || x.dataset.f) return; const w = x.getComputedTextLength(); if (!w) return;
  const r = $(id + '_r'); const rx = +r.getAttribute('x'), ry = +r.getAttribute('y'), h = +r.getAttribute('height'); const W = w + 70;
  r.setAttribute('width', W); x.setAttribute('x', rx + W / 2);
  const tl = +x.dataset.tail; const by = ry + h; const tx = cl(tl, rx + 50, rx + W - 50); const dx = cl((tl - tx) * .5, -40, 40);
  $(id + '_t').setAttribute('d', `M${tx - 16} ${by - 4} L${tx + dx} ${by + 42} L${tx + 18} ${by - 4}`);
  const c = $(id + '_c'); c.setAttribute('x', tx - 12); c.setAttribute('y', by - 12); c.setAttribute('width', 26); c.setAttribute('height', 10);
  x.dataset.f = 1;
}

// ---------- sets (backgrounds only; put characters on top) ----------
const FLOOR_Y = 1380;   // characters standing: place(root, x, 1190); seated on a set chair: y 1095 with legs(id,80)
const tiles = (x0, y0, w, h, step, col) => { let s = ''; for (let x = x0; x <= x0 + w; x += step) s += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + h}" stroke="${col}" stroke-width="4"/>`; for (let y = y0; y <= y0 + h; y += step) s += `<line x1="${x0}" y1="${y}" x2="${x0 + w}" y2="${y}" stroke="${col}" stroke-width="4"/>`; return s; };
const floor = (x0, w, c1, c2) => `<rect x="${x0}" y="${FLOOR_Y}" width="${w}" height="700" fill="${c1}"/><rect x="${x0}" y="${FLOOR_Y}" width="${w}" height="14" fill="${OL}" opacity=".7"/>` + [1, 2, 3, 4].map(i => `<line x1="${x0}" y1="${FLOOR_Y + i * 95}" x2="${x0 + w}" y2="${FLOOR_Y + i * 95}" stroke="${c2}" stroke-width="5"/>`).join('');
const SET = {
  // operatory of دکتر اصغر, world x -600..2200: teal tiles, x-ray viewer, dental light over the chair at x 560,
  // sterilisation counter with autoclave at x 1240..1560 (ids AC, acDoor, acLed, acBtn, acMir, st1..st3)
  operatory: (p = '') => `
 <rect x="-600" y="0" width="2800" height="${FLOOR_Y}" fill="#33545c"/>${tiles(-600, 0, 2800, FLOOR_Y, 90, '#2d4b52')}
 ${floor(-600, 2800, '#3f3532', '#352c29')}
 <g><rect x="-140" y="430" width="300" height="170" rx="10" fill="#e9eef0" stroke="${OL}" stroke-width="8"/><rect x="-120" y="455" width="120" height="120" rx="6" fill="#cfd8dc" stroke="${OL}" stroke-width="5"/><rect x="20" y="455" width="120" height="120" rx="6" fill="#cfd8dc" stroke="${OL}" stroke-width="5"/></g>
 <g><line x1="560" y1="0" x2="560" y2="200" stroke="${OL}" stroke-width="30"/><line x1="560" y1="0" x2="560" y2="200" stroke="#c9d0d6" stroke-width="16"/><line x1="560" y1="200" x2="330" y2="330" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="560" y1="200" x2="330" y2="330" stroke="#c9d0d6" stroke-width="16" stroke-linecap="round"/>
 <path d="M250 330 Q330 270 410 330 L400 352 L260 352Z" fill="#e9eef0" stroke="${OL}" stroke-width="8"/><ellipse cx="330" cy="352" rx="70" ry="12" fill="#fff6c8" stroke="${OL}" stroke-width="6"/></g>
 <g><rect x="1150" y="1120" width="760" height="260" fill="#d6dde1" stroke="${OL}" stroke-width="8"/><rect x="1130" y="1100" width="800" height="34" rx="8" fill="#eef2f4" stroke="${OL}" stroke-width="8"/>
  <rect x="1190" y="1160" width="160" height="190" rx="8" fill="#c3ccd1" stroke="${OL}" stroke-width="6"/><rect x="1380" y="1160" width="160" height="190" rx="8" fill="#c3ccd1" stroke="${OL}" stroke-width="6"/><line x1="1250" y1="1255" x2="1290" y2="1255" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><line x1="1440" y1="1255" x2="1480" y2="1255" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>
  <g id="${p}AC"><rect x="1240" y="880" width="320" height="222" rx="22" fill="#e6eaed" stroke="${OL}" stroke-width="9"/><circle cx="1360" cy="990" r="78" fill="#2b2f36" stroke="${OL}" stroke-width="8"/>
   <g id="${p}acMir" opacity="0">${mirror(p + 'acM', 1)}</g>
   <g id="${p}acDoor"><circle cx="1360" cy="990" r="78" fill="#aeb8bf" stroke="${OL}" stroke-width="8"/><circle cx="1360" cy="990" r="50" fill="#8f9aa2" stroke="${OL}" stroke-width="6"/><rect x="1342" y="978" width="36" height="24" rx="6" fill="#dfe6ea" stroke="${OL}" stroke-width="5"/></g>
   <circle id="${p}acLed" cx="1505" cy="925" r="15" fill="#6b747b" stroke="${OL}" stroke-width="6"/><rect x="1480" y="1010" width="50" height="40" rx="8" fill="#d9534f" stroke="${OL}" stroke-width="6" id="${p}acBtn"/>
   <g fill="none" stroke="#e9f1f4" stroke-width="12" stroke-linecap="round"><path id="${p}st1" d="M1300 860 Q1285 830 1300 800" opacity="0"/><path id="${p}st2" d="M1360 860 Q1375 820 1360 790" opacity="0"/><path id="${p}st3" d="M1420 860 Q1405 830 1420 800" opacity="0"/></g></g>
 </g>
 <g><rect x="470" y="1240" width="90" height="140" fill="#6c7a85" stroke="${OL}" stroke-width="8"/><rect x="380" y="1350" width="280" height="40" rx="14" fill="#55616b" stroke="${OL}" stroke-width="8"/></g>`,
  // reception, x 0..1080: purple striped wall, framed picture, desk front drawn by SET.receptionDesk (draw it AFTER the secretary)
  // fixed layout: صغرا behind the desk at place(id,470,1190); her name tag on the desk front: nameTag('منشی صغرا',470,1300);
  // visitors stand IN FRONT of the desk (drawn after it) at x 170 and 770; the monitor sits at x 680..970, keep heads clear of it.
  reception: () => `<rect x="0" y="0" width="1080" height="${FLOOR_Y}" fill="#3a3350"/>${(() => { let s = ''; for (let x = 0; x < 1080; x += 70) s += `<rect x="${x}" y="0" width="30" height="${FLOOR_Y}" fill="#363049"/>`; return s; })()}${floor(0, 1080, '#2e2a33', '#28242d')}
 <g><rect x="90" y="430" width="250" height="180" rx="10" fill="#f4f0e6" stroke="${OL}" stroke-width="8"/><path d="M120 580 Q170 480 215 540 Q250 470 310 580Z" fill="#5fc9a4" stroke="${OL}" stroke-width="6"/><circle cx="160" cy="490" r="20" fill="#f2d27a" stroke="${OL}" stroke-width="5"/></g>`,
  // desk with monitor; monitor text ids: p+'scrL' (label), p+'scrV' (value). Secretary stands behind it at place(id,500,1190).
  receptionDesk: (p = '', label = 'نام بیمار:', value = 'محمود') => `<g transform="translate(40 110)"><rect x="620" y="770" width="330" height="230" rx="16" fill="#2b2b33" stroke="${OL}" stroke-width="9"/><rect x="640" y="790" width="290" height="190" rx="8" fill="#e9eef0"/><rect x="760" y="1000" width="50" height="60" fill="#55565e" stroke="${OL}" stroke-width="7"/>
  <text id="${p}scrL" x="785" y="850" font-size="38" fill="#55565e" text-anchor="middle">${label}</text>
  <text id="${p}scrV" x="785" y="925" font-size="58" fill="${OL}" text-anchor="middle">${value}</text></g>
 <rect x="40" y="1170" width="1000" height="220" fill="#8a5a3c" stroke="${OL}" stroke-width="9"/><rect x="20" y="1150" width="1040" height="36" rx="8" fill="#a06b48" stroke="${OL}" stroke-width="8"/>
 <rect x="380" y="1122" width="240" height="34" rx="8" fill="#55565e" stroke="${OL}" stroke-width="7"/>`,
  // waiting room, x 0..1080: green dotted wall, "مسواک بزنید" poster, two chairs at x 290 and 790 (sit: place(id,x,1095); legs(id,80))
  waiting: () => `<rect x="0" y="0" width="1080" height="${FLOOR_Y}" fill="#3e5246"/>${(() => { let s = ''; for (let x = 40; x < 1080; x += 110) for (let y = 60; y < FLOOR_Y; y += 110) s += `<circle cx="${x}" cy="${y}" r="10" fill="#384a3f"/>`; return s; })()}${floor(0, 1080, '#4a3a36', '#3f312d')}
 <g><rect x="400" y="430" width="280" height="200" rx="10" fill="#f4f0e6" stroke="${OL}" stroke-width="8"/><path d="M500 470 Q540 440 580 470 L580 530 Q540 590 500 530Z" fill="#fff" stroke="${OL}" stroke-width="6"/><text x="540" y="605" font-size="34" fill="${OL}" text-anchor="middle">مسواک بزنید</text></g>
 ${[290, 790].map(x => `<rect x="${x - 110}" y="1110" width="220" height="40" rx="12" fill="#c96d4a" stroke="${OL}" stroke-width="8"/><rect x="${x - 110}" y="960" width="220" height="150" rx="16" fill="#c96d4a" stroke="${OL}" stroke-width="8"/><line x1="${x - 90}" y1="1150" x2="${x - 90}" y2="1380" stroke="${OL}" stroke-width="14"/><line x1="${x + 90}" y1="1150" x2="${x + 90}" y2="1380" stroke="${OL}" stroke-width="14"/>`).join('')}`,
  // دکتر اصغر's home, morning: warm wall, window with rising sun (id p+'sun'), clock; counter drawn by SET.homeCounter after him
  home: (p = '') => `<rect x="0" y="0" width="1080" height="${FLOOR_Y}" fill="#6a5747"/>${tiles(0, 0, 1080, FLOOR_Y, 90, '#62503f')}${floor(0, 1080, '#4a3b31', '#3f3229')}
 <g><rect x="620" y="420" width="330" height="300" fill="#f3b46a" stroke="#e8e0d4" stroke-width="18"/><circle id="${p}sun" cx="785" cy="680" r="70" fill="#ffe08a"/><rect x="620" y="560" width="330" height="10" fill="#e8e0d4"/><rect x="780" y="420" width="10" height="300" fill="#e8e0d4"/><rect x="600" y="712" width="370" height="22" rx="6" fill="#e8e0d4" stroke="${OL}" stroke-width="6"/></g>
 <g><circle cx="230" cy="560" r="80" fill="#f4f0e6" stroke="${OL}" stroke-width="9"/><line x1="230" y1="560" x2="230" y2="505" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><line x1="230" y1="560" x2="230" y2="618" stroke="${OL}" stroke-width="6" stroke-linecap="round"/></g>`,
  homeCounter: () => `<rect x="80" y="1150" width="920" height="240" fill="#bfa58a" stroke="${OL}" stroke-width="8"/><rect x="60" y="1130" width="960" height="34" rx="8" fill="#d8c3a8" stroke="${OL}" stroke-width="8"/>`,
  // plain teal wall for close-ups / reaction cuts
  plain: (col = '#33545c', line = '#2d4b52') => `<rect width="1080" height="1920" fill="${col}"/>${tiles(0, 0, 1080, 1920, 90, line)}`,
  // street outside the clinic, world x -400..3000: building facade, sidewalk at FLOOR_Y, road; clinic door with sign
  // «مطب دکتر اصغر» at x 140..370, tree at x 1190, café front with awning and «کافه» sign at x 1950..2510.
  // Walking: place(id+'root', x, 1190). Follow with cam(); keep fx inside 540..2000.
  street: () => {let s=`<rect x="-400" y="0" width="3400" height="${FLOOR_Y}" fill="#9fd0e6"/>`;
 s+=`<rect x="-400" y="260" width="3400" height="${FLOOR_Y-260}" fill="#c9a882" stroke="${OL}" stroke-width="8"/>`;
 for(let x=-340;x<3000;x+=230)for(let y=340;y<900;y+=230)s+=`<rect x="${x}" y="${y}" width="120" height="150" rx="6" fill="#7fb3c9" stroke="${OL}" stroke-width="6"/><line x1="${x+60}" y1="${y}" x2="${x+60}" y2="${y+150}" stroke="${OL}" stroke-width="4"/>`;
 s+=`<rect x="-400" y="${FLOOR_Y}" width="3400" height="120" fill="#a3a3a8"/><rect x="-400" y="${FLOOR_Y}" width="3400" height="12" fill="${OL}" opacity=".6"/>`;
 for(let x=-400;x<3000;x+=120)s+=`<line x1="${x}" y1="${FLOOR_Y}" x2="${x}" y2="${FLOOR_Y+120}" stroke="#8d8d92" stroke-width="5"/>`;
 s+=`<rect x="-400" y="${FLOOR_Y+120}" width="3400" height="600" fill="#4a4a50"/>`;
 for(let x=-400;x<3000;x+=200)s+=`<rect x="${x}" y="${FLOOR_Y+260}" width="110" height="16" fill="#e8e0d4"/>`;
 // clinic door + sign
 s+=`<rect x="140" y="960" width="230" height="420" fill="#5a7d8a" stroke="${OL}" stroke-width="9"/><rect x="170" y="990" width="170" height="170" fill="#9fd0e6" stroke="${OL}" stroke-width="6"/><circle cx="330" cy="1190" r="12" fill="#e0b43a" stroke="${OL}" stroke-width="5"/>
 <rect x="90" y="860" width="330" height="80" rx="10" fill="#f4f0e6" stroke="${OL}" stroke-width="7"/><text x="255" y="915" font-size="44" fill="${OL}" text-anchor="middle">مطب دکتر اصغر</text>`;
 // tree
 s+=`<rect x="1170" y="980" width="40" height="400" fill="#6b4a2f" stroke="${OL}" stroke-width="7"/><circle cx="1190" cy="900" r="150" fill="#5fa867" stroke="${OL}" stroke-width="8"/><circle cx="1110" cy="960" r="90" fill="#5fa867" stroke="${OL}" stroke-width="8"/><circle cx="1280" cy="950" r="95" fill="#5fa867" stroke="${OL}" stroke-width="8"/>`;
 // cafe front
 s+=`<rect x="1950" y="900" width="560" height="480" fill="#6b4a3a" stroke="${OL}" stroke-width="9"/><rect x="1990" y="980" width="300" height="300" fill="#f2d9a8" stroke="${OL}" stroke-width="7"/><rect x="2320" y="1000" width="150" height="380" fill="#3a2a22" stroke="${OL}" stroke-width="7"/>
 ${[...Array(8)].map((_,i)=>`<path d="M${1930+i*75} 900 L${2005+i*75} 900 L${2005+i*75} 950 Q${1967+i*75} 980 ${1930+i*75} 950Z" fill="${i%2?'#f4f4f2':'#d9534f'}" stroke="${OL}" stroke-width="6"/>`).join('')}
 <rect x="2040" y="800" width="380" height="90" rx="12" fill="#2f2f36" stroke="${OL}" stroke-width="7"/><text x="2230" y="865" font-size="60" fill="#f2d27a" text-anchor="middle">کافه</text>
 <path d="M2080 1240 L2110 1140 L2170 1140 L2200 1240Z" fill="#f4f4f2" stroke="${OL}" stroke-width="5"/>`;
 return s;},
  // سلطان's basement, x 0..1080: cardboard sign on the left wall «کارتو تحویل گرفتی، دیگه برنگرد! چون بقیه‌شو نمی‌دونم», damp brick wall, cobwebs in the top corners, bare hanging bulb (id p+'bulb'),
  // small barred window, rusty pipe, crack and water stain; old ripped chair at x 640 (sit: place(id,640,1095),
  // legs(id,80)); rusty tool tray at x 330 on a crate; bucket at x 900.
  basement: (p = '') => {let s=`<rect x="-300" y="0" width="1680" height="${FLOOR_Y}" fill="#3b3a36"/>`;
 for(let y=0,r=0;y<FLOOR_Y;y+=60,r++)for(let x=-300+(r%2)*-60;x<1380;x+=120)s+=`<rect x="${x+3}" y="${y+3}" width="114" height="54" rx="4" fill="#45433e" stroke="#33322e" stroke-width="4"/>`;
 s+=`<path d="M690 200 Q760 330 720 470 Q800 520 760 640 Q700 600 650 520 Q620 380 690 200Z" fill="#2f3a2e" opacity=".55"/>
 <path d="M300 120 L330 210 L300 260 L340 360" fill="none" stroke="#1d1b22" stroke-width="6" stroke-linecap="round"/>
 <rect x="-300" y="0" width="1680" height="130" fill="#2a2724"/><rect x="-300" y="120" width="1680" height="26" fill="#4a3a2c" stroke="${OL}" stroke-width="6"/>
 <rect x="-300" y="210" width="1680" height="30" fill="#7a4a2e" stroke="${OL}" stroke-width="6"/><circle cx="420" cy="225" r="18" fill="#6b3e26" stroke="${OL}" stroke-width="5"/><path d="M416 242 Q414 260 418 274" stroke="#6aa0b8" stroke-width="6" fill="none" stroke-linecap="round"/>
 <rect x="820" y="250" width="200" height="110" fill="#5a6a72" stroke="${OL}" stroke-width="8"/>${[860,900,940,980].map(x=>`<line x1="${x}" y1="250" x2="${x}" y2="360" stroke="${OL}" stroke-width="8"/>`).join('')}
 <line x1="540" y1="146" x2="540" y2="400" stroke="${OL}" stroke-width="5"/><g id="${p}bulb"><circle cx="540" cy="430" r="80" fill="#fff6c8" opacity=".18"/><rect x="528" y="396" width="24" height="18" fill="#55565e" stroke="${OL}" stroke-width="4"/><circle cx="540" cy="432" r="22" fill="#fff6c8" stroke="${OL}" stroke-width="5"/></g>`;
 s+=`<g transform="rotate(-4 180 500)"><rect x="24" y="396" width="312" height="210" fill="#c9a96e" stroke="${OL}" stroke-width="7"/>
 <path d="M30 560 Q90 548 120 600 M300 410 Q320 440 330 430" stroke="#a88a52" stroke-width="5" fill="none"/>
 <rect x="10" y="386" width="46" height="18" fill="#d8d2b8" opacity=".9" transform="rotate(-30 33 395)"/><rect x="306" y="386" width="46" height="18" fill="#d8d2b8" opacity=".9" transform="rotate(30 329 395)"/>
 ${['کارتو تحویل گرفتی،','دیگه برنگرد!','چون بقیه‌شو نمی‌دونم'].map((l,i)=>`<text x="180" y="${458+i*54}" font-size="${i===1?40:31}" fill="${i===1?'#b0302a':OL}" text-anchor="middle">${l}</text>`).join('')}</g>`;
 const web=(cx,cy,sx,sy)=>{let w='';const R=[60,110,160];for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;w+=`<line x1="${cx}" y1="${cy}" x2="${cx+sx*Math.cos(a)*190}" y2="${cy+sy*Math.sin(a)*190}"/>`;}
  for(const r of R){let d='';for(let i=0;i<=6;i++){const a=i/6*Math.PI/2,k=i%2?.86:1;d+=(i?' L':'M')+(cx+sx*Math.cos(a)*r*k).toFixed(0)+' '+(cy+sy*Math.sin(a)*r*k).toFixed(0);}w+=`<path d="${d}" fill="none"/>`;}
  return `<g stroke="#cfcfd4" stroke-width="3" opacity=".8">${w}</g>`;};
 s+=web(0,146,1,1)+web(1080,146,-1,1)+`<circle cx="120" cy="266" r="9" fill="#1d1b22"/><line x1="120" y1="146" x2="120" y2="256" stroke="#cfcfd4" stroke-width="2"/>`;
 s+=`<rect x="-300" y="${FLOOR_Y}" width="1680" height="700" fill="#4a4842"/><rect x="-300" y="${FLOOR_Y}" width="1680" height="14" fill="${OL}" opacity=".7"/>
 <ellipse cx="260" cy="${FLOOR_Y+120}" rx="140" ry="22" fill="#3a4a52" opacity=".7"/><path d="M600 ${FLOOR_Y+60} L640 ${FLOOR_Y+90} L700 ${FLOOR_Y+80}" stroke="#3a3833" stroke-width="5" fill="none"/>
 <rect x="230" y="1170" width="200" height="210" fill="#8a6a42" stroke="${OL}" stroke-width="8"/><line x1="230" y1="1240" x2="430" y2="1240" stroke="${OL}" stroke-width="5"/><line x1="230" y1="1310" x2="430" y2="1310" stroke="${OL}" stroke-width="5"/>
 <rect x="240" y="1146" width="180" height="26" rx="4" fill="#8a7a6a" stroke="${OL}" stroke-width="6"/><path d="M262 1146 L300 1120 M320 1146 L330 1112 M360 1146 L392 1124" stroke="#9a5a3a" stroke-width="8" stroke-linecap="round"/>
 <path d="M860 1290 L940 1290 L930 1380 L870 1380Z" fill="#6b7a80" stroke="${OL}" stroke-width="7"/><path d="M856 1290 Q900 1250 944 1290" fill="none" stroke="${OL}" stroke-width="6"/>
 <rect x="530" y="960" width="220" height="150" rx="14" fill="#6b4a3a" stroke="${OL}" stroke-width="8"/><path d="M580 990 L620 1010 L600 1040" stroke="#d9c39a" stroke-width="6" fill="none"/>
 <rect x="530" y="1110" width="220" height="40" rx="10" fill="#6b4a3a" stroke="${OL}" stroke-width="8"/><line x1="550" y1="1150" x2="540" y2="1380" stroke="${OL}" stroke-width="14"/><line x1="730" y1="1150" x2="742" y2="1380" stroke="${OL}" stroke-width="14"/>`;
 return s;},
  // outside سلطان's basement, x -300..1380: a cave-like rock face with a dark arched entrance (x 360..720) and
  // stairs going down; big rusty sign «نادندانپزشکی سلطان» above it with a hanging board «ارزان‌تر از همه جا»;
  // bare bulb at the entrance (id p+'bulb'), dirt ground with pebbles and a puddle. Stand: place(id,x,1190).
  soltanOutside: (p = '') => {let s=`<rect x="-300" y="0" width="1680" height="${FLOOR_Y}" fill="#8fa0a8"/>
 <path d="M-300 420 Q-200 300 -80 340 Q20 230 160 300 Q260 180 400 250 Q520 160 640 230 Q780 170 880 260 Q1000 200 1120 300 Q1260 260 1380 360 L1380 ${FLOOR_Y} L-300 ${FLOOR_Y}Z" fill="#6b625a" stroke="${OL}" stroke-width="9"/>`;
 [[-180,700,90],[60,520,70],[880,560,80],[1120,760,100],[-60,1040,70],[1000,1060,80],[260,880,50],[820,900,55]].forEach(([x,y,r])=>s+=`<path d="M${x-r} ${y} Q${x-r} ${y-r*.8} ${x} ${y-r} Q${x+r*.9} ${y-r*.7} ${x+r} ${y} Q${x+r*.6} ${y+r*.6} ${x} ${y+r*.6} Q${x-r*.7} ${y+r*.5} ${x-r} ${y}Z" fill="#5c544d" stroke="#4a433d" stroke-width="5"/>`);
 s+=`<path d="M330 ${FLOOR_Y} L330 820 Q330 640 540 630 Q750 640 750 820 L750 ${FLOOR_Y}Z" fill="#4a433d" stroke="${OL}" stroke-width="9"/>
 <path d="M360 ${FLOOR_Y} L360 830 Q362 670 540 662 Q718 670 720 830 L720 ${FLOOR_Y}Z" fill="#141218"/>
 ${[0,1,2,3,4].map(i=>`<rect x="${410+i*14}" y="${1120+i*52}" width="${260-i*28}" height="20" fill="#2a2724" stroke="#3a3632" stroke-width="3"/>`).join('')}
 ${[400,450,520,600,660].map((x,i)=>`<path d="M${x-14} ${672+(i%2)*6} L${x} ${712+(i%3)*10} L${x+14} ${672+(i%2)*6}Z" fill="#4a433d" stroke="${OL}" stroke-width="4"/>`).join('')}
 <line x1="300" y1="700" x2="300" y2="760" stroke="${OL}" stroke-width="5"/><g id="${p}bulb"><circle cx="300" cy="782" r="60" fill="#fff6c8" opacity=".2"/><rect x="290" y="752" width="20" height="14" fill="#55565e" stroke="${OL}" stroke-width="4"/><circle cx="300" cy="782" r="17" fill="#fff6c8" stroke="${OL}" stroke-width="5"/></g>
 <line x1="210" y1="470" x2="210" y2="660" stroke="${OL}" stroke-width="26"/><line x1="210" y1="470" x2="210" y2="660" stroke="#7a5a3a" stroke-width="14"/>
 <line x1="870" y1="470" x2="870" y2="660" stroke="${OL}" stroke-width="26"/><line x1="870" y1="470" x2="870" y2="660" stroke="#7a5a3a" stroke-width="14"/>
 <g transform="rotate(-2 540 410)"><rect x="110" y="320" width="860" height="170" rx="14" fill="#e8d9a8" stroke="${OL}" stroke-width="10"/><rect x="126" y="336" width="828" height="138" rx="8" fill="none" stroke="#8a6a42" stroke-width="6"/>
  <path d="M150 340 Q170 372 158 410 M930 350 Q912 392 938 440 M520 478 Q560 470 600 482" stroke="#9a5a3a" stroke-width="7" fill="none" opacity=".7"/>
  <text x="540" y="440" font-size="86" fill="#b0302a" stroke="${OL}" stroke-width="3" paint-order="stroke" text-anchor="middle">نادندانپزشکی سلطان</text></g>
 <line x1="380" y1="486" x2="390" y2="540" stroke="${OL}" stroke-width="5"/><line x1="700" y1="486" x2="690" y2="546" stroke="${OL}" stroke-width="5"/>
 <g transform="rotate(4 540 575)"><rect x="330" y="534" width="420" height="84" rx="10" fill="#f2d27a" stroke="${OL}" stroke-width="8"/>
  <text x="540" y="592" font-size="46" fill="${OL}" text-anchor="middle">ارزان‌تر از همه جا</text></g>
 <rect x="-300" y="${FLOOR_Y}" width="1680" height="700" fill="#6a5a48"/><rect x="-300" y="${FLOOR_Y}" width="1680" height="14" fill="${OL}" opacity=".7"/>
 <ellipse cx="860" cy="${FLOOR_Y+130}" rx="150" ry="24" fill="#4f5e66" opacity=".8"/>
 ${[[90,60],[160,140],[300,90],[640,170],[990,70],[1180,150],[-120,110]].map(([x,y])=>`<ellipse cx="${x}" cy="${FLOOR_Y+y}" rx="16" ry="9" fill="#857258" stroke="${OL}" stroke-width="4"/>`).join('')}`;
 return s;},
  // café, x 0..1080: wood wall, «کافه» sign, two pendant lamps, «دستشویی» door at x 900..1070, chair backs at x 330 and 750.
  // Sit: place(id+'root', 330|750, 1095) with legs(id,80), then draw SET.cafeTable() AFTER the sitters.
  cafe: () => {let s=`<rect x="0" y="0" width="1080" height="${FLOOR_Y}" fill="#7a5442"/>`;
 for(let x=0;x<1080;x+=90)s+=`<rect x="${x}" y="760" width="86" height="${FLOOR_Y-760}" fill="#6b4a3a"/>`;
 s+=`<rect x="0" y="740" width="1080" height="26" fill="#5a3a2a" stroke="${OL}" stroke-width="6"/>`;
 s+=floor(0,1080,'#3a2a22','#33241d');
 // sign + lamps
 s+=`<rect x="330" y="360" width="420" height="120" rx="16" fill="#2f2f36" stroke="${OL}" stroke-width="8"/><text x="540" y="445" font-size="76" fill="#f2d27a" text-anchor="middle">کافه</text>`;
 for(const x of [200,880])s+=`<line x1="${x}" y1="0" x2="${x}" y2="520" stroke="${OL}" stroke-width="6"/><path d="M${x-60} 580 Q${x} 490 ${x+60} 580Z" fill="#e0b43a" stroke="${OL}" stroke-width="7"/><ellipse cx="${x}" cy="582" rx="30" ry="9" fill="#fff6c8"/>`;
 // toilet door
 s+=`<rect x="900" y="900" width="170" height="480" fill="#a67c5b" stroke="${OL}" stroke-width="8"/><circle cx="925" cy="1150" r="10" fill="#e0b43a" stroke="${OL}" stroke-width="4"/><rect x="920" y="960" width="130" height="70" rx="8" fill="#f4f0e6" stroke="${OL}" stroke-width="5"/><text x="985" y="1007" font-size="34" fill="${OL}" text-anchor="middle">دستشویی</text>`;
 // chair backs
 for(const x of [330,750])s+=`<rect x="${x-90}" y="880" width="180" height="230" rx="18" fill="#c96d4a" stroke="${OL}" stroke-width="8"/>`;
 return s;},
  // café table (top at y 1135, x 250..830); food piles go on it with y about 1110
  cafeTable: () => `<rect x="250" y="1135" width="580" height="34" rx="10" fill="#d8c3a8" stroke="${OL}" stroke-width="8"/><rect x="510" y="1169" width="60" height="200" fill="#8a6a50" stroke="${OL}" stroke-width="7"/><rect x="420" y="1360" width="240" height="24" rx="10" fill="#8a6a50" stroke="${OL}" stroke-width="7"/>`,
};
// patient reclined in the dental chair. Root at place(p+'root', 560, 1150).
// Each frame: tf(p+'t', `rotate(${a})`) with a = -70 lying .. -28 sitting up, and tf(p+'_head', `rotate(${-a} 0 -175)`) keeps the head upright.
const chairPatient = (p, who = MAHMOUD) => `<g id="${p}root">
  <path d="M-40 -40 L300 -50 Q330 -50 330 -20 L330 20 L-50 26Z" fill="#7fb3c9" stroke="${OL}" stroke-width="8"/>
  <path d="M290 -30 L360 150 L420 150" fill="none" stroke="${OL}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/><path d="M290 -30 L360 150 L420 150" fill="none" stroke="#7fb3c9" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>
  ${stk(p + 'leg', [[0, -20], [250, -40], [300, 120]], who.pants, 30)}
  <path d="M286 126 Q290 102 320 108 L352 112 Q360 140 344 144 L296 144 Q284 140 286 126Z" fill="#2e2b2b" stroke="${OL}" stroke-width="7"/>
  <g id="${p}t"><path d="M-46 30 L-60 -330 Q-60 -360 -30 -360 L40 -360 Q70 -360 70 -330 L60 30Z" fill="#7fb3c9" stroke="${OL}" stroke-width="8"/>
   ${person(p, { ...who, legs: false })}
  </g></g>`;
function reclinePatient(p, a) { tf(p + 't', `rotate(${a})`); tf(p + '_head', `rotate(${-a} 0 -175)`); }
// round tooth close-up inset (screen space). ids: p+'crown', p+'gap', p+'ex'
const toothInset = (p, x = 250, y = 600, s = .8) => `<g id="${p}" opacity="0"><g transform="translate(${x} ${y}) scale(${s}) translate(-760 -640)"><circle cx="760" cy="640" r="210" fill="#e9eef0" stroke="${OL}" stroke-width="10"/>
  <clipPath id="${p}cl"><circle cx="760" cy="640" r="204"/></clipPath>
  <g clip-path="url(#${p}cl)"><rect x="540" y="700" width="440" height="200" fill="#d98c96"/>
   <path d="M660 860 Q650 700 690 690 L830 690 Q870 700 860 860" fill="#fff" stroke="${OL}" stroke-width="9"/>
   <g id="${p}crown"><path d="M650 690 Q640 560 700 550 Q760 575 820 550 Q880 560 870 690Z" fill="#f2d27a" stroke="${OL}" stroke-width="9"/></g>
   <g id="${p}gap" stroke="#d9534f" stroke-width="8" stroke-linecap="round"><line x1="900" y1="690" x2="900" y2="620"/><path d="M886 640 L900 616 L914 640" fill="none"/></g>
  </g>
  <text id="${p}ex" x="760" y="420" font-size="110" fill="#e0524d" text-anchor="middle" stroke="${OL}" stroke-width="5">!</text>
 </g></g>`;
const SVG_DEFS = `<defs><radialGradient id="vig" cx="50%" cy="45%" r="70%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".55"/></radialGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".75"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient></defs>`;
// flashback look: wrap a scene's closing tags with this to get warm sepia + vignette
const FLASHBACK_TINT = `<rect x="0" y="0" width="1080" height="1920" fill="#c98a3a" opacity=".16"/><rect x="0" y="0" width="1080" height="1920" fill="url(#vig)"/>`;

// ---------- timeline, caption, chip ----------
// LINES: [[start, [[chunk text, highlighted word, optional absolute start], ...]], ...] (one line = one scene)
// Chunks without a start are spread over the line by character count.
function lineAt(LINES, t) { let k = 0; for (let i = 0; i < LINES.length; i++) if (t >= LINES[i][0]) k = i; return k; }
const CT = (LINES, l, c) => LINES[l][1][c][2] !== undefined ? LINES[l][1][c][2] : LINES[l][0];
function caption(LINES, END, t) {
  const k = lineAt(LINES, t), ST = LINES.map(l => l[0]);
  const lEnd = k < ST.length - 1 ? ST[k + 1] : END - 1.2, ch = LINES[k][1];
  const tot = ch.reduce((a, c) => a + c[0].length, 0); let acc = ST[k], ci = 0;
  for (let i = 0; i < ch.length; i++) { const s0 = ch[i][2] !== undefined ? ch[i][2] : acc; if (t >= s0) ci = i; acc = s0 + (lEnd - ST[k]) * ch[i][0].length / tot; }
  const [txt, hl] = ch[ci];
  $('cap').innerHTML = `<span class="box">${hl ? txt.replace(hl, `<b>${hl}</b>`) : txt}</span>`;
  const cs = ch[ci][2] !== undefined ? ch[ci][2] : ST[k];
  $('cap').firstChild.style.transform = `scale(${.9 + .1 * back(P(t, cs, cs + .18))})`;
  return k;
}
function chip(html) { const c = $('chip'); c.style.display = html ? '' : 'none'; if (html) c.innerHTML = html; }
// quick white-ish flash at each scene change: call with time since the line started
function cutFlash(lt) { $('fade').style.opacity = lt < .12 ? (1 - lt / .12) * .6 : 0; }

// ---------- reusable pieces from finished clips ----------
// name under a character: put it inside the root group (y 236 = under the feet), or in world coords with x,y.
// Hide in close-ups: showNames('s3', false) hides every .nm inside that scene group.
// Characters whose role the audience cannot guess from the name get a small role line in brackets under it,
// added automatically by nameTag (always on, the same in every clip).
const ROLES = { 'سلطان': 'نادندانپزشک', 'آرشام': 'سرمایه‌گذار سلطان', 'مژی': 'زیباجو', 'عباس آقا': 'برادر آقا محمود' };
const nameTag = (t, x = 0, y = 236, fs = 52) => `<text class="nm" x="${x}" y="${y}" font-size="${fs}" fill="#fff" stroke="${OL}" stroke-width="10" paint-order="stroke" text-anchor="middle">${t}</text>` +
  (ROLES[t] ? `<text class="nm" x="${x}" y="${y + fs * .78}" font-size="${Math.round(fs * .56)}" fill="#ffe9a8" stroke="${OL}" stroke-width="7" paint-order="stroke" text-anchor="middle">(${ROLES[t]})</text>` : '');
function showNames(sceneId, on) { document.querySelectorAll('#' + sceneId + ' .nm').forEach(e => e.style.opacity = on ? 1 : 0); }
// camera move between two shots A,B = [fx, fy, zoom, screenY] with progress p
function camL(id, A, B, p) { const q = eio(cl(p)); cam(id, lerp(A[0], B[0], q), lerp(A[1], B[1], q), lerp(A[2], B[2], q), 540, lerp(A[3], B[3], q)); }
function walk(id, x, y, t, moving, f = 12, amp = .35) { place(id + 'root', x, y); legs(id, 170, moving ? Math.sin(t * f) * amp : 0, moving ? t * f : 0); }
function sit(id, x, y = 1095) { place(id + 'root', x, y); legs(id, 80); }

// lip sync: voice_env.py writes env.js (const ENV = loudness per frame at 30 fps). Load it after this file.
// speak(T, [[start,end],...]) returns a mouth overlay for F(..., extra) while that character's lines play, '' otherwise.
// T is the time in the final audio (if render() remaps time for a hold, pass the original time).
function mouthOpen(e) { e = Math.round(e * 4) / 4; return e <= 0 ? '' : `<rect x="-36" y="${HY + 32}" width="72" height="54" fill="${SK}"/><ellipse cx="0" cy="${HY + 56}" rx="${11 + 6 * e}" ry="${3 + 17 * e}" fill="${OL}"/>`; }
// voice loudness 0..1 at time T while one of the intervals plays, 0 otherwise (for lipsAt)
function voiceLevel(T, iv) {
  if (typeof ENV === 'undefined' || !iv.some(([a, b]) => T >= a - .05 && T <= b + .05)) return 0;
  const i = Math.round(T * 30); return Math.max(ENV[i] || 0, (ENV[i - 1] || 0) * .6);
}
function speak(T, iv) {
  if (typeof ENV === 'undefined' || !iv.some(([a, b]) => T >= a - .05 && T <= b + .05)) return '';
  const i = Math.round(T * 30); return mouthOpen(Math.max(ENV[i] || 0, (ENV[i - 1] || 0) * .6));
}

// narrator captain: small, floating in the room, unseen by the others. Markup once per clip, then each frame:
// narrator('CPn', t, x, y, lookX, lookY, mouth, mood) with screen coords; mouth = speak(...); hide with op('CPnN',0).
const captainNarrator = id => `<g id="${id}N" opacity="0"><g id="${id}root"><path id="${id}fl" d="" fill="#f4f4f2" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>${person(id, CAPTAIN)}</g></g>`;
function narrator(id, t, x, y, tx, ty, mouth = '', mood = 'neutral', s = .42) {
  op(id + 'N', 1); place(id + 'N', x, y + Math.sin(t * 2.4) * 10, s, Math.sin(t * 1.4) * 4);
  legs(id, 150, Math.sin(t * 2) * .15, 0);
  const w = Math.sin(t * 7), w2 = Math.sin(t * 7 + 1.3), w3 = Math.sin(t * 7 + 2.4);
  at(id + 'fl', 'd', `M-56 -168 L56 -168 Q110 -40 ${150 + w * 14} ${80 + w2 * 16} Q70 ${120 + w3 * 12} 0 ${104 + w * 10} Q-80 ${124 + w2 * 12} ${-140 + w3 * 14} ${76 + w * 16} Q-110 -40 -56 -168Z`);
  const g = mouth ? 1 : 0, ph = t * 3.2;   // talking hand stays beside the body, never in front of the face
  arm(id, 'L', -150 + Math.sin(ph) * 16 * g, lerp(-40, -110, g) + Math.cos(ph * 1.3) * 14 * g, 1); arm(id, 'R', 95, -40, -1);
  const hy = y - 265 * s; F(id, mood, cl((tx - x) / 220, -1, 1), cl((ty - hy) / 220, -1, 1), mouth);
}

// sub-state of the narrator captain, as in the published clips: the small captain appears beside someone to guide
// them, inside a soft yellow glow (the bubble), with a hero flash on entry, sparkles twinkling around him and his name
// tag «کاپیتان دنت‌کست» under him. Markup once per clip: captainBubble('CPb'). Each frame while he is on screen:
// bubbleNarrator('CPb', t, x, y, lookX, lookY, speak(...), mood, tIn) (tIn = the moment he pops in); otherwise
// bubbleOff('CPb', t). Same arguments as narrator(); s = scale (.42), stars = false stops the sparkles.
const captainBubble = id => `<g id="${id}G" opacity="0"><circle r="95" fill="#fff6c8" opacity=".45"/><circle r="140" fill="#fff6c8" opacity=".18"/></g>${heroFlash(id + 'hf')}${captainNarrator(id)}<g id="${id}Nm" opacity="0">${nameTag('کاپیتان دنت‌کست', 0, 0, 40)}</g>${sparkles(id + 'sp', 6)}`;
function bubbleOff(id, t = 0) { ['G', 'hf', 'N', 'Nm'].forEach(k => op(id + k, 0)); twinkle(id + 'sp', 6, 0, 0, 1, t, false); }
function bubbleNarrator(id, t, x, y, tx, ty, mouth = '', mood = 'neutral', tIn = 0, s = .42, stars = true) {
  if (t < tIn) { bubbleOff(id, t); return; }
  const ap = back(P(t, tIn, tIn + .4)), k = s / .42;
  op(id + 'hf', t < tIn + .6 ? 1 - P(t, tIn + .2, tIn + .6) : 0); place(id + 'hf', x, y - 110 * k, (.25 + P(t, tIn, tIn + .4) * .4) * k);
  op(id + 'G', .9); place(id + 'G', x, y - 90 * k + Math.sin(t * 2.4) * 10, ap * k * (1 + .05 * Math.sin(t * 4)) + .001);
  twinkle(id + 'sp', 6, x, y - 100 * k, 120 * k, t, stars);
  op(id + 'Nm', 1); place(id + 'Nm', x, y + 130 * k);
  narrator(id, t, x, y, tx, ty, mouth, mood, s * ap + .001);
}

// props
// complete denture (front view). id is the outer group, so tf/place can move it.
const denture = (id, s = 1, x = 0, y = 0, r = 0) => `<g id="${id}" transform="translate(${x} ${y}) rotate(${r})"><g transform="scale(${s})">${[-3, -2, -1, 0, 1, 2, 3].map(i => `<rect x="${i * 17 - 8}" y="${-16 + Math.abs(i) * 2}" width="16" height="${30 - Math.abs(i) * 3}" rx="5" fill="#fff" stroke="${OL}" stroke-width="4"/>`).join('')}<path d="M-68 -6 Q-72 -42 -40 -46 Q0 -54 40 -46 Q72 -42 68 -6 Q34 -12 0 -10 Q-34 -12 -68 -6Z" fill="#e58a9a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/></g></g>`;
// cloth sack full of dentures; origin = rim centre (the hand holds it there), bottom at y 284, scale about .72 when carried.
// n hidden dentures id+'_p0..' sit inside; move them up with tf to pop them out. Squash: tf(id+'_b', ...).
const sack = (id, n = 0) => `<g id="${id}"><g id="${id}_b"><ellipse cx="0" cy="0" rx="78" ry="20" fill="#5a4a33" stroke="${OL}" stroke-width="7"/>
 ${denture(id + '_s0', .55, -34, -4, -20)}${denture(id + '_s1', .55, 30, -8, 16)}${denture(id + '_s2', .55, 0, -20, 3)}
 ${[...Array(n)].map((_, i) => denture(id + '_p' + i, .55, 0, 80)).join('')}
 <path d="M-78 0 Q-140 80 -130 190 Q-120 282 0 284 Q120 282 130 190 Q140 80 78 0 Q0 20 -78 0Z" fill="#cdb68a" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>
 <path d="M-70 110 Q-60 170 -80 230 M64 90 Q82 150 70 222 M-12 140 Q0 170 -6 200" stroke="#b39c70" stroke-width="7" fill="none" stroke-linecap="round"/>
 <rect x="28" y="200" width="44" height="36" rx="6" fill="#b8a070" stroke="${OL}" stroke-width="5" transform="rotate(8 50 218)"/></g></g>`;
// impression tray (handle down; rotate 90 to point it at a mouth)
const impressionTray = id => `<g id="${id}"><rect x="-8" y="0" width="16" height="70" rx="6" fill="#c9d0d6" stroke="${OL}" stroke-width="6"/><path d="M-62 4 Q-62 -50 0 -50 Q62 -50 62 4 L40 4 Q40 -28 0 -28 Q-40 -28 -40 4Z" fill="#7fc97a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/></g>`;
// magnifying glass (the captain's "look at the evidence")
const magnifier = id => `<g id="${id}"><line x1="0" y1="40" x2="0" y2="140" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><line x1="0" y1="40" x2="0" y2="140" stroke="#8a5a3c" stroke-width="12" stroke-linecap="round"/><circle r="58" fill="#cfeaf5" fill-opacity=".55" stroke="${OL}" stroke-width="12"/><circle r="58" fill="none" stroke="#e0b43a" stroke-width="6"/><path d="M-30 -22 Q-18 -38 0 -40" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
// long bill that unrolls downwards: billStrip(id) once, then unrollBill(id, height 10..340)
const billStrip = id => `<g id="${id}"><clipPath id="${id}C"><rect id="${id}CR" x="-40" y="0" width="80" height="10"/></clipPath><rect id="${id}R" x="-40" y="0" width="80" height="10" fill="#fff" stroke="${OL}" stroke-width="5"/><g clip-path="url(#${id}C)" stroke="#9fb0bc" stroke-width="5">${[...Array(16)].map((_, i) => `<line x1="-26" y1="${20 + i * 22}" x2="${i % 3 ? 20 : 6}" y2="${20 + i * 22}"/>`).join('')}</g></g>`;
function unrollBill(id, h) { at(id + 'R', 'height', h); at(id + 'CR', 'height', h); }
// twinkling sparkles around a point: sparkles('sp', n) in markup, twinkle('sp', n, x, y, radius, t, on) each frame
const sparkles = (p, n) => [...Array(n)].map((_, i) => spark(p + i)).join('');
function twinkle(p, n, cx, cy, R, t, on) { for (let i = 0; i < n; i++) { const ph = (t * 1.6 + i / n) % 1, a = i * 2.4; place(p + i, cx + Math.cos(a) * R * (.6 + .4 * ph), cy + Math.sin(a) * R * .7 * (.6 + .4 * ph), .35 + .45 * Math.sin(ph * Math.PI)); op(p + i, on ? Math.sin(ph * Math.PI) : 0); } }

// two-implant overdenture panel (screen space, x 100..980, y 280..700): lower jaw with two implants, the lower
// denture clicks onto them, then three benefit rows tick in. Markup: implantPanel('ip'); each frame:
// implantPanelAt('ip', t, {show, imps, drop, rows:[t1,t2,t3]}) with the start time of each step.
const IP_ROWS = [['محکم‌تر', `<g><rect x="-26" y="-6" width="52" height="40" rx="8" fill="#e0b43a" stroke="${OL}" stroke-width="5"/><path d="M-16 -6 L-16 -18 Q-16 -36 0 -36 Q16 -36 16 -18 L16 -6" fill="none" stroke="${OL}" stroke-width="7"/></g>`],
  ['جویدن و حرف زدن', `<g><circle cx="-18" cy="4" r="22" fill="#d9534f" stroke="${OL}" stroke-width="5"/><path d="M-18 -18 Q-14 -30 -6 -32" stroke="${OL}" stroke-width="5" fill="none"/><rect x="10" y="-26" width="40" height="30" rx="10" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M18 4 L14 16 L28 4" fill="#fff" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`],
  ['کیفیت زندگی', `<g><circle r="28" fill="#f2d27a" stroke="${OL}" stroke-width="5"/><circle cx="-10" cy="-6" r="4" fill="${OL}"/><circle cx="10" cy="-6" r="4" fill="${OL}"/><path d="M-14 8 Q0 22 14 8" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/></g>`]];
const checkMark = (x, y) => `<circle cx="${x}" cy="${y}" r="24" fill="#5fc9a4" stroke="${OL}" stroke-width="5"/><path d="M${x - 11} ${y} L${x - 3} ${y + 9} L${x + 12} ${y - 9}" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const implantPost = x => `<g><rect x="${x - 13}" y="530" width="26" height="86" rx="6" fill="#c9d0d6" stroke="${OL}" stroke-width="5" opacity=".9"/>${[0, 1, 2, 3].map(i => `<line x1="${x - 13}" y1="${546 + i * 18}" x2="${x + 13}" y2="${540 + i * 18}" stroke="${OL}" stroke-width="4"/>`).join('')}<rect x="${x - 9}" y="500" width="18" height="34" fill="#aab3bb" stroke="${OL}" stroke-width="5"/><circle cx="${x}" cy="498" r="13" fill="#dfe6ea" stroke="${OL}" stroke-width="5"/></g>`;
const implantPanel = (p, rows = IP_ROWS) => `<g id="${p}" opacity="0"><rect x="100" y="280" width="880" height="420" rx="34" fill="#f4f0e6" stroke="${OL}" stroke-width="9"/>
 <text x="355" y="350" font-size="40" fill="${OL}" text-anchor="middle">فک پایین</text>
 <clipPath id="${p}C"><rect x="130" y="360" width="460" height="320"/></clipPath>
 <g clip-path="url(#${p}C)"><rect x="150" y="600" width="410" height="100" fill="#efe3c8"/>
  <path d="M150 700 L150 560 Q150 520 200 520 L510 520 Q560 520 560 560 L560 700Z" fill="#e58a9a" stroke="${OL}" stroke-width="7"/>
  <g id="${p}imps" opacity="0">${implantPost(270)}${implantPost(440)}</g>
  <g id="${p}dent">${denture(p + 'd', 2.6, 0, 0, 180)}</g></g>
 <g id="${p}click" opacity="0"><text x="355" y="660" font-size="54" fill="#fff" stroke="${OL}" stroke-width="8" paint-order="stroke" text-anchor="middle">کلیک!</text></g>
 ${rows.map(([lab, ic], i) => `<g id="${p}row${i}" opacity="0"><g transform="translate(935 ${390 + i * 110}) scale(.85)">${ic}</g><text x="882" y="${400 + i * 110}" font-size="28" fill="${OL}" text-anchor="start">${lab}</text>${checkMark(632, 390 + i * 110)}</g>`).join('')}
</g>`;
function implantPanelAt(p, t, T) {
  op(p, P(t, T.show, T.show + .4)); op(p + 'imps', P(t, T.imps, T.imps + .4));
  tf(p + 'dent', `translate(355 ${lerp(300, 412, eio(P(t, T.drop, T.drop + 1)))})`);
  const c = T.drop + 1; op(p + 'click', t > c && t < c + 1 ? 1 : 0); tf(p + 'click', `translate(0 ${-20 * P(t, c, c + 1)})`);
  (T.rows || []).forEach((s, i) => op(p + 'row' + i, P(t, s, s + .15) > 0 ? 1 : 0));
}

// ---------- Dentiwood studio card (end of clips: «ساخته شده در استودیوی دنتی‌وود") ----------
// Screen-space markup for 1080x1920: dusk sky, a molar rising as the sun, white DENTIWOOD letters on posts along a hill,
// «دنتی‌وود» title and the credit line. dentwoodAt(p, t) animates it from t=0 (about 3.5 s; letters pop one by one).
// Put it last in the svg so it covers the scene; op(p, 0) hides it.
const DW_LETTERS = 'DENTIWOOD';
function dentwoodCard(p = 'dw', credit = true) {
  const molar = `<path d="M-120 -40 Q-130 -150 -60 -150 Q-30 -150 0 -125 Q30 -150 60 -150 Q130 -150 120 -40 Q112 30 80 70 L70 160 Q62 190 44 160 L22 80 Q0 66 -22 80 L-44 160 Q-62 190 -70 160 L-80 70 Q-112 30 -120 -40Z" fill="#fff6e0" stroke="${OL}" stroke-width="10" stroke-linejoin="round"/>
 <path d="M-70 -110 Q-90 -60 -76 -20" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`;
  let L = '';
  [...DW_LETTERS].forEach((c, i) => {
    const x = [112, 216, 318, 418, 494, 592, 718, 832, 948][i], y = 1060 - Math.sin(i / 8 * Math.PI) * 70, r = [-6, 3, -3, 5, -2, 2, -5, 4, -3][i];
    L += `<g id="${p}L${i}" transform="translate(${x} ${y})"><g transform="rotate(${r})">
 <line x1="-22" y1="0" x2="-26" y2="76" stroke="${OL}" stroke-width="11"/><line x1="22" y1="0" x2="26" y2="76" stroke="${OL}" stroke-width="12"/>
 <text x="0" y="0" font-size="124" fill="#ffffff" stroke="${OL}" stroke-width="10" paint-order="stroke" text-anchor="middle" style="font-weight:900">${c}</text></g></g>`;
  });
  return `<g id="${p}"><defs><linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232552"/><stop offset=".55" stop-color="#8a4f7d"/><stop offset="1" stop-color="#f0a06a"/></linearGradient></defs>
 <rect x="0" y="0" width="1080" height="1920" fill="url(#${p}sky)"/>
 ${[[120, 160], [300, 90], [860, 140], [980, 300], [620, 60], [200, 380], [760, 330]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff6c8"/>`).join('')}
 <g id="${p}sun"><circle cx="540" cy="760" r="250" fill="#fff6c8" opacity=".18"/><circle cx="540" cy="760" r="190" fill="#fff6c8" opacity=".2"/><g transform="translate(540 760)">${molar}</g></g>
 <path d="M-40 1160 Q200 920 540 970 Q860 930 1120 1140 L1120 1920 L-40 1920Z" fill="#3f6b4a" stroke="${OL}" stroke-width="10"/>
 <path d="M-40 1300 Q300 1180 640 1250 Q900 1220 1120 1310 L1120 1920 L-40 1920Z" fill="#335a3e"/>
 ${L}
 <g id="${p}t"><text x="540" y="1470" font-size="160" fill="#f2d27a" stroke="${OL}" stroke-width="12" paint-order="stroke" text-anchor="middle" style="font-weight:900">دنتی‌وود</text></g>
 ${credit ? `<g id="${p}c"><text x="540" y="1600" font-size="58" fill="#ffffff" stroke="${OL}" stroke-width="9" paint-order="stroke" text-anchor="middle" style="font-weight:900">ساخته شده در استودیوی دنتی‌وود</text></g>` : ''}
</g>`;
}
function dentwoodAt(p, t) {
  tf(p + 'sun', `translate(0 ${lerp(320, 0, eo(P(t, 0, 1.2)))})`);
  [...DW_LETTERS].forEach((c, i) => { const g = back(P(t, .5 + i * .13, .8 + i * .13)); op(p + 'L' + i, g > 0 ? 1 : 0); const e = $(p + 'L' + i); if (e) { const tr = e.getAttribute('transform').replace(/ scale\([^)]*\)/, ''); e.setAttribute('transform', tr + ` scale(${Math.max(.001, g)})`); } });
  op(p + 't', P(t, 1.7, 2.1)); tf(p + 't', `translate(0 ${lerp(30, 0, eo(P(t, 1.7, 2.1)))})`);
  op(p + 'c', P(t, 2.2, 2.6));
}

// ---------- call to action banner (during the clip, not at the end) ----------
// ctaBanner(p, [line1, line2]): fixed CTA slot under the caption (y 1356..1496, above the bottom safe zone), white pill, paper-plane (send)
// icon, line 1 dark, line 2 red; long lines shrink to fit. Each clip gets its own text, e.g.
// ['اینو بفرست برای اون دوستت', 'که دنبال تخفیفه']. Put it last in the svg.
// ctaStay(p, t, tIn, tCard): THE standard use, every clip. Slides up at tIn = the end of the clip's first spoken line
// (about 3-5 s: the topic is clear and most viewers are still there; never from the first frame, which is the hook and
// the reel cover), then stays fixed in the same slot and slides down just before the Dentiwood card starts at tCard.
// ctaBannerAt(p, t, [[t0, t1], ...]): the low-level form ctaStay uses (slide up at t0, hold, slide down at t1).
const ctaStay = (p, t, tIn, tCard) => ctaBannerAt(p, t, [[tIn, tCard - .4]]);
function ctaBanner(p = 'cta', lines = ['اینو بفرست', 'برای دوستت']) {
  const plane = `<path d="M-46 4 L50 -38 L16 46 L4 16Z" fill="#ffffff" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M4 16 L50 -38" stroke="${OL}" stroke-width="5"/>`;
  return `<g id="${p}" opacity="0"><g id="${p}m"><rect x="70" y="1356" width="940" height="140" rx="40" fill="#fff6e0" stroke="${OL}" stroke-width="8"/>
 <circle cx="930" cy="1426" r="48" fill="#f2d27a" stroke="${OL}" stroke-width="6"/><g id="${p}pl" transform="translate(930 1426)">${plane}</g>
 <g id="${p}x0"><text x="480" y="1414" font-size="54" fill="${OL}" text-anchor="middle" style="font-weight:900">${lines[0]}</text></g>
 <g id="${p}x1"><text x="480" y="1472" font-size="50" fill="#b0302a" text-anchor="middle" style="font-weight:900">${lines[1] || ''}</text></g></g></g>`;
}
function ctaBannerAt(p, t, win) {
  const w = win.find(([a, b]) => t >= a && t <= b + .4);
  if (!w) { op(p, 0); return; }
  op(p, 1);
  const g = eo(P(t, w[0], w[0] + .35)) * (1 - eo(P(t, w[1], w[1] + .35)));
  tf(p + 'm', `translate(0 ${lerp(420, 0, g)})`);
  tf(p + 'pl', `translate(930 1426) rotate(${Math.sin(t * 6) * 8})`);
  [0, 1].forEach(i => { const e = $(p + 'x' + i); if (!e) return; const t0 = e.firstChild, bw = t0.getBBox().width, k = Math.min(1, 740 / (bw || 1)), y = i ? 1455 : 1398;
    e.setAttribute('transform', `translate(480 ${y}) scale(${k}) translate(-480 ${-y})`); });   // measured on the text itself, every frame
}

// ---------- سلطان's fake Instagram profile (his permanent prop, the «دکتر سلطان» clip) ----------
// igProfile(p, o): white profile card in screen space (x 90..990, y 262..732): gradient story ring, mini سلطان with
// shades as the avatar, username (LTR) + blue tick, post/follower line, bio lines, blue «دنبال کردن» button.
// Defaults are سلطان's own page; pass o = {user, stats, bio:[...], avatar} to change any of it. Put it last in its scene.
// igProfileAt(p, t, t0, bioAt): slides down from the top at t0 (about .5 s, with a small overshoot), then bio line i
// fades in at bioAt[i] (absolute times; leave out to show them all with the card). op(p, 0) hides it.
const SOLTAN_SHADES = `<g><rect x="-70" y="-300" width="60" height="40" rx="14" fill="${OL}" stroke="${OL}" stroke-width="6"/><rect x="10" y="-300" width="60" height="40" rx="14" fill="${OL}" stroke="${OL}" stroke-width="6"/>
 <path d="M-10 -286 Q0 -294 10 -286" fill="none" stroke="${OL}" stroke-width="6"/><line x1="-70" y1="-288" x2="-96" y2="-296" stroke="${OL}" stroke-width="6"/><line x1="70" y1="-288" x2="96" y2="-296" stroke="${OL}" stroke-width="6"/>
 <path d="M-58 -292 L-44 -292 M22 -292 L36 -292" stroke="#8a8a96" stroke-width="5" stroke-linecap="round"/></g>`;
const IG_SOLTAN = {
  user: 'dr.soltan.official',
  stats: '۲۴۷ پست   ·   ۱۲٫۵ هزار دنبال‌کننده',
  bio: ['دکتر سلطان، متخصص لبخند', 'عضو بنیاد نخبگان', 'دارای ۱۲ فلوشیپ بین‌المللی', 'فلوشیپ لبخند از هاروارد آلمان'],
  avatar: null,
};
function igProfile(p = 'ig', o = {}) {
  o = Object.assign({}, IG_SOLTAN, o);
  const av = o.avatar || `<g transform="translate(870 410) scale(.42)"><circle cx="0" cy="-90" r="100" fill="${SK}" stroke="${OL}" stroke-width="10"/><g transform="translate(0 175)">${SOLTAN_SHADES}</g><path d="M-30 -36 Q0 -14 30 -36" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round"/></g>`;
  return `<g id="${p}" opacity="0"><defs><linearGradient id="${p}g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#f9a23b"/><stop offset=".5" stop-color="#e1306c"/><stop offset="1" stop-color="#7b3fe4"/></linearGradient></defs>
 <rect x="90" y="262" width="900" height="470" rx="36" fill="#ffffff" stroke="${OL}" stroke-width="8"/>
 <circle cx="870" cy="372" r="78" fill="none" stroke="url(#${p}g)" stroke-width="12"/><circle cx="870" cy="372" r="66" fill="#3b3a36"/>
 ${av}
 <text id="${p}u" x="770" y="338" font-size="46" fill="${OL}" text-anchor="end" direction="ltr" style="font-family:sans-serif;font-weight:700">${o.user}</text>
 <g id="${p}tick"><circle cx="0" cy="0" r="19" fill="#3897f0"/><path d="M-9 0 L-2 8 L10 -7" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
 <text x="770" y="400" font-size="34" fill="#555" style="direction:rtl" text-anchor="start">${o.stats}</text>
 ${o.bio.map((s, i) => `<g id="${p}b${i}" opacity="0"><text x="940" y="${492 + i * 58}" font-size="${i ? 40 : 44}" fill="${i ? '#26252b' : OL}" style="direction:rtl" text-anchor="start">${s}</text></g>`).join('')}
 <rect x="130" y="440" width="230" height="64" rx="16" fill="#3897f0"/><text x="245" y="484" font-size="34" fill="#fff" text-anchor="middle">دنبال کردن</text></g>`;
}
function igProfileAt(p, t, t0 = 0, bioAt = null) {
  if (t < t0) { op(p, 0); return; }
  op(p, 1);
  const u = $(p + 'u'); if (u) { const w = u.getComputedTextLength(); if (w) tf(p + 'tick', `translate(${770 - w - 30} 323)`); }   // tick sits left of the LTR username
  tf(p, `translate(0 ${lerp(-560, 0, back(P(t, t0, t0 + .5)))})`);
  for (let i = 0; $(p + 'b' + i); i++) op(p + 'b' + i, bioAt ? P(t, bioAt[i], bioAt[i] + .2) : 1);
}

// ---------- flies around سلطان (always while he works) ----------
// Put the markup inside his root group so they follow him: `<g id="SOroot">${person('SO',SOLTAN)}${flies('SOfx')}</g>`,
// then every frame fliesAt('SOfx', t). Local coords: they circle his head (0, HY) with a little jitter; wings flap.
const flies = (p, n = 3) => `<g id="${p}">${[...Array(n)].map((_, i) => `<g id="${p}${i}"><g id="${p}${i}w"><ellipse cx="-7" cy="-8" rx="8" ry="4.5" fill="#ffffff" stroke="${OL}" stroke-width="2"/><ellipse cx="7" cy="-8" rx="8" ry="4.5" fill="#ffffff" stroke="${OL}" stroke-width="2"/></g><circle r="7" fill="${OL}" stroke="#8a8a92" stroke-width="2"/></g>`).join('')}</g>`;
function fliesAt(p, t, n = 3, cx = 0, cy = HY, R = 150) {
  for (let i = 0; i < n; i++) {
    const a = t * (2.2 + i * .8) + i * 2.1, r = R * (.75 + .25 * Math.sin(t * 2.7 + i * 1.7));
    const x = cx + Math.cos(a) * r + Math.sin(t * 23 + i * 5) * 7, y = cy - 20 + Math.sin(a * 1.4) * r * .55 + Math.cos(t * 19 + i * 3) * 7;
    tf(p + i, `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    tf(p + i + 'w', `scale(1 ${Math.sin(t * 90 + i) > 0 ? 1 : .3})`);
  }
}

// ---------- سلطان drilling (always this way whenever he drills or preps a tooth) ----------
// The whole screen shakes, the basement bulb flickers and the drill whines (drill_whine.py adds the sound to the
// voice track over the same seconds). Markup: soltanDrill('drS') in the scene, after the patient. Each frame while he drills:
// drillAt('drS', t, x, y, rot) (x, y world point of the handle in his hand, rot points the bur at the mouth),
// c = drillShake(c, t) on the scene camera [fx, fy, zoom, sy], bulbFlicker('b', t) for SET.basement('b').
const soltanDrill = id => `<g id="${id}" opacity="0"><path d="M-6 10 Q-40 40 -50 90" stroke="#55565e" stroke-width="7" fill="none"/><rect x="-10" y="-14" width="80" height="28" rx="12" fill="#8a6a50" stroke="${OL}" stroke-width="6"/><rect x="66" y="-8" width="24" height="16" fill="#6b7279" stroke="${OL}" stroke-width="5"/><line x1="90" y1="0" x2="114" y2="0" stroke="${OL}" stroke-width="5"/></g>`;
function drillAt(id, t, x, y, rot, s = .8) { op(id, 1); place(id, x + Math.sin(t * 120) * 3, y, s, rot); }
const drillShake = (c, t) => [c[0] + Math.sin(t * 90) * 6, c[1] + Math.cos(t * 70) * 5, c[2], c[3]];
function bulbFlicker(p, t) { op(p + 'bulb', Math.sin(t * 37) > -.2 ? 1 : .25); }

// twinkle of the gold rings (characters with rings: true, e.g. SAMI): call every frame.
function bling(id, t) { ['L', 'R'].forEach((sd, i) => { const k = .55 + .45 * Math.abs(Math.sin(t * 5 + i * 1.7)); tf(id + '_sp' + sd, `translate(22 -17) scale(${k.toFixed(2)}) translate(-22 17)`); }); 
  document.querySelectorAll('#' + id + ' .blingC').forEach(e => { const k = .5 + .5 * Math.abs(Math.sin(t * 4 + 2.3)); e.setAttribute('transform', `translate(16 -120) scale(${k.toFixed(2)}) translate(-16 120)`); }); }

// ---------- concert: the DentCast band on stage (music clips; README «کنسرت گروه دنت‌کست») ----------
// Fixed world layout on top of SET.street(): sign «دنت‌کست» x 400..900 y 400..560 (dark until lit), stage x 380..1280 (top y 1218),
// two light beams, amp x 460, کاپیتان دنت‌کست at (700,1030) with the guitar, mic stand at x 570, آرشام on drums at (1030,1030) scale 1.15,
// audience on the road at y 1420: دکتر اصغر 230, آقا محمود 470, سلطان 720 (center, the odd one out), عباس آقا 960.
// Draw order: SET.concert(p), آرشام, SET.concertKit(p), کاپیتان (CAPTAIN_GUITAR), SET.concertMic(), audience, bubbles.
// Wide shot: const W=CONCERT_W; cam(c, W[0], W[1], W[2], 540, W[3]) (shots are [fx, fy, zoom, sy]). Every frame: concertLights(p,t,on) and bandAt(t,mood,mouth,p).
const CONCERT_W = [720, 1060, .74, 760];
const CONCERT_AUD = [['DR', 'دکتر اصغر', 230], ['MA', 'آقا محمود', 470], ['SO', 'سلطان', 720], ['AB', 'عباس آقا', 960]];
// guitar on the captain: body on his right hip (viewer's left), neck up to his left hand (viewer's right). Strings id: CPstr.
const GUITAR = `<g transform="scale(-1 1)"><g transform="translate(20 -62) rotate(28)">
 <rect x="-250" y="-9" width="200" height="18" rx="4" fill="#6b4a2f" stroke="${OL}" stroke-width="6"/>
 ${[-210, -180, -150, -120, -90].map(x => `<line x1="${x}" y1="-9" x2="${x}" y2="9" stroke="#e8dcc6" stroke-width="3"/>`).join('')}
 <path d="M-250 -14 L-300 -22 L-300 22 L-250 14Z" fill="#2b2b33" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M-60 -34 Q-40 -64 0 -50 Q30 -80 70 -54 Q104 -30 92 6 Q104 44 70 60 Q30 82 0 52 Q-40 66 -60 36 Q-74 0 -60 -34Z" fill="#d9534f" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>
 <rect x="-10" y="-30" width="18" height="60" rx="4" fill="#2b2b33" stroke="${OL}" stroke-width="4"/><rect x="26" y="-30" width="18" height="60" rx="4" fill="#2b2b33" stroke="${OL}" stroke-width="4"/>
 <rect x="56" y="-22" width="14" height="44" rx="3" fill="#c9d0d6" stroke="${OL}" stroke-width="4"/>
 <g id="CPstr">${[-6, -2, 2, 6].map(y => `<line x1="-250" y1="${y}" x2="64" y2="${y}" stroke="#f4f4f2" stroke-width="2"/>`).join('')}</g></g></g>`;
const CAPTAIN_GUITAR = { ...CAPTAIN, torso: CAPTAIN.torso + GUITAR };
const phoneProp = id => `<g id="${id}"><rect x="-17" y="-28" width="34" height="56" rx="7" fill="#2b2b33" stroke="${OL}" stroke-width="5"/><rect x="-11" y="-20" width="22" height="36" rx="3" fill="#8fd0ea"/></g>`;
SET.concert = (p = '') => {
  let s = SET.street() + `<defs><filter id="${p}glow" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
 <rect x="-400" y="2000" width="3400" height="1600" fill="#4a4a50"/><rect id="${p}dusk" x="-400" y="0" width="3400" height="3600" fill="#1a1640" opacity=".45"/>`;
  s += `<g><rect x="400" y="400" width="500" height="160" rx="24" fill="#1d1b22" stroke="${OL}" stroke-width="9"/>
 <line x1="480" y1="260" x2="480" y2="400" stroke="${OL}" stroke-width="7"/><line x1="820" y1="260" x2="820" y2="400" stroke="${OL}" stroke-width="7"/>
 <text x="650" y="512" font-size="104" fill="#3a3f4a" text-anchor="middle">دنت‌کست</text>
 <g id="${p}banOn" opacity="0"><rect x="400" y="400" width="500" height="160" rx="24" fill="#112b48" stroke="#5fc9a4" stroke-width="9"/>
 <text x="650" y="512" font-size="104" fill="#f2d27a" stroke="#fff6c8" stroke-width="2" text-anchor="middle" filter="url(#${p}glow)">دنت‌کست</text></g></g>`;
  s += `<rect x="380" y="1218" width="900" height="190" fill="#3a3340" stroke="${OL}" stroke-width="9"/><rect x="370" y="1206" width="920" height="22" rx="6" fill="#5a4f60" stroke="${OL}" stroke-width="7"/>
 ${[480, 600, 720, 840, 960, 1080, 1200].map(x => `<line x1="${x}" y1="1228" x2="${x}" y2="1408" stroke="#2b2630" stroke-width="5"/>`).join('')}`;
  s += `<g id="${p}beams" opacity="0"><path d="M470 560 L330 1218 L640 1218 L530 560Z" fill="url(#beam)" opacity=".55"/><path d="M770 560 L700 1218 L1010 1218 L830 560Z" fill="url(#beam)" opacity=".55"/></g>`;
  s += `<g transform="translate(460 1218)"><rect x="-70" y="-140" width="140" height="140" rx="10" fill="#2b2b33" stroke="${OL}" stroke-width="8"/>
 <rect x="-54" y="-100" width="108" height="84" rx="6" fill="#55565e" stroke="${OL}" stroke-width="5"/>${[-80, -64, -48, -32].map(y => `<line x1="-50" y1="${y}" x2="50" y2="${y}" stroke="#3b3b42" stroke-width="4"/>`).join('')}
 ${[-40, -20, 0, 20, 40].map(x => `<circle cx="${x}" cy="-122" r="6" fill="#e0b43a" stroke="${OL}" stroke-width="3"/>`).join('')}</g>`;
  return s;
};
SET.concertKit = (p = '') => `<g id="${p}kit">
 <line x1="880" y1="1218" x2="880" y2="985" stroke="${OL}" stroke-width="8"/><g id="${p}hh"><ellipse cx="880" cy="985" rx="62" ry="12" fill="#e0b43a" stroke="${OL}" stroke-width="6"/></g>
 <line x1="1190" y1="1218" x2="1190" y2="930" stroke="${OL}" stroke-width="8"/><g id="${p}crash"><ellipse cx="1190" cy="930" rx="74" ry="14" fill="#e0b43a" stroke="${OL}" stroke-width="6"/></g>
 <circle cx="1030" cy="1130" r="88" fill="#f4f0e6" stroke="${OL}" stroke-width="10"/><circle cx="1030" cy="1130" r="66" fill="#112b48" stroke="${OL}" stroke-width="5"/>
 <text x="1030" y="1145" font-size="34" fill="#f2d27a" text-anchor="middle">دنت‌کست</text>
 <rect x="920" y="1040" width="90" height="46" rx="8" fill="#d9534f" stroke="${OL}" stroke-width="7"/><ellipse cx="965" cy="1040" rx="45" ry="11" fill="#f4f0e6" stroke="${OL}" stroke-width="6"/>
 <rect x="1060" y="1010" width="80" height="50" rx="8" fill="#d9534f" stroke="${OL}" stroke-width="7"/><ellipse cx="1100" cy="1010" rx="40" ry="10" fill="#f4f0e6" stroke="${OL}" stroke-width="6"/></g>
 <line id="${p}stL" stroke="#e8c48a" stroke-width="9" stroke-linecap="round"/><line id="${p}stR" stroke="#e8c48a" stroke-width="9" stroke-linecap="round"/>`;
SET.concertMic = () => `<line x1="570" y1="1218" x2="570" y2="830" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><line x1="570" y1="1218" x2="570" y2="830" stroke="#9aa3ab" stroke-width="6"/>
 <line x1="570" y1="840" x2="604" y2="818" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M500 1218 L570 1190 L640 1218" fill="none" stroke="${OL}" stroke-width="10"/>
 <g transform="translate(612 814) rotate(30)"><rect x="-24" y="-12" width="44" height="24" rx="12" fill="#55565e" stroke="${OL}" stroke-width="6"/></g>`;

// music timing: beats.py writes beats.js (BEATS = beat times, LOUD / ONS = loudness and onset 0..1 at 30 fps). Load it after this file.
// Every move in a music clip comes from these, never from a fixed tempo: beatHit is 1 on a loud beat and decays, small in quiet parts.
function beatIdx(t) { if (typeof BEATS === 'undefined' || t < BEATS[0]) return -1; let lo = 0, hi = BEATS.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (BEATS[m] <= t) lo = m; else hi = m - 1; } return lo; }
function beatLen() { return typeof BEATS === 'undefined' || BEATS.length < 2 ? .5 : (BEATS[BEATS.length - 1] - BEATS[0]) / (BEATS.length - 1); }
function beatPhase(t) { const i = beatIdx(t); if (i < 0) return 0; const a = BEATS[i], b = BEATS[i + 1] || a + beatLen(); return cl((t - a) / (b - a)); }
const loudAt = t => typeof LOUD === 'undefined' ? 1 : LOUD[Math.max(0, Math.min(LOUD.length - 1, Math.round(t * 30)))];
const onsetAt = t => typeof ONS === 'undefined' ? 0 : ONS[Math.max(0, Math.min(ONS.length - 1, Math.round(t * 30)))];
const beatHit = t => Math.pow(1 - beatPhase(t), 3) * (.3 + .7 * loudAt(t));
// sung words (from the Whisper word times, README): mouth opens on each word; not real lip sync
function singMouth(t, words) { for (const [a, b] of words) if (t >= a && t <= b) { const p = (t - a) / Math.max(.08, b - a); return mouthOpen(.35 + .65 * Math.sin(Math.PI * p)); } return ''; }
// sign, beams and dusk: dark before the band «turns on», lit and pulsing on the beat after
function concertLights(p, t, on) { op(p + 'banOn', on ? .85 + .15 * beatHit(t) : 0); op(p + 'beams', on ? .7 + .3 * beatHit(t) : 0); at(p + 'dusk', 'opacity', on ? .3 : .45); }
// the band every frame: captain strums on the beat (mouth = singMouth(...)), آرشام drums with alternating hands, crash swings on onsets
function bandAt(t, mood = 'proud', mouth = '', p = '') {
  place('CProot', 700, 1030); legs('CP', 170);
  tf('CP_head', `rotate(${beatHit(t) * 9 - 3} 0 -170)`);
  const st = beatHit(t) * (t > .5 ? 1 : 0);
  arm('CP', 'L', -40, -48 - st * 40, 1); arm('CP', 'R', 165, -150 + Math.sin(t * 1.3) * 5, -1);
  tf('CPstr', `translate(0 ${Math.sin(t * 90) * 1.6 * st})`);
  F('CP', mood, .6, .1, mouth);
  place('ARroot', 1030, 1030, 1.15); legs('AR', 170);
  const ph = beatPhase(t), hL = Math.pow(Math.abs(Math.cos(Math.PI * ph)), 4), hR = Math.pow(Math.abs(Math.sin(Math.PI * ph)), 4);
  const up = 20 + 55 * loudAt(t), L = [-60, -10 - up * (1 - hL)], R = [66, -20 - up * (1 - hR)];
  arm('AR', 'L', L[0], L[1], 1); arm('AR', 'R', R[0], R[1], -1); F('AR', 'sus', -.3, .4);
  tf('AR_head', `rotate(${beatHit(t) * 7 - 2} 0 -170)`);
  const w = (q, dx) => [1030 + q[0] * 1.15, 1030 + q[1] * 1.15, 1030 + (q[0] + dx) * 1.15, 1030 + (q[1] - 62) * 1.15];
  const l = w(L, -28), r = w(R, 30);
  ['x1', 'y1', 'x2', 'y2'].forEach((k, i) => { at(p + 'stL', k, l[i]); at(p + 'stR', k, r[i]); });
  tf(p + 'crash', `rotate(${onsetAt(t) * 10} 1190 930)`); tf(p + 'hh', `translate(0 ${hL * 4})`);
}
// آرشام stops drumming and glares down at سلطان (with bubble «سنگین باش»)
function arshamGlare() { arm('AR', 'L', -60, -10, 1); arm('AR', 'R', 66, -20, -1); tf('AR_head', 'rotate(-6 0 -170)'); F('AR', 'sus', -1, 1); }
// سلطان's dances (he is always the odd one out): x,y = his root on the road
function soltanBandari(t, x = 720, y = 1420) {
  const B = beatLen(), sw = Math.sin(Math.PI * t / B), sh = Math.sin(2 * Math.PI * t / (B / 2));
  place('SOroot', x + sw * 22, y + 30 - beatHit(t) * 12, 1.06, sh * 4); legs('SO', 170, sw * .18, 0);
  const wg = Math.cos(t * 26) * 10; arm('SO', 'L', -125 + wg, -305 + Math.sin(t * 26) * 8, 1); arm('SO', 'R', 125 - wg, -305 - Math.sin(t * 26) * 8, -1);
  tf('SO_head', `rotate(${-sw * 9} 0 -170)`); F('SO', 'happy', -sw * .5, -.3);
}
// standing «helicopter»: head circles, one arm spins over the head like a rotor
function soltanHeli(t, x = 720, y = 1420) {
  const th = 2 * Math.PI * t / (2 * beatLen()), ph = t * 15;
  place('SOroot', x, y + 20 - beatHit(t) * 10, 1.06, Math.sin(th) * 5); legs('SO', 170, .12, 0);
  tf('SO_head', `translate(${Math.cos(th) * 16} ${Math.sin(th) * 12}) rotate(${Math.sin(th) * 28} 0 -170)`);
  arm('SO', 'R', Math.cos(ph) * 95, -410 + Math.sin(ph) * 22, -1); arm('SO', 'L', -125, -110, 1); F('SO', 'relief', 0, 0);
}
// handstand helicopter: upside down on his hands, legs spinning on the beat (spin=false holds still); flip 0..1 rolls him back up
function soltanHandstand(t, x = 720, flip = 0, spin = true) {
  legs('SO', 170); tf('SO_head', '');
  const th = t * Math.PI / beatLen(), sx = Math.cos(th), sxx = spin && flip === 0 ? Math.sign(sx || 1) * Math.max(.3, Math.abs(sx)) : 1;
  tf('SOroot', `translate(${x} ${lerp(1228, 1420, flip)}) rotate(${lerp(180, 360, flip) + (spin && flip === 0 ? Math.sin(th * 2) * 6 : 0)}) scale(${sxx} 1)`);
  const lx = spin && flip === 0 ? Math.sin(th) * 160 : lerp(110, 0, flip), ly = lerp(150, 170, flip), k = 28 * (1 - Math.abs(lx) / 160);
  setStk('SO_lgL', [[-24, -4], [-lx - k, ly]]); setStk('SO_lgR', [[24, -4], [lx + k, ly]]);
  tf('SO_shL', `translate(${-lx - k + 28} ${ly - 170})`); tf('SO_shR', `translate(${lx + k - 28} ${ly - 170})`);
  arm('SO', 'L', lerp(-90, -70, flip), lerp(-385, -30, flip), 1); arm('SO', 'R', lerp(90, 70, flip), lerp(-385, -30, flip), -1);
  F('SO', spin ? 'happy' : 'shock', 0, 0);
}
// his clumsy dance: a quarter beat late and far too big
function lateDance(id, t, x, y = 1420) {
  const L = beatHit(t - .24), wob = Math.sin(Math.PI * beatPhase(t - .24));
  place(id + 'root', x + wob * 26, y - L * 22, 1, -wob * 7); legs(id, 170, wob * .3, 0);
  arm(id, 'L', -120, -60 - L * 230, 1); arm(id, 'R', 120, -290 + L * 230, -1); tf(id + '_head', `rotate(${wob * 16} 0 -170)`); F(id, 'happy', -wob * .6, -.3);
}
