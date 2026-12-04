// @vitest-environment jsdom
// Platinum on the REAL shipped renderer (/plus/js/achievements.js).
//
// What only a DOM test can hold: platinum is a ring and a pip, never a word on
// the wall; a gold that still has platinum above it keeps its progress bar; a
// platinum discount is worded as one purchase, not as a box credit; and the
// renderer survives every API it may meet while the site and the API are
// deployed apart (an older response with no platinum fields, and an older API
// that sends a platinum level it does not know how to hide or name).
import { describe, it, expect, beforeEach, vi } from 'vitest';

const state = { pending: [] as unknown[] };

vi.mock('/plus/js/api.js', () => ({
  api: {
    achievementsPending: async () => ({ items: state.pending }),
    achievementsSeen: async () => ({ ok: true }),
  },
  currentUser: async () => null,
  ApiError: class extends Error {},
}));

const { achievementsBody, maybeCelebrate } = await import('/plus/js/achievements.js');

type Lv = { tier: string; threshold: number; unlock_fa: string; done: boolean; [k: string]: unknown };

const FLAME_LEVELS = (done: number, extra: Partial<Lv>[] = []): Lv[] => [
  { tier: 'bronze', threshold: 7, unlock_fa: 'هفت روزِ پشتِ هم.', done: done >= 1 },
  { tier: 'silver', threshold: 30, unlock_fa: 'یک ماهِ کامل.', done: done >= 2, discount_percent: 5, discount_state: done >= 2 ? 'ready' : 'future', discount_mode: null },
  { tier: 'gold', threshold: 100, unlock_fa: 'صد روز.', done: done >= 3, discount_percent: 10, discount_state: done >= 3 ? 'ready' : 'future', discount_mode: null },
  { tier: 'platinum', threshold: 365, unlock_fa: 'یک سالِ تمام.', done: done >= 4, discount_percent: 50, discount_state: done >= 4 ? 'ready' : 'future', discount_mode: 'whole' },
].map((l, i) => ({ ...l, ...(extra[i] || {}) }));

function badge(over: Record<string, unknown>) {
  return {
    hidden: false, icon: 'flame', group_fa: 'عادت', premium: false, leveled: true,
    unit_fa: 'روز', detail_fa: 'استریک.', ...over,
  };
}

/** A wall with one tile at each rung: bronze, silver, gold-climbing-to-platinum, platinum. */
function payload() {
  return {
    summary: { earned: 4, total: 4, bronze: 1, silver: 1, gold: 1, platinum: 1 },
    medals: [],
    badges: [
      badge({ key: 'flame', title_fa: 'شعله', earned: true, level: 3, metal: 'platinum', value: 400, target: null, ratio: 1, lead_fa: 'یک سالِ تمام.', levels: FLAME_LEVELS(4) }),
      badge({ key: 'reader', title_fa: 'خواننده', icon: 'book', earned: true, level: 2, metal: 'gold', value: 180, target: 365, ratio: 80 / 265, lead_fa: 'صد روز.', levels: FLAME_LEVELS(3) }),
      badge({ key: 'quill', title_fa: 'قلم', icon: 'quill', earned: true, level: 1, metal: 'silver', value: 60, target: 100, ratio: .4, lead_fa: 'یک ماهِ کامل.', levels: FLAME_LEVELS(2).slice(0, 3) }),
      badge({ key: 'storm', title_fa: 'طوفان', icon: 'storm', earned: true, level: 0, metal: 'bronze', value: 12, target: 30, ratio: .2, lead_fa: 'هفت روزِ پشتِ هم.', levels: FLAME_LEVELS(1).slice(0, 3) }),
    ],
  };
}

function mount(data: unknown = payload()) {
  document.body.replaceChildren();
  const body = achievementsBody(data);
  if (body) document.body.appendChild(body);
  return body;
}

function open(name: string) {
  const tile = [...document.querySelectorAll<HTMLButtonElement>('.dcp-bg-tile')]
    .find((t) => t.textContent?.includes(name))!;
  tile.click();
  const cards = document.querySelectorAll('.dcp-sheet-card');
  return cards[cards.length - 1];
}

beforeEach(() => { document.body.replaceChildren(); state.pending = []; });

describe('platinum is a ring, never a word', () => {
  it('paints the disc and never writes the metal on the wall', () => {
    mount();
    const disc = [...document.querySelectorAll('.dcp-bg-tile')]
      .find((t) => t.textContent?.includes('شعله'))!.querySelector('.dcp-bg-disc')!;
    expect(disc.className).toContain('is-platinum');
    const wall = document.querySelector('.dcp-bg-wall')!.textContent!;
    expect(wall).not.toMatch(/پلاتین|طلا|نقره|برنز/);
  });

  it('counts platinum in the tally, strongest first, with its own pip', () => {
    mount();
    const pips = [...document.querySelectorAll('.dcp-ach-tally .dcp-ach-pip')].map((p) => p.className);
    expect(pips).toEqual(['dcp-ach-pip is-p', 'dcp-ach-pip is-g', 'dcp-ach-pip is-s', 'dcp-ach-pip is-b']);
    expect(document.querySelector('.dcp-ach-tally')!.textContent).not.toMatch(/پلاتین/);
  });
});

