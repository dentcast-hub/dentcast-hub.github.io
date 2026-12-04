import type { FastifyInstance } from 'fastify';
import { requireAuth } from '../middleware/auth.js';
import {
  getBadgeCatalog, evaluateBadge, revealedLevelCount, type MetalTier,
} from '../badges.js';
import { getTiers } from '../services/league.js';
import { getPathways } from '../pathways.js';
import { computeAchievementFacts } from '../services/achievements.js';
import {
  syncAchievements, pendingAnnouncements, markAnnouncementsSeen,
} from '../services/achievement-sync.js';
import {
  creditLedger, planPurchase, describePlan, creditPercent,
  CREDIT_CAP_PERCENT, type LedgerCredit,
} from '../services/discount-credits.js';
import { PILLAR_DISCOUNT_PERCENT } from '../services/pillar.js';

/**
 * GET /achievements — the profile's «افتخارات» section: two league medals and
 * the badge wall.
 *
 * FREE ON EVERY PLAN, on purpose. Three of the badges can only be earned with
 * premium tools and are marked as such, but the shelf itself is not a premium
 * view: it is the reward surface for the habit the whole product is trying to
 * build, and the readers most in need of a reason to come back tomorrow are
 * exactly the ones who have not subscribed. Gating it would aim the mechanic
 * away from the cohort it exists for.
 *
 * The route is a pure read. Every badge is derived (see services/achievements.ts),
 * so this is safe to call as often as the profile is opened and there is no
 * write path that could disagree with it.
 */

