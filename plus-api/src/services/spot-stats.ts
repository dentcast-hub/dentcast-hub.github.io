import { query } from '../db.js';
import { dayInTz, previousDay } from './time.js';
import { config } from '../config.js';

/**
 * Spot (ad system) telemetry. Two client events — `spot_impression` and
 * `spot_click` — arrive on the SAME endpoints as everything else
 * (`POST /anon/event` for guests, `POST /activity` for signed-in users), but they
 * are NOT logged as rows. Each one bumps a counter in `spot_stats` keyed by
 * (day, slot, creative, viewer, kind); see migration 0009 for why.
 *
 * `viewer` is decided by the server from the presence of a valid session cookie,
 * never from the request body — a client cannot mislabel its own traffic.
 */

/** The two Spot events, as sent in `event` (anon) / `action` (signed-in). */
export const SPOT_EVENTS: Record<string, SpotKind> = {
  spot_impression: 'impression',
  spot_rendered: 'rendered',
  spot_click: 'click',
};

export type SpotKind = 'rendered' | 'impression' | 'click';
export type SpotViewer = 'anon' | 'plus';

/**
 * The slot vocabulary is CLOSED (mirrors `spot/spot-config.json` → `slots`). A
 * typo or a forged slot would otherwise mint a permanent junk key in the counter
 * table, so unknown slots are rejected rather than counted.
 */
export const SPOT_SLOTS = new Set([
  'article', 'home', 'player', 'episodes', 'dashboard', 'profile', 'search', 'archive',
  // Added 2026-07-28 with the two new slots. Missing them here did NOT look like
  // a bug in the report — it looked like zero demand: the card rendered, the
  // visitor saw it, and the POST was rejected 400 as a forged slot. A closed
  // vocabulary only stays safe if it is widened in the SAME change that widens
  // spot-config.json; the test below fails if the two ever drift again.
  'pillar', 'episode',
  // Added 2026-09-20, and the SECOND time this exact drift shipped. The desktop
  // sidebar slot (`setupSidebarSlot`, rendering into index.html's empty
  // #dcdSpotSidebar) has been enabled in spot-config.json and building cards,
  // while every impression and click it reported was answered 400 and counted
  // nowhere — so the report read as no demand rather than as a dropped
  // pipeline, exactly as `pillar` and `episode` did. spot.js does raise its own
  // alarm for this (a `spot_report_failed` GA event, once per page), which is
  // where the evidence was sitting. The rule the comment above states is the
  // fix: a closed vocabulary is only safe if it is widened in the SAME change
  // that widens spot-config.json.
  'sidebar',
  // Added 2026-12-19 with the bottom sheets (spot.js «dc-sheet»). Not a slot of
  // spot-config.json `slots`: sheets are their own list (`sheets`), and every
  // sheet reports under this one slot with its own id as the creative.
  'sheet',
]);

// Creative ids come from spot-config.json (`premium`, sponsor ids). Open-ended by
// design — a new sponsor must not need an API deploy — but bounded in shape and
// length so the key space cannot be inflated.
const CREATIVE_RE = /^[a-z0-9][a-z0-9._-]{0,63}$/i;

/**
 * The two mirrors, plus 'unknown' for a request whose origin we cannot read
 * (and for every row written before the dimension existed). CLOSED, like the
 * slot vocabulary: an unrecognised host is recorded as 'unknown' rather than
 * minting a permanent key, so a stray Origin can never pollute the report.
 */
export const SPOT_HOSTS = new Set(['dentcast.ir', 'dentcast.org', 'unknown']);

/**
 * Which mirror did this event come from? Derived from Origin, falling back to
 * Referer — NEVER from the request body, for the same reason `viewer` is not:
 * traffic must not be able to label itself. `www.` is folded into the bare
 * domain (one site, one number), and anything else becomes 'unknown'.
 */
export function hostFromHeaders(headers: {
  origin?: string | string[];
  referer?: string | string[];
}): string {
  const first = (v: string | string[] | undefined): string =>
    (Array.isArray(v) ? v[0] : v) || '';
  for (const raw of [first(headers.origin), first(headers.referer)]) {
    if (!raw) continue;
    try {
      const host = new URL(raw).hostname.replace(/^www\./, '');
      if (SPOT_HOSTS.has(host)) return host;
    } catch { /* malformed header → try the next, then 'unknown' */ }
  }
  return 'unknown';
}

export interface SpotTarget { slot: string; creative: string }

/**
 * Parse the wire format `content_id: "<slot>:<creative>"` (e.g. `home:sponsor-x`).
 * Returns null when the slot is unknown or the creative id is malformed.
 */
