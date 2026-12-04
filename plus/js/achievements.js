import { el, faNum } from './util.js?v=268';
import { api } from './api.js?v=268';
import { openSheet, closeSheet } from './sheet.js?v=268';

/**
 * The profile's «افتخارات» section: two league medals and the badge wall.
 *
 * This module draws; it decides nothing. Which badges exist, what they say, in
 * what order they appear, and whether a mystery is still a secret are all
 * settled by GET /achievements — so a second surface that ever renders this
 * data shows the same wall, and a badge's copy is never half-here-half-there.
 *
 * Two rules from the catalog are worth restating because they are visual and
 * this file is where they become real:
 *
 *   · A level is a RING COLOUR, never a word. The wall never writes «طلا»;
 *     only the medal row does, and there it never stands alone («طلای
 *     کامپوزیت»). Two metal scales share this section — the league's seven
 *     dental materials and the badges' bronze/silver/gold — and the word is
 *     what would collide, so the word stays on one side of the line. The
 *     fourth rung, platinum, follows the same rule: its own ring and pip,
 *     never its name. It only exists on a few badges, and the server leaves it
 *     out of the response entirely until the reader holds gold.
 *
 *   · Dark and lit differ by a class, not by an asset. Every badge is one
 *     24×24 monoline icon drawn from ICONS below; unearned is the same icon at
 *     low opacity behind a dashed ring. Twenty badges, zero image files, and no
 *     way for the two states to drift apart visually.
 */

