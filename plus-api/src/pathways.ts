import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { config } from './config.js';
import { getContentInfo } from './content-index.js';

/**
 * Server view of `plus/pathways.json` (spec section 5): curated, cross-pillar
 * learning journeys, versioned in the repo and NOT stored in the DB. Only
 * enrollment + a progress cache live in `user_pathways`. Loaded and cached the
 * same way content-index.ts caches the taxonomy index (reload on file change).
 */

export interface PathwayStep {
  content_id: string;
  milestone: boolean;
}

export interface Pathway {
  id: string;
  /** Absent = a full pathway (v1 default). 'bundle' = a short, curated starter subset. */
  kind?: 'bundle';
  /** A symbol id from the shared sprite (assets/icons/icons.svg, e.g.
   * 'icon-ceramic'), rendered via plus/js/util.js's icon(). Bundles have had
   * one since they shipped; every FULL pathway got one on 2026-09-12, because
   * the profile's «گواهی‌نامه‌ها» wall draws a disc per pathway and needed a
   * face for each — see plus/js/certificates.js. */
  glyph?: string;
  /**
   * 'pending' = the pathway is built on a series that is still being
   * published, so a certificate for it would attest to finishing something
   * that has no end yet (founder, 2026-09-13: «سوادِ هوش مصنوعی» stands on
   * the Promptologist series, which is ongoing). Absent = a certificate can
   * be earned. Everything downstream — the wall, the exam, the intent
   * question, the standings sweep, hand issue — reads isCertifiable(), so
   * removing the flag when the last part lands is the whole release.
   */
  certificate?: 'pending';
  title_fa: string;
  /** Optional, founder-approved title for the English certificate only. */
  title_en?: string;
  /** The label a tile uses when the full title will not fit — the profile's
   * certificate wall, where a 56px disc sits under it. Every one is a slice
   * of `title_fa`'s own words, never a re-wording (added 2026-09-12). Absent
   * on bundles, which have no wall; callers fall back to `title_fa`. */
  short_fa?: string;
  description_fa: string;
  /** false = open to a FREE account too: the pathway, its progress, and its
   * exam and certificate once those are released (founder, 1405/07/03 —
   * «ارزیابی شواهد و استدلال بالینی» is the first). Anything else, including
   * an absent key, is premium; read it only through isOpenPathway(). */
  premium: boolean;
  /** The discount this pathway's certificate mints, in percent (absent =
   * config.certificate.discountPercent, ٪۱۰), for an earned and a hand-issued
   * certificate alike. Up to the box's per-purchase cap it is an ordinary box
   * credit. A value ABOVE the cap is a FIRST-PURCHASE discount (founder,
   * 1405/07/03): taken whole and outside the cap on the holder's first paid
   * purchase unless another whole credit takes that purchase; otherwise it
   * falls into the box and is spent through the cap, in part if need be. See
   * services/discount-credits.ts FIRST_PURCHASE_KIND. */
  certificate_discount_percent?: number;
  /** Bundle-only: another bundle's id to point to as "do this first" (referral, not a lock). */
  prereq_bundle?: string;
  /** Bundle-only: the full pathway id its closing card invites the reader into. */
  continues_pathway?: string;
  steps: PathwayStep[];
  reserved: Record<string, unknown>;
}

let cached: Pathway[] | null = null;
let cachedMtimeMs = 0;
/** Set by content-refresh.ts once a published copy has been fetched and validated. */
let remote: Pathway[] | null = null;

function defaultPath(): string {
  const here = dirname(fileURLToPath(import.meta.url)); // plus-api/src (or dist)
  return resolve(here, '..', '..', 'plus', 'pathways.json');
}

/**
 * Adopt a freshly published pathways file (see applyRemoteIndex for the why).
 *
 * An empty array is refused for the same reason an empty index is: it passes
 * every structural check while wiping every pathway page, and editing a pathway
 * never produces one. Genuinely shipping zero pathways is a deploy-time
 * decision, so it stays a deploy-time action.
 *
 * @returns true if the payload was adopted.
 */
export function applyRemotePathways(raw: unknown): boolean {
  if (!Array.isArray(raw) || raw.length === 0) return false;
  const ok = raw.every((p) => p && typeof p === 'object'
    && typeof (p as Pathway).id === 'string'
    && Array.isArray((p as Pathway).steps));
  if (!ok) return false;
  remote = raw as Pathway[];
  return true;
}

/** Which copy is being served — for the boot/refresh log and for tests. */
export function pathwaysSource(): string {
  return remote ? `published (${remote.length} pathway(s))` : 'image/disk';
}

