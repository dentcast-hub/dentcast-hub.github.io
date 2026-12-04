import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Tests run against a dedicated database so they never touch dev/seed data.
// global-setup.ts creates it and applies migrations once per run.
export default defineConfig({
  // The site's browser modules import each other by absolute site path
  // ('/plus/js/api.js'), which the static server resolves from the repo root.
  // Map that root here so a jsdom test can drive the REAL shipped file
  // (spot/spot.js) instead of a copy that can drift from it.
  resolve: {
    alias: [
      { find: /^\/plus\//, replacement: path.join(repoRoot, 'plus/') },
      { find: /^\/spot\//, replacement: path.join(repoRoot, 'spot/') },
    ],
  },
  test: {
    environment: 'node',
    globalSetup: './test/global-setup.ts',
    fileParallelism: false, // all files share one test DB; avoid cross-file races
    hookTimeout: 30_000,
    env: {
      NODE_ENV: 'test',
      // The repo's real plus/exam-questions.json would otherwise be the
      // boot copy and put 300 editorial questions into every exam fixture;
      // cases that need repo rows apply their own (applyRemoteExamQuestions).
      EXAM_QUESTIONS_PATH: path.join(repoRoot, 'plus-api/test/fixtures/exam-questions.empty.json'),
      // An already-set DATABASE_URL wins, so two suites can run side by side on
      // their own databases (global-setup.ts creates whichever one is named).
      DATABASE_URL: process.env.DATABASE_URL ?? 'postgres://dentcast:dentcast@localhost:5432/dentcast_plus_test',
      // Throwaway bot tokens so the Telegram-login route/verifier have keys under
      // test. dotenv does not override an already-set env var, so these win over
      // the real tokens in .env. Tests sign their payloads with these values.
      TELEGRAM_BOT_TOKEN: '123456:TEST-telegram-bot-token',
      TELEGRAM_BOT_TOKEN_IR: '999999:TEST-telegram-ir-bot-token',
      // A client id for the Google login route's `aud` check. Tests sign their
      // own ID tokens and inject the matching public key (setGoogleKeyFetcher),
      // so no request ever leaves for googleapis.com.
      GOOGLE_CLIENT_ID: 'test-client-id.apps.googleusercontent.com',
      // Known Bale webhook secret so /webhooks/bale/:secret is exercisable. The
      // bot token stays empty, so baleSendMessage() stub-logs (no real network).
      BALE_WEBHOOK_SECRET: 'test-bale-webhook-secret',
      // Force the deterministic, offline AI provider. Without this, a developer
      // who has the real AI_PROVIDER/AI_API_KEY in .env (as production does)
      // would have the AI-graded suites call the live gateway on every run —
      // real money, real latency, and assertions that depend on a model's mood.
      AI_PROVIDER: 'stub',
    },
  },
});