/* Monoline, 24×24, stroked with currentColor. Keyed by the catalog's `icon`. */
const ICONS = {
  flame: '<path d="M12 3c3 4 5 5.6 5 9a5 5 0 0 1-10 0c0-2 .9-3.6 2.4-5 .3 1.3.9 2.1 1.7 2.5C11.4 7.2 11 5.2 12 3z"/>',
  phoenix: '<path d="M12 21V8"/><path d="M12 8C9.6 9.2 6.4 11.4 4 16c3.6 0 6-1.2 8-3.4"/><path d="M12 8c2.4 1.2 5.6 3.4 8 8-3.6 0-6-1.2-8-3.4"/><path d="M12 8V4l2.2 1.4"/>',
  shield: '<path d="M12 3l7.5 3v5.4c0 4.9-3.1 8.2-7.5 10.1C7.6 19.6 4.5 16.3 4.5 11.4V6z"/>',
  head: '<path d="M4 14v-2.2a8 8 0 0 1 16 0V14"/><rect x="2.5" y="13.5" width="4" height="7" rx="2"/><rect x="17.5" y="13.5" width="4" height="7" rx="2"/>',
  book: '<path d="M12 6.5C10 5 7 4.4 4 5v13c3-.6 6 0 8 1.5"/><path d="M12 6.5C14 5 17 4.4 20 5v13c-3-.6-6 0-8 1.5"/><path d="M12 6.5v13"/>',
  storm: '<path d="M7.5 14.5a3.7 3.7 0 0 1 .6-7.4 5 5 0 0 1 9.3 1.5 3.3 3.3 0 0 1 .1 5.9"/><path d="M13 13l-2.6 4.2H13L11 21.5"/>',
  quill: '<path d="M4 20l1.4-4.2L16.3 4.9l2.8 2.8L8.2 18.6z"/><path d="M14.2 7l2.8 2.8"/><path d="M4 20l3-1"/>',
  note: '<path d="M4.5 6.5h11"/><path d="M4.5 10.5h8"/><path d="M4.5 14.5h5"/><path d="M13.6 19.5H11v-2.6l5.6-5.6 2.6 2.6z"/>',
  compass: '<circle cx="12" cy="12" r="8.6"/><path d="M15.4 8.6l-1.9 4.9-4.9 1.9 1.9-4.9z"/>',
  flag: '<path d="M6.5 21V3.6"/><path d="M6.5 4.7l10 2.9-10 2.9z"/>',
  hourglass: '<path d="M7 3h10"/><path d="M7 21h10"/><path d="M8 3c0 5 4 6 4 9s-4 4-4 9"/><path d="M16 3c0 5-4 6-4 9s4 4 4 9"/>',
  eagle: '<path d="M2.5 13.4c3.2 0 5.4-1.1 7-3.6L12 6.2l2.5 3.6c1.6 2.5 3.8 3.6 7 3.6"/><path d="M12 6.2V17"/><path d="M9.6 17h4.8"/>',
  moon: '<path d="M20.2 14.3A8.6 8.6 0 1 1 9.9 3.9a6.9 6.9 0 0 0 10.3 10.4z"/>',
  dawn: '<path d="M3.5 19h17"/><path d="M12 4v3"/><path d="M5.9 6.9l2.1 2.1"/><path d="M18.1 6.9L16 9"/><path d="M7.2 19a4.8 4.8 0 0 1 9.6 0"/>',
  cal: '<rect x="3.6" y="6" width="16.8" height="14.4" rx="2.4"/><path d="M3.6 10.4h16.8"/><path d="M8.2 3.5v4"/><path d="M15.8 3.5v4"/>',
  anchor: '<circle cx="12" cy="5.3" r="2.3"/><path d="M12 7.6V21"/><path d="M8 11.4h8"/><path d="M4.6 14.6A7.6 7.6 0 0 0 12 21a7.6 7.6 0 0 0 7.4-6.4"/>',
  route: '<circle cx="6.4" cy="18.4" r="2.3"/><circle cx="17.6" cy="5.6" r="2.3"/><path d="M6.4 16.1c0-5.4 11.2-5.2 11.2-8.2"/>',
  recall: '<path d="M20 12a8 8 0 1 1-2.9-6.2"/><path d="M20.4 4.2v4.2h-4.2"/><path d="M12 8.4v4l2.6 1.6"/>',
  chest: '<path d="M3.4 10.2h17.2v9.4H3.4z"/><path d="M3.4 10.2L5.6 6h12.8l2.2 4.2"/><path d="M12 10.2v9.4"/><path d="M9.6 14h4.8"/>',
  // A lantern with a flame in it — «چراغ‌دار». Five strokes rather than one
  // solid shape, because at the 25px the wall actually draws these a filled
  // lantern collapses into a blob; the ring, cap, two waisted sides and base
  // are what still read as a lantern that small (checked at size, not at 100%).
  // The flame is deliberately the SAME curve as the `flame` badge above, scaled
  // down: the two mean related things — one keeps the fire, the other carries it
  // to somebody else — and a reader holding both should be able to see that.
  lamp: '<path d="M10.5 4.2v-.7a1.5 1.5 0 0 1 3 0v.7"/><path d="M6.8 7.2 8.9 4.2h6.2l2.1 3"/><path d="M8.6 7.2c-.9 3.6-.9 6.6 0 9.8"/><path d="M15.4 7.2c.9 3.6.9 6.6 0 9.8"/><path d="M6.8 20 8.9 17h6.2l2.1 3z"/><path d="M12 8.8c2 2.6 3 3.7 3 5.6a3 3 0 0 1-6 0c0-1.2.55-2.15 1.45-3 .18.78.54 1.26 1.02 1.5-.4-.86-.6-2.2.53-4.1z"/>',
  star: '<path d="M12 3.4l2.7 5.5 6 .9-4.35 4.2 1.05 6-5.4-2.85L6.6 20l1.05-6L3.3 9.8l6-.9z"/>',
  // A target — «چالشگر» (badges.json's `challenger`, icon "target"). Three
  // concentric rings and nothing else: an arrow in the bull's-eye turned to
  // mush at the 25px the wall draws these, and the rings alone still read as a
  // target that small. Without this key the catalog's own icon name fell back
  // to the star, so the badge wore a glyph the catalog never gave it.
  target: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="1.6"/>',
  // A column — «ستون». Two horizontal bars for the capital and base, three
  // vertical flutes between them: at the 25px the wall draws these, the flutes
  // are what keep it from collapsing into the letter π, and a pediment or any
  // more architecture turned to mush (checked at size, like `lamp`).
  pillar: '<path d="M4.8 4.6h14.4"/><path d="M6.4 7.2h11.2"/><path d="M8.4 7.2v9.6"/><path d="M12 7.2v9.6"/><path d="M15.6 7.2v9.6"/><path d="M6.4 16.8h11.2"/><path d="M4.8 19.4h14.4"/>',
  // Rank insignia — «جلودار». Three chevrons rather than anything pictorial:
  // the two obvious pictures for "out in front" were a banner and a laurel, and
  // at the 25px the wall draws these the banner was indistinguishable from
  // `flag` (which «فاتح» already wears) and the laurel turned to mush. Stacked
  // ranks also happen to say what the badge counts — it is the one league badge
  // whose number only moves by climbing.
  ranks: '<path d="M4.6 10.4 12 5l7.4 5.4"/><path d="M4.6 15 12 9.6 19.4 15"/><path d="M4.6 19.6 12 14.2l7.4 5.4"/>',
  // «سلطان». The one badge that is above the metal ladder rather than on it, so
  // it is drawn as the one object nothing else here could be mistaken for.
  crown: '<path d="M3.6 8.2 7.3 11 12 4.8 16.7 11l3.7-2.8-1.7 9.6H5.3z"/><path d="M5.3 20.6h13.4"/>',
  // A puzzle piece — «همراه», the founder-granted badge. The story is "you
  // filled a gap we could not see", and a puzzle piece says that in one shape.
  // The two obvious alternatives failed at the 25px the wall draws these: a
  // handshake collapses into a knot, and a heart reads as a like button, not a
  // thank-you. One path, two knobs (top and side) — a third knob turned to mush.
  companion: '<path d="M5 5.5h4.2a2 2 0 1 1 4 0h4.3v4.2a2 2 0 1 1 0 4v4.4H5z"/>',
  // A graduation cap — «دانشجو», the second founder-granted badge. The story is
  // the student-discount claim was approved, and a cap says that in one shape.
  student: '<path d="M12 4 2 9l10 5 10-5-10-5z"/><path d="M6 11.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5"/>',
  // «هفت‌سالگی», the third founder-granted badge: a small cake beside a
  // full-height 7. Went through three drafts before this one passed the
  // same at-size check `lamp`/`pillar` describe: folding the candle into the
  // 7's own diagonal read as neither shape, and a single candle on a plain
  // box read as a lamp on a stand, not a cake. THREE candles is what tips it
  // — one candle is an ambiguous stick, three is unmistakably a birthday
  // cake, and the flames are filled dots (not outlined, like every other
  // icon here) because an outline circle that small reads as a hole, not a
  // flame.
  anniversary7: '<path d="M1 21H13V16H1Z"/><path d="M4 16V13"/><path d="M7 16V12"/><path d="M10 16V13"/><circle cx="4" cy="11.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="7" cy="10.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="10" cy="11.4" r="1.1" fill="currentColor" stroke="none"/><path d="M14 4H22L15.5 21"/>',
};

