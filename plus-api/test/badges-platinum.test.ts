// Platinum: the fourth and last level, on seven badges only.
//
// Three promises carry it and each is one careless line away from breaking:
//
//   1. It is INVISIBLE until gold. Before then the response says nothing at all
//      about it: no threshold, no copy, no discount chip, no fourth level. The
//      same no-leak discipline a `mystery` tile keeps.
//   2. The finish stamp belongs to the LAST level. A gold that still has a
//      platinum above it keeps counting toward it (a target, a bar); only
//      platinum itself ends the climb.
//   3. Shipping it announces it ONCE to readers already past it, through the
//      same high-water ledger every other level uses, and never re-announces.
//
// «شعله» is the badge these cases drive, because its metric is one column
// (profiles.longest_streak) and its platinum is the most valuable (٪۵۰).
import { describe, it, expect, beforeEach, afterAll, afterEach } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { makeApp, resetDb, loginAs } from './helpers.js';
import { pool } from '../src/db.js';
import {
  getBadgeCatalog, evaluateBadge, applyRemoteBadges, resetRemoteBadges, revealedLevelCount,
  type Badge,
} from '../src/badges.js';
import {
  syncAchievements, pendingAnnouncements, markAnnouncementsSeen, drainAchievementSyncs,
} from '../src/services/achievement-sync.js';

let app: FastifyInstance;
let cookie: string;
const PHONE = '09121200088';

beforeEach(async () => {
  await drainAchievementSyncs();
  await resetDb();
  if (!app) app = await makeApp();
  cookie = await loginAs(app, PHONE);
});

afterEach(async () => {
  await drainAchievementSyncs();
  resetRemoteBadges();
});

afterAll(async () => {
  await drainAchievementSyncs();
  await app?.close();
  await pool.end();
});

async function userId(): Promise<string> {
  const r = await pool.query<{ id: string }>('select id from profiles where phone = $1', [PHONE]);
  return r.rows[0].id;
}

async function setStreak(days: number): Promise<void> {
  await pool.query('update profiles set longest_streak = $2 where id = $1', [await userId(), days]);
}

async function wall() {
  const res = await app.inject({ method: 'GET', url: '/achievements', headers: { cookie } });
  expect(res.statusCode).toBe(200);
  return res.json();
}

async function flame() {
  const body = await wall();
  return { body, flame: body.badges.find((b: { key: string }) => b.key === 'flame') };
}

/** The decision, verbatim: which badges, at what threshold, worth what. */
const PLATINUM: Record<string, { metric: string; threshold: number; percent: number | null }> = {
  flame: { metric: 'longest_streak', threshold: 365, percent: 50 },
  reader: { metric: 'articles_completed', threshold: 300, percent: 25 },
  listener: { metric: 'episodes_completed', threshold: 150, percent: 25 },
  quill: { metric: 'highlights', threshold: 1000, percent: 25 },
  recaller: { metric: 'review_sessions', threshold: 100, percent: 25 },
  resolute: { metric: 'weeks_no_demotion', threshold: 52, percent: 25 },
  // The level without the money: twelve sections is too cheap for a whole credit.
  explorer: { metric: 'distinct_folders', threshold: 12, percent: null },
};

describe('the catalog carries platinum exactly where it was decided', () => {
  it('on these seven badges, last, above gold, a fixed number, one-purchase money', () => {
    const catalog = getBadgeCatalog();
    const withPlatinum = catalog.badges
      .filter((b) => (b.levels ?? []).some((l) => l.tier === 'platinum'))
      .map((b) => b.key)
      .sort();
    expect(withPlatinum).toEqual(Object.keys(PLATINUM).sort());

    for (const [key, want] of Object.entries(PLATINUM)) {
      const b = catalog.badges.find((x) => x.key === key)!;
      expect(b.metric, key).toBe(want.metric);
      expect(b.levels!.map((l) => l.tier), key).toEqual(['bronze', 'silver', 'gold', 'platinum']);
      const [, , gold, plat] = b.levels!;
      // A number, never 'all': «همه» would go dark for every holder the day a
      // section or a pathway is added.
      expect(typeof plat.threshold, key).toBe('number');
      expect(plat.threshold, key).toBe(want.threshold);
      expect(plat.threshold as number, key).toBeGreaterThan(gold.threshold as number);
      expect(plat.discount_percent ?? null, key).toBe(want.percent);
      expect(plat.discount_mode, key).toBe(want.percent === null ? undefined : 'whole');
      // The copy rules for a new line: no exclamation, no emoji, no em dash.
      expect(plat.unlock_fa, key).toBeTruthy();
      expect(plat.unlock_fa, key).not.toMatch(/[!！—]/u);
      expect(plat.unlock_fa, key).not.toMatch(/\p{Extended_Pictographic}/u);
    }
  });

  it('never puts the whole mode on a level that is not platinum', () => {
    for (const b of getBadgeCatalog().badges) {
      for (const l of b.levels ?? []) {
        if (l.tier !== 'platinum') expect(l.discount_mode, `${b.key}/${l.tier}`).toBeUndefined();
      }
    }
  });
});

