import { config } from '../config.js';
import { pool, one, query, withTransaction, type Queryable } from '../db.js';
import { getPathwayById, getPathways, computeProgress, isCertifiable, mayOpenPathway, type Pathway } from '../pathways.js';
import { getContentInfo } from '../content-index.js';
import { repoQuestionsFor, repoQuestionCounts } from '../exam-questions.js';
import { randomUUID } from 'node:crypto';
import { getConsumedContentIds } from './consumption.js';
import { mintReference } from './reference.js';
import { issueCertificate, discountSentence, type Certificate } from './certificates.js';
import { CREDIT_CAP_PERCENT } from './discount-credits.js';
import { sendCapped } from './notify-policy.js';
import {
  runPathwayAlerts, notifyCertificateWish, pathwayStandings, type CertificateIntent,
} from './pathway-standings.js';
import { ai } from '../providers/registry.js';
import type { KeyPoint, PointState } from '../providers/ai/types.js';
import { parseQuestionText, looksLikeJson } from './exam-text.js';
import { assertHolderName, isRealHolderName } from './holder-name.js';

/**
 * آزمونِ مسیر — the exam in front of the pathway certificate, end to end.
 *
 * The decisions (founder, 2026-09-12): the founder takes a pathway's reading
 * list to NotebookLM, keeps whatever questions came back that he liked, in
 * whatever count and whatever mix of multiple-choice and free text; a reader
 * who finished the pathway (or was let in early) answers them; every free
 * answer is graded per key point by the same model the چالش uses; every
 * threshold is 70%; two attempts, a week apart; and the founder's own rulings
 * are kept so the grader gets better on the same questions over time.
 *
 * Four rules the code depends on.
 *
 * **The FORM belongs to the pathway, the ATTEMPT belongs to the reader.** One
 * `pathway_exam_forms` row per pathway holds the pool; an attempt copies the
 * questions it drew — answers and key points included — into its own row at
 * start, so a founder editing the pool mid-attempt cannot change what a
 * reader is being graded against, and a reload tomorrow shows the SAME
 * questions. `pathway_exams` (migration 0059) is now only the assignment:
 * who was let in before finishing.
 *
 * **Eligibility is derived, and comes two ways.** A reader may sit the exam
 * when a form exists AND (they were assigned OR `computeProgress` says the
 * pathway is complete). Progress goes backwards whenever publish step 5.6
 * files new content into a pathway — which is exactly why the assignment
 * exists, and why an attempt already OPEN is never re-checked against it.
 *
 * **The model never has the last word until it has earned it.** "Auto-pass
 * only at 100% confidence" has no number behind it (the provider is never
 * asked for one — handoff RULE 4), so confidence is built two ways: every
 * free answer is graded TWICE and the two verdicts must agree exactly, and
 * even then a form settles on its own only after `supervised_until` founder
 * rulings exist for it. Before that, every attempt with a free question is
 * queued with the model's verdict PRE-FILLED for the founder — one tap to
 * accept, and the ruling becomes a worked example (`pathway_exam_examples`,
 * keyed by question id) the next grading of that question is shown.
 * Multiple-choice is arithmetic and settles immediately; a mixed attempt
 * waits for its free half.
 *
 * **Passing and the certificate are one act.** An attempt is marked `passed`
 * and `issueCertificate` runs in the same transaction, so there is no state
 * in which a reader passed and holds no certificate, or the reverse.
 */

/* ------------------------------------------------------------ questions -- */

export interface McqQuestion {
  id: string;
  kind: 'mcq';
  prompt_fa: string;
  options: string[];
  /** Index into `options`. Never sent to the reader. */
  correct: number;
}

export interface FreeQuestion {
  id: string;
  kind: 'free';
  prompt_fa: string;
  /** The rubric. Never sent to the reader. */
  key_points: KeyPoint[];
}

export type ExamQuestion = McqQuestion | FreeQuestion;

/** What the reader sees: the question, never the key. */
export type PublicQuestion =
  | { id: string; kind: 'mcq'; prompt_fa: string; options: string[] }
  | { id: string; kind: 'free'; prompt_fa: string; point_count: number };

export function publicQuestion(q: ExamQuestion): PublicQuestion {
  if (q.kind === 'mcq') return { id: q.id, kind: 'mcq', prompt_fa: q.prompt_fa, options: q.options };
  return { id: q.id, kind: 'free', prompt_fa: q.prompt_fa, point_count: q.key_points.length };
}

const MAX_OPTIONS = 6;
const MAX_KEY_POINTS = 6;
const MCQ_KINDS = new Set(['mcq', 'multiple_choice', 'multiple-choice', 'choice', 'test', 'تستی', 'چندگزینه‌ای', 'چند گزینه‌ای']);
const FREE_KINDS = new Set(['free', 'open', 'essay', 'text', 'short_answer', 'تشریحی', 'باز']);
const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];
const FA_LETTERS = ['الف', 'ب', 'ج', 'د', 'ه', 'و'];

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '');
const firstStr = (o: Record<string, unknown>, keys: string[]): string => {
  for (const k of keys) { const s = str(o[k]); if (s) return s; }
  return '';
};

export type NormalizeResult = { ok: true; questions: ExamQuestion[] } | { ok: false; error: string };

/**
 * Turn the founder's paste into the stored shape — LENIENTLY, because the
 * paste is whatever NotebookLM produced and the founder must not have to
 * hand-edit forty questions into our exact keys. Accepts a bare array or
 * `{questions: [...]}`; `prompt_fa|prompt|question|q|text` for the prompt;
 * `kind|type` or an inference from the fields present; `options|choices`
 * (strings, or `{text|label}` objects); `correct|answer|correct_index` as a
 * 0-based index, a letter (`b`, `ب`), or the option's own text; and
 * `key_points|points|rubric` as strings or `{id,text}` objects. Ids are
 * minted (`q3`, `q3-k2`) when absent. Every failure names the question.
 */
export function normalizeQuestions(raw: unknown): NormalizeResult {
  const list = Array.isArray(raw)
    ? raw
    : (raw && typeof raw === 'object' && Array.isArray((raw as { questions?: unknown }).questions))
      ? (raw as { questions: unknown[] }).questions
      : null;
  if (!list) return { ok: false, error: 'سؤال‌ها باید یک آرایهٔ JSON باشند (یا {"questions": [...]}).' };
  if (!list.length) return { ok: false, error: 'دست‌کم یک سؤال لازم است.' };

  const out: ExamQuestion[] = [];
  const ids = new Set<string>();
  for (let i = 0; i < list.length; i += 1) {
    const n = i + 1;
    const o = list[i];
    if (!o || typeof o !== 'object' || Array.isArray(o)) return { ok: false, error: `سؤال ${n}: یک شیء نیست.` };
    const r = o as Record<string, unknown>;
    const prompt = firstStr(r, ['prompt_fa', 'prompt', 'question', 'q', 'text', 'stem']);
    if (!prompt) return { ok: false, error: `سؤال ${n}: متن سؤال (prompt/question) ندارد.` };

    let id = firstStr(r, ['id']) || `q${n}`;
    if (ids.has(id)) id = `${id}-${n}`;
    if (ids.has(id)) return { ok: false, error: `سؤال ${n}: شناسهٔ تکراری «${id}».` };
    ids.add(id);

    const rawOptions = (r.options ?? r.choices) as unknown;
    const rawPoints = (r.key_points ?? r.points ?? r.rubric) as unknown;
    const kindWord = firstStr(r, ['kind', 'type']).toLowerCase();
    let kind: 'mcq' | 'free' | null = MCQ_KINDS.has(kindWord) ? 'mcq' : FREE_KINDS.has(kindWord) ? 'free' : null;
    if (!kind) kind = Array.isArray(rawOptions) && rawOptions.length ? 'mcq' : Array.isArray(rawPoints) ? 'free' : null;
    if (!kind) return { ok: false, error: `سؤال ${n}: نه گزینه دارد (تستی) نه نکتهٔ کلیدی (تشریحی).` };

    if (kind === 'mcq') {
      if (!Array.isArray(rawOptions)) return { ok: false, error: `سؤال ${n}: تستی است اما options ندارد.` };
      const options = rawOptions.map((v) => (v && typeof v === 'object'
        ? firstStr(v as Record<string, unknown>, ['text', 'label', 'option'])
        : str(v)));
      if (options.length < 2 || options.length > MAX_OPTIONS || options.some((s) => !s)) {
        return { ok: false, error: `سؤال ${n}: بین ۲ تا ${MAX_OPTIONS} گزینهٔ غیرخالی لازم است.` };
      }
      const correct = resolveCorrect(r.correct ?? r.answer ?? r.correct_index ?? r.correct_option ?? r.key, options);
      if (correct === null) return { ok: false, error: `سؤال ${n}: گزینهٔ درست (correct) مشخص نیست — اندیس صفرمبنا، حرف (b/ب) یا متن خودِ گزینه.` };
      out.push({ id, kind: 'mcq', prompt_fa: prompt, options, correct });
      continue;
    }

    if (!Array.isArray(rawPoints)) return { ok: false, error: `سؤال ${n}: تشریحی است اما key_points ندارد.` };
    const points: KeyPoint[] = [];
    const pids = new Set<string>();
    for (let k = 0; k < rawPoints.length; k += 1) {
      const p = rawPoints[k];
      const text = p && typeof p === 'object' ? firstStr(p as Record<string, unknown>, ['text', 'point', 'label']) : str(p);
      if (!text) return { ok: false, error: `سؤال ${n}: نکتهٔ کلیدی ${k + 1} خالی است.` };
      let pid = (p && typeof p === 'object' ? firstStr(p as Record<string, unknown>, ['id']) : '') || `${id}-k${k + 1}`;
      if (pids.has(pid)) pid = `${pid}-${k + 1}`;
      pids.add(pid);
      points.push({ id: pid, text });
    }
    if (!points.length || points.length > MAX_KEY_POINTS) {
      return { ok: false, error: `سؤال ${n}: بین ۱ تا ${MAX_KEY_POINTS} نکتهٔ کلیدی لازم است.` };
    }
    out.push({ id, kind: 'free', prompt_fa: prompt, key_points: points });
  }
  return { ok: true, questions: out };
}

/**
 * The ONE door every paste goes through, prose or JSON.
 *
 * NotebookLM answers in prose, so the founder's paste is usually text (see
 * services/exam-text.ts); a JSON array still works, because an earlier form
 * may be re-pasted and because another agent may produce one. Both end in
 * `normalizeQuestions`, so there is exactly one validator and one set of
 * error messages.
 */
export function parseQuestions(input: unknown): NormalizeResult {
  if (typeof input === 'string') {
    const raw = input.trim();
    if (!raw) return { ok: false, error: 'دست‌کم یک سؤال لازم است.' };
    if (looksLikeJson(raw)) {
      try { return normalizeQuestions(JSON.parse(raw)); } catch (err) {
        return { ok: false, error: `JSON معتبر نیست: ${(err as Error).message}` };
      }
    }
    const text = parseQuestionText(raw);
    // Straight into the same validator every paste goes through, so the
    // option/key-point limits and the id rules are stated exactly once.
    return text.ok ? normalizeQuestions(text.questions) : text;
  }
  return normalizeQuestions(input);
}

function resolveCorrect(v: unknown, options: string[]): number | null {
  if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < options.length) return v;
  const s = str(v);
  if (!s) return null;
  if (/^\d+$/.test(s)) { const n = Number(s); return n >= 0 && n < options.length ? n : null; }
  const low = s.toLowerCase().replace(/[.)\s]+$/g, '');
  const li = LETTERS.indexOf(low);
  if (li >= 0 && li < options.length) return li;
  const fi = FA_LETTERS.indexOf(low);
  if (fi >= 0 && fi < options.length) return fi;
  const ti = options.findIndex((o) => o === s);
  return ti >= 0 ? ti : null;
}

/* ---------------------------------------------------- article questions -- */

/**
 * Questions written for ONE ARTICLE, drawn by EVERY pathway that carries it
 * (founder, 2026-09-13). Keyed by content_id and never copied into a form:
 * an article sits in several pathways and a pathway that adopts it later
 * must draw the question too, so a pathway's pool is DERIVED — `poolFor()`
 * — as its own form questions plus the article questions of its steps.
 * The form row stays the switch that opens a pathway's exam; article
 * questions only ever enlarge a pool that exists.
 */
export interface ContentQuestionRow {
  id: string;
  content_id: string;
  question: ExamQuestion;
  created_at: Date;
}

const CQ_SELECT = 'select id, content_id, question, created_at from content_exam_questions';