const METAL_PIP = { bronze: 'b', silver: 's', gold: 'g', platinum: 'p' };

/** The pip class for a tier, or a bare pip for a tier this file does not know. */
function pipClass(tier) {
  return 'dcp-ach-pip' + (METAL_PIP[tier] ? ' is-' + METAL_PIP[tier] : '');
}

/**
 * The ring a lit disc wears. The server names it in `metal`; when that is
 * missing (an API that predates the fourth rung, reading a catalog that has
 * one, sends no metal for it) the reached level's own tier says the same thing,
 * so a platinum holder never gets a ring-less disc.
 */
function metalOf(b) {
  if (b.metal) return b.metal;
  const lv = Array.isArray(b.levels) && b.level >= 0 ? b.levels[b.level] : null;
  return (lv && lv.tier) || 'plain';
}

/**
 * The levels this reader may see. The server already cuts platinum until gold
 * is held (badges.ts, revealedLevelCount); this repeats the cut so an older
 * API that does not know the rule still cannot put a fourth pip on a wall
 * that has not reached gold. A copy of the rule, not its home.
 */
function shownLevels(b) {
  if (!Array.isArray(b.levels)) return null;
  const p = b.levels.findIndex((lv) => lv && lv.tier === 'platinum');
  return p > 0 && b.level < p - 1 ? b.levels.slice(0, p) : b.levels;
}

/** The badge's own face, from the wall's private sprite. Exported for the
 *  monthly report (report.js), which shows the month's badges and must draw
 *  the same icon the wall does rather than a second, drifting copy. */
export function badgeIcon(name, cls) { return icon(name, cls); }

function icon(name, cls) {
  const svg = el('span', { class: cls, 'aria-hidden': 'true' });
  svg.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"`
    + ` stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.star}</svg>`;
  return svg;
}

/* ---------------------------------------------------------------- medals -- */

function medalTile(m) {
  const shield = el('span', {
    class: 'dcp-md-shield ' + (m.earned ? 'dcp-tier-t' + m.tier.tier_order : 'is-off')
      + (m.earned && m.tier.tier_order >= 7 ? ' is-dark' : ''),
  }, [icon('star', 'dcp-md-ico')]);

  return el('button', {
    class: 'dcp-md' + (m.earned ? ' is-earned' : ''),
    type: 'button',
    'aria-label': m.name_fa,
    onclick: () => openSheet(medalCard(m)),
  }, [
    shield,
    el('span', { class: 'dcp-md-name' + (m.earned ? '' : ' is-off') }, m.name_fa),
    el('span', { class: 'dcp-md-hint' }, m.earned ? 'بالاترین لیگی که در آن این رتبه را گرفته‌ای.' : m.lead_fa),
  ]);
}

function medalCard(m) {
  return el('div', { class: 'dcp-sheet-card' }, [
    el('div', { class: 'dcp-ach-sheet-hd' }, [
      el('span', {
        class: 'dcp-md-shield ' + (m.earned ? 'dcp-tier-t' + m.tier.tier_order : 'is-off')
          + (m.earned && m.tier.tier_order >= 7 ? ' is-dark' : ''),
      }, [icon('star', 'dcp-md-ico')]),
      el('div', {}, [
        el('h2', { class: 'dcp-sheet-title' }, m.name_fa),
        el('span', { class: 'dcp-ach-grp' }, 'لیگ'),
      ]),
    ]),
    el('p', { class: 'dcp-ach-lead' + (m.earned ? '' : ' is-locked') }, m.lead_fa),
    el('p', { class: 'dcp-ach-detail' }, m.detail_fa),
    closeRow(),
  ]);
}

/* --------------------------------------------------------------- badges -- */

function disc(b, size) {
  if (b.hidden) return el('span', { class: `dcp-bg-disc is-mystery ${size}` }, '؟');
  return el('span', {
    class: `dcp-bg-disc ${size} ` + (b.earned ? 'is-on is-' + metalOf(b) : 'is-off'),
  }, [icon(b.icon, 'dcp-bg-ico')]);
}