describe('evaluateBadge with a fourth level', () => {
  const badge = (): Badge => getBadgeCatalog().badges.find((b) => b.key === 'flame')!;

  it('at gold, platinum is the next target and the bar runs from gold', () => {
    const e = evaluateBadge(badge(), 200);
    expect(e.level).toBe(2);
    expect(e.metal).toBe('gold');
    expect(e.target).toBe(365);
    expect(e.ratio).toBeCloseTo((200 - 100) / (365 - 100), 5);
  });

  it('at platinum, the metal is named by the level and nothing is left', () => {
    const e = evaluateBadge(badge(), 365);
    expect(e.level).toBe(3);
    expect(e.metal).toBe('platinum');
    expect(e.target).toBeNull();
    expect(e.ratio).toBe(1);
  });

  it('reveals platinum only from gold on', () => {
    const b = badge();
    expect([-1, 0, 1].map((lv) => revealedLevelCount(b, lv))).toEqual([3, 3, 3]);
    expect([2, 3].map((lv) => revealedLevelCount(b, lv))).toEqual([4, 4]);
    const plain = getBadgeCatalog().badges.find((x) => x.key === 'storm')!;
    expect(revealedLevelCount(plain, -1)).toBe(3);
  });
});

describe('GET /achievements: platinum is invisible until gold', () => {
  it('before gold the response holds no trace of it', async () => {
    await setStreak(40); // silver
    const { body, flame: f } = await flame();
    expect(f.metal).toBe('silver');
    expect(f.target).toBe(100);
    expect(f.levels).toHaveLength(3);
    expect(f.levels.map((l: { tier: string }) => l.tier)).toEqual(['bronze', 'silver', 'gold']);
    // Not in a level, not as a number, not as its copy, not as its percent.
    const raw = JSON.stringify(f);
    expect(raw).not.toContain('platinum');
    expect(raw).not.toContain('365');
    expect(raw).not.toContain(getBadgeCatalog().badges.find((b) => b.key === 'flame')!.levels![3].unlock_fa);
    // Absent, not 0: a constant key would tell every reader a fourth level exists.
    expect(body.summary.platinum).toBeUndefined();
  });

  it('a reader with nothing yet sees three levels too', async () => {
    const { body } = await flame();
    for (const key of Object.keys(PLATINUM)) {
      const b = body.badges.find((x: { key: string }) => x.key === key);
      expect(b.levels, key).toHaveLength(3);
      expect(JSON.stringify(b), key).not.toContain('platinum');
    }
  });

  it('at gold it appears as the next goal, with a bar instead of the finish stamp', async () => {
    await setStreak(200);
    const { body, flame: f } = await flame();
    expect(f.metal).toBe('gold');
    expect(f.level).toBe(2);
    // A target means "still climbing": the sheet draws the bar, not «بالاترین سطح».
    expect(f.target).toBe(365);
    expect(f.levels).toHaveLength(4);
    const plat = f.levels[3];
    expect(plat).toMatchObject({ tier: 'platinum', threshold: 365, done: false, discount_percent: 50, discount_mode: 'whole' });
    expect(f.levels.slice(0, 3).every((l: { discount_mode: unknown }) => l.discount_mode === null)).toBe(true);
    expect(body.summary.gold).toBeGreaterThanOrEqual(1);
    // Absent, not 0: a constant key would tell every reader a fourth level exists.
    expect(body.summary.platinum).toBeUndefined();
  });

  it('at platinum the climb is over: platinum metal, no target, counted in the tally', async () => {
    await setStreak(400);
    const { body, flame: f } = await flame();
    expect(f.metal).toBe('platinum');
    expect(f.level).toBe(3);
    expect(f.target).toBeNull();
    expect(f.levels.every((l: { done: boolean }) => l.done)).toBe(true);
    expect(f.lead_fa).toBe(getBadgeCatalog().badges.find((b) => b.key === 'flame')!.levels![3].unlock_fa);
    expect(body.summary.platinum).toBe(1);
    // Strongest metal first among the earned.
    expect(body.badges[0].key).toBe('flame');
  });

  it('a badge whose last level is gold still finishes at gold', async () => {
    await pool.query(
      `insert into user_activity (user_id, action, content_id, created_at)
       select $1, 'article_completed', 'insight/insight-' || g, now()
         from generate_series(1, 40) g`,
      [await userId()],
    );
    const storm = (await wall()).badges.find((b: { key: string }) => b.key === 'storm');
    expect(storm.metal).toBe('gold');
    expect(storm.target).toBeNull();
    expect(storm.levels).toHaveLength(3);
  });

  it('serves a three-level catalog (an older published copy) exactly as before', async () => {
    const old = structuredClone(getBadgeCatalog());
    for (const b of old.badges) if (b.levels) b.levels = b.levels.filter((l) => l.tier !== 'platinum');
    expect(applyRemoteBadges(old)).toBe(true);
    await setStreak(400);
    const { body, flame: f } = await flame();
    expect(f.metal).toBe('gold');
    expect(f.target).toBeNull();
    expect(f.levels).toHaveLength(3);
    // Absent, not 0: a constant key would tell every reader a fourth level exists.
    expect(body.summary.platinum).toBeUndefined();
  });
});

