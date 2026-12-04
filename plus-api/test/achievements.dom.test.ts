// @vitest-environment jsdom
// Drives the REAL shipped renderer (/plus/js/achievements.js). The section has
// two rules that are purely visual, which means nothing but a DOM test can hold
// them: a level is a ring COLOUR and never the word «طلا» on the wall, and a
// still-secret badge must leak nothing at all — not its name, not its icon, not
// its criterion. Both are one careless line away from breaking silently.
import { describe, it, expect, beforeEach } from 'vitest';

const { achievementsBody, discountBody } = await import('/plus/js/achievements.js');

/** A response shaped exactly like GET /achievements returns. */
function payload(over: Record<string, unknown> = {}) {
  return {
    summary: { earned: 2, total: 4, bronze: 1, silver: 1, gold: 0 },
    medals: [
      {
        key: 'medal_gold', title_fa: 'مدال طلا', earned: true, name_fa: 'طلای کامپوزیت',
        tier: { slug: 'composite', name_fa: 'کامپوزیت', tier_order: 3 },
        lead_fa: 'اولِ گروهت شدی.', detail_fa: 'جنسِ مدال از بالاترین لیگ می‌آید.',
      },
      {
        key: 'medal_silver', title_fa: 'مدال نقره', earned: false, name_fa: 'مدال نقره',
        tier: null, lead_fa: 'هنوز دومِ گروهت نشده‌ای.', detail_fa: 'مثل طلا فقط بالا می‌رود.',
      },
    ],
    badges: [
      {
        key: 'quill', hidden: false, title_fa: 'قلم', icon: 'quill', group_fa: 'قلم و حاشیه',
        premium: false, leveled: true, earned: true, level: 1, metal: 'silver',
        value: 63, target: 300, ratio: 13 / 250, unit_fa: 'هایلایت',
        lead_fa: 'پنجاه هایلایت.', detail_fa: 'هر هایلایت می‌ماند.',
        levels: [
          { tier: 'bronze', threshold: 1, unlock_fa: 'اولین هایلایتت.', done: true },
          { tier: 'silver', threshold: 50, unlock_fa: 'پنجاه هایلایت.', done: true },
          { tier: 'gold', threshold: 300, unlock_fa: 'سیصد هایلایت.', done: false },
        ],
      },
      {
        key: 'phoenix', hidden: false, title_fa: 'ققنوس', icon: 'phoenix', group_fa: 'عادت',
        premium: false, leveled: false, earned: true, level: 0, metal: 'plain',
        value: 1, target: null, ratio: 1, unit_fa: null,
        lead_fa: 'بهت افتخار می‌کنم که برگشتی.', detail_fa: 'برگشتن سخت‌ترین قسمت است.',
        levels: null,
      },
      {
        key: 'eagle', hidden: false, title_fa: 'عقاب', icon: 'eagle', group_fa: 'ریتم',
        premium: false, leveled: true, earned: false, level: -1, metal: null,
        value: 0, target: 1, ratio: 0, unit_fa: 'بار',
        lead_fa: 'مطلبی را در همان ساعتِ اولِ انتشارش بخوان.', detail_fa: 'ساعتِ اول یعنی شصت دقیقه.',
        levels: [
          { tier: 'bronze', threshold: 1, unlock_fa: 'زود رسیدی.', done: false },
          { tier: 'silver', threshold: 5, unlock_fa: 'پنج بار.', done: false },
          { tier: 'gold', threshold: 25, unlock_fa: 'بیست‌وپنج بار.', done: false },
        ],
      },
      {
        key: 'night_owl', hidden: true, title_fa: null, icon: null, group_fa: null,
        premium: false, leveled: false, earned: false, level: -1, metal: null,
        value: 0, target: 1, ratio: 0, unit_fa: null,
        lead_fa: null, detail_fa: null, levels: null,
      },
    ],
    ...over,
  };
}

function mount(data = payload()) {
  document.body.replaceChildren();
  const body = achievementsBody(data);
  if (body) document.body.appendChild(body);
  return body;
}

function openTile(sel: string) {
  document.querySelector<HTMLButtonElement>(sel)!.click();
  return document.querySelector('.dcp-sheet-card')!;
}

beforeEach(() => { document.body.replaceChildren(); });

describe('the section only exists when there is something to show', () => {
  it('returns null for a missing or empty payload, so no empty card is drawn', () => {
    expect(achievementsBody(null)).toBeNull();
    expect(achievementsBody({ summary: {}, medals: [], badges: [] })).toBeNull();
  });
});