/**
 * The value tag on a wall disc: what this badge's levels still hold («٪۵»),
 * or a plain check once everything it minted has been spent. A level the box
 * has taken part of counts by what is LEFT on it (discount_remaining_percent),
 * so a disc never advertises money a purchase already took; an API before the
 * box sends no remainder, and the level's full value is all there is to say.
 * Bronzes, one-shot badges and the mysteries have no discount levels at all
 * (that is the catalog's rule, not a filter here), so they render nothing —
 * which also keeps a «؟» tile leaking nothing.
 */
function valuePip(b) {
  if (!b.earned || !b.levels) return null;
  let ready = 0;
  let spent = 0;
  for (const lv of shownLevels(b)) {
    if (!lv.discount_percent) continue;
    if (lv.discount_state === 'ready') ready += levelLeft(lv);
    if (lv.discount_state === 'spent') spent += lv.discount_percent;
  }
  if (ready > 0) return el('span', { class: 'dcp-bg-val' }, '٪' + faNum(ready));
  if (spent > 0) return el('span', { class: 'dcp-bg-val is-spent' }, '✓');
  return null;
}

/** What is left on one reached level: the box's remainder when the API says it, else its value. */
function levelLeft(lv) {
  const r = lv.discount_remaining_percent;
  return typeof r === 'number' && Number.isFinite(r) ? r : lv.discount_percent;
}

function badgeTile(b) {
  const d = disc(b, 'is-sm');
  const pip = valuePip(b);
  if (pip) d.appendChild(pip);
  const kids = [
    d,
    el('span', { class: 'dcp-bg-name' + (b.earned ? '' : ' is-off') }, b.hidden ? '؟' : b.title_fa),
  ];
  // A bar only where there is something to show: at zero it would be a row of
  // empty troughs, which reads as failure rather than as a start line.
  if (!b.earned && !b.hidden && b.value > 0) {
    kids.push(el('span', { class: 'dcp-bg-bar' }, [
      el('i', { style: `width:${Math.round(b.ratio * 100)}%` }),
    ]));
  } else {
    kids.push(el('span', { class: 'dcp-bg-bar-spacer' }));
  }
  return el('button', {
    class: 'dcp-bg-tile', type: 'button',
    'aria-label': b.hidden ? 'نشانِ ناشناخته' : b.title_fa,
    onclick: () => openSheet(badgeCard(b)),
  }, kids);
}

function closeRow() {
  return el('button', {
    class: 'dcp-btn dcp-btn-ghost dcp-ach-close', type: 'button', onclick: () => closeSheet(),
  }, 'بستن');
}

/**
 * The money chip on one level of the sheet. Three states, always the percent
 * and never the metal's name — a level stays a ring colour, not a word:
 * ready («٪۵ · آمادهٔ استفاده»), spent («٪۵ · استفاده شد»), and future
 * («٪۱۰ با کسب این سطح») under the next climb. A ready level a purchase has
 * taken part of says what is left of what («٪۲ از ٪۵ مانده»), not its full
 * value.
 *
 * A `discount_mode: 'whole'` level (platinum) is not a box credit: it is spent
 * in one purchase, outside the cap. The chip says so, because a reader who
 * reads «٪۵۰» as fifty percent trickling through a ten-percent cap would be
 * told the opposite of what happens.
 */
function levelValueChip(lv) {
  if (!lv.discount_percent || !lv.discount_state) return null;
  const pct = '٪' + faNum(lv.discount_percent);
  const whole = lv.discount_mode === 'whole';
  if (lv.discount_state === 'ready') {
    const left = levelLeft(lv);
    if (!whole && lv.discount_partly_spent && left < lv.discount_percent) {
      return el('span', { class: 'dcp-ach-lv-val' }, '٪' + faNum(left) + ' از ' + pct + ' مانده');
    }
    return el('span', { class: 'dcp-ach-lv-val' },
      '٪' + faNum(left) + (whole ? ' · آماده، یک‌جا روی یک خرید' : ' · آمادهٔ استفاده'));
  }
  if (lv.discount_state === 'spent') {
    return el('span', { class: 'dcp-ach-lv-val is-spent' }, pct + ' · استفاده شد');
  }
  return el('span', { class: 'dcp-ach-lv-val is-future' },
    pct + (whole ? ' یک‌جا روی یک خرید، با کسب این سطح' : ' با کسب این سطح'));
}

function levelRow(lv, i, badge) {
  const isNext = !lv.done && badge.level === i - 1;
  return el('li', {
    class: 'dcp-ach-lv' + (lv.done ? ' is-done' : ' is-pending') + (isNext ? ' is-next' : ''),
  }, [
    el('span', { class: pipClass(lv.tier) }),
    el('span', { class: 'dcp-ach-lv-txt' }, lv.unlock_fa),
    el('span', { class: 'dcp-ach-lv-side' }, [
      lv.done
        ? el('span', { class: 'dcp-ach-lv-done' }, '✓')
        : el('span', { class: 'dcp-ach-lv-need' },
          faNum(lv.threshold) + (badge.unit_fa ? ' ' + badge.unit_fa : '')),
      levelValueChip(lv),
    ].filter(Boolean)),
  ]);
}