export function parseSpotContentId(contentId: unknown): SpotTarget | null {
  if (typeof contentId !== 'string') return null;
  const idx = contentId.indexOf(':');
  if (idx <= 0) return null;
  const slot = contentId.slice(0, idx).trim();
  const creative = contentId.slice(idx + 1).trim();
  if (!SPOT_SLOTS.has(slot)) return null;
  if (!CREATIVE_RE.test(creative)) return null;
  return { slot, creative };
}

/**
 * Increment one counter. Single statement, no read-modify-write: concurrent
 * requests for the same key serialize on the row and both land.
 */
// A browser may retry a request after an ambiguous network failure. Claiming
// its event ID in the SAME statement that increments the aggregate prevents
// double-counting. Old clients without an ID retain the legacy path.
let nextReceiptCleanup = 0;
export async function recordSpotEvent(
  target: SpotTarget,
  viewer: SpotViewer,
  kind: SpotKind,
  host: string = 'unknown',
  at: Date = new Date(),
  eventId?: string,
): Promise<void> {
  const params = [dayInTz(at), target.slot, target.creative, viewer, kind,
    SPOT_HOSTS.has(host) ? host : 'unknown'];
  if (eventId) {
    // Reject malformed identifiers rather than allowing arbitrary values to
    // expand the receipt table. UUIDs are not user identifiers.
    if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(eventId)) {
      throw new Error('invalid_spot_event_id');
    }
    await query(
      `with claim as (
         insert into spot_delivery_receipts (id) values ($7::uuid)
         on conflict (id) do nothing returning id
       )
       insert into spot_stats (day, slot, creative, viewer, kind, host, count)
       select $1::date, $2, $3, $4, $5, $6, 1 from claim
       on conflict (day, slot, creative, viewer, kind, host)
       do update set count = spot_stats.count + 1, updated_at = now()`,
      [...params, eventId],
    );
    // Receipts only need to outlive the browser's 24-hour retry window.
    // Maintenance runs at most once hourly per process, off the request path.
    if (Date.now() >= nextReceiptCleanup) {
      nextReceiptCleanup = Date.now() + 60 * 60 * 1000;
      void query("delete from spot_delivery_receipts where created_at < now() - interval '48 hours'")
        .catch(() => {});
    }
    return;
  }
  await query(
    `insert into spot_stats (day, slot, creative, viewer, kind, host, count)
     values ($1::date, $2, $3, $4, $5, $6, 1)
     on conflict (day, slot, creative, viewer, kind, host)
     do update set count = spot_stats.count + 1, updated_at = now()`,
    params,
  );
}

// ── read path ────────────────────────────────────────────────────────────────