describe('a level is a ring colour, never a word', () => {
  it('never writes «طلا» anywhere on the wall', () => {
    mount();
    const wall = document.querySelector('.dcp-bg-wall')!;
    expect(wall.textContent).not.toContain('طلا');
    expect(wall.textContent).not.toContain('نقره');
    expect(wall.textContent).not.toContain('برنز');
  });

  it('carries the level in the disc class instead', () => {
    mount();
    const tiles = [...document.querySelectorAll('.dcp-bg-tile')];
    const quill = tiles.find((t) => t.textContent?.includes('قلم'))!;
    expect(quill.querySelector('.dcp-bg-disc')!.className).toContain('is-silver');
  });

  it('gives an earned one-shot badge the accent, not a metal', () => {
    mount();
    const tiles = [...document.querySelectorAll('.dcp-bg-tile')];
    const phoenix = tiles.find((t) => t.textContent?.includes('ققنوس'))!;
    const cls = phoenix.querySelector('.dcp-bg-disc')!.className;
    expect(cls).toContain('is-plain');
    expect(cls).not.toMatch(/is-(bronze|silver|gold)/);
  });

  it('does write the metal in the medal row — but never on its own', () => {
    mount();
    const row = document.querySelector('.dcp-md-row')!;
    expect(row.textContent).toContain('طلای کامپوزیت');
    // The medal reuses the league's own tier gradient class, so it cannot drift
    // from the tier badge it is meant to be the same object as.
    expect(document.querySelector('.dcp-md-shield')!.className).toContain('dcp-tier-t3');
  });
});

describe('a secret badge leaks nothing', () => {
  it('shows only a «؟» tile, with no name, icon or criterion', () => {
    mount();
    const tiles = [...document.querySelectorAll('.dcp-bg-tile')];
    const mystery = tiles.find((t) => t.querySelector('.is-mystery'))!;
    expect(mystery).toBeTruthy();
    expect(mystery.textContent!.replace(/\s/g, '')).toBe('؟؟');
    expect(mystery.querySelector('svg')).toBeNull();
  });

  it('keeps the secret when opened, too', () => {
    mount();
    const tiles = [...document.querySelectorAll('.dcp-bg-tile')];
    const mystery = tiles.find((t) => t.querySelector('.is-mystery')) as HTMLButtonElement;
    mystery.click();
    const card = document.querySelector('.dcp-sheet-card')!;
    expect(card.textContent).toContain('پیدا کردنش خودِ جایزه است');
    expect(card.textContent).not.toContain('جغد');
    expect(card.querySelector('.dcp-ach-lv-list')).toBeNull();
  });
});

describe('the progress bar', () => {
  it('is left off a badge sitting at zero', () => {
    mount();
    const tiles = [...document.querySelectorAll('.dcp-bg-tile')];
    const eagle = tiles.find((t) => t.textContent?.includes('عقاب'))!;
    expect(eagle.querySelector('.dcp-bg-bar')).toBeNull();
    expect(eagle.querySelector('.dcp-bg-bar-spacer')).toBeTruthy();
  });

  it('counts from the level already held, in Persian digits', () => {
    mount();
    const card = openTile('.dcp-bg-tile');
    expect(card.querySelector('.dcp-ach-prog-lbl')!.textContent).toContain('تا سطحِ بعد');
    expect(card.querySelector('.dcp-ach-prog-lbl')!.textContent).toContain('۶۳ از ۳۰۰');
  });

  it('replaces the bar with a statement once nothing is left to count', () => {
    const data = payload();
    Object.assign((data.badges as any[])[0], { level: 2, metal: 'gold', target: null, ratio: 1 });
    (data.badges as any[])[0].levels[2].done = true;
    mount(data);
    const card = openTile('.dcp-bg-tile');
    expect(card.textContent).toContain('بالاترین سطح');
    expect(card.querySelector('.dcp-ach-prog-bar')).toBeNull();
  });
});