function progressBlock(b) {
  // At the top level the bar is replaced by a statement. A full bar says
  // "nothing left"; naming the level says "you finished this one". "Top" is
  // the badge's LAST level, which the server marks with a null target: a gold
  // with a platinum still above it keeps its bar, toward platinum.
  if (b.earned && b.target === null) {
    return el('div', { class: 'dcp-ach-prog' }, [
      el('div', { class: 'dcp-ach-prog-lbl' }, [el('span', {}, 'بالاترین سطح')]),
    ]);
  }
  if (b.target === null) return null;
  return el('div', { class: 'dcp-ach-prog' }, [
    el('div', { class: 'dcp-ach-prog-lbl' }, [
      el('span', {}, b.earned ? 'تا سطحِ بعد' : 'تا روشن‌شدن'),
      el('span', {}, faNum(b.value) + ' از ' + faNum(b.target)),
    ]),
    el('div', { class: 'dcp-ach-prog-bar' }, [
      el('i', { style: `width:${Math.max(3, Math.round(b.ratio * 100))}%` }),
    ]),
  ]);
}

function badgeCard(b) {
  if (b.hidden) {
    return el('div', { class: 'dcp-sheet-card' }, [
      el('div', { class: 'dcp-ach-sheet-hd' }, [
        disc(b, 'is-md'),
        el('div', {}, [el('h2', { class: 'dcp-sheet-title' }, '؟')]),
      ]),
      el('p', { class: 'dcp-ach-lead is-locked' },
        'این نشان تا وقتی کسبش نکنی پنهان است. پیدا کردنش خودِ جایزه است.'),
      closeRow(),
    ]);
  }
  return el('div', { class: 'dcp-sheet-card' }, [
    el('div', { class: 'dcp-ach-sheet-hd' }, [
      disc(b, 'is-md'),
      el('div', {}, [
        el('h2', { class: 'dcp-sheet-title' }, b.title_fa),
        el('span', { class: 'dcp-ach-grp' }, b.group_fa + (b.premium ? ' · پریمیوم' : '')),
      ]),
    ]),
    el('p', { class: 'dcp-ach-lead' + (b.earned ? '' : ' is-locked') }, b.lead_fa),
    el('p', { class: 'dcp-ach-detail' }, b.detail_fa),
    b.levels
      ? el('ul', { class: 'dcp-ach-lv-list' }, shownLevels(b).map((lv, i) => levelRow(lv, i, b)))
      : null,
    progressBlock(b),
    closeRow(),
  ].filter(Boolean));
}

/* -------------------------------------------------------------- section -- */

function tally(s) {
  const kids = [el('span', {}, [el('b', {}, faNum(s.earned)), ' از ' + faNum(s.total) + ' نشان'])];
  // Strongest first. `platinum` is absent from an API that predates it, which
  // reads as zero and is skipped like any metal nobody holds.
  for (const [metal, n] of [['platinum', s.platinum], ['gold', s.gold], ['silver', s.silver], ['bronze', s.bronze]]) {
    if (!n) continue;
    kids.push(el('span', { class: 'dcp-ach-dot' }));
    kids.push(el('span', { class: 'dcp-ach-metal' }, [
      el('span', { class: pipClass(metal) }), faNum(n),
    ]));
  }
  return el('div', { class: 'dcp-ach-tally' }, kids);
}

/**
 * «صندوقچهٔ تخفیف» — the account's whole discount position, as its OWN
 * section beside «پلن» (profile.js), never under «افتخارات»: a trophy heading
 * over a price announced one subject and showed another.
 *
 * The engine (plus-api/src/services/discount-credits.ts) has two shapes of
 * credit, and this box has to say both without the reader knowing the words:
 *
 *   · BOX credits are a balance. Each purchase takes up to `cap_percent` from
 *     the box in total; a credit that does not fully fit is taken in part and
 *     the rest stays («٪۲ از ٪۷ مانده»). So the box states the balance, what
 *     the next purchase takes from it, and what is left after that.
 *   · WHOLE credits (platinum levels, a certificate or a referral code on a
 *     first purchase) are taken in one purchase, outside the cap, one per
 *     purchase. The one the next purchase takes is named; any others wait.
 *
 * «ستون»'s permanent percent sits on top of both and is never spent.
 *
 * Every figure is the API's (GET /achievements `discount`, contract in
 * routes/achievements.ts); this only phrases them. The site and the API are
 * deployed apart, so an API that predates the box (no box_percent,
 * whole_next, whole_waiting, remaining_percent…) must still render: the old
 * fields give the same balance by subtraction, and a missing number is a
 * zero, never «undefined» or NaN on screen.
 *
 * It renders for a SPENT-OUT account too (nothing left, something spent):
 * hiding that case made somebody who used their credit look identical to
 * somebody who never had any, exactly when they ask «چقدرش را استفاده
 * کرده‌ام؟». Only a genuinely empty position renders nothing.
 */
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const pctFa = (n) => '٪' + faNum(Math.max(0, Math.round(n)));

