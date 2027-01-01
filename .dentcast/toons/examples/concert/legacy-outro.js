// Historical concert clip only: preserve the approved archived animation.
// Do not import this file into new DentCast Toons clips.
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