describe('the badge sheet', () => {
  it('lists every level with its own copy and marks the ones held', () => {
    mount();
    const card = openTile('.dcp-bg-tile');
    const rows = [...card.querySelectorAll('.dcp-ach-lv')];
    expect(rows).toHaveLength(3);
    expect(rows.map((r) => r.className.includes('is-done'))).toEqual([true, true, false]);
    // the first unheld level is the one being aimed at
    expect(rows[2].className).toContain('is-next');
    expect(rows[2].textContent).toContain('سیصد هایلایت');
    expect(rows[2].textContent).toContain('۳۰۰ هایلایت'); // threshold + unit, Persian digits
  });

  it('leads with the reason it is lit, and with the ask when it is not', () => {
    mount();
    expect(openTile('.dcp-bg-tile')!.querySelector('.dcp-ach-lead')!.className)
      .not.toContain('is-locked');

    mount();
    const tiles = [...document.querySelectorAll('.dcp-bg-tile')] as HTMLButtonElement[];
    tiles.find((t) => t.textContent?.includes('عقاب'))!.click();
    const lead = document.querySelector('.dcp-ach-lead')!;
    expect(lead.className).toContain('is-locked');
    expect(lead.textContent).toContain('ساعتِ اولِ انتشارش');
  });

  it('opens only one sheet at a time, and cleans the previous one up', async () => {
    mount();
    const tiles = [...document.querySelectorAll('.dcp-bg-tile')] as HTMLButtonElement[];
    tiles[0].click();
    tiles[1].click();
    // The outgoing sheet stays in the DOM for the length of its exit transition
    // and the incoming one is shown on the next frame — both are the shared
    // component's contract, not leaks. Once that has settled, exactly one sheet
    // is left standing and it is the one that was asked for.
    await new Promise((r) => { setTimeout(r, 350); });
    const overlays = document.querySelectorAll('.dcp-sheet-overlay');
    expect(overlays).toHaveLength(1);
    expect(overlays[0].className).toContain('is-open');
    expect(overlays[0].textContent).toContain('ققنوس');
  });
});

describe('the tally', () => {
  it('counts what is held and omits a metal nobody has', () => {
    mount();
    const t = document.querySelector('.dcp-ach-tally')!;
    expect(t.textContent).toContain('۲ از ۴ نشان');
    expect(t.querySelectorAll('.dcp-ach-pip.is-g')).toHaveLength(0); // no golds yet
    expect(t.querySelectorAll('.dcp-ach-pip.is-s')).toHaveLength(1);
    expect(t.querySelectorAll('.dcp-ach-pip.is-b')).toHaveLength(1);
  });
});