/** How a credit is named inside a sentence: a badge by «its name», the rest by their own label. */
function creditName(c) {
  if (!c) return '';
  if (c.kind === 'badge' && c.label_fa) return `نشان «${c.label_fa}»`;
  if (c.kind === 'referral') return 'کد معرف';
  return c.label_fa || '';
}

/** The pill on one ledger row: what is left of it, honestly, or that it is spent. */
function itemPill(it) {
  const spent = it.state === 'spent';
  const left = num(it.remaining_percent) ?? num(it.percent) ?? 0;
  const total = num(it.total_percent);
  let text;
  if (spent) text = pctFa(num(it.percent) ?? num(it.spent_percent) ?? 0) + ' · مصرف شد';
  else if (it.partly_spent && total !== null && total > left) text = `${pctFa(left)} از ${pctFa(total)} مانده`;
  else text = pctFa(left) + (it.mode === 'whole' ? ' · یک‌جا' : '');
  return el('span', { class: 'dcp-ach-lv-val' + (spent ? ' is-spent' : '') }, text);
}

export function discountBody(data) {
  const d = data && data.discount;
  if (!d) return null;
  const ready = num(d.ready_percent) ?? 0;
  const pillar = num(d.pillar_percent) ?? 0;
  const used = num(d.spent_percent) ?? 0;
  const cap = num(d.cap_percent);
  // The whole credit the next purchase takes. An API before the box only
  // knew the certificate one, as `first_purchase_percent`, with no name.
  const wholeNext = d.whole_next && num(d.whole_next.percent)
    ? d.whole_next
    : (num(d.first_purchase_percent) ?? 0) > 0 ? { percent: d.first_purchase_percent } : null;
  const whole = wholeNext ? wholeNext.percent : 0;
  const waiting = (Array.isArray(d.whole_waiting) ? d.whole_waiting : [])
    .filter((w) => w && (num(w.percent) ?? 0) > 0);
  // Before the box the same two figures came by subtraction: everything
  // unspent minus the whole credit, and the next purchase minus what sits
  // outside the cap.
  const box = num(d.box_percent) ?? Math.max(0, ready - whole);
  const next = num(d.next_purchase_percent) ?? pillar + whole + Math.min(box, cap ?? box);
  const boxNext = num(d.box_next_percent) ?? Math.max(0, Math.min(box, next - pillar - whole));
  if (next <= 0 && ready <= 0 && used <= 0 && box <= 0 && !waiting.length) return null;

  const kids = [
    el('div', { class: 'dcp-disc-top' }, [
      el('span', { class: 'dcp-disc-pct' + (pillar > 0 || whole > 0 ? ' is-big' : '') }, pctFa(next)),
      el('div', { class: 'dcp-disc-t' }, [
        el('h3', {}, next <= 0 ? 'الان تخفیف آماده‌ای نداری' : `خرید بعدی‌ات ${pctFa(next)} ارزان‌تر است`),
        el('p', {}, next <= 0
          ? 'صندوقچه‌ات خالی است. با نشان تازه یا معرفی تازه دوباره پر می‌شود.'
          : 'تخفیف‌هایی که از نشان‌ها، معرفی‌ها و هدیه‌ها می‌گیری در این صندوقچه جمع می‌شوند و خودکار از خریدهایت کم می‌شوند.'),
      ]),
    ]),
    // The position in three numbers the reader compares: what the box holds,
    // what the next purchase gets in all, what purchases have already taken.
    el('div', { class: 'dcp-disc-ledger' }, [
      el('div', {}, [el('b', {}, pctFa(box)), el('span', {}, 'موجودی صندوقچه')]),
      el('div', {}, [el('b', {}, pctFa(next)), el('span', {}, 'روی خرید بعدی')]),
      el('div', {}, [el('b', {}, pctFa(used)), el('span', {}, 'مصرف‌شده')]),
    ]),
  ];

  // What the next purchase is made of, when it is made of more than one thing.
  const parts = [
    pillar > 0 ? `ستون · ${pctFa(pillar)}` : null,
    whole > 0 ? `یک‌جا · ${pctFa(whole)}` : null,
    boxNext > 0 ? `صندوقچه · ${pctFa(boxNext)}` : null,
  ].filter(Boolean);
  if (parts.length > 1) {
    const row = [];
    parts.forEach((p, i) => {
      if (i) row.push(el('span', { class: 'dcp-disc-op' }, '+'));
      row.push(el('span', { class: 'dcp-disc-chip' }, p));
    });
    kids.push(el('div', { class: 'dcp-disc-parts' }, row));
  }

  // One plain sentence per fact. The cap is always said with its subject
  // (the box), because an unowned «سقف ٪۱۰» reads to a seat-holder as a
  // ceiling on their permanent ٪۲۰ and to a platinum holder as a ceiling on
  // their whole credit, and it is neither.
  const notes = [];
  if (box > 0) {
    if (cap !== null) notes.push(`هر خرید تا ${pctFa(cap)} از صندوقچه برمی‌دارد.`);
    notes.push(box > boxNext
      ? `خرید بعدی ${pctFa(boxNext)} برمی‌دارد و ${pctFa(box - boxNext)} برای خریدهای بعد می‌ماند.`
      : `همهٔ ${pctFa(box)} موجودی صندوقچه روی خرید بعدی کم می‌شود.`);
  }
  if (whole > 0) {
    const name = creditName(wholeNext);
    notes.push(`تخفیف ${pctFa(whole)}${name ? ' ' + name : ''} جدا از سقف صندوقچه، یک‌جا روی خرید بعدی کم می‌شود.`);
  }
  if (waiting.length) {
    notes.push('در هر خرید فقط یک تخفیف یک‌جا کم می‌شود.');
    for (const w of waiting) {
      const name = creditName(w);
      notes.push(`تخفیف ${pctFa(w.percent)}${name ? ' ' + name : ''} برای یکی از خریدهای بعدی می‌ماند و همان‌جا یک‌جا کم می‌شود.`);
    }
  }
  if (pillar > 0) notes.push(`تخفیف ${pctFa(pillar)} ستون همیشگی است و جدا از صندوقچه روی هر خرید کم می‌شود.`);
  if (notes.length) {
    kids.push(el('div', { class: 'dcp-disc-foot' }, notes.map((n) => el('p', {}, n))));
  }

  // The ledger by name: every credit this account holds or has spent, from a
  // badge level, a founder grant, a certificate or a کد معرف. Without it a
  // founder-granted badge like «همراه» minted real money that never showed up
  // as its own line anywhere a reader could see.
  if (Array.isArray(d.items) && d.items.length) {
    kids.push(el('div', { class: 'dcp-disc-sub' }, 'ریز تخفیف‌ها'));
    kids.push(el('div', { class: 'dcp-disc-items' }, d.items.map((it) => el('div', {
      class: 'dcp-disc-item' + (it.partly_spent ? ' is-partial' : ''),
    }, [
      el('span', { class: 'dcp-disc-item-label' }, it.label_fa || ''),
      itemPill(it),
    ]))));
  }

  kids.push(el('a', { class: 'dcp-disc-link', href: '/plus/pricing.html?from=achievements' },
    'صفحهٔ اشتراک ›'));

  return el('div', { class: 'dcp-disc' }, kids);
}