describe('announcing platinum', () => {
  it('tells a reader whose ledger stopped at gold, once, as a one-purchase discount', async () => {
    const me = await userId();
    await setStreak(150);
    await syncAchievements(me, { force: true });
    await markAnnouncementsSeen(me);
    const gold = await pool.query<{ level: number }>(
      "select level from achievement_announcements where user_id = $1 and badge_key = 'flame'", [me]);
    expect(gold.rows[0].level).toBe(2);

    // The day platinum ships, this reader is already past it.
    await setStreak(380);
    const first = await syncAchievements(me, { force: true });
    expect(first.announced).toBe(1);
    const pending = await pendingAnnouncements(me);
    expect(pending).toHaveLength(1);
    expect(pending[0]).toMatchObject({
      key: 'flame', metal: 'platinum', discount_percent: 50, discount_mode: 'whole',
    });

    // High-water: a second sync, or the badge going quiet and back, says nothing.
    expect((await syncAchievements(me, { force: true })).announced).toBe(0);
  });

  it('files platinum silently for an account still owed its one-time catch-up', async () => {
    const me = await userId();
    await setStreak(380);
    await pool.query(
      'update profiles set achievements_seeded = false, achievements_synced_at = null where id = $1', [me]);
    const res = await syncAchievements(me, { force: true });
    expect(res.seeded).toBe(true);
    expect(res.announced).toBe(0);
    const row = await pool.query<{ level: number; seen_at: string | null }>(
      "select level, seen_at from achievement_announcements where user_id = $1 and badge_key = 'flame'", [me]);
    expect(row.rows[0].level).toBe(3);
    expect(row.rows[0].seen_at).not.toBeNull();
    expect(await pendingAnnouncements(me)).toHaveLength(0);
  });

  it('an ordinary level carries no whole mode on its card', async () => {
    const me = await userId();
    await setStreak(30);
    await syncAchievements(me, { force: true });
    const flameCard = (await pendingAnnouncements(me)).find((p) => p.key === 'flame')!;
    expect(flameCard).toMatchObject({ metal: 'silver', discount_percent: 5, discount_mode: null });
  });

  it('reads a ledger row above the catalog as its top level, if platinum is ever withdrawn', async () => {
    const me = await userId();
    await pool.query(
      `insert into achievement_announcements (user_id, badge_key, level, announced_at)
       values ($1, 'flame', 3, now())`, [me]);
    const old = structuredClone(getBadgeCatalog());
    for (const b of old.badges) if (b.levels) b.levels = b.levels.filter((l) => l.tier !== 'platinum');
    expect(applyRemoteBadges(old)).toBe(true);
    const card = (await pendingAnnouncements(me)).find((p) => p.key === 'flame')!;
    expect(card).toMatchObject({ metal: 'gold', discount_percent: 10, discount_mode: null });
  });
});