// --------------------------------------------- «صندوقچهٔ تخفیف» (the box) ---
//
// The section the engine's box model (services/discount-credits.ts) is read
// through. Copy is exactly where this class of bug hides: the numbers can be
// right while a sentence tells a reader something false, e.g. an unowned
// «سقف ٪۱۰» that a «ستون» seat-holder reads as a ceiling on their permanent
// ٪۲۰ (founder report, 2026-08-08). So these tests read the words.
describe('«صندوقچهٔ تخفیف»', () => {
  const item = (label_fa: string, kind: string, total: number, remaining: number, spent: number, mode = 'box') => ({
    label_fa, kind, total_percent: total, remaining_percent: remaining, spent_percent: spent,
    percent: remaining > 0 ? remaining : spent, state: remaining > 0 ? 'ready' : 'spent',
    partly_spent: remaining > 0 && spent > 0, mode,
  });
  const box = (over: Record<string, unknown> = {}) => ({
    discount: {
      ready_percent: 0, spent_percent: 0, cap_percent: 10, pillar_percent: 0,
      first_purchase_percent: 0, next_purchase_percent: 0,
      box_percent: 0, box_next_percent: 0, whole_next: null, whole_waiting: [], items: [],
      ...over,
    },
  });
  function mount(data: unknown) {
    document.body.replaceChildren();
    const body = discountBody(data);
    if (body) document.body.appendChild(body);
    return body;
  }
  const ledger = () => [...document.querySelectorAll('.dcp-disc-ledger b')].map((n) => n.textContent);
  const notes = () => [...document.querySelectorAll('.dcp-disc-foot p')].map((n) => n.textContent!);
  const pills = () => [...document.querySelectorAll('.dcp-disc-item')]
    .map((r) => [r.querySelector('.dcp-disc-item-label')!.textContent, r.querySelector('.dcp-ach-lv-val')!.textContent]);
  const all = () => document.body.textContent!;

  it('states the balance, what the next purchase takes, and what stays', () => {
    mount(box({
      ready_percent: 12, spent_percent: 5, next_purchase_percent: 10, box_percent: 12, box_next_percent: 10,
      items: [item('خواننده', 'badge', 10, 7, 3), item('قلم', 'badge', 5, 5, 0)],
    }));
    expect(document.querySelector('.dcp-disc-pct')!.textContent).toBe('٪۱۰');
    expect(document.querySelector('.dcp-disc-t h3')!.textContent).toBe('خرید بعدی‌ات ٪۱۰ ارزان‌تر است');
    // balance · next purchase · spent
    expect(ledger()).toEqual(['٪۱۲', '٪۱۰', '٪۵']);
    expect(notes()).toEqual([
      'هر خرید تا ٪۱۰ از صندوقچه برمی‌دارد.',
      'خرید بعدی ٪۱۰ برمی‌دارد و ٪۲ برای خریدهای بعد می‌ماند.',
    ]);
    // A credit the box has taken part of says so, instead of its full value.
    expect(pills()).toEqual([['خواننده', '٪۷ از ٪۱۰ مانده'], ['قلم', '٪۵']]);
  });

  it('under the cap, the whole balance goes on the next purchase and nothing is promised for later', () => {
    mount(box({ ready_percent: 5, next_purchase_percent: 5, box_percent: 5, box_next_percent: 5 }));
    expect(notes()).toContain('همهٔ ٪۵ موجودی صندوقچه روی خرید بعدی کم می‌شود.');
    expect(all()).not.toContain('برای خریدهای بعد می‌ماند');
  });

  it('names the whole credit the next purchase takes, outside the box\'s cap', () => {
    mount(box({
      ready_percent: 20, next_purchase_percent: 20, first_purchase_percent: 20,
      whole_next: { percent: 20, label_fa: 'تخفیف معرفی', kind: 'referral' },
      items: [item('تخفیف معرفی', 'referral', 20, 20, 0, 'whole')],
    }));
    expect(document.querySelector('.dcp-disc-pct')!.textContent).toBe('٪۲۰');
    expect(notes()).toEqual(['تخفیف ٪۲۰ کد معرف جدا از سقف صندوقچه، یک‌جا روی خرید بعدی کم می‌شود.']);
    // With an empty box nothing is said about the cap at all.
    expect(all()).not.toContain('هر خرید تا');
    expect(pills()).toEqual([['تخفیف معرفی', '٪۲۰ · یک‌جا']]);
  });

  it('says that only one whole credit goes per purchase, and which ones wait', () => {
    mount(box({
      ready_percent: 75, next_purchase_percent: 50, first_purchase_percent: 50,
      whole_next: { percent: 50, label_fa: 'شعله', kind: 'badge' },
      whole_waiting: [{ percent: 25, label_fa: 'خواننده', kind: 'badge' }],
    }));
    expect(notes()).toEqual([
      'تخفیف ٪۵۰ نشان «شعله» جدا از سقف صندوقچه، یک‌جا روی خرید بعدی کم می‌شود.',
      'در هر خرید فقط یک تخفیف یک‌جا کم می‌شود.',
      'تخفیف ٪۲۵ نشان «خواننده» برای یکی از خریدهای بعدی می‌ماند و همان‌جا یک‌جا کم می‌شود.',
    ]);
  });

  it('puts «ستون» beside the box and the whole credit, never under the cap', () => {
    mount(box({
      ready_percent: 70, spent_percent: 0, pillar_percent: 20, next_purchase_percent: 80,
      first_purchase_percent: 50, box_percent: 20, box_next_percent: 10,
      whole_next: { percent: 50, label_fa: 'شعله', kind: 'badge' },
    }));
    expect(document.querySelector('.dcp-disc-pct')!.textContent).toBe('٪۸۰');
    expect([...document.querySelectorAll('.dcp-disc-chip')].map((c) => c.textContent))
      .toEqual(['ستون · ٪۲۰', 'یک‌جا · ٪۵۰', 'صندوقچه · ٪۱۰']);
    expect(notes()).toContain('تخفیف ٪۲۰ ستون همیشگی است و جدا از صندوقچه روی هر خرید کم می‌شود.');
    // The cap is always said with its subject.
    expect(notes()).toContain('هر خرید تا ٪۱۰ از صندوقچه برمی‌دارد.');
  });

  it('shows no parts row when the next purchase is made of one thing only', () => {
    mount(box({ pillar_percent: 20, next_purchase_percent: 20 }));
    expect(document.querySelector('.dcp-disc-parts')).toBeNull();
    expect(notes()).toEqual(['تخفیف ٪۲۰ ستون همیشگی است و جدا از صندوقچه روی هر خرید کم می‌شود.']);
  });

  it('still renders a spent-out account, and says the box is empty', () => {
    const body = mount(box({
      spent_percent: 15,
      items: [item('خواننده', 'badge', 10, 0, 10), item('قلم', 'badge', 5, 0, 5)],
    }));
    expect(body).not.toBeNull();
    expect(ledger()).toEqual(['٪۰', '٪۰', '٪۱۵']);
    expect(document.querySelector('.dcp-disc-t h3')!.textContent).toBe('الان تخفیف آماده‌ای نداری');
    expect(pills()).toEqual([['خواننده', '٪۱۰ · مصرف شد'], ['قلم', '٪۵ · مصرف شد']]);
    expect(document.querySelectorAll('.dcp-disc-item .is-spent')).toHaveLength(2);
  });

  it('renders nothing at all for an account with no position either way', () => {
    expect(discountBody(payload(box()))).toBeNull();
    expect(discountBody(payload())).toBeNull(); // no `discount` block at all
    expect(discountBody(null)).toBeNull();
  });

  it('reads an API older than the box from the old fields, and never prints undefined or NaN', () => {
    mount({ discount: {
      ready_percent: 26, spent_percent: 4, cap_percent: 10, pillar_percent: 20,
      first_purchase_percent: 20, next_purchase_percent: 46,
      items: [
        { label_fa: 'گواهی «ارزیابی شواهد»', percent: 20, kind: 'grant', state: 'ready' },
        { label_fa: 'قلم', percent: 6, kind: 'badge', state: 'ready' },
        { label_fa: 'همراه', percent: 4, kind: 'grant', state: 'spent' },
      ],
    } });
    // box = ready − the whole credit; next purchase takes next − pillar − whole of it.
    expect(ledger()).toEqual(['٪۶', '٪۴۶', '٪۴']);
    expect(notes()).toContain('همهٔ ٪۶ موجودی صندوقچه روی خرید بعدی کم می‌شود.');
    expect(notes()).toContain('تخفیف ٪۲۰ جدا از سقف صندوقچه، یک‌جا روی خرید بعدی کم می‌شود.');
    expect(pills()).toEqual([['گواهی «ارزیابی شواهد»', '٪۲۰'], ['قلم', '٪۶'], ['همراه', '٪۴ · مصرف شد']]);
    expect(all()).not.toMatch(/undefined|NaN|null/);

    // ...and with even less: a block of nothing but a ready total.
    mount({ discount: { ready_percent: 3 } });
    expect(all()).not.toMatch(/undefined|NaN|null/);
    expect(ledger()).toEqual(['٪۳', '٪۳', '٪۰']);
    expect(document.querySelectorAll('.dcp-disc-item')).toHaveLength(0);
  });

  // The split from the wall. Without this, moving the box back under
  // «افتخارات» would go unnoticed until somebody looked at the profile again.
  it('is not part of the «افتخارات» body', () => {
    document.body.replaceChildren();
    const body = achievementsBody(payload(box({ ready_percent: 5, next_purchase_percent: 5, box_percent: 5 })))!;
    document.body.appendChild(body);
    expect(document.querySelector('.dcp-disc')).toBeNull();
    expect(document.querySelector('.dcp-bg-wall')).not.toBeNull();
  });
});