/**
 * The section body. Returns null when the catalog could not be loaded at all,
 * so the caller can leave the section out entirely rather than render an empty
 * card — a heading over nothing is worse than no heading.
 *
 * The money box is NOT here any more — see discountBody() above. «افتخارات»
 * now heads only what it names: the tally, the medals and the wall.
 */
export function achievementsBody(data) {
  if (!data || !Array.isArray(data.badges) || !data.badges.length) return null;
  return el('div', {}, [
    tally(data.summary),
    el('div', { class: 'dcp-md-row' }, (data.medals || []).map(medalTile)),
    el('div', { class: 'dcp-bg-wall' }, data.badges.map(badgeTile)),
  ].filter(Boolean));
}

/* ---------------------------------------------------------- celebration -- */

/**
 * «نشانِ تازه» — the card that finally says a badge lit up.
 *
 * Where this may open is the whole design, and it is a WHITELIST rather than
 * "anywhere except an article": on the desktop shell an article is not a page at
 * all (index.html fetches it and injects it into column C), so a reader mid
 * paragraph is, by URL, on the homepage — and a blocklist would have covered
 * their screen at exactly the wrong moment. A whitelist is also safe against the
 * next page somebody adds, which stays silent by default.
 *
 * The two callers are the dashboard and the profile: surfaces the reader chose
 * to open, where an interruption is not one. Everywhere else, the dot on the
 * account icon is the entire announcement — it covers nothing, so it is the only
 * thing safe to show while somebody is reading.
 */
function celebrationDisc(item) {
  if (!item.icon) {
    // A league medal: no monoline icon in the catalog, so it wears the shield
    // the medal row already uses rather than borrowing a badge's glyph.
    return el('span', { class: 'dcp-md-shield dcp-tier-t4' }, [icon('star', 'dcp-md-ico')]);
  }
  return el('span', {
    class: 'dcp-bg-disc is-md is-on is-' + (item.metal || 'plain'),
  }, [icon(item.icon, 'dcp-bg-ico')]);
}

const WALL_HREF = '/plus/profile.html#achievements';