/** A pasted URL or a bare id → the site's content_id (`insight/insight-63`). */
export function normalizeContentId(raw: string): string {
  let s = String(raw ?? '').trim();
  if (/^https?:\/\//i.test(s)) { try { s = new URL(s).pathname; } catch { /* keep as typed */ } }
  return s.replace(/^\/+/, '').replace(/\/+$/, '').replace(/\.html$/i, '');
}

/** Every full pathway with this article among its steps. */
export function pathwaysContaining(contentId: string): Pathway[] {
  return getPathways().filter((p) => p.kind !== 'bundle' && p.steps.some((st) => st.content_id === contentId));
}

export async function addContentQuestion(
  contentRaw: string, raw: unknown, client: Queryable = pool,
): Promise<{ row: ContentQuestionRow; pathways: Pathway[] }> {
  const contentId = normalizeContentId(contentRaw);
  if (!contentId || !getContentInfo(contentId)) throw new Error('unknown_content');
  const norm = normalizeQuestions([raw]);
  if (!norm.ok) throw new Error(`invalid_questions:${norm.error}`);
  // An id of its own class: never a form's `qN`, so a snapshot holding both
  // can never carry two questions under one key.
  const uuid = randomUUID();
  const id = `c-${uuid.slice(0, 8)}`;
  const q = norm.questions[0];
  const question: ExamQuestion = q.kind === 'mcq'
    ? { ...q, id }
    : { ...q, id, key_points: q.key_points.map((kp, i) => ({ id: `${id}-k${i + 1}`, text: kp.text })) };
  const row = await one<ContentQuestionRow>(
    `insert into content_exam_questions (id, content_id, question) values ($1, $2, $3::jsonb)
     returning id, content_id, question, created_at`,
    [uuid, contentId, JSON.stringify(question)], client,
  );
  return { row: row!, pathways: pathwaysContaining(contentId) };
}

export async function removeContentQuestion(id: string, client: Queryable = pool): Promise<boolean> {
  const r = await query('delete from content_exam_questions where id = $1', [id], client);
  return (r.rowCount ?? 0) > 0;
}

export async function listContentQuestions(contentRaw: string, client: Queryable = pool): Promise<ContentQuestionRow[]> {
  const r = await query<ContentQuestionRow>(`${CQ_SELECT} where content_id = $1 order by created_at, id`, [normalizeContentId(contentRaw)], client);
  return r.rows;
}

/**
 * The article questions a pathway draws from — every step's, from BOTH
 * article sources (founder, 1405/08/03 — «بانک سوال مسیر دوگانه»): the
 * founder's own rows in `content_exam_questions` (the panel's «برای یک
 * مقاله»), then the rows the publish workflow commits to
 * `plus/exam-questions.json` (src/exam-questions.ts), step by step in the
 * pathway's own order. Keyed by `content_id` on both sides and never copied
 * anywhere, so a pathway that adopts the article next month draws both.
 * Neither source can shadow the other: table ids are `c-…`, file ids `r-…`.
 */
export async function contentQuestionsFor(pathway: Pathway, client: Queryable = pool): Promise<ExamQuestion[]> {
  const ids = pathway.steps.map((st) => st.content_id);
  if (!ids.length) return [];
  const r = await query<{ question: ExamQuestion }>(
    'select question from content_exam_questions where content_id = any($1) order by created_at, id', [ids], client,
  );
  const fromTable = r.rows.map((row) => row.question);
  const fromRepo: ExamQuestion[] = [];
  for (const cid of ids) fromRepo.push(...repoQuestionsFor(cid));
  return [...fromTable, ...fromRepo];
}

/** How many article questions (both sources) a pathway's steps carry — the counters' cheap read. */
export async function contentQuestionCount(pathway: Pathway, client: Queryable = pool): Promise<number> {
  const ids = pathway.steps.map((st) => st.content_id);
  if (!ids.length) return 0;
  const r = await one<{ n: number }>(
    'select count(*)::int as n from content_exam_questions where content_id = any($1)', [ids], client,
  );
  const repo = repoQuestionCounts();
  return (r?.n ?? 0) + ids.reduce((m, cid) => m + (repo.get(cid) ?? 0), 0);
}

/**
 * AUTO-OPEN (founder, 1405/08/03: «هر مسیری که حداقل ۲۰ تا سوال داشت باز
 * بشه»). A pathway the founder never wrote a form for opens on its own the
 * moment its article questions — table plus repo file — reach
 * `config.exam.autoOpenMin`: a form row is created with the column defaults
 * (the founder's defaults, exactly as the panel's builder creates one) and
 * published in the same insert, so the nightly `announceOpenExams` sweep
 * tells the readers who are waiting for it.
 *
 * This replaces the «اعلام آمادگی» press only where there is NO form row.
 * That press existed because an exam used to go live with its first typed
 * question (migration 0067); a floor of twenty questions closes that same
 * failure without the press. Once a row exists, `published_at` is the only
 * switch, so a founder who closed an exam from the panel («one of these
 * questions is wrong») finds it still closed tomorrow — auto-open never
 * touches a row it did not create. The certificate floors (`isCertifiable`:
 * fifteen steps, no `pending` flag) stay in front of it, and `autoOpenMin`
 * at 0 turns it off.
 *
 * Idempotent and race-safe: `on conflict do nothing` on the pathway's unique
 * key, so two readers opening the catalog together create one row.
 */
export async function ensureAutoForm(pathway: Pathway, client: Queryable = pool): Promise<ExamForm | null> {
  const min = config.exam.autoOpenMin;
  if (min <= 0 || pathway.kind === 'bundle' || !isCertifiable(pathway)) return null;
  const existing = await getForm(pathway.id, client);
  if (existing) return existing;
  const n = await contentQuestionCount(pathway, client);
  if (n < min) return null;
  const row = await one<ExamForm>(
    `insert into pathway_exam_forms (pathway_id, questions, note, published_at)
     values ($1, '[]'::jsonb, $2, now())
     on conflict (pathway_id) do nothing
     returning ${FORM_COLS}`,
    [pathway.id, `بازشدهٔ خودکار: ${n} سؤالِ مقاله (کفِ ${min})`], client,
  );
  return row ?? getForm(pathway.id, client);
}

/** Every full pathway through `ensureAutoForm`; returns the ids opened in this call. */
export async function autoOpenExams(client: Queryable = pool): Promise<string[]> {
  const opened: string[] = [];
  if (config.exam.autoOpenMin <= 0) return opened;
  for (const p of getPathways()) {
    if (p.kind === 'bundle' || !isCertifiable(p)) continue;
    if (await getForm(p.id, client)) continue;
    const form = await ensureAutoForm(p, client);
    if (form) opened.push(p.id);
  }
  return opened;
}

/** The whole pool an attempt draws from: the form's own questions, then the articles'. */
export async function poolFor(pathway: Pathway, form: ExamForm, client: Queryable = pool): Promise<ExamQuestion[]> {
  return [...form.questions, ...await contentQuestionsFor(pathway, client)];
}

/* ----------------------------------------------------------------- form -- */

export interface ExamForm {
  id: string;
  pathway_id: string;
  questions: ExamQuestion[];
  /** Questions per attempt, drawn from the whole pool at random; 0 = all of it. */
  draw: number;
  pass_percent: number;
  max_attempts: number;
  retry_days: number;
  supervised_until: number;
  note: string | null;
  /**
   * When the founder opened this exam to readers; null while it is a DRAFT
   * (migration 0067). A draft's pool can grow for weeks and no reader can
   * start it — before this column existed, the exam went live with its FIRST
   * question and a half-written pool issued real certificates.
   */
  published_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

const FORM_COLS = `id, pathway_id, questions, draw, pass_percent, max_attempts,
                   retry_days, supervised_until, note, published_at, created_at, updated_at`;
const FORM_SELECT = `select ${FORM_COLS} from pathway_exam_forms`;

export interface FormInput {
  /** The founder's paste: plain text (the usual case) or a JSON array. */
  questions: unknown;
  /** Questions per attempt, from the whole pool, whatever their kinds. 0 = every question, every time. */
  draw?: number;
  passPercent?: number;
  maxAttempts?: number;
  retryDays?: number;
  supervisedUntil?: number;
  note?: string | null;
}

const intIn = (v: unknown, lo: number, hi: number, dflt: number): number =>
  (typeof v === 'number' && Number.isInteger(v) && v >= lo && v <= hi ? v : dflt);

/**
 * Create or REPLACE the pathway's form — questions and settings together.
 * Only the panel's «ویرایش» flow calls this: it loads the whole pool, the
 * founder edits it, and what comes back IS the pool. A new batch of questions
 * goes through `appendQuestions` instead. Errors are Persian, meant for the panel.
 */
export async function upsertForm(pathwayId: string, input: FormInput, client: Queryable = pool): Promise<{ form: ExamForm; created: boolean }> {
  const pathway = getPathwayById(pathwayId);
  if (!pathway || pathway.kind === 'bundle') throw new Error('unknown_pathway');
  // WRITING the bank stays open on a pathway that cannot certify yet (pending,
  // or under MIN_CERTIFICATE_STEPS): the founder prepares its questions while
  // the series is still being written (1405/07/03). Nothing reaches a reader —
  // publishForm, examState and every reader door still read isCertifiable().
  const norm = parseQuestions(input.questions);
  if (!norm.ok) throw new Error(`invalid_questions:${norm.error}`);
  const d = config.exam;
  const row = await one<ExamForm & { created: boolean }>(
    `insert into pathway_exam_forms
       (pathway_id, questions, draw, pass_percent, max_attempts, retry_days, supervised_until, note)
     values ($1, $2::jsonb, $3, $4, $5, $6, $7, $8)
     on conflict (pathway_id) do update
       set questions = excluded.questions, draw = excluded.draw,
           pass_percent = excluded.pass_percent, max_attempts = excluded.max_attempts,
           retry_days = excluded.retry_days, supervised_until = excluded.supervised_until,
           note = excluded.note, updated_at = now()
     returning id, pathway_id, questions, draw, pass_percent, max_attempts,
               retry_days, supervised_until, note, published_at, created_at, updated_at, (xmax = 0) as created`,
    [
      pathwayId, JSON.stringify(norm.questions),
      intIn(input.draw, 0, 200, d.draw),
      intIn(input.passPercent, 1, 100, d.passPercent), intIn(input.maxAttempts, 1, 10, d.maxAttempts),
      intIn(input.retryDays, 0, 365, d.retryDays), intIn(input.supervisedUntil, 0, 1000, d.supervisedUntil),
      input.note?.trim() || null,
    ],
    client,
  );
  const { created, ...form } = row!;
  return { form, created };
}

/**
 * The next free question id for a pool — `q7` when `q6` is the highest.
 *
 * Ids are LOAD-BEARING and an existing one is never re-minted: an attempt's
 * snapshot and every `pathway_exam_examples` row reference them, so a question
 * added today must not renumber a question somebody was graded on yesterday.
 */
export function nextQuestionId(existing: ExamQuestion[]): string {
  const taken = new Set(existing.map((q) => q.id));
  let n = existing.reduce((m, q) => {
    const hit = /^q(\d+)$/.exec(q.id);
    return hit ? Math.max(m, Number(hit[1])) : m;
  }, existing.length);
  let id = `q${n + 1}`;
  while (taken.has(id)) { n += 1; id = `q${n + 1}`; }
  return id;
}

/**
 * Append ONE question to a pathway's pool, creating the form if there is none.
 *
 * The panel's question builder writes here rather than through `upsertForm`,
 * for two reasons. `upsertForm` replaces the whole array, so two people (or
 * two tabs) building questions would silently overwrite each other; and it
 * re-reads every setting from its input, so an append through it would reset
 * a form's draw sizes and thresholds to the defaults. This touches
 * `questions` and nothing else, under `for update`.
 */
export async function addQuestion(
  pathwayId: string, raw: unknown,
): Promise<{ form: ExamForm; question: ExamQuestion; created: boolean }> {
  const pathway = getPathwayById(pathwayId);
  if (!pathway || pathway.kind === 'bundle') throw new Error('unknown_pathway');
  // WRITING the bank stays open on a pathway that cannot certify yet (pending,
  // or under MIN_CERTIFICATE_STEPS): the founder prepares its questions while
  // the series is still being written (1405/07/03). Nothing reaches a reader —
  // publishForm, examState and every reader door still read isCertifiable().

  return withTransaction(async (client) => {
    const form = await one<ExamForm>(`${FORM_SELECT} where pathway_id = $1 for update`, [pathwayId], client);
    const existing = form ? form.questions : [];
    const id = nextQuestionId(existing);

    // Validated through the same door as a paste, then stamped with an id the
    // pool does not already hold (and matching key-point ids under it).
    const norm = parseQuestions(Array.isArray(raw) ? raw : [raw]);
    if (!norm.ok) throw new Error(`invalid_questions:${norm.error}`);
    if (norm.questions.length !== 1) throw new Error('invalid_questions:هر بار یک سؤال.');
    const q = norm.questions[0];
    const question: ExamQuestion = q.kind === 'mcq'
      ? { ...q, id }
      : { ...q, id, key_points: q.key_points.map((kp, i) => ({ id: `${id}-k${i + 1}`, text: kp.text })) };

    const questions = [...existing, question];
    const row = form
      ? await one<ExamForm>(
        `update pathway_exam_forms set questions = $2::jsonb, updated_at = now()
          where pathway_id = $1 returning id, pathway_id, questions, draw, pass_percent,
                max_attempts, retry_days, supervised_until, note, published_at, created_at, updated_at`,
        [pathwayId, JSON.stringify(questions)], client,
      )
      // No form yet: the COLUMN defaults are the founder's defaults, so a
      // builder-created form is identical to a pasted one.
      : await one<ExamForm>(
        `insert into pathway_exam_forms (pathway_id, questions) values ($1, $2::jsonb)
         returning id, pathway_id, questions, draw, pass_percent,
                   max_attempts, retry_days, supervised_until, note, published_at, created_at, updated_at`,
        [pathwayId, JSON.stringify(questions)], client,
      );
    return { form: row!, question, created: !form };
  });
}

/** Two prompts are the same question when they read the same — whitespace aside, never a ZWNJ (Hard Rule 16). */
const samePrompt = (s: string): string => s.normalize('NFC').replace(/[ \t\r\n ]+/g, ' ').trim();

/**
 * Add a PASTED batch to a pathway's pool — the question BANK (founder,
 * 1405/07/02: «نباید جایگزین شه، باید اضافه شه، مثل یه بانک سؤال»).
 *
 * The paste box used to go through `upsertForm`, which replaces the whole
 * array: pasting the second batch of a pathway's questions silently deleted
 * the first. This is `addQuestion` for many at once, and inherits its rules:
 * `questions` is the only column it touches on an existing form (a batch must
 * not reset the draw or the thresholds), a form is created with the input's
 * settings only when there is none, and every question gets an id the pool
 * does not already hold — the ids in a paste are the PASTE's (a bare paste
 * mints `q1…` for every batch), so trusting them would collide batch two with
 * batch one. A question whose prompt the pool already carries is skipped and
 * counted, so pasting the same batch twice cannot double it.
 */
export async function appendQuestions(
  pathwayId: string, input: FormInput,
): Promise<{ form: ExamForm; created: boolean; added: ExamQuestion[]; skipped: number }> {
  const pathway = getPathwayById(pathwayId);
  if (!pathway || pathway.kind === 'bundle') throw new Error('unknown_pathway');
  // WRITING the bank stays open on a pathway that cannot certify yet (pending,
  // or under MIN_CERTIFICATE_STEPS): the founder prepares its questions while
  // the series is still being written (1405/07/03). Nothing reaches a reader —
  // publishForm, examState and every reader door still read isCertifiable().
  const norm = parseQuestions(input.questions);
  if (!norm.ok) throw new Error(`invalid_questions:${norm.error}`);

  return withTransaction(async (client) => {
    const form = await one<ExamForm>(`${FORM_SELECT} where pathway_id = $1 for update`, [pathwayId], client);
    const questions = form ? [...form.questions] : [];
    const seen = new Set(questions.map((q) => samePrompt(q.prompt_fa)));
    const added: ExamQuestion[] = [];
    let skipped = 0;
    for (const q of norm.questions) {
      const key = samePrompt(q.prompt_fa);
      if (seen.has(key)) { skipped += 1; continue; }
      seen.add(key);
      const id = nextQuestionId(questions);
      const stamped: ExamQuestion = q.kind === 'mcq'
        ? { ...q, id }
        : { ...q, id, key_points: q.key_points.map((kp, i) => ({ id: `${id}-k${i + 1}`, text: kp.text })) };
      questions.push(stamped);
      added.push(stamped);
    }

    const cols = `id, pathway_id, questions, draw, pass_percent, max_attempts,
                  retry_days, supervised_until, note, published_at, created_at, updated_at`;
    if (form) {
      const row = added.length
        ? await one<ExamForm>(
          `update pathway_exam_forms set questions = $2::jsonb, updated_at = now()
            where pathway_id = $1 returning ${cols}`,
          [pathwayId, JSON.stringify(questions)], client,
        )
        : form;
      return { form: row!, created: false, added, skipped };
    }
    const d = config.exam;
    const row = await one<ExamForm>(
      `insert into pathway_exam_forms
         (pathway_id, questions, draw, pass_percent, max_attempts, retry_days, supervised_until, note)
       values ($1, $2::jsonb, $3, $4, $5, $6, $7, $8)
       returning ${cols}`,
      [
        pathwayId, JSON.stringify(questions),
        intIn(input.draw, 0, 200, d.draw),
        intIn(input.passPercent, 1, 100, d.passPercent), intIn(input.maxAttempts, 1, 10, d.maxAttempts),
        intIn(input.retryDays, 0, 365, d.retryDays), intIn(input.supervisedUntil, 0, 1000, d.supervisedUntil),
        input.note?.trim() || null,
      ],
      client,
    );
    return { form: row!, created: true, added, skipped };
  });
}

/**
 * Drop one question from the pool. An attempt already open keeps it — the
 * snapshot is its own copy — and no other question is renumbered, so a
 * ruling and its worked examples keep pointing at the right question.
 */
export async function removeQuestion(
  pathwayId: string, questionId: string,
): Promise<{ removed: boolean; remaining: number; last?: true }> {
  return withTransaction(async (client) => {
    const form = await one<ExamForm>(`${FORM_SELECT} where pathway_id = $1 for update`, [pathwayId], client);
    if (!form) return { removed: false, remaining: 0 };
    const questions = form.questions.filter((q) => q.id !== questionId);
    if (questions.length === form.questions.length) return { removed: false, remaining: questions.length };
    // THE LAST QUESTION STAYS. An empty pool draws an empty sheet, and an
    // empty sheet has no part to fall short of its threshold — `tally([])`
    // passes, so the next reader to press «شروع» would be handed a
    // certificate for answering nothing. `upsertForm` has always required a
    // question; this is the same rule on the other door. Deleting the whole
    // form is the way to take an exam out of service.
    if (questions.length === 0) {
      const pathway = getPathwayById(pathwayId);
      const fromArticles = pathway ? (await contentQuestionsFor(pathway, client)).length : 0;
      if (fromArticles === 0) return { removed: false, remaining: 1, last: true };
    }
    await query(
      'update pathway_exam_forms set questions = $2::jsonb, updated_at = now() where pathway_id = $1',
      [pathwayId, JSON.stringify(questions)], client,
    );
    return { removed: true, remaining: questions.length };
  });
}

export async function getForm(pathwayId: string, client: Queryable = pool): Promise<ExamForm | null> {
  return one<ExamForm>(`${FORM_SELECT} where pathway_id = $1`, [pathwayId], client);
}

export async function deleteForm(pathwayId: string, client: Queryable = pool): Promise<boolean> {
  const r = await query('delete from pathway_exam_forms where pathway_id = $1', [pathwayId], client);
  return (r.rowCount ?? 0) > 0;
}

export interface FormSummary {
  id: string;
  pathway_id: string;
  title_fa: string;
  mcq_count: number;
  free_count: number;
  /** Article questions the pathway draws in on top of its own (content_exam_questions). */
  content_count: number;
  draw: number;
  pass_percent: number;
  max_attempts: number;
  retry_days: number;
  supervised_until: number;
  /** Founder rulings so far — the count the supervised gate compares against. */
  rulings: number;
  /** Attempts by status, for the panel's one-line health read. */
  attempts: { open: number; queued: number; passed: number; failed: number };
  /** Open to readers since — null while it is a draft (migration 0067). */
  published_at: Date | null;
  note: string | null;
  updated_at: Date;
}

/** Every form with its counts — the panel's list. */
export async function formRoster(client: Queryable = pool): Promise<FormSummary[]> {
  const r = await query<Omit<FormSummary, 'title_fa' | 'attempts' | 'content_count'> & {
    n_open: number; n_queued: number; n_passed: number; n_failed: number;
  }>(
    `select f.id, f.pathway_id, f.draw, f.pass_percent, f.max_attempts, f.retry_days,
            f.supervised_until, f.note, f.updated_at, f.published_at,
            (select count(*)::int from jsonb_array_elements(f.questions) q where q->>'kind' = 'mcq') as mcq_count,
            (select count(*)::int from jsonb_array_elements(f.questions) q where q->>'kind' = 'free') as free_count,
            (select count(*)::int from pathway_exam_attempts a where a.form_id = f.id and a.settled_by = 'founder') as rulings,
            (select count(*)::int from pathway_exam_attempts a where a.form_id = f.id and a.status = 'open') as n_open,
            (select count(*)::int from pathway_exam_attempts a where a.form_id = f.id and a.status = 'queued') as n_queued,
            (select count(*)::int from pathway_exam_attempts a where a.form_id = f.id and a.status = 'passed') as n_passed,
            (select count(*)::int from pathway_exam_attempts a where a.form_id = f.id and a.status = 'failed') as n_failed
       from pathway_exam_forms f
      order by f.updated_at desc`,
    [], client,
  );
  const out: FormSummary[] = [];
  for (const { n_open, n_queued, n_passed, n_failed, ...row } of r.rows) {
    const pathway = getPathwayById(row.pathway_id);
    out.push({
      ...row,
      title_fa: pathway?.title_fa ?? row.pathway_id,
      content_count: pathway ? (await contentQuestionsFor(pathway, client)).length : 0,
      attempts: { open: n_open, queued: n_queued, passed: n_passed, failed: n_failed },
    });
  }
  return out;
}

/* ------------------------------------------------------------- publish -- */

/**
 * ANNOUNCING AN EXAM — one door, two moments.
 *
 * A form is a draft until the founder presses «اعلام آمادگی», and that press
 * is the only thing on the site that can tell a reader an exam exists. It has
 * to answer two different questions at once, which is why it is one function
 * and not two:
 *
 *   — somebody who has already finished the pathway and asked for its
 *     certificate is told THE SAME MOMENT, because for them there is nothing
 *     left to wait for;
 *   — somebody still reading is told the night they reach the last step,
 *     by the sweep below, which runs on the standings this API already
 *     computes for the founder's own nightly alert.
 *
 * Before this existed the second group was told NOTHING, ever: finishing a
 * pathway is DERIVED from what the reader has read, so no row changes at the
 * moment they finish and nothing was watching. On a forty-six-step pathway
 * that is not an edge case, it is almost everybody.
 *
 * `exam_open_told` is a HIGH-WATER MARK, not a state — the same shape
 * `achievement-sync` and `pathway_milestone` use, and for the same reason.
 * Pathway progress goes BACKWARDS every time publish step 5.6 files new
 * content into a pathway, so «is this reader complete?» flips back and forth
 * through no act of theirs; a reader who has been told once is never told
 * again, including after an un-publish and a re-publish. The action is a
 * LITERAL in the SQL, never a bound parameter, or `activity-vocabulary`'s
 * scan cannot see it.
 */

export interface ExamOpenRun {
  /** Readers told in this run, with the pathway each was told about. */
  told: { user_id: string; pathway_id: string }[];
  /** Candidates who are not eligible yet — the sweep will find them later. */
  waiting: number;
}

type Candidate = {
  user_id: string; pathway_id: string; tier: string;
  assigned: boolean; enrolled: boolean;
  /** Found by the standings as having finished (decision of 1405/07/03). */
  finished?: boolean;
};

/**
 * Open a pathway's exam. Idempotent: a form already open keeps the date it
 * was opened, so «since when» on the panel never drifts.
 */
export async function publishForm(pathwayId: string): Promise<{ form: ExamForm; already: boolean }> {
  const pathway = getPathwayById(pathwayId);
  if (!pathway || pathway.kind === 'bundle') throw new Error('unknown_pathway');
  if (!isCertifiable(pathway)) throw new Error('pathway_pending');
  const form = await getForm(pathwayId);
  if (!form) throw new Error('no_form');
  // An empty pool passes every part of `tally()` vacuously, which would mint
  // a certificate for answering nothing — the one failure this feature must
  // never have. The same guard `startAttempt` keeps, one step earlier.
  if ((await poolFor(pathway, form)).length === 0) throw new Error('empty_pool');
  if (form.published_at) return { form, already: true };
  const row = await one<ExamForm>(
    `update pathway_exam_forms set published_at = now(), updated_at = now()
      where pathway_id = $1 and published_at is null
      returning id, pathway_id, questions, draw, pass_percent, max_attempts,
                retry_days, supervised_until, note, published_at, created_at, updated_at`,
    [pathwayId],
  );
  return row ? { form: row, already: false } : { form: (await getForm(pathwayId))!, already: true };
}

/**
 * Close it again — the founder's tool for «one of these questions is wrong».
 *
 * It stops NEW attempts and nothing else: an attempt already open keeps its
 * own snapshot of the questions and can still be submitted and graded, and
 * every certificate issued from it stands. Re-opening announces nobody: the
 * markers are already claimed, and a reader told twice about one exam is how
 * a channel gets muted.
 */
export async function unpublishForm(pathwayId: string): Promise<boolean> {
  const r = await query(
    `update pathway_exam_forms set published_at = null, updated_at = now()
      where pathway_id = $1 and published_at is not null`, [pathwayId],
  );
  return (r.rowCount ?? 0) > 0;
}

/**
 * Tell everyone who is waiting for an OPEN exam and has not been told.
 *
 * Called two ways and the code is identical: with a `pathwayId` the moment
 * the founder opens that exam, and with nothing from the nightly sweep. The
 * candidate is somebody who asked for the certificate or was let in by hand,
 * with no attempt and no live certificate on that pathway; the eligible
 * candidate is one who is also enrolled and has finished it (or was let in by
 * hand, which is what «let in early» means).
 *
 * A reader whose subscription has lapsed IS told, with one extra clause
 * (founder decision, 2026-09-20): sitting the exam is premium, so the message
 * must not promise a door that will not open — but somebody who read a whole
 * pathway and asked for its certificate has earned the news, and silence is
 * the one answer that helps nobody.
 *
 * Never throws: it sits on the founder's publish button and on a nightly
 * timer, and a notification problem must fail neither.
 */
export async function announceOpenExams(
  opts: { pathwayId?: string; now?: Date } = {},
): Promise<ExamOpenRun> {
  const out: ExamOpenRun = { told: [], waiting: 0 };
  try {
    // The nightly call (no pathwayId) is also where a pathway whose article
    // questions reached the floor since yesterday gets its row and its
    // readers get the news — the same run, so the two never drift.
    if (!opts.pathwayId) await autoOpenExams();
    const open = await query<{ pathway_id: string }>(
      `select pathway_id from pathway_exam_forms
        where published_at is not null
          and ($1::text is null or pathway_id = $1)`,
      [opts.pathwayId ?? null],
    );
    const ids = open.rows.map((r) => r.pathway_id).filter((id) => isCertifiable(getPathwayById(id)));
    if (!ids.length) return out;

    // Everybody with a claim on one of those exams, minus everybody who has
    // already acted on it or already heard about it.
    const cands = await query<Candidate>(
      `select w.user_id, w.pathway_id, p.tier,
              bool_or(w.assigned) as assigned, bool_or(w.enrolled) as enrolled
         from (
           select e.user_id, e.pathway_id, true as assigned, false as enrolled
             from pathway_exams e where e.pathway_id = any($1)
           union all
           select u.user_id, u.pathway_id, false, true
             from user_pathways u
            where u.pathway_id = any($1) and u.certificate_intent = 'wanted'
         ) w
         join profiles p on p.id = w.user_id
        where not exists (select 1 from pathway_exam_attempts a
                           where a.user_id = w.user_id and a.pathway_id = w.pathway_id)
          and not exists (select 1 from certificates c
                           where c.user_id = w.user_id and c.pathway_id = w.pathway_id and c.revoked_at is null)
          and not exists (select 1 from user_activity a
                           where a.user_id = w.user_id and a.action = 'exam_open_told'
                             and a.meta->>'pathway_id' = w.pathway_id)
        group by w.user_id, w.pathway_id, p.tier`,
      [ids],
    );
    // Progress for the ones who need it. One sweep, reused — the same one the
    // founder's nightly alert runs on.
    const standingsList = await pathwayStandings();
    const standings = new Map<string, number>();
    for (const st of standingsList) standings.set(`${st.user_id}:${st.pathway_id}`, st.remaining);

    // Everybody who FINISHED one of these pathways is a candidate too, asked
    // or not, on any plan (founder, 1405/07/03): the exam is theirs to sit,
    // and before this a reader who finished without pressing anything was
    // told nothing, ever. A «فعلاً نه» is respected; everyone already acted
    // on, certified or told is removed by the same three rules as above.
    const all: Candidate[] = [...cands.rows];
    const seen = new Set(all.map((c) => `${c.user_id}:${c.pathway_id}`));
    const finishers = standingsList.filter((st) => ids.includes(st.pathway_id) && st.remaining === 0
      && st.certificate_intent !== 'declined' && !seen.has(`${st.user_id}:${st.pathway_id}`));
    if (finishers.length) {
      const users = [...new Set(finishers.map((f) => f.user_id))];
      const done = await query<{ k: string }>(
        `select user_id || ':' || pathway_id as k from pathway_exam_attempts where user_id = any($1)
         union select user_id || ':' || pathway_id from certificates where user_id = any($1) and revoked_at is null
         union select user_id || ':' || (meta->>'pathway_id') from user_activity
          where user_id = any($1) and action = 'exam_open_told'`,
        [users],
      );
      const skip = new Set(done.rows.map((r) => r.k));
      for (const f of finishers) {
        if (skip.has(`${f.user_id}:${f.pathway_id}`)) continue;
        all.push({ user_id: f.user_id, pathway_id: f.pathway_id, tier: f.tier, assigned: false, enrolled: f.enrolled, finished: true });
      }
    }
    if (!all.length) return out;

    for (const c of all) {
      const ready = c.assigned || c.finished || (c.enrolled && standings.get(`${c.user_id}:${c.pathway_id}`) === 0);
      if (!ready) { out.waiting += 1; continue; }
      // Claim first: a failed notification must not queue the same reader up
      // for a second announcement tomorrow night.
      const claimed = await query(
        `insert into user_activity (user_id, action, meta)
         select $1, 'exam_open_told', $2::jsonb
          where not exists (
            select 1 from user_activity
             where user_id = $1 and action = 'exam_open_told'
               and meta->>'pathway_id' = $3)`,
        [c.user_id, JSON.stringify({ pathway_id: c.pathway_id }), c.pathway_id],
      );
      if (claimed.rowCount === 0) continue;
      // Everybody `ready` here may sit it, whatever their plan: a reader
      // without a subscription who finished the pathway, or was let in, is
      // through the door by readerAccess() (founder, 1405/07/03).
      await notifyExamOpen(c.user_id, c.pathway_id, opts.now);
      out.told.push({ user_id: c.user_id, pathway_id: c.pathway_id });
    }
    return out;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[exam-open] announce failed', err);
    return out;
  }
}

/* ------------------------------------------- the reader's own milestones -- */

// runReaderPathwayNotices' marker, `pathway_reader_told` — a high-water mark
// per (reader, pathway). Written as a LITERAL in the SQL below so
// activity-vocabulary.test.ts can see it (CLAUDE.md, the streak_sms_sent story).
const READER_RANK: Record<'near' | 'done', number> = { near: 1, done: 2 };

export interface ReaderNoticeRun {
  near: { user_id: string; pathway_id: string; remaining: number }[];
  done: { user_id: string; pathway_id: string }[];
  /** Crossings claimed without a message (already told, already sitting, or the exam's own notice covers it). */
  silent: number;
}

/**
 * The reader's OWN «almost there» and «done», for a reader who cannot open the
 * pathway page and so has no other way to know (founder, 1405/07/03). We do
 * not promise everybody a certificate; we promise that whoever read it all
 * can earn one — so the list of what is left stays the subscription's, and
 * these two notices say only HOW close, once each:
 *
 *   · within PATHWAY_READER_NEAR_REMAINING steps: how many are left, that
 *     subscribers see which, and that finishing opens the exam without one;
 *   · finished, while the exam is not open yet: that they finished, and that
 *     the day it opens they will hear (announceOpenExams tells them then —
 *     a finisher is its candidate). When the exam IS open, that notice is
 *     the one they get, so this crossing is claimed silently.
 *
 * Certifiable pathways only (the standings' own rule), and never a pathway
 * this reader may open — a subscriber, or the pathway open to everybody, has
 * the page. A HIGH-WATER mark like every other milestone here: progress goes
 * backwards on every publish that files into a pathway, and a reader must
 * not be told «three steps left» again because of it. Capped kind: a notice
 * we chose to send, not a reply they are owed — it always lands in اطلاعیه.
 *
 * Never throws: it runs on the nightly timer.
 */
export async function runReaderPathwayNotices(opts: { now?: Date } = {}): Promise<ReaderNoticeRun> {
  const out: ReaderNoticeRun = { near: [], done: [], silent: 0 };
  try {
    const nearN = config.pathwayAlert.readerNearRemaining;
    const rows = (await pathwayStandings()).filter((s) => {
      const p = getPathwayById(s.pathway_id);
      return p && !mayOpenPathway(s.tier, p) && s.remaining <= nearN;
    });
    if (!rows.length) return out;
    const users = [...new Set(rows.map((r) => r.user_id))];
    const [told, acted, openForms] = await Promise.all([
      query<{ k: string; level: 'near' | 'done' }>(
        `select user_id || ':' || (meta->>'pathway_id') as k, meta->>'level' as level
           from user_activity where user_id = any($1) and action = 'pathway_reader_told'`, [users],
      ),
      query<{ k: string }>(
        `select user_id || ':' || pathway_id as k from pathway_exam_attempts where user_id = any($1)
         union select user_id || ':' || pathway_id from certificates where user_id = any($1) and revoked_at is null
         union select user_id || ':' || (meta->>'pathway_id') from user_activity
          where user_id = any($1) and action = 'exam_open_told'`, [users],
      ),
      query<{ pathway_id: string }>('select pathway_id from pathway_exam_forms where published_at is not null'),
    ]);
    const high = new Map<string, number>();
    for (const t of told.rows) high.set(t.k, Math.max(high.get(t.k) ?? 0, READER_RANK[t.level] ?? 0));
    const busy = new Set(acted.rows.map((r) => r.k));
    const examOpen = new Set(openForms.rows.map((r) => r.pathway_id));

    for (const s of rows) {
      const key = `${s.user_id}:${s.pathway_id}`;
      const level: 'near' | 'done' = s.remaining === 0 ? 'done' : 'near';
      if ((high.get(key) ?? 0) >= READER_RANK[level]) continue;
      const claimed = await query(
        `insert into user_activity (user_id, action, meta)
         select $1, 'pathway_reader_told', $2::jsonb
          where not exists (select 1 from user_activity
                             where user_id = $1 and action = 'pathway_reader_told'
                               and meta->>'pathway_id' = $3 and meta->>'level' = $4)`,
        [s.user_id, JSON.stringify({ pathway_id: s.pathway_id, level }), s.pathway_id, level],
      );
      if (claimed.rowCount === 0) continue;
      // Somebody already sitting it, certified, or told the exam is open
      // needs neither message; and a finisher whose exam IS open hears it
      // from announceOpenExams, never twice.
      if (busy.has(key) || (level === 'done' && examOpen.has(s.pathway_id))) { out.silent += 1; continue; }
      const title = s.title_fa;
      if (level === 'near') {
        const left = s.remaining === 1 ? 'فقط یک قدم' : `فقط ${fa(s.remaining)} قدم`;
        await sendCapped(s.user_id, {
          title: 'نزدیک پایان یک مسیر هستی 🧭',
          body: `${left} تا پایان مسیر «${title}» مانده. مشترک‌ها می‌بینند کدام‌ها مانده‌اند؛ `
            + 'اگر همه را با حساب کاربری‌ات بخوانی، آزمون پایانی و گواهی‌نامه‌اش بدون اشتراک هم برایت باز است.',
          url: examUrl(s.pathway_id),
          tag: `pathway:${s.pathway_id}`,
        }, 'pathway_progress', opts.now);
        out.near.push({ user_id: s.user_id, pathway_id: s.pathway_id, remaining: s.remaining });
      } else {
        await sendCapped(s.user_id, {
          title: 'یک مسیر را کامل خواندی 🎉',
          body: `همهٔ مطالب مسیر «${title}» را خوانده‌ای. آزمون پایانی‌اش هنوز آماده نیست؛ `
            + 'همان روز که باز شد در «اطلاعیه» خبرت می‌کنیم — با قبولی، گواهی‌نامه به نام خودت صادر می‌شود.',
          url: '/plus/profile.html#certificates',
          tag: `pathway:${s.pathway_id}`,
        }, 'pathway_progress', opts.now);
        out.done.push({ user_id: s.user_id, pathway_id: s.pathway_id });
      }
    }
    return out;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[pathway-reader] notices failed', err);
    return out;
  }
}

/* ----------------------------------------------------------- assignment -- */

export interface ExamAssignment {
  id: string;
  user_id: string;
  pathway_id: string;
  note: string | null;
  created_at: Date;
}

const ASSIGN_SELECT = 'select id, user_id, pathway_id, note, created_at from pathway_exams';

/**
 * Let one reader in before the pathway is complete — the founder's call,
 * usually after the standings sweep said they are a few steps from the end.
 * Upsert on (reader, pathway); the id is stable.
 */
export async function assignExam(
  userId: string, pathwayId: string, input: { note?: string | null } = {}, client: Queryable = pool,
): Promise<{ assignment: ExamAssignment; created: boolean }> {
  const pathway = getPathwayById(pathwayId);
  if (!pathway || pathway.kind === 'bundle') throw new Error('unknown_pathway');
  if (!isCertifiable(pathway)) throw new Error('pathway_pending');
  // Letting somebody in IS putting them on the pathway: enrol them too, so
  // the assignment is never refused by the enrolment rule it was meant to
  // open. Idempotent; an existing enrolment is untouched.
  await query(
    `insert into user_pathways (user_id, pathway_id, current_step) values ($1, $2, 0)
     on conflict (user_id, pathway_id) do nothing`,
    [userId, pathwayId], client,
  );
  const row = await one<ExamAssignment & { created: boolean }>(
    `insert into pathway_exams (user_id, pathway_id, note) values ($1, $2, $3)
     on conflict (user_id, pathway_id) do update set note = excluded.note
     returning id, user_id, pathway_id, note, created_at, (xmax = 0) as created`,
    [userId, pathwayId, input.note?.trim() || null], client,
  );
  const { created, ...assignment } = row!;
  return { assignment, created };
}

export async function getAssignment(id: string, client: Queryable = pool): Promise<ExamAssignment | null> {
  return one<ExamAssignment>(`${ASSIGN_SELECT} where id = $1`, [id], client);
}

export async function listAssignments(userId: string, client: Queryable = pool): Promise<ExamAssignment[]> {
  return (await query<ExamAssignment>(`${ASSIGN_SELECT} where user_id = $1 order by created_at desc`, [userId], client)).rows;
}

export async function deleteAssignment(id: string, client: Queryable = pool): Promise<boolean> {
  const r = await query('delete from pathway_exams where id = $1', [id], client);
  return (r.rowCount ?? 0) > 0;
}

export async function assignmentRoster(limit = 100): Promise<Array<ExamAssignment & { display_name: string; exam_open: boolean }>> {
  const r = await query<ExamAssignment & { display_name: string; exam_open: boolean }>(
    // «Is there a form» is not the question a let-in reader's row asks — a
    // draft form shows them nothing either (migration 0067).
    `select e.id, e.user_id, e.pathway_id, e.note, e.created_at, p.display_name,
            exists (select 1 from pathway_exam_forms f
                     where f.pathway_id = e.pathway_id and f.published_at is not null) as exam_open
       from pathway_exams e join profiles p on p.id = e.user_id
      order by e.created_at desc limit $1`,
    [limit],
  );
  return r.rows;
}

/* -------------------------------------------------------------- attempts -- */

export type AttemptStatus = 'open' | 'queued' | 'passed' | 'failed' | 'void';

export type McqVerdict = { id: string; kind: 'mcq'; correct: boolean };
export type FreeVerdict = {
  id: string; kind: 'free';
  /** Per key point; absent while the grader could not decide. */
  points: { id: string; state: 'covered' | 'missing' }[] | null;
  unsure: boolean;
  by: 'ai' | 'founder' | null;
};
export type VerdictEntry = McqVerdict | FreeVerdict;

export interface ExamAttempt {
  id: string;
  form_id: string;
  user_id: string;
  pathway_id: string;
  attempt_no: number;
  holder_name: string | null;
  questions: ExamQuestion[];
  answers: Record<string, unknown> | null;
  verdict: VerdictEntry[] | null;
  status: AttemptStatus;
  settled_by: 'ai' | 'founder' | null;
  mcq_correct: number | null;
  mcq_total: number | null;
  free_covered: number | null;
  free_total: number | null;
  reference: string;
  created_at: Date;
  submitted_at: Date | null;
  settled_at: Date | null;
}

const ATTEMPT_COLS = `id, form_id, user_id, pathway_id, attempt_no, holder_name, questions, answers, verdict,
                      status, settled_by, mcq_correct, mcq_total, free_covered, free_total, reference,
                      created_at, submitted_at, settled_at`;
const ATTEMPT_SELECT = `select ${ATTEMPT_COLS} from pathway_exam_attempts`;

/** Statuses that spend one of the reader's attempts. */
const COUNTED: readonly AttemptStatus[] = ['queued', 'passed', 'failed'];

export async function getAttempt(id: string, client: Queryable = pool): Promise<ExamAttempt | null> {
  return one<ExamAttempt>(`${ATTEMPT_SELECT} where id = $1`, [id], client);
}

export async function listAttempts(userId: string, pathwayId: string, client: Queryable = pool): Promise<ExamAttempt[]> {
  return (await query<ExamAttempt>(
    `${ATTEMPT_SELECT} where user_id = $1 and pathway_id = $2 order by attempt_no`, [userId, pathwayId], client,
  )).rows;
}

/**
 * The draw. `n = 0` means the whole pool. A second attempt prefers questions
 * the reader has NOT seen: the unseen ones are shuffled first, and only once
 * they run out does the draw reach into the seen ones — so a pool of 20 with
 * a draw of 8 shows two disjoint sets, and a pool of 8 shows the same 8 in a
 * different order. Not seeded: the draw is stored on the attempt, so there is
 * nothing to reproduce.
 */
export function drawQuestions(pool_: ExamQuestion[], n: number, seen: Set<string>): ExamQuestion[] {
  const unseen = shuffle(pool_.filter((q) => !seen.has(q.id)));
  const rest = shuffle(pool_.filter((q) => seen.has(q.id)));
  const take = n > 0 ? Math.min(n, pool_.length) : pool_.length;
  return [...unseen, ...rest].slice(0, take);
}

function shuffle<T>(a: T[]): T[] {
  const out = a.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/* ---------------------------------------------------------------- state -- */

export type ExamStateKind =
  | 'pending'    // the pathway's series is unfinished; no certificate yet (pathways.json `certificate`)
  | 'no_form'    // nothing to sit yet
  | 'locked'     // form exists, reader neither finished nor assigned
  | 'ready'      // may start an attempt now
  | 'open'       // an attempt is drawn and unsubmitted
  | 'queued'     // submitted, waiting on the founder
  | 'wait'       // failed, retry allowed after `retry_at`
  | 'exhausted'  // failed, no attempts left
  | 'passed';

export interface ExamState {
  state: ExamStateKind;
  pathway_id: string;
  pathway_title_fa: string;
  /** Present whenever a form exists. */
  rules: {
    question_count: number; mcq_count: number; free_count: number;
    pass_percent: number; max_attempts: number; retry_days: number;
    min_answer_chars: number;
  } | null;
  attempts_used: number;
  is_complete: boolean;
  assigned: boolean;
  /** A `user_pathways` row — the reader pressed «شروع این مسیر». Required to sit. */
  enrolled: boolean;
  /** «گواهی‌نامه می‌خواهی؟» — null until asked and answered. */
  certificate_intent: CertificateIntent | null;
  retry_at: Date | null;
  /** The open attempt's questions, stripped. */
  open: { id: string; reference: string; holder_name: string | null; questions: PublicQuestion[]; started_at: Date } | null;
  /** Every settled or queued attempt, shaped for the reader. */
  history: AttemptResult[];
  certificate: { verify_code: string; verify_url: string } | null;
  /** What a pass mints (the pathway's own percent, else the default), and
   * whether it is a first-purchase one — so the exam page's contract states
   * the figure this pathway actually pays instead of a hard-coded ٪۱۰.
   * `cap_percent` is the discount box's per-purchase cap, so the page never
   * restates it as a literal. */
  discount: { percent: number; first_purchase: boolean; cap_percent: number };
  /** Whether THIS reader may open the pathway page — decided by the route,
   * which knows the plan; the page links back to it only when true. */
  pathway_open?: boolean;
}

export interface AttemptResult {
  id: string;
  attempt_no: number;
  reference: string;
  status: AttemptStatus;
  submitted_at: Date | null;
  settled_at: Date | null;
  mcq_correct: number | null;
  mcq_total: number | null;
  free_covered: number | null;
  free_total: number | null;
  mcq_percent: number | null;
  free_percent: number | null;
  passed: boolean | null;
  /** Per question, once settled: which MCQs were right, how many points each free answer covered. */
  per_question: Array<{ id: string; kind: 'mcq' | 'free'; correct?: boolean; covered?: number; total?: number }> | null;
}

const pct = (n: number | null, d: number | null): number | null =>
  (n === null || d === null || d === 0 ? null : Math.round((n / d) * 100));

export function attemptResult(a: ExamAttempt): AttemptResult {
  const settled = a.status === 'passed' || a.status === 'failed';
  return {
    id: a.id,
    attempt_no: a.attempt_no,
    reference: a.reference,
    status: a.status,
    submitted_at: a.submitted_at,
    settled_at: a.settled_at,
    mcq_correct: settled ? a.mcq_correct : null,
    mcq_total: settled ? a.mcq_total : null,
    free_covered: settled ? a.free_covered : null,
    free_total: settled ? a.free_total : null,
    mcq_percent: settled ? pct(a.mcq_correct, a.mcq_total) : null,
    free_percent: settled ? pct(a.free_covered, a.free_total) : null,
    passed: settled ? a.status === 'passed' : null,
    per_question: settled && a.verdict ? a.verdict.map((v) => (v.kind === 'mcq'
      ? { id: v.id, kind: 'mcq' as const, correct: v.correct }
      : {
        id: v.id, kind: 'free' as const,
        covered: v.points ? v.points.filter((p) => p.state === 'covered').length : 0,
        total: v.points ? v.points.length : 0,
      })) : null,
  };
}

function formRules(form: ExamForm, poolQs: ExamQuestion[]): ExamState['rules'] {
  // question_count is what an attempt will hold; mcq_count/free_count are
  // the POOL's composition — the draw is over the whole pool (the form's
  // own questions plus its articles'), so which kinds a given sheet carries
  // is not known until it is drawn. The reader copy uses them only to decide
  // whether «هر بخش جداگانه» and the model sentence apply at all.
  const mcq = poolQs.filter((q) => q.kind === 'mcq').length;
  const free = poolQs.filter((q) => q.kind === 'free').length;
  const total = poolQs.length;
  return {
    question_count: form.draw > 0 ? Math.min(form.draw, total) : total, mcq_count: mcq, free_count: free,
    pass_percent: form.pass_percent, max_attempts: form.max_attempts, retry_days: form.retry_days,
    min_answer_chars: config.exam.minAnswerChars,
  };
}

/** Where this reader stands with this pathway's exam. The one read the page needs. */
export async function examState(userId: string, pathwayId: string, now = new Date()): Promise<ExamState> {
  const pathway = getPathwayById(pathwayId);
  if (!pathway || pathway.kind === 'bundle') throw new Error('unknown_pathway');
  const base: ExamState = {
    state: 'no_form', pathway_id: pathwayId, pathway_title_fa: pathway.title_fa, rules: null,
    attempts_used: 0, is_complete: false, assigned: false, enrolled: false, certificate_intent: null,
    retry_at: null, open: null, history: [], certificate: null,
    discount: certificateDiscount(pathway),
  };

  const [form, consumed, assigned, enrolled, cert] = await Promise.all([
    getForm(pathwayId),
    getConsumedContentIds(userId),
    one<{ id: string }>('select id from pathway_exams where user_id = $1 and pathway_id = $2', [userId, pathwayId]),
    one<{ pathway_id: string; certificate_intent: CertificateIntent | null }>(
      'select pathway_id, certificate_intent from user_pathways where user_id = $1 and pathway_id = $2', [userId, pathwayId],
    ),
    one<Certificate>(
      'select id, verify_code from certificates where user_id = $1 and pathway_id = $2 and revoked_at is null',
      [userId, pathwayId],
    ),
  ]);
  base.is_complete = computeProgress(pathway, consumed).is_complete;
  const onPathway = countsAsEnrolled(Boolean(enrolled), base.is_complete);
  base.assigned = Boolean(assigned);
  base.enrolled = Boolean(enrolled);
  base.certificate_intent = enrolled?.certificate_intent ?? null;
  if (cert) base.certificate = { verify_code: cert.verify_code, verify_url: `/plus/certificate.html?c=${cert.verify_code}` };
  // A certificate already held is the end of the story whatever the form
  // says — including a form deleted after the pass, or one never written
  // because the founder issued by hand. A form with an EMPTY pool counts as
  // no form: there is nothing to sit, and saying `ready` would offer a sheet
  // with no questions on it.
  // An unfinished series: no exam and no certificate until its last part
  // lands, whatever form exists or does not — a certificate already held
  // (issued before the flag) still reads as passed, because it is the record.
  if (!isCertifiable(pathway)) { base.state = cert ? 'passed' : 'pending'; return base; }
  // No form row: the article questions may have reached the auto-open floor
  // since anybody last looked (a publish commits them, nothing else runs).
  const live = form ?? await ensureAutoForm(pathway);
  if (!live) { if (cert) base.state = 'passed'; return base; }
  const poolQs = await poolFor(pathway, live);
  if (poolQs.length === 0) { if (cert) base.state = 'passed'; return base; }

  base.rules = formRules(live, poolQs);
  const attempts = await listAttempts(userId, pathwayId);
  const counted = attempts.filter((a) => COUNTED.includes(a.status));
  base.attempts_used = counted.length;
  // The ordinal the reader sees counts only attempts that COUNT: a voided
  // one leaves no gap in «تلاش ۱، تلاش ۲».
  base.history = counted.map((a, i) => ({ ...attemptResult(a), attempt_no: i + 1 }));

  if (attempts.some((a) => a.status === 'passed') || cert) { base.state = 'passed'; return base; }
  const open = attempts.find((a) => a.status === 'open');
  if (open) {
    base.state = 'open';
    base.open = {
      id: open.id, reference: open.reference, holder_name: open.holder_name,
      questions: open.questions.map(publicQuestion), started_at: open.created_at,
    };
    return base;
  }
  if (attempts.some((a) => a.status === 'queued')) { base.state = 'queued'; return base; }
  // A DRAFT form is not an exam (migration 0067). The gate sits HERE, below
  // the three states above, and not at the top with `!form`: un-publishing
  // must stop new attempts without stranding an attempt already open — its
  // questions are its own snapshot and it is still gradable. For everybody
  // else a draft reads exactly like no form at all, rules included, because
  // that is what it is: nothing they can sit.
  if (!live.published_at) { base.state = 'no_form'; base.rules = null; return base; }
  // Enrolment is the deliberate act (founder, 2026-09-12): the exam is for
  // somebody who is ON the pathway, not somebody whose reading happens to
  // cover it. It costs one tap on the pathway page and progress is derived,
  // so nobody who finished loses anything by pressing it late.
  if (!onPathway || (!base.is_complete && !base.assigned)) { base.state = 'locked'; return base; }
  if (counted.length >= live.max_attempts) { base.state = 'exhausted'; return base; }
  const last = counted.reduce<Date | null>((m, a) => (a.submitted_at && (!m || a.submitted_at > m) ? a.submitted_at : m), null);
  if (last && live.retry_days > 0) {
    const retryAt = new Date(last.getTime() + live.retry_days * 86_400_000);
    if (retryAt > now) { base.state = 'wait'; base.retry_at = retryAt; return base; }
  }
  base.state = 'ready';
  return base;
}

/** The certificate discount a pathway mints — certificates.ts's own rule, restated for display only. */
function certificateDiscount(p: Pathway): { percent: number; first_purchase: boolean; cap_percent: number } {
  const percent = p.certificate_discount_percent ?? config.certificate.discountPercent;
  return { percent, first_purchase: percent > CREDIT_CAP_PERCENT, cap_percent: CREDIT_CAP_PERCENT };
}

/* ------------------------------------------- a reader without the plan -- */

/**
 * May an account that cannot OPEN this pathway (no subscription, and the
 * pathway is not one the file opens to everybody) still reach its exam?
 *
 * The founder's rule (1405/07/03): the pathway — its order, its tracking, the
 * page that says what is left — is what a subscription buys; the certificate
 * attests to having READ it and passed the exam, and a reader who did that
 * with their own account has earned the chance whatever their plan. «We
 * guarantee that whoever read it all can earn it — not that everybody will.»
 * So the door is:
 *
 *   · the pathway is finished by this account's own reading (derived, like
 *     every other progress figure — `computeProgress`), or
 *   · the founder let them in early (`pathway_exams`), or
 *   · they are already in the middle of it — an attempt of any status or a
 *     live certificate — so a pathway that GREW after they started (progress
 *     goes backwards on every publish that files into it) never strands an
 *     open attempt, a queued one, or the page that shows a pass.
 *
 * Reading logged out leaves no record, so it cannot count; that is a limit of
 * the data, not a rule, and the copy says «با حساب کاربری».
 */
export async function readerAccess(
  userId: string, pathway: Pathway,
): Promise<{ allowed: boolean; complete: boolean }> {
  const r = await one<{ yes: boolean }>(
    `select exists (select 1 from pathway_exam_attempts where user_id = $1 and pathway_id = $2)
         or exists (select 1 from certificates where user_id = $1 and pathway_id = $2 and revoked_at is null)
         or exists (select 1 from pathway_exams where user_id = $1 and pathway_id = $2) as yes`,
    [userId, pathway.id],
  );
  const complete = computeProgress(pathway, await getConsumedContentIds(userId)).is_complete;
  return { allowed: Boolean(r?.yes) || complete, complete };
}

/**
 * The exam's enrolment rule: «شروع این مسیر», OR having finished the pathway.
 *
 * It was «شروع» alone (founder, 2026-09-12 — the deliberate act). Since
 * 1405/07/03 finishing opens the exam to a reader without the plan, who has
 * no such button; keeping the old rule for subscribers alone would make the
 * paying reader the one with the stricter door, and would contradict the
 * «آزمون باز است» notice every finisher now gets. Decided here, where the
 * state is computed, and never written as a side effect of reading a page:
 * the exam page, the certificate wall and «شروع» must all say the same thing.
 */
function countsAsEnrolled(enrolled: boolean, complete: boolean): boolean {
  return enrolled || complete;
}

/* ---------------------------------------------------------------- start -- */

export type StartResult =
  | { ok: true; attempt: ExamAttempt; state: ExamState }
  | { ok: false; error: 'not_ready'; state: ExamState };

/**
 * Open an attempt: draw, snapshot, mint a reference. Refused unless the
 * state is `ready` — the page never has to guess, and a double tap on
 * «شروع» finds the attempt already open and gets it back rather than a
 * second draw. `holderName` is what the certificate will print; asked here,
 * before the questions, because a reader who has just passed should not be
 * stopped by a form.
 *
 * It is the reader's REAL first name and family name — the page asks in two
 * boxes and this throws on anything `services/holder-name.ts` would not print
 * on a document a stranger verifies (founder, 2026-09-20). Asking at the top
 * of the exam rather than at the end is what keeps that from ever becoming a
 * reader who passed and cannot be given the certificate they passed for.
 */
export async function startAttempt(userId: string, pathwayId: string, holderName: string): Promise<StartResult> {
  const name = assertHolderName(holderName);
  const state = await examState(userId, pathwayId);
  if (state.state !== 'ready') return { ok: false, error: 'not_ready', state };
  const form = (await getForm(pathwayId))!;

  const prior = await listAttempts(userId, pathwayId);
  const seen = new Set<string>();
  for (const a of prior) for (const q of a.questions) seen.add(q.id);
  // One draw over the whole pool, whatever the kinds — the founder keeps
  // adding questions and every attempt takes `draw` of them at random,
  // unseen ones first. The mix of a sheet is whatever the draw produced.
  const drawn = drawQuestions(await poolFor(getPathwayById(pathwayId)!, form), form.draw, seen);
  // Unique per (form, reader), NOT the reader-facing ordinal: a voided
  // attempt keeps its number so the unique index never collides, and
  // examState renumbers the counted ones for display.
  // Never open an empty sheet, whatever put the pool in that state — an
  // attempt with no questions passes itself (see removeQuestion).
  if (!drawn.length) return { ok: false, error: 'not_ready', state };
  const attemptNo = prior.reduce((m, a) => Math.max(m, a.attempt_no), 0) + 1;

  // Sitting the exam is the strongest «بله» there is; a reader who never
  // answered the question is answered by this, and never asked again.
  await query(
    `update user_pathways set certificate_intent = 'wanted', certificate_intent_at = now()
      where user_id = $1 and pathway_id = $2 and certificate_intent is null`,
    [userId, pathwayId],
  );
  const attempt = await withTransaction(async (client) => {
    // The unique index on (form, user, attempt_no) is the lock: two starts
    // racing each other cannot both insert attempt N, and an 'open' row that
    // already exists is simply handed back.
    const existing = await one<ExamAttempt>(
      `${ATTEMPT_SELECT} where user_id = $1 and pathway_id = $2 and status = 'open'`, [userId, pathwayId], client,
    );
    if (existing) return existing;
    for (let i = 0; i < 6; i += 1) {
      await client.query('savepoint mint');
      try {
        const row = await one<ExamAttempt>(
          `insert into pathway_exam_attempts (form_id, user_id, pathway_id, attempt_no, holder_name, questions, reference)
           values ($1, $2, $3, $4, $5, $6::jsonb, $7)
           on conflict (form_id, user_id, attempt_no) do nothing
           returning ${ATTEMPT_COLS}`,
          [form.id, userId, pathwayId, attemptNo, name, JSON.stringify(drawn), mintReference('E')],
          client,
        );
        await client.query('release savepoint mint');
        if (row) return row;
        // attempt_no taken by a racing request — it is the open one; hand it back
        const raced = await one<ExamAttempt>(
          `${ATTEMPT_SELECT} where user_id = $1 and pathway_id = $2 and status = 'open'`, [userId, pathwayId], client,
        );
        if (raced) return raced;
        throw new Error('start_raced');
      } catch (err) {
        await client.query('rollback to savepoint mint');
        if ((err as { code?: string }).code !== '23505') throw err;
      }
    }
    throw new Error('could_not_mint_reference');
  });
  return { ok: true, attempt, state: await examState(userId, pathwayId) };
}

/* --------------------------------------------------------------- submit -- */

export type SubmitResult =
  | { ok: true; attempt: ExamAttempt; state: ExamState }
  | { ok: false; error: 'no_open_attempt' | 'incomplete'; missing?: string[]; state?: ExamState };

/**
 * Submit the open attempt's answers and grade it.
 *
 * Two phases on purpose. The first is a short transaction: lock the open
 * row, validate that EVERY question has a usable answer (an unanswered
 * question is refused, not scored zero — a reader who skipped one by
 * accident must not spend an attempt on it), store the answers, flip to
 * `queued`. The second is the grading, which calls the model and can take
 * seconds; it runs outside any lock and settles with a conditional update,
 * so a founder ruling that lands first simply wins.
 */
export async function submitAttempt(
  userId: string, pathwayId: string, answers: Record<string, unknown>,
): Promise<SubmitResult> {
  const stored = await withTransaction(async (client): Promise<ExamAttempt | { missing: string[] } | null> => {
    const open = await one<ExamAttempt>(
      `${ATTEMPT_SELECT} where user_id = $1 and pathway_id = $2 and status = 'open' for update`,
      [userId, pathwayId], client,
    );
    if (!open) return null;
    const clean: Record<string, unknown> = {};
    const missing: string[] = [];
    for (const q of open.questions) {
      const v = answers?.[q.id];
      if (q.kind === 'mcq') {
        const n = typeof v === 'number' ? v : typeof v === 'string' && /^\d+$/.test(v) ? Number(v) : NaN;
        if (!Number.isInteger(n) || n < 0 || n >= q.options.length) { missing.push(q.id); continue; }
        clean[q.id] = n;
      } else {
        const s = typeof v === 'string' ? v.trim().slice(0, config.exam.maxAnswerChars) : '';
        if (s.length < config.exam.minAnswerChars) { missing.push(q.id); continue; }
        clean[q.id] = s;
      }
    }
    if (missing.length) return { missing };
    return (await one<ExamAttempt>(
      `update pathway_exam_attempts set answers = $2::jsonb, status = 'queued', submitted_at = now()
        where id = $1 returning ${ATTEMPT_COLS}`,
      [open.id, JSON.stringify(clean)], client,
    ))!;
  });
  if (!stored) return { ok: false, error: 'no_open_attempt', state: await examState(userId, pathwayId) };
  if ('missing' in stored) return { ok: false, error: 'incomplete', missing: stored.missing };

  const graded = await gradeAttempt(stored);
  return { ok: true, attempt: graded, state: await examState(userId, pathwayId) };
}

/* -------------------------------------------------------------- grading -- */

async function recentExamples(formId: string, questionId: string, limit: number) {
  const r = await query<{ answer_text: string; verdict: { id: string; state: 'covered' | 'missing' }[] }>(
    `select answer_text, verdict from pathway_exam_examples
      where form_id = $1 and question_id = $2 order by created_at desc limit $3`,
    [formId, questionId, limit],
  );
  return r.rows.map((row) => ({ answer: row.answer_text, verdict: row.verdict }));
}

/** Same contract as challenge.ts's: one entry per point, no extras, no `unsure`. */
function validateVerdict(
  raw: { id: string; state: PointState }[], keyPoints: KeyPoint[],
): { id: string; state: 'covered' | 'missing' }[] | null {
  if (!Array.isArray(raw) || raw.length !== keyPoints.length) return null;
  const byId = new Map(raw.map((r) => [r.id, r.state]));
  if (byId.size !== raw.length) return null;
  const out: { id: string; state: 'covered' | 'missing' }[] = [];
  for (const kp of keyPoints) {
    const s = byId.get(kp.id);
    if (s !== 'covered' && s !== 'missing') return null;
    out.push({ id: kp.id, state: s });
  }
  return out;
}

/**
 * Grade one free answer with the model, TWICE, and keep the verdict only
 * when both runs agree exactly. A model that says covered/missing on one run
 * and the reverse on the next has not decided, whatever either run claims —
 * so disagreement is `unsure`, the same first-class answer the prompt already
 * invites, and it queues the attempt for the founder.
 */
async function gradeFree(formId: string, q: FreeQuestion, answer: string): Promise<FreeVerdict> {
  const examples = await recentExamples(formId, q.id, config.challenge.maxExamples);
  const call = async () => {
    try { return await ai.matchKeyPoints({ keyPoints: q.key_points, answer, examples }); } catch { return []; }
  };
  const [a, b] = await Promise.all([call(), call()]);
  const va = validateVerdict(a, q.key_points);
  const vb = validateVerdict(b, q.key_points);
  const agree = va && vb && va.every((p, i) => p.state === vb[i].state);
  if (!agree) return { id: q.id, kind: 'free', points: null, unsure: true, by: null };
  return { id: q.id, kind: 'free', points: va, unsure: false, by: 'ai' };
}

export interface Tally { mcq_correct: number; mcq_total: number; free_covered: number; free_total: number; passed: boolean; }

/** Arithmetic over a complete verdict. A part with zero questions is not a part. */
export function tally(verdict: VerdictEntry[], passPercent: number): Tally {
  let mcqC = 0, mcqT = 0, freeC = 0, freeT = 0;
  for (const v of verdict) {
    if (v.kind === 'mcq') { mcqT += 1; if (v.correct) mcqC += 1; }
    else if (v.points) { freeT += v.points.length; freeC += v.points.filter((p) => p.state === 'covered').length; }
  }
  const ok = (c: number, t: number) => t === 0 || (c / t) * 100 >= passPercent;
  return { mcq_correct: mcqC, mcq_total: mcqT, free_covered: freeC, free_total: freeT, passed: ok(mcqC, mcqT) && ok(freeC, freeT) };
}

async function founderRulings(formId: string, client: Queryable = pool): Promise<number> {
  const r = await one<{ n: number }>(
    `select count(*)::int as n from pathway_exam_attempts where form_id = $1 and settled_by = 'founder'`, [formId], client,
  );
  return r?.n ?? 0;
}

/**
 * Grade a queued attempt. MCQs are checked in code; free answers go to the
 * model. The verdict is always STORED, even when the attempt stays queued —
 * that is what the founder's queue pre-fills from. It settles on its own
 * only when nothing is unsure AND (there is no free question, or the form
 * has left its supervised period). Never throws.
 */
export async function gradeAttempt(attempt: ExamAttempt): Promise<ExamAttempt> {
  const answers = attempt.answers ?? {};
  const verdict: VerdictEntry[] = [];
  for (const q of attempt.questions) {
    if (q.kind === 'mcq') verdict.push({ id: q.id, kind: 'mcq', correct: answers[q.id] === q.correct });
    else verdict.push(await gradeFree(attempt.form_id, q, String(answers[q.id] ?? '')));
  }
  const form = await one<ExamForm>(`${FORM_SELECT} where id = $1`, [attempt.form_id]);
  const passPercent = form?.pass_percent ?? config.exam.passPercent;
  const hasFree = attempt.questions.some((q) => q.kind === 'free');
  const unsure = verdict.some((v) => v.kind === 'free' && v.unsure);
  const supervised = hasFree && (form ? (await founderRulings(form.id)) < form.supervised_until : true);

  if (unsure || supervised) return queueForFounder(attempt, verdict, unsure ? 'unsure' : 'supervised');
  return settle(attempt, verdict, 'ai', passPercent, null);
}

/**
 * Store the verdict, leave the attempt queued, and tell the founder why.
 * The verdict is always stored — that is what his queue pre-fills from.
 */
async function queueForFounder(
  attempt: ExamAttempt, verdict: VerdictEntry[], why: QueueReason,
): Promise<ExamAttempt> {
  const kept = await one<ExamAttempt>(
    `update pathway_exam_attempts set verdict = $2::jsonb where id = $1 and status = 'queued' returning ${ATTEMPT_COLS}`,
    [attempt.id, JSON.stringify(verdict)],
  );
  if (kept) await notifyFounderQueued(kept, why);
  // `kept` is null when the founder settled it first, or the form (and the
  // attempt with it) was deleted mid-grade; hand back whatever stands.
  return kept ?? (await getAttempt(attempt.id)) ?? attempt;
}

/**
 * The one writer of a settled state — for the model and the founder alike.
 * Conditional on `status = 'queued'` so the two can never both settle the
 * same attempt: whoever is second finds no row and returns what stands.
 * Passing issues the certificate in the same transaction.
 */
async function settle(
  attempt: ExamAttempt, verdict: VerdictEntry[], by: 'ai' | 'founder', passPercent: number,
  holderName: string | null,
): Promise<ExamAttempt> {
  const attemptId = attempt.id;
  const t = tally(verdict, passPercent);
  // Passing and issuing are ONE act, and a certificate is never issued to a
  // pseudonym — so an attempt that would pass with a name we cannot print is
  // not settled at all: it waits for the founder, who types the name on the
  // queue row. Unreachable for anything started after startAttempt began
  // enforcing it; the road that must not exist is an auto-pass printing
  // «بدون نام» on a document a stranger verifies.
  if (t.passed && !isRealHolderName(holderName ?? attempt.holder_name)) {
    return queueForFounder(attempt, verdict, 'holder_name');
  }
  const result = await withTransaction(async (client) => {
    const row = await one<ExamAttempt>(
      `update pathway_exam_attempts
          set status = $2, verdict = $3::jsonb, settled_by = $4, settled_at = now(),
              mcq_correct = $5, mcq_total = $6, free_covered = $7, free_total = $8,
              holder_name = coalesce($9, holder_name)
        where id = $1 and status = 'queued'
        returning ${ATTEMPT_COLS}`,
      [attemptId, t.passed ? 'passed' : 'failed', JSON.stringify(verdict), by,
        t.mcq_correct, t.mcq_total, t.free_covered, t.free_total, holderName],
      client,
    );
    if (!row) return null;
    let cert: Certificate | null = null;
    let discount = '';
    if (t.passed) {
      const issued = await issueCertificate(row.user_id, row.pathway_id, {
        holderName: row.holder_name ?? '', attemptId: row.id, client, notify: false,
      });
      cert = issued.certificate;
      discount = discountSentence(issued.discount_percent, issued.first_purchase);
    }
    return { row, cert, discount };
  });
  if (!result) return (await getAttempt(attemptId))!;
  await notifyReaderSettled(result.row, result.cert, result.discount);
  return result.row;
}

/* --------------------------------------------------------------- founder -- */

export type RuleInput = {
  decision: 'pass' | 'fail' | 'void';
  /** Per free question: the founder's per-point ruling. Optional for pass/fail. */
  free?: { id: string; points: { id: string; state: 'covered' | 'missing' }[] }[];
  holder_name?: string | null;
};

export type RuleResult =
  | { ok: true; attempt: ExamAttempt }
  | { ok: false; error: 'not_found' | 'not_queued' | 'bad_verdict' | 'holder_name_invalid' };

/**
 * The founder rules on a queued attempt.
 *
 * `pass`/`fail` is the decision; the per-point `free` rulings are OPTIONAL
 * and, when given, are (a) stored as the attempt's verdict in place of the
 * model's and (b) written as worked examples for each question. Without
 * them the model's verdict stands as the record (or a null one if it never
 * decided) and the decision is taken as read — the counts follow the
 * decision, never the reverse: a founder who says «قبول» over a 60% verdict
 * has decided the rubric was too hard, and the row says passed.
 *
 * `void` strikes the attempt: it spends no attempt and starts no retry
 * clock — the founder's tool for a paste that was wrong, or a reader who
 * had a real problem mid-exam.
 *
 * `holder_name` is his own correction of what the reader typed, and it goes
 * through the same judge as every other door: a `pass` whose name is not a
 * real first-name-plus-family-name is refused (`holder_name_invalid`) rather
 * than settled, because passing and issuing commit together and the
 * certificate would carry the pseudonym.
 */
export async function ruleAttempt(attemptId: string, input: RuleInput): Promise<RuleResult> {
  const attempt = await getAttempt(attemptId);
  if (!attempt) return { ok: false, error: 'not_found' };

  if (input.decision === 'void') {
    if (attempt.status === 'void') return { ok: true, attempt };
    const row = await one<ExamAttempt>(
      `update pathway_exam_attempts set status = 'void', settled_by = 'founder', settled_at = now()
        where id = $1 and status <> 'passed' returning ${ATTEMPT_COLS}`, [attemptId],
    );
    return row ? { ok: true, attempt: row } : { ok: false, error: 'not_queued' };
  }

  if (attempt.status !== 'queued') return { ok: false, error: 'not_queued' };

  // Build the verdict the row will carry: the model's, overridden per free
  // question by whatever the founder ruled.
  const base: VerdictEntry[] = attempt.questions.map((q) => {
    const prior = attempt.verdict?.find((v) => v.id === q.id);
    if (q.kind === 'mcq') return { id: q.id, kind: 'mcq', correct: (attempt.answers ?? {})[q.id] === q.correct };
    return prior && prior.kind === 'free' ? prior : { id: q.id, kind: 'free', points: null, unsure: true, by: null };
  });
  const examples: { question_id: string; answer: string; verdict: { id: string; state: 'covered' | 'missing' }[] }[] = [];
  for (const f of input.free ?? []) {
    const q = attempt.questions.find((x) => x.id === f.id);
    if (!q || q.kind !== 'free') return { ok: false, error: 'bad_verdict' };
    const v = validateVerdict(f.points as { id: string; state: PointState }[], q.key_points);
    if (!v) return { ok: false, error: 'bad_verdict' };
    const i = base.findIndex((b) => b.id === q.id);
    base[i] = { id: q.id, kind: 'free', points: v, unsure: false, by: 'founder' };
    examples.push({ question_id: q.id, answer: String((attempt.answers ?? {})[q.id] ?? ''), verdict: v });
  }
  // Any free question still undecided after the founder's input is recorded
  // as such — the decision below is what counts, not the tally.
  const form = await one<ExamForm>(`${FORM_SELECT} where id = $1`, [attempt.form_id]);
  const passPercent = form?.pass_percent ?? config.exam.passPercent;

  const t = tally(base, passPercent);
  const passed = input.decision === 'pass';
  // The founder's field overrides what the reader typed; either way, a pass
  // is refused outright rather than issued to a name that cannot go on a
  // document a stranger verifies. Refused, not quietly downgraded to a fail:
  // the reader passed, and what is missing is a name the founder can type
  // into the field already in front of him.
  const typed = input.holder_name?.trim() || null;
  const holder = typed ? (isRealHolderName(typed) ? typed : null) : null;
  if (passed && !isRealHolderName(holder ?? attempt.holder_name)) {
    return { ok: false, error: 'holder_name_invalid' };
  }
  const result = await withTransaction(async (client) => {
    const row = await one<ExamAttempt>(
      `update pathway_exam_attempts
          set status = $2, verdict = $3::jsonb, settled_by = 'founder', settled_at = now(),
              mcq_correct = $4, mcq_total = $5, free_covered = $6, free_total = $7,
              holder_name = coalesce($8, holder_name)
        where id = $1 and status = 'queued'
        returning ${ATTEMPT_COLS}`,
      [attemptId, passed ? 'passed' : 'failed', JSON.stringify(base),
        t.mcq_correct, t.mcq_total, t.free_covered, t.free_total, holder],
      client,
    );
    if (!row) return null;
    for (const ex of examples) {
      await query(
        `insert into pathway_exam_examples (form_id, question_id, answer_text, verdict) values ($1, $2, $3, $4::jsonb)`,
        [attempt.form_id, ex.question_id, ex.answer, JSON.stringify(ex.verdict)], client,
      );
    }
    let cert: Certificate | null = null;
    let discount = '';
    if (passed) {
      const issued = await issueCertificate(row.user_id, row.pathway_id, {
        holderName: row.holder_name ?? '', attemptId: row.id, client, notify: false,
      });
      cert = issued.certificate;
      discount = discountSentence(issued.discount_percent, issued.first_purchase);
    }
    return { row, cert, discount };
  });
  if (!result) return { ok: false, error: 'not_queued' };
  await notifyReaderSettled(result.row, result.cert, result.discount);
  return { ok: true, attempt: result.row };
}

/* -------------------------------------------------------------- intent -- */

/**
 * The reader answers «گواهی‌نامهٔ این مسیر را می‌خواهی؟». Enrols them if
 * they were not (a wish about a pathway is being on it), records the answer
 * on the enrolment row, and — on «بله» — runs the near-the-end sweep for
 * this one pair at once: a reader who is already three steps from the end
 * is exactly the news the alert exists for, and it must not wait for 22:00.
 */
export async function setCertificateIntent(
  userId: string, pathwayId: string, intent: CertificateIntent,
): Promise<ExamState> {
  const pathway = getPathwayById(pathwayId);
  if (!pathway || pathway.kind === 'bundle') throw new Error('unknown_pathway');
  if (!isCertifiable(pathway)) throw new Error('pathway_pending');
  await query(
    `insert into user_pathways (user_id, pathway_id, current_step, certificate_intent, certificate_intent_at)
     values ($1, $2, 0, $3, now())
     on conflict (user_id, pathway_id) do update
       set certificate_intent = excluded.certificate_intent, certificate_intent_at = now()`,
    [userId, pathwayId, intent],
  );
  if (intent === 'wanted') {
    // Two different pieces of news, and only one of them existed before.
    // runPathwayAlerts says «somebody is about to FINISH» — it fires only for
    // a reader already within PATHWAY_NEAR_REMAINING of the end, so a wish
    // declared at step three was recorded and announced to nobody. But a wish
    // is exactly when the founder can still go and write the questions
    // (founder, 1405/06/29), which is earlier and more useful than the
    // crossing, so it gets its own alert, once per (reader, pathway).
    // Order matters: the crossing sweep runs first so the wish alert can see
    // whether the founder has just been told about this reader anyway.
    const run = await runPathwayAlerts(new Date(), { userId, pathwayId });
    // What the founder needs to know is not «a row exists» but «can this
    // reader actually sit it» — a draft with forty questions in it is still
    // a job to finish (migration 0067).
    await notifyCertificateWish(userId, pathwayId, Boolean((await getForm(pathwayId))?.published_at),
      { silent: run.crossings.length > 0 });
  }
  return examState(userId, pathwayId);
}

/* ------------------------------------------------------------- notices -- */

const FA = '۰۱۲۳۴۵۶۷۸۹';
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => FA[Number(d)]);

export function examUrl(pathwayId: string): string {
  return `/plus/exam.html?id=${encodeURIComponent(pathwayId)}`;
}

async function notifyReaderSettled(a: ExamAttempt, cert: Certificate | null, discount = ''): Promise<void> {
  const title = getPathwayById(a.pathway_id)?.title_fa ?? a.pathway_id;
  if (a.status === 'passed' && cert) {
    await sendCapped(a.user_id, {
      title: 'در آزمون مسیر قبول شدی 🎓',
      // What was actually minted, worded by the one sentence certificates.ts
      // owns — never the config default, which is wrong for a pathway with
      // its own percent (every certifiable pathway since 2026-12-04) and for a
      // re-issue (nothing).
      body: `آزمون «${title}» را گذراندی و گواهی‌نامه‌ات به نام ${a.holder_name} صادر شد. کد: ${cert.verify_code}`
        + discount,
      url: `/plus/certificate.html?c=${cert.verify_code}`,
      tag: 'exam',
    }, 'exam_result');
    return;
  }
  const parts: string[] = [];
  if (a.mcq_total) parts.push(`تستی ${fa(a.mcq_correct ?? 0)} از ${fa(a.mcq_total)}`);
  if (a.free_total) parts.push(`تشریحی ${fa(a.free_covered ?? 0)} نکته از ${fa(a.free_total)}`);
  await sendCapped(a.user_id, {
    title: 'نتیجهٔ آزمون مسیر',
    body: `این بار آزمون «${title}» به حد نصاب نرسید${parts.length ? ` (${parts.join(' · ')})` : ''}. جزئیات و زمان تلاش بعدی در صفحهٔ آزمون.`,
    url: examUrl(a.pathway_id),
    tag: 'exam',
  }, 'exam_result');
}

/** Tell the reader an exam was opened for them early. */
export async function notifyAssigned(userId: string, pathwayId: string): Promise<void> {
  const title = getPathwayById(pathwayId)?.title_fa ?? pathwayId;
  await sendCapped(userId, {
    title: 'آزمون مسیر برایت باز شد',
    body: `آزمون پایانی مسیر «${title}» آماده است. هر وقت خواستی شروع کن — با قبولی، گواهی‌نامه به نام خودت صادر می‌شود.`,
    url: examUrl(pathwayId),
    tag: 'exam',
  }, 'exam_assigned');
}

/**
 * «آزمون این مسیر باز شد» — the reader's own news.
 *
 * Separate from `notifyAssigned` because it is a different event with a
 * different audience: that one is «a door was opened FOR YOU, early», this
 * one is «the thing you asked for exists now, and you have finished the
 * reading it needed». It carried a lapsed-subscriber clause («اشتراک لازم
 * است») until 1405/07/03, when finishing the pathway became a door of its own
 * (readerAccess): everybody this is sent to can now actually sit it.
 */
async function notifyExamOpen(
  userId: string, pathwayId: string, now?: Date,
): Promise<void> {
  const title = getPathwayById(pathwayId)?.title_fa ?? pathwayId;
  await sendCapped(userId, {
    title: 'آزمون این مسیر برایت باز شد 🎓',
    body: `مسیر «${title}» را تمام کرده‌ای و آزمون پایانی‌اش باز است. `
      + 'هر وقت خواستی شروع کن؛ با قبولی، گواهی‌نامه به نام خودت صادر می‌شود.',
    url: examUrl(pathwayId),
    tag: 'exam',
  }, 'exam_assigned', now);
}

/*
 * `notifyAssigneesOfNewForm` used to live here: writing a form told everyone
 * who had asked for that certificate, whether or not they had read a word of
 * the pathway. It is gone, not renamed — `announceOpenExams` above is the one
 * road now, and it differs in the two ways that were wrong: the news goes out
 * when the founder OPENS the exam rather than when a row happens to be
 * created (three of the four ways of writing a question created one silently),
 * and it goes only to readers who can actually sit it, with the rest told the
 * night they reach the end.
 */

/** One line to the founder's own account when an attempt needs a human. */
type QueueReason = 'unsure' | 'supervised' | 'holder_name';

async function notifyFounderQueued(a: ExamAttempt, why: QueueReason): Promise<void> {
  const phone = config.pathwayAlert.alertPhone || config.support.alertPhone;
  if (!phone) return;
  const target = await one<{ id: string }>('select id from profiles where phone = $1', [phone]);
  if (!target || target.id === a.user_id) return;
  const title = getPathwayById(a.pathway_id)?.title_fa ?? a.pathway_id;
  await sendCapped(target.id, {
    title: 'یک آزمون منتظر توست',
    body: `${a.reference} — «${title}»، تلاش ${fa(a.attempt_no)}. `
      + (why === 'unsure' ? 'مدل روی یک پاسخ تشریحی مطمئن نبود.'
        : why === 'holder_name' ? 'قبول شده، اما نامِ روی گواهی کامل نیست؛ نام و نام خانوادگی واقعی را بنویس و حکم بده.'
        : 'فرم هنوز زیر نظر توست؛ حکم مدل آماده است.'),
    url: '/admin#exams',
    tag: 'exam-queue',
  }, 'system');
}

/* --------------------------------------------------------------- panel -- */

export interface QueueRow {
  id: string;
  reference: string;
  pathway_id: string;
  title_fa: string;
  attempt_no: number;
  holder_name: string | null;
  display_name: string | null;
  phone: string | null;
  submitted_at: Date | null;
  questions: ExamQuestion[];
  answers: Record<string, unknown> | null;
  verdict: VerdictEntry[] | null;
  /** What the model would have settled, so the founder sees pass/fail at a glance. */
  ai_tally: Tally | null;
  pass_percent: number;
  rulings: number;
  supervised_until: number;
}

/** The founder's queue: whoever waited longest first. Full detail — it is what the ruling is made from. */
export async function queueRows(): Promise<QueueRow[]> {
  const r = await query<Omit<QueueRow, 'title_fa' | 'ai_tally'>>(
    `select a.id, a.reference, a.pathway_id, a.attempt_no, a.holder_name, a.submitted_at,
            a.questions, a.answers, a.verdict, p.display_name, p.phone,
            f.pass_percent, f.supervised_until,
            (select count(*)::int from pathway_exam_attempts x where x.form_id = f.id and x.settled_by = 'founder') as rulings
       from pathway_exam_attempts a
       join profiles p on p.id = a.user_id
       join pathway_exam_forms f on f.id = a.form_id
      where a.status = 'queued'
      order by a.submitted_at nulls last, a.created_at`,
  );
  return r.rows.map((row) => ({
    ...row,
    title_fa: getPathwayById(row.pathway_id)?.title_fa ?? row.pathway_id,
    ai_tally: row.verdict && !row.verdict.some((v) => v.kind === 'free' && v.unsure)
      ? tally(row.verdict, row.pass_percent) : null,
  }));
}

export interface RosterRow {
  id: string;
  reference: string;
  pathway_id: string;
  title_fa: string;
  attempt_no: number;
  status: AttemptStatus;
  settled_by: 'ai' | 'founder' | null;
  holder_name: string | null;
  display_name: string | null;
  phone: string | null;
  mcq_correct: number | null;
  mcq_total: number | null;
  free_covered: number | null;
  free_total: number | null;
  created_at: Date;
  submitted_at: Date | null;
  settled_at: Date | null;
}

/** Every attempt, newest first — the record. */
export async function attemptRoster(limit = 200): Promise<RosterRow[]> {
  const r = await query<Omit<RosterRow, 'title_fa'>>(
    `select a.id, a.reference, a.pathway_id, a.attempt_no, a.status, a.settled_by, a.holder_name,
            p.display_name, p.phone, a.mcq_correct, a.mcq_total, a.free_covered, a.free_total,
            a.created_at, a.submitted_at, a.settled_at
       from pathway_exam_attempts a join profiles p on p.id = a.user_id
      order by a.created_at desc limit $1`,
    [limit],
  );
  return r.rows.map((row) => ({ ...row, title_fa: getPathwayById(row.pathway_id)?.title_fa ?? row.pathway_id }));
}

/** For `GET /certificates`: one word per pathway on where the reader's exam stands. */
export async function examStates(userId: string, pathwayIds: string[]): Promise<Map<string, ExamStateKind>> {
  const out = new Map<string, ExamStateKind>();
  if (!pathwayIds.length) return out;
  const [forms, consumed, assigned, enrolled, attempts] = await Promise.all([
    query<{
      pathway_id: string; max_attempts: number; retry_days: number;
      question_count: number; published_at: Date | null;
    }>(
      `select pathway_id, max_attempts, retry_days, published_at,
              case when jsonb_typeof(questions) = 'array' then jsonb_array_length(questions) else 0 end as question_count
         from pathway_exam_forms where pathway_id = any($1)`, [pathwayIds],
    ),
    getConsumedContentIds(userId),
    query<{ pathway_id: string }>('select pathway_id from pathway_exams where user_id = $1', [userId]),
    query<{ pathway_id: string }>('select pathway_id from user_pathways where user_id = $1', [userId]),
    query<{ pathway_id: string; status: AttemptStatus; submitted_at: Date | null }>(
      'select pathway_id, status, submitted_at from pathway_exam_attempts where user_id = $1', [userId],
    ),
  ]);
  const formBy = new Map(forms.rows.map((f) => [f.pathway_id, f]));
  // Article questions count toward a pathway's pool too — one query over
  // every step of every pathway asked about, summed per pathway.
  const stepIds = Array.from(new Set(pathwayIds.flatMap((id) => getPathwayById(id)?.steps.map((st) => st.content_id) ?? [])));
  const cq = stepIds.length
    ? await query<{ content_id: string; n: number }>(
      'select content_id, count(*)::int as n from content_exam_questions where content_id = any($1) group by content_id', [stepIds],
    )
    : { rows: [] as { content_id: string; n: number }[] };
  const cqBy = new Map(cq.rows.map((r) => [r.content_id, r.n]));
  const repo = repoQuestionCounts();
  const articleCount = (id: string) => (getPathwayById(id)?.steps ?? [])
    .reduce((m, st) => m + (cqBy.get(st.content_id) ?? 0) + (repo.get(st.content_id) ?? 0), 0);
  // A pathway with no form whose article questions reached the floor opens
  // here too (ensureAutoForm) — the catalog is the first place most readers
  // would otherwise see a `no_form` that is no longer true.
  for (const id of pathwayIds) {
    if (formBy.has(id)) continue;
    const p = getPathwayById(id);
    if (!p || !isCertifiable(p) || articleCount(id) < config.exam.autoOpenMin || config.exam.autoOpenMin <= 0) continue;
    const f = await ensureAutoForm(p);
    if (f) {
      formBy.set(id, { pathway_id: id, max_attempts: f.max_attempts, retry_days: f.retry_days, question_count: f.questions.length, published_at: f.published_at });
    }
  }
  const assignedSet = new Set(assigned.rows.map((a) => a.pathway_id));
  const enrolledSet = new Set(enrolled.rows.map((a) => a.pathway_id));
  const now = Date.now();
  for (const id of pathwayIds) {
    const form = formBy.get(id);
    if (!isCertifiable(getPathwayById(id))) { out.set(id, 'pending'); continue; }
    if (!form || form.question_count + articleCount(id) === 0) { out.set(id, 'no_form'); continue; }
    const mine = attempts.rows.filter((a) => a.pathway_id === id);
    if (mine.some((a) => a.status === 'passed')) { out.set(id, 'passed'); continue; }
    if (mine.some((a) => a.status === 'open')) { out.set(id, 'open'); continue; }
    if (mine.some((a) => a.status === 'queued')) { out.set(id, 'queued'); continue; }
    // Draft — same gate as examState, in the same place and for the same
    // reason: an attempt in flight survives an un-publish.
    if (!form.published_at) { out.set(id, 'no_form'); continue; }
    const pathway = getPathwayById(id);
    const complete = pathway ? computeProgress(pathway, consumed).is_complete : false;
    const onPathway = countsAsEnrolled(enrolledSet.has(id), complete);
    if (!onPathway || (!complete && !assignedSet.has(id))) { out.set(id, 'locked'); continue; }
    const counted = mine.filter((a) => COUNTED.includes(a.status));
    if (counted.length >= form.max_attempts) { out.set(id, 'exhausted'); continue; }
    const last = counted.reduce<number>((m, a) => Math.max(m, a.submitted_at ? a.submitted_at.getTime() : 0), 0);
    if (last && form.retry_days > 0 && last + form.retry_days * 86_400_000 > now) { out.set(id, 'wait'); continue; }
    out.set(id, 'ready');
  }
  return out;
}

/* Kept for merge-profiles and older callers. */
export type PathwayExam = ExamAssignment;
export const listExams = listAssignments;
export const deleteExam = deleteAssignment;
export const getExam = getAssignment;
export const examRoster = assignmentRoster;