/** Test-only: forget the fetched copy so a case can start from the baked file. */
export function resetRemotePathways(): void {
  remote = null;
}

export function getPathways(): Pathway[] {
  if (remote) return remote;
  const path = config.pathwaysPath || defaultPath();
  try {
    const mtime = statSync(path).mtimeMs;
    if (cached && mtime === cachedMtimeMs) return cached;
    cached = JSON.parse(readFileSync(path, 'utf8')) as Pathway[];
    cachedMtimeMs = mtime;
  } catch (err) {
    if (cached) return cached; // keep the last good copy on a transient read error
    // eslint-disable-next-line no-console
    console.warn(`[pathways] could not load ${path}; pathway routes will be empty`);
    cached = [];
  }
  return cached;
}

/**
 * The smallest pathway a certificate may stand on (founder, 1405/07/02). A
 * certificate hung beside «پروتز ثابت» (115 steps) must not attest to an
 * hour of reading: «سواد نقد شواهد» is nine metanotes, ~2700 words — one
 * long article — and every other full pathway starts at 19. Measured in
 * STEPS because that is what the file carries and what the founder reasons
 * in; it is a floor on whether a pathway certifies at all, never a number
 * printed anywhere a reader sees (the certificate carries none). A pathway
 * that grows past it through publish step 5.6 becomes certifiable on its own;
 * one that shrinks below it closes to new attempts, while a certificate
 * already issued stays `passed` — it is the record.
 */
export const MIN_CERTIFICATE_STEPS = 15;

/** A full pathway whose certificate is open to be earned (see `certificate`
 * and MIN_CERTIFICATE_STEPS). */
export function isCertifiable(p: Pathway | null | undefined): p is Pathway {
  return Boolean(p)
    && p!.kind !== 'bundle'
    && p!.certificate !== 'pending'
    && (p!.steps?.length ?? 0) >= MIN_CERTIFICATE_STEPS;
}

/**
 * A pathway a free account may open (`premium: false` in pathways.json).
 *
 * The switch is per PATHWAY and lives in the data, never in a route: the
 * founder opens one pathway to everybody so a reader who has never paid can
 * see what a pathway is, follow one to the end, and learn what a DentCast
 * certificate means (founder, 1405/07/03). Strictly `=== false`, so a
 * pathway added without the key stays premium — the safe default.
 */
export function isOpenPathway(p: Pathway | null | undefined): boolean {
  return Boolean(p) && p!.premium === false;
}

/** May an account on `tier` open this pathway (page, enrolment, exam)? */
export function mayOpenPathway(tier: string | null | undefined, p: Pathway | null | undefined): boolean {
  return tier === 'premium' || isOpenPathway(p);
}

export function getPathwayById(id: string): Pathway | null {
  return getPathways().find((p) => p.id === id) || null;
}

export interface ResolvedStep {
  content_id: string;
  milestone: boolean;
  title: string;
  url: string;
  type: string;
  completed: boolean;
}

/** Steps resolved to display metadata (via the content-index) + per-user completion. */
export function resolveSteps(pathway: Pathway, consumed: Set<string>): ResolvedStep[] {
  return pathway.steps.map((s) => {
    const info = getContentInfo(s.content_id);
    return {
      content_id: s.content_id,
      milestone: s.milestone,
      title: info?.title ?? s.content_id,
      url: info?.url ?? `/${s.content_id}.html`,
      type: info?.type ?? s.content_id.split('/')[0],
      completed: consumed.has(s.content_id),
    };
  });
}

export interface PathwayProgress {
  // Index of the first not-yet-completed step (0..total): the "resume here"
  // cursor. v1 pathways are strictly linear, so this stops at the first gap
  // even if a later step was completed out of order.
  current_step: number;
  completed_steps: number; // total steps completed, anywhere in the list
  total_steps: number;
  is_complete: boolean;
}

/** Derives progress from the user's own consumption — never advanced by a client call. */
export function computeProgress(pathway: Pathway, consumed: Set<string>): PathwayProgress {
  const total = pathway.steps.length;
  let current = 0;
  while (current < total && consumed.has(pathway.steps[current].content_id)) current += 1;
  const completedSteps = pathway.steps.reduce((n, s) => n + (consumed.has(s.content_id) ? 1 : 0), 0);
  return {
    current_step: current,
    completed_steps: completedSteps,
    total_steps: total,
    is_complete: total > 0 && completedSteps === total,
  };
}