function celebrationCard(items, onDone, onAck) {
  let at = 0;
  const card = el('div', { class: 'dcp-sheet-card dcp-cel', role: 'dialog', 'aria-modal': 'true' });

  const paint = () => {
    const item = items[at];
    const more = items.length > 1;
    // Built as a filtered array because replaceChildren() stringifies a bare
    // null into a "null" text node rather than skipping it.
    card.replaceChildren(...[
      el('div', { class: 'dcp-cel-hd' }, [
        celebrationDisc(item),
        el('div', {}, [
          el('span', { class: 'dcp-cel-eyebrow' }, 'نشانِ تازه'),
          el('h2', { class: 'dcp-sheet-title' }, item.title_fa),
        ]),
      ]),
      // The reason, in the catalog's own words for the level actually reached.
      // Never assembled here: a badge's copy is editorial and lives in
      // badges.json, and this card must not be the one surface that paraphrases.
      el('p', { class: 'dcp-cel-why' }, item.body_fa),
      // The money, AFTER the catalog's own words: the discount is the badge's
      // companion, never its reason — and this line is where a reader first
      // learns the wall carries value at all.
      // A 'whole' discount (platinum) is spent in one purchase, not dripped
      // through the box under the cap, and the line says which one this is.
      item.discount_percent
        ? el('span', { class: 'dcp-cel-val' }, item.discount_mode === 'whole'
          ? `این نشان ٪${faNum(item.discount_percent)} تخفیف اشتراک با خودش آورد که یک‌جا روی یک خرید کم می‌شود`
          : `این نشان ٪${faNum(item.discount_percent)} تخفیف اشتراک به صندوقچهٔ تخفیفت اضافه کرد`)
        : null,
      // Several at once is common — a first session can light three — and three
      // overlays in a row is a punishment, not a reward. One card, paged.
      more ? el('div', { class: 'dcp-cel-count' }, faNum(at + 1) + ' از ' + faNum(items.length)) : null,
      el('div', { class: 'dcp-cel-actions' }, [
        at < items.length - 1
          ? el('button', {
            class: 'dcp-btn dcp-btn-primary', type: 'button',
            onclick: () => { at += 1; paint(); },
          }, 'بعدی')
          : el('button', { class: 'dcp-btn dcp-btn-primary', type: 'button', onclick: onDone }, 'دیدم'),
        // To the wall itself (#achievements is the section's anchor), and
        // acknowledged BEFORE leaving: the profile is one of the two surfaces
        // that open this card, so an unacknowledged queue would re-cover the
        // very wall the button just sent the reader to. The sheet closes first
        // because on the profile page this is only a hash change, no reload.
        el('a', {
          class: 'dcp-btn dcp-btn-ghost', href: WALL_HREF,
          onclick: (e) => {
            if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab: let the browser
            e.preventDefault();
            closeSheet();
            const go = () => { location.href = WALL_HREF; };
            Promise.race([onAck(), new Promise((r) => setTimeout(r, 1200))]).then(go, go);
          },
        }, 'دیوارِ افتخارات'),
      ]),
    ].filter(Boolean));
  };
  paint();
  return card;
}

/**
 * Show any queued badge announcements, then acknowledge them.
 *
 * Acknowledged when the card is DISMISSED, not when it is fetched: a reader who
 * closed a tab mid-card gets it again, which is the right way round for the one
 * moment this feature exists to deliver. `pending` comes from /me, so a surface
 * that already has the user costs nothing to gate on.
 */
export async function maybeCelebrate(me) {
  if (!me || !me.pending_achievements) return;
  let items = [];
  try {
    const res = await api.achievementsPending();
    items = (res && res.items) || [];
  } catch (_) { return; }
  if (!items.length) return;

  // Once, whichever way the card went: «دیدم», the backdrop, Escape, the wall
  // button, or another sheet opening over it. Until 2026-10-03 only «دیدم»
  // acknowledged, so a card closed by a tap outside came back on every
  // dashboard and profile visit — the opposite of the comment above.
  let acked = false;
  const ack = () => {
    if (acked) return Promise.resolve();
    acked = true;
    return api.achievementsSeen()
      .then(() => { document.dispatchEvent(new CustomEvent(ACHIEVEMENTS_SEEN_EVENT)); })
      .catch(() => { /* it will simply be offered again next time */ });
  };
  const done = () => { closeSheet(); ack(); };
  const card = celebrationCard(items, done, ack);
  openSheet(card);
  // sheet.js exposes no close hook; what every dismissal path has in common is
  // that it ends with the overlay node leaving the document (after the exit
  // transition), so that removal is what acknowledges the rest of them.
  const overlay = card.closest('.dcp-sheet-overlay');
  if (overlay && typeof MutationObserver === 'function') {
    const mo = new MutationObserver(() => {
      if (overlay.isConnected) return;
      mo.disconnect();
      ack();
    });
    mo.observe(document.body, { childList: true });
  }
}

/** Fired once the celebration has been acknowledged, so the dot can go out. */
export const ACHIEVEMENTS_SEEN_EVENT = 'dcp:achievements-seen';