export async function achievementRoutes(app: FastifyInstance): Promise<void> {
  app.addHook('preHandler', requireAuth);

  app.get('/achievements', async (request, reply) => {
    const user = request.user!;
    const catalog = getBadgeCatalog();
    const [facts, tiers] = await Promise.all([
      computeAchievementFacts(user.id, user.longest_streak),
      getTiers(),
    ]);

    // Thresholds written as 'all' resolve against what exists right now, so
    // publishing a sixteenth pathway moves the goal instead of un-earning a gold.
    const totals: Record<string, number> = { pathways_completed: getPathways().length };

    // The monetary layer: every one-time credit, with what is spent and what is
    // left. Guarded as a unit — the wall predates the discount tables and must
    // keep rendering if they are missing; a null here simply hides the money
    // strip and the per-level chips, never the badges.
    //
    // ONE ledger, the same function /pay/plans and /pay/start read through
    // (discount-credits.ts creditLedger), so this screen cannot quote a figure
    // the till would then change — the kamyabhimself report (2026-08-24: ٪۲۷
    // shown here while /pay/plans gave ٪۳۰) came from this route rebuilding
    // the union itself; it no longer does, and the pick no longer depends on
    // array order either.
    let ledger: LedgerCredit[] | null = null;
    try {
      ledger = await creditLedger(user.id, { facts });
    } catch {
      ledger = null;
    }
    const ledgerBySource = new Map((ledger ?? []).map((c) => [c.source, c]));
    const groupName = new Map(catalog.groups.map((g) => [g.key, g.title_fa]));
    const tierByOrder = new Map(tiers.map((t) => [t.tier_order, t]));

    const medals = catalog.medals.items.map((m) => {
      const best = facts.medals[m.rank]?.best_tier_order ?? 0;
      const tier = best > 0 ? tierByOrder.get(best) ?? null : null;
      return {
        key: m.key,
        title_fa: m.title_fa,
        earned: !!tier,
        // The medal never says a bare «طلا» — the tier is half its meaning, and
        // the word alone would collide with the badge wall's own metal levels.
        name_fa: tier ? `${m.metal_fa} ${tier.name_fa}` : m.title_fa,
        tier: tier ? { slug: tier.slug, name_fa: tier.name_fa, tier_order: tier.tier_order } : null,
        lead_fa: tier ? m.unlock_fa : m.locked_fa,
        detail_fa: m.detail_fa,
      };
    });

    const rows = catalog.badges
      .map((b) => ({ b, e: evaluateBadge(b, facts.metrics[b.metric] ?? 0, totals) }))
      // earned_only: a badge whose condition can never again be met by anyone
      // is not shown greyed out — a permanently locked tile is only an insult.
      .filter(({ b, e }) => !(b.visibility === 'earned_only' && !e.earned));

    // Ordering is decided here, not in the client, so every surface that ever
    // renders this list shows the same wall: earned first (strongest metal
    // first), then whatever is closest to being earned, then the mysteries.
    rows.sort((x, y) => {
      const rank = (r: typeof x) => (r.e.earned ? 0 : r.b.visibility === 'mystery' ? 2 : 1);
      if (rank(x) !== rank(y)) return rank(x) - rank(y);
      if (x.e.earned) return y.e.level - x.e.level;
      const toFirst = (r: typeof x) => (r.e.thresholds[0] > 0 ? r.e.value / r.e.thresholds[0] : 0);
      return toFirst(y) - toFirst(x);
    });

    const badges = rows.map(({ b, e }) => {
      // A mystery still dark keeps its secret: no name, no icon, no criterion.
      // Finding it is the whole reward, and a tooltip would spend it.
      const hidden = b.visibility === 'mystery' && !e.earned;
      // Platinum is cut here, before anything about it is serialised, until the
      // reader holds gold (badges.ts, revealedLevelCount): no threshold, no
      // copy, no chip, no fourth pip. `slice` keeps every index below the cut
      // identical, so `done` and `e.thresholds[i]` still line up.
      const levels = b.leveled && b.levels
        ? b.levels.slice(0, revealedLevelCount(b, e.level)).map((l, i) => {
          const done = e.level >= i;
          const pct = typeof l.discount_percent === 'number' && l.discount_percent > 0
            ? l.discount_percent
            : null;
          const levelCredit = pct === null ? undefined : ledgerBySource.get(`badge:${b.key}:${l.tier}`);
          return {
            tier: l.tier, threshold: e.thresholds[i], unlock_fa: l.unlock_fa, done,
            // The money on this level, and where it stands: 'ready' | 'spent'
            // for a reached level, 'future' for one still being climbed to.
            // Null percent = a level that simply carries no money (bronzes).
            discount_percent: pct,
            discount_state: pct === null || ledger === null
              ? null
              : !done ? 'future' : (levelCredit?.percent ?? 0) > 0 ? 'ready' : 'spent',
            // The box's partial redemption, per level. A partly spent level
            // still reads 'ready' above (it does hold money, and a client that
            // predates these fields keeps rendering it as such); these say how
            // much. Null wherever discount_state is null or 'future'.
            discount_remaining_percent: done && levelCredit ? levelCredit.percent : null,
            discount_spent_percent: done && levelCredit ? levelCredit.spent_percent : null,
            discount_partly_spent: !!(done && levelCredit
              && levelCredit.percent > 0 && levelCredit.spent_percent > 0),
            // 'whole' = spent in ONE purchase, outside the per-purchase cap
            // (platinum). Carried from the catalog only so the sheet can say
            // so; what it does to a price is discount-credits.ts's business.
            discount_mode: pct !== null && l.discount_mode === 'whole' ? 'whole' : null,
          };
        })
        : null;
      return {
        key: b.key,
        hidden,
        title_fa: hidden ? null : b.title_fa,
        icon: hidden ? null : b.icon,
        group_fa: hidden ? null : groupName.get(b.group) ?? b.group,
        premium: b.premium,
        leveled: b.leveled,
        earned: e.earned,
        level: e.level,
        metal: e.metal,
        value: e.value,
        target: e.target,
        ratio: e.ratio,
        unit_fa: b.unit_fa ?? null,
        // The one line the tile and the sheet lead with: what you did, or what
        // is being asked. Chosen server-side so the two never fall out of step.
        lead_fa: hidden
          ? null
          : e.earned
            ? (b.leveled && b.levels ? b.levels[e.level].unlock_fa : b.unlock_fa ?? '')
            : b.locked_fa ?? '',
        detail_fa: hidden ? null : b.detail_fa,
        levels,
      };
    });

    const earned = badges.filter((b) => b.earned);
    const countMetal = (m: MetalTier) => earned.filter((b) => b.metal === m).length;

    // Reconcile the announcement ledger with what this response just said, while
    // the facts are still in hand — the profile page must not pay for the same
    // ten queries twice. `force` skips the debounce: a reader who has the wall
    // open is entitled to an answer current to the second, and this is the one
    // call site where the work is already done.
    //
    // Fire-and-forget: the shelf renders whether or not the ledger caught up,
    // and an announcement is worth exactly nothing if chasing it can 500 the
    // page the announcement is about.
    syncAchievements(user.id, { facts, force: true })
      .catch(() => { /* the wall is the product; the ledger is bookkeeping */ });

    /*
     * THE `discount` BLOCK — the money strip and «صندوقچهٔ تخفیف». Null when
     * the credit tables were unreachable. Every figure is a whole percent.
     * Engine and vocabulary: services/discount-credits.ts (header). In short:
     * BOX credits are balances, each purchase takes up to `cap_percent` from
     * the box in total (the last one possibly in part); at most ONE WHOLE
     * credit per purchase is taken outside the cap; «ستون» sits on top.
     *
     * Kept from before the box (a client that predates it still renders):
     *   ready_percent          Σ what is left on every credit: box balances,
     *                          the whole credits, everything unspent. Can sit
     *                          far above what one purchase takes.
     *   spent_percent          Σ what purchases (pending or paid) have taken.
     *                          With a catalog value lowered after spending,
     *                          ready + spent can exceed what is held now.
     *   cap_percent            CREDIT_CAP_PERCENT — the box's per-purchase cap.
     *   pillar_percent         «ستون»'s permanent percent, 0 without a seat.
     *   first_purchase_percent the whole credit the next purchase takes
     *                          (outside the cap), 0 if none. Was "a
     *                          certificate's first-purchase discount"; now
     *                          any whole credit (certificate, referral,
     *                          platinum badge level).
     *   next_purchase_percent  what /pay/start would apply right now:
     *                          pillar_percent + whole_next + box_next_percent.
     *   items[]                one row per credit ever held:
     *     label_fa, kind ('badge' | 'grant' | 'referral'),
     *     state                'ready' while anything is left, else 'spent';
     *     percent              what is left when 'ready', what was taken when
     *                          'spent' (so an old client's sums stay honest).
     *
     * Added for the box UI:
     *   box_percent            the box balance: Σ remaining of the credits the
     *                          next purchase spends through the cap, including
     *                          a certificate/referral credit that will fall in
     *                          because another credit takes the whole slot.
     *   box_next_percent       how much of box_percent the next purchase takes
     *                          (min(box_percent, cap_percent)).
     *   whole_next             { percent, label_fa, kind } — the whole credit
     *                          the next purchase takes, or null.
     *   whole_waiting[]        { percent, label_fa, kind } — whole-only credits
     *                          (platinum levels) not taken next time; each
     *                          waits for a later purchase, never split.
     *   items[] also carry:
     *     total_percent        the credit's value now (catalog / stored row);
     *     remaining_percent    what is left of it;
     *     spent_percent        what purchases have taken from it;
     *     partly_spent         true when something is taken AND something left;
     *     mode                 'whole' when the next purchase would take it
     *                          whole (or it can only ever be taken whole),
     *                          'box' otherwise.
     *
     * Per badge level (badges[].levels[]), beside discount_percent /
     * discount_state ('ready' | 'spent' | 'future'; a partly spent level reads
     * 'ready'): discount_remaining_percent, discount_spent_percent,
     * discount_partly_spent.
     */
    const pillarPct = (facts.metrics.pillar_seat ?? 0) > 0 ? PILLAR_DISCOUNT_PERCENT : 0;
    const discount = ledger === null ? null : (() => {
      const ready = ledger.filter((c) => c.percent > 0);
      const plan = planPurchase(ready);
      const box = describePlan(plan);
      const wholePct = plan.whole?.percent ?? 0;
      return {
        ready_percent: creditPercent(ready),
        spent_percent: ledger.reduce((s, c) => s + c.spent_percent, 0),
        cap_percent: CREDIT_CAP_PERCENT,
        first_purchase_percent: wholePct,
        pillar_percent: pillarPct,
        next_purchase_percent: pillarPct + wholePct + box.box_next_percent,
        ...box,
        // The itemized position: every credit this account holds, named. The
        // reason «صندوقچهٔ تخفیف» is a position and not a teaser.
        items: ledger
          .filter((c) => c.percent > 0 || c.spent_percent > 0)
          .map((c) => {
            const isReady = c.percent > 0;
            return {
              label_fa: c.label_fa,
              percent: isReady ? c.percent : c.spent_percent,
              kind: c.kind,
              state: (isReady ? 'ready' : 'spent') as 'ready' | 'spent',
              total_percent: c.total_percent,
              remaining_percent: c.percent,
              spent_percent: c.spent_percent,
              partly_spent: isReady && c.spent_percent > 0,
              mode: (c.outside_cap || c.whole_only ? 'whole' : 'box') as 'whole' | 'box',
            };
          })
          .sort((a, b) => (a.state === b.state ? 0 : a.state === 'ready' ? -1 : 1)
            || b.percent - a.percent || a.label_fa.localeCompare(b.label_fa, 'fa')),
      };
    })();

    return reply.send({
      summary: {
        earned: earned.length,
        total: badges.length,
        bronze: countMetal('bronze'),
        silver: countMetal('silver'),
        gold: countMetal('gold'),
        // Present ONLY when the reader holds one. A constant `platinum: 0`
        // told every account that a fourth level exists, which is the one
        // thing the hidden-until-gold rule promises not to say.
        ...(countMetal('platinum') > 0 ? { platinum: countMetal('platinum') } : {}),
      },
      discount,
      medals,
      badges,
    });
  });

  /**
   * GET /achievements/pending — the celebration queue: badges announced but not
   * yet acknowledged, oldest first.
   *
   * Separate from the wall because it answers a different question. The wall is
   * "what is true"; this is "what have we not told you yet", and only the second
   * one can be spent. The client shows these as one card (with paging when
   * several arrived together — three overlays in a row is a punishment, not a
   * reward) and then calls POST /achievements/seen.
   */
  app.get('/achievements/pending', async (request, reply) => {
    const items = await pendingAnnouncements(request.user!.id);
    return reply.send({ items });
  });

  // POST /achievements/seen — acknowledge the celebration. Mirrors
  // POST /league/outcome/seen and POST /premium/grant/seen exactly.
  app.post('/achievements/seen', async (request, reply) => {
    await markAnnouncementsSeen(request.user!.id);
    return reply.send({ ok: true });
  });
}