// The wall's own money: a level the box has taken part of must not advertise
// its full value on the disc or in the sheet (discount_remaining_percent).
describe('a partly spent level on the wall', () => {
  const lv = (over: Record<string, unknown>) => ({
    tier: 'silver', threshold: 10, unlock_fa: 'ده بار.', done: true,
    discount_percent: 5, discount_state: 'ready', ...over,
  });
  const wall = (levels: unknown[]) => payload({
    badges: [{
      key: 'reader', title_fa: 'خواننده', icon: 'book', group_fa: 'مطالعه', premium: false, leveled: true,
      hidden: false, earned: true, level: levels.length - 1, metal: 'silver', value: 12, target: 50, ratio: .1,
      unit_fa: 'مطلب', lead_fa: 'ده مطلب.', detail_fa: 'خواندن.', levels: [
        { tier: 'bronze', threshold: 1, unlock_fa: 'یکی.', done: true, discount_percent: null, discount_state: null },
        ...levels,
      ],
    }],
  });

  it('tags the disc and the level chip with what is left', () => {
    document.body.replaceChildren();
    document.body.appendChild(achievementsBody(wall([lv({
      discount_remaining_percent: 2, discount_spent_percent: 3, discount_partly_spent: true,
    })]))!);
    expect(document.querySelector('.dcp-bg-val')!.textContent).toBe('٪۲');
    (document.querySelector('.dcp-bg-tile') as HTMLElement).click();
    const chips = [...document.querySelectorAll('.dcp-ach-lv-val')].map((c) => c.textContent);
    expect(chips).toContain('٪۲ از ٪۵ مانده');
  });

  it('falls back to the full value when the API sends no remainder', () => {
    document.body.replaceChildren();
    document.body.appendChild(achievementsBody(wall([lv({})]))!);
    expect(document.querySelector('.dcp-bg-val')!.textContent).toBe('٪۵');
    (document.querySelector('.dcp-bg-tile') as HTMLElement).click();
    expect([...document.querySelectorAll('.dcp-ach-lv-val')].map((c) => c.textContent)).toContain('٪۵ · آمادهٔ استفاده');
  });
});