export type GroupBy = 'day' | 'week' | 'month';

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Validate a 'YYYY-MM-DD' string and reject impossible dates (2026-02-31). */
export function isCalendarDay(v: unknown): v is string {
  if (typeof v !== 'string' || !DAY_RE.test(v)) return false;
  const [y, m, d] = v.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

// The bucket a day belongs to. `week` is the IRANIAN week (Saturday start), to
// match the league/streak week used everywhere else — not date_trunc('week'),
// which is Monday-based.
export const PERIOD_SQL: Record<GroupBy, string> = {
  day: 'day',
  week: "(day - (((extract(dow from day)::int) + 1) % 7) * interval '1 day')::date",
  month: "date_trunc('month', day)::date",
};

export interface SpotRow {
  period: string;
  slot: string;
  creative: string;
  viewer: SpotViewer;
  host: string;
  impressions: number;
  clicks: number;
  ctr_pct: number | null;
}

/**
 * One creative, with WHERE its impressions happened. The two questions the ad
 * business asks together — «این کمپین چقدر دیده شد» and «چند درصدش در کدام
 * جایگاه بود» — were answerable from `rows` all along, but only by whoever
 * re-aggregated them by hand; folding the cross-tab here makes the answer one
 * shape, computed once, and testable.
 *
 * `share_pct` means two different denominators on purpose, and they are never
 * mixed: on the creative it is the share of the window's TOTAL impressions
 * («این زمانِ چرخش چه سهمی از کل نمایش‌ها را برد»), and on a slot inside it, the
 * share of THAT creative's own impressions («از نمایش‌های همین کمپین، چند درصد
 * در صفحهٔ اصلی بود»), so a creative's slot percentages always add up to 100.
 */
export interface SpotCreativeSlots {
  creative: string;
  impressions: number;
  clicks: number;
  ctr_pct: number | null;
  /** Share of the window's total impressions. null when the window is empty. */
  share_pct: number | null;
  slots: Array<{
    slot: string;
    impressions: number;
    clicks: number;
    ctr_pct: number | null;
    /** Share of THIS creative's impressions, not of the window's. */
    share_pct: number | null;
  }>;
}

export interface SpotStats {
  from: string;
  to: string;
  group_by: GroupBy;
  tz: string;
  totals: { impressions: number; clicks: number; ctr_pct: number | null };
  by_period: Array<{ period: string; impressions: number; clicks: number; ctr_pct: number | null }>;
  by_slot: Array<{ slot: string; impressions: number; clicks: number; ctr_pct: number | null }>;
  by_creative: Array<{ creative: string; impressions: number; clicks: number; ctr_pct: number | null }>;
  by_viewer: Array<{ viewer: SpotViewer; impressions: number; clicks: number; ctr_pct: number | null }>;
  /** Which mirror delivered the inventory. 'unknown' = written before the
   *  dimension shipped (2026-07-27), never a guess. */
  by_host: Array<{ host: string; impressions: number; clicks: number; ctr_pct: number | null }>;
  /** Each creative with its own slot breakdown — see SpotCreativeSlots. */
  by_creative_slot: SpotCreativeSlots[];
  rows: SpotRow[];
  // Separate diagnostic funnel. Rendered = mounted once per placement/content
  // view; impressions retain the 50%/one-second viewability definition.
  delivery: {
    rendered: number;
    viewable: number;
    viewability_pct: number | null;
    by_slot: Array<{ slot: string; rendered: number; viewable: number; viewability_pct: number | null }>;
    by_viewer: Array<{ viewer: SpotViewer; rendered: number; viewable: number; viewability_pct: number | null }>;
  };
}

function ctr(impressions: number, clicks: number): number | null {
  return impressions > 0 ? Math.round((clicks / impressions) * 1000) / 10 : null;
}

/** A percentage of `whole`, one decimal. null (never 0) when there is no whole. */
function share(part: number, whole: number): number | null {
  return whole > 0 ? Math.round((part / whole) * 1000) / 10 : null;
}

/** Default window: the last 30 Tehran days, ending today. */
export function defaultRange(now: Date = new Date()): { from: string; to: string } {
  const to = dayInTz(now);
  let from = to;
  for (let i = 0; i < 29; i += 1) from = previousDay(from);
  return { from, to };
}

/**
 * Sum the counters in [from, to] (inclusive) and roll them up. One query: the
 * grouped set is small (days × slots × creatives × 2 viewers × 2 kinds), so the
 * cross-cuts are folded in memory instead of costing four more round trips.
 */
export async function getSpotStats(opts: {
  from: string;
  to: string;
  groupBy: GroupBy;
  /** Optional: report only one mirror ('dentcast.ir' | 'dentcast.org' | 'unknown'). */
  host?: string;
}): Promise<SpotStats> {
  const period = PERIOD_SQL[opts.groupBy];
  const res = await query<{
    period: string; slot: string; creative: string; viewer: SpotViewer; host: string;
    impressions: number; clicks: number;
  }>(
    `select ${period} as period, slot, creative, viewer, host,
            coalesce(sum(count) filter (where kind = 'impression'), 0)::bigint as impressions,
            coalesce(sum(count) filter (where kind = 'click'), 0)::bigint as clicks
       from spot_stats
      where day between $1::date and $2::date
        and kind in ('impression', 'click')
        and ($3::text is null or host = $3::text)
      group by 1, 2, 3, 4, 5
      order by 1 desc, impressions desc, 2, 3`,
    [opts.from, opts.to, opts.host ?? null],
  );

  const mounted = await query<{ slot: string; viewer: SpotViewer; rendered: string }>(
    `select slot, viewer, sum(count)::bigint as rendered
       from spot_stats
      where kind = 'rendered' and day between $1::date and $2::date
        and ($3::text is null or host = $3::text)
      group by slot, viewer`,
    [opts.from, opts.to, opts.host ?? null],
  );
  const renderedBySlot = new Map<string, number>();
  const renderedByViewer = new Map<SpotViewer, number>();
  let renderedTotal = 0;
  for (const row of mounted.rows) {
    const n = Number(row.rendered);
    renderedTotal += n;
    renderedBySlot.set(row.slot, (renderedBySlot.get(row.slot) || 0) + n);
    renderedByViewer.set(row.viewer, (renderedByViewer.get(row.viewer) || 0) + n);
  }
  const viewability = (viewable: number, rendered: number): number | null =>
    rendered ? Math.round((viewable / rendered) * 1000) / 10 : null;

  const totals = { impressions: 0, clicks: 0 };
  const bucket = <K extends string>(m: Map<string, { key: K; impressions: number; clicks: number }>, key: K) => {
    let e = m.get(key);
    if (!e) { e = { key, impressions: 0, clicks: 0 }; m.set(key, e); }
    return e;
  };
  const periods = new Map<string, { key: string; impressions: number; clicks: number }>();
  const slots = new Map<string, { key: string; impressions: number; clicks: number }>();
  const creatives = new Map<string, { key: string; impressions: number; clicks: number }>();
  const viewers = new Map<string, { key: SpotViewer; impressions: number; clicks: number }>();
  const hosts = new Map<string, { key: string; impressions: number; clicks: number }>();
  // creative → slot → counters. Nested rather than keyed by "creative\0slot"
  // because the readout is nested too, and a composite string key would have to
  // be split back apart to render it.
  const creativeSlots = new Map<string, Map<string, { key: string; impressions: number; clicks: number }>>();

  const rows: SpotRow[] = res.rows.map((r) => {
    const impressions = Number(r.impressions);
    const clicks = Number(r.clicks);
    totals.impressions += impressions;
    totals.clicks += clicks;
    let inCreative = creativeSlots.get(r.creative);
    if (!inCreative) { inCreative = new Map(); creativeSlots.set(r.creative, inCreative); }
    for (const e of [
      bucket(periods, r.period), bucket(slots, r.slot),
      bucket(creatives, r.creative), bucket(viewers, r.viewer),
      bucket(hosts, r.host), bucket(inCreative, r.slot),
    ]) {
      e.impressions += impressions;
      e.clicks += clicks;
    }
    return {
      period: r.period, slot: r.slot, creative: r.creative, viewer: r.viewer, host: r.host,
      impressions, clicks, ctr_pct: ctr(impressions, clicks),
    };
  });

  const list = <T extends string>(m: Map<string, { key: T; impressions: number; clicks: number }>) =>
    [...m.values()]
      .sort((a, b) => b.impressions - a.impressions || a.key.localeCompare(b.key))
      .map((e) => ({ ...e, ctr_pct: ctr(e.impressions, e.clicks) }));

  return {
    from: opts.from,
    to: opts.to,
    group_by: opts.groupBy,
    tz: config.streakTimezone,
    totals: { ...totals, ctr_pct: ctr(totals.impressions, totals.clicks) },
    by_period: list(periods)
      .map(({ key, ...rest }) => ({ period: key, ...rest }))
      .sort((a, b) => (a.period < b.period ? 1 : -1)),
    by_slot: list(slots).map(({ key, ...rest }) => ({ slot: key, ...rest })),
    by_creative: list(creatives).map(({ key, ...rest }) => ({ creative: key, ...rest })),
    by_viewer: list(viewers).map(({ key, ...rest }) => ({ viewer: key, ...rest })),
    by_host: list(hosts).map(({ key, ...rest }) => ({ host: key, ...rest })),
    by_creative_slot: [...creativeSlots.entries()]
      .map(([creative, inCreative]) => {
        const own = [...inCreative.values()].reduce(
          (acc, e) => ({ impressions: acc.impressions + e.impressions, clicks: acc.clicks + e.clicks }),
          { impressions: 0, clicks: 0 },
        );
        return {
          creative,
          impressions: own.impressions,
          clicks: own.clicks,
          ctr_pct: ctr(own.impressions, own.clicks),
          share_pct: share(own.impressions, totals.impressions),
          slots: list(inCreative).map(({ key, ...rest }) => ({
            slot: key, ...rest, share_pct: share(rest.impressions, own.impressions),
          })),
        };
      })
      .sort((a, b) => b.impressions - a.impressions || a.creative.localeCompare(b.creative)),
    rows,
    delivery: {
      rendered: renderedTotal,
      viewable: totals.impressions,
      viewability_pct: viewability(totals.impressions, renderedTotal),
      by_slot: [...new Set([...renderedBySlot.keys(), ...slots.keys()])].map((slot) => {
        const rendered = renderedBySlot.get(slot) || 0;
        const viewable = slots.get(slot)?.impressions || 0;
        return { slot, rendered, viewable, viewability_pct: viewability(viewable, rendered) };
      }),
      by_viewer: (['anon', 'plus'] as SpotViewer[]).map((viewer) => {
        const rendered = renderedByViewer.get(viewer) || 0;
        const viewable = viewers.get(viewer)?.impressions || 0;
        return { viewer, rendered, viewable, viewability_pct: viewability(viewable, rendered) };
      }),
    },
  };
}