describe('the finish stamp belongs to the last level', () => {
  it('a gold with platinum above keeps a bar toward platinum', () => {
    mount();
    const card = open('خواننده');
    expect(card.textContent).toContain('تا سطحِ بعد');
    expect(card.textContent).toContain('۱۸۰ از ۳۶۵');
    expect(card.textContent).not.toContain('بالاترین سطح');
    const rows = [...card.querySelectorAll('.dcp-ach-lv')];
    expect(rows).toHaveLength(4);
    expect(rows[3].className).toContain('is-next');
    expect(rows[3].querySelector('.dcp-ach-pip')!.className).toContain('is-p');
  });

  it('platinum itself gets the stamp', () => {
    mount();
    const card = open('شعله');
    expect(card.textContent).toContain('بالاترین سطح');
    expect(card.querySelector('.dcp-ach-prog-bar')).toBeNull();
  });
});

describe('a platinum discount is one purchase, not a box credit', () => {
  it('says so on the level chip, while it is a goal and once it is ready', () => {
    mount();
    const future = open('خواننده').querySelectorAll('.dcp-ach-lv')[3].querySelector('.dcp-ach-lv-val')!;
    expect(future.textContent).toBe('٪۵۰ یک‌جا روی یک خرید، با کسب این سطح');
    mount();
    const ready = open('شعله').querySelectorAll('.dcp-ach-lv')[3].querySelector('.dcp-ach-lv-val')!;
    expect(ready.textContent).toBe('٪۵۰ · آماده، یک‌جا روی یک خرید');
    // An ordinary level keeps its ordinary wording.
    const silver = document.querySelectorAll('.dcp-sheet-card')[document.querySelectorAll('.dcp-sheet-card').length - 1]
      .querySelectorAll('.dcp-ach-lv')[1].querySelector('.dcp-ach-lv-val')!;
    expect(silver.textContent).toBe('٪۵ · آمادهٔ استفاده');
  });

  it('says so on the celebration card', async () => {
    state.pending = [{
      key: 'flame', title_fa: 'شعله', body_fa: 'یک سالِ تمام.', icon: 'flame',
      metal: 'platinum', discount_percent: 50, discount_mode: 'whole',
    }];
    await maybeCelebrate({ pending_achievements: 1 });
    const card = document.querySelector('.dcp-cel')!;
    expect(card.querySelector('.dcp-bg-disc')!.className).toContain('is-platinum');
    expect(card.querySelector('.dcp-cel-val')!.textContent).toContain('یک‌جا روی یک خرید');
    expect(card.textContent).not.toMatch(/پلاتین/);
  });
});

describe('every API it may meet while deploys are apart', () => {
  it('an older response with no platinum fields renders exactly as before', () => {
    const old = payload();
    old.summary = { earned: 1, total: 1, bronze: 0, silver: 0, gold: 1 } as never;
    old.badges = [badge({
      key: 'reader', title_fa: 'خواننده', earned: true, level: 2, metal: 'gold', value: 120, target: null, ratio: 1,
      lead_fa: 'صد روز.', levels: FLAME_LEVELS(3).slice(0, 3).map(({ discount_mode: _m, ...l }) => l),
    })] as never;
    expect(() => mount(old)).not.toThrow();
    expect(document.querySelectorAll('.dcp-ach-tally .dcp-ach-pip')).toHaveLength(1);
    const card = open('خواننده');
    expect(card.textContent).toContain('بالاترین سطح');
    expect(card.querySelectorAll('.dcp-ach-lv')).toHaveLength(3);
    expect(card.querySelectorAll('.dcp-ach-lv')[2].querySelector('.dcp-ach-lv-val')!.textContent).toBe('٪۱۰ · آمادهٔ استفاده');
  });

  it('an older API reading a newer catalog: names the ring from the level, hides platinum before gold', () => {
    const data = payload();
    // That API sends no `metal` for a fourth level (it indexed a three-entry
    // list) and does not know platinum must stay hidden below gold.
    (data.badges[0] as Record<string, unknown>).metal = undefined;
    (data.badges[2] as Record<string, unknown>).levels = FLAME_LEVELS(2);
    mount(data);
    const disc = [...document.querySelectorAll('.dcp-bg-tile')]
      .find((t) => t.textContent?.includes('شعله'))!.querySelector('.dcp-bg-disc')!;
    expect(disc.className).toContain('is-platinum');
    expect(disc.className).not.toContain('undefined');
    const card = open('قلم');
    expect(card.querySelectorAll('.dcp-ach-lv')).toHaveLength(3);
    expect(card.textContent).not.toContain('یک سالِ تمام');
    expect(card.textContent).not.toContain('۳۶۵');
  });

  it('a tier it has never heard of draws a bare pip, not a broken class', () => {
    const data = payload();
    (data.badges[0] as { levels: Lv[] }).levels[3].tier = 'diamond';
    mount(data);
    const pip = open('شعله').querySelectorAll('.dcp-ach-lv')[3].querySelector('.dcp-ach-pip')!;
    expect(pip.className).toBe('dcp-ach-pip');
  });
});
