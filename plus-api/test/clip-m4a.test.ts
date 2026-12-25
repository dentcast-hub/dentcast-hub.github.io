// The oldest audio episodes are M4A. Exercise real FFmpeg output, not a mock
// encoded byte array. All source reads and database rows here are fixtures;
// the HTTP server used by FFmpeg binds only to localhost.
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Fastify, { type FastifyInstance } from 'fastify';
import cookie from '@fastify/cookie';
import { config } from '../src/config.js';
import { cutMp3, readStreamInfo } from '../src/services/clip-audio.js';
import { cutM4aToMp3, httpM4aRangeReader, type M4aRangeReader } from '../src/services/clip-m4a.js';
import { resetRateLimits } from '../src/services/rate-limit.js';

const db = vi.hoisted(() => ({ one: vi.fn(), query: vi.fn() }));
vi.mock('../src/db.js', () => ({ one: db.one, pool: { query: db.query } }));
// The download route does not use this creation-only validator.
vi.mock('../src/routes/highlights.js', () => ({ isPlausibleContentId: () => true }));
import { clipRoutes } from '../src/routes/clips.js';

const SOURCE = 'https://episodes.s3.ir-thr-at1.arvanstorage.ir/dentcast10.m4a?versionId=';
const SECRET = 'local-only-test-session';
let dir: string;
let faststart: Buffer;
let tailMoov: Buffer;
let mp3: Buffer;
let app: FastifyInstance;

function ffmpeg(args: string[], input?: Buffer): Buffer {
  const result = spawnSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', ...args], { input, maxBuffer: 8 * 1024 * 1024, timeout: 25_000 });
  if (result.error || result.status !== 0) throw new Error('test ffmpeg: ' + (result.error ?? result.stderr.toString()));
  return result.stdout;
}

beforeAll(async () => {
  dir = mkdtempSync(join(tmpdir(), 'dcp-clip-m4a-'));
  // Three known tones, so checking the clip's frequency detects a wrong seek
  // even when an incorrectly cut file has exactly the right duration.
  ffmpeg(['-f', 'lavfi', '-i', 'aevalsrc=0.15*sin(2*PI*if(lt(t\u002c60)\u002c440\u002cif(lt(t\u002c120)\u002c880\u002c1320))*t):s=44100:d=180'.replace(/,/g, '\\,'),
    '-c:a', 'aac', '-b:a', '128k', join(dir, 'tail.m4a')]);
  ffmpeg(['-i', join(dir, 'tail.m4a'), '-c:a', 'copy', '-movflags', '+faststart', join(dir, 'fast.m4a')]);
  ffmpeg(['-i', join(dir, 'tail.m4a'), '-c:a', 'libmp3lame', '-b:a', '128k', join(dir, 'native.mp3')]);
  tailMoov = readFileSync(join(dir, 'tail.m4a'));
  faststart = readFileSync(join(dir, 'fast.m4a'));
  mp3 = readFileSync(join(dir, 'native.mp3'));

  app = Fastify();
  await app.register(cookie, { secret: SECRET });
  await app.register(clipRoutes);
  await app.ready();
}, 30_000);

afterAll(async () => {
  await app?.close();
  if (dir) rmSync(dir, { recursive: true, force: true });
});

afterEach(() => {
  vi.restoreAllMocks();
  resetRateLimits();
});

function memoryReader(file: Buffer, hits: Array<[number, number]> = []): M4aRangeReader {
  return async (from, to) => {
    hits.push([from, to]);
    return { bytes: file.subarray(from, Math.min(to + 1, file.length)), total: file.length };
  };
}

function inspect(data: Buffer) {
  const file = join(dir, 'result.mp3');
  writeFileSync(file, data);
  const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,format_name:stream=codec_name', '-of', 'json', file], { timeout: 5_000 });
  expect(probe.status).toBe(0);
  const result = JSON.parse(probe.stdout.toString());
  expect(result.format.format_name).toBe('mp3');
  expect(result.streams[0].codec_name).toBe('mp3');
  return Number(result.format.duration);
}

function toneHz(data: Buffer) {
  const pcm = ffmpeg(['-i', 'pipe:0', '-f', 's16le', '-ac', '1', '-ar', '8000', 'pipe:1'], data);
  // One decoded second after encoder priming. Rising zero crossings ~Hz.
  let rises = 0;
  let previous = pcm.readInt16LE(4000 * 2);
  for (let i = 4001; i < 12001; i++) {
    const next = pcm.readInt16LE(i * 2);
    if (previous < 0 && next >= 0) rises++;
    previous = next;
  }
  return rises;
}

describe('M4A download cutter', () => {
  it('seeks to the requested audio, encodes a playable MP3 and avoids reading the whole fast-start episode', async () => {
    const hits: Array<[number, number]> = [];
    const result = await cutM4aToMp3(memoryReader(faststart, hits), 70, 75.5);
    expect(inspect(result)).toBeCloseTo(5.5, 1);
    expect(toneHz(result)).toBeCloseTo(880, -1);
    expect(result.subarray(0, 3).toString('ascii')).not.toBe('ID3'); // route adds the source tag
    expect(hits.reduce((n, [a, b]) => n + b - a + 1, 0)).toBeLessThan(faststart.length);
    expect(hits.every(([a, b]) => a >= 0 && b - a + 1 <= 1024 * 1024)).toBe(true);
  }, 20_000);

  it('works when the M4A metadata is at the END rather than the beginning', async () => {
    const data = await cutM4aToMp3(memoryReader(tailMoov), 135, 140);
    expect(inspect(data)).toBeCloseTo(5, 1);
    expect(toneHz(data)).toBeCloseTo(1320, -1);
  }, 20_000);

  it('reads additional bounded blocks without truncating a long highlight', async () => {
    const hits: Array<[number, number]> = [];
    const data = await cutM4aToMp3(memoryReader(faststart, hits), 20, 110);
    expect(inspect(data)).toBeCloseTo(90, 1);
    expect(hits.length).toBeGreaterThan(3);
    expect(hits.every(([a, b]) => b - a + 1 <= 1024 * 1024)).toBe(true);
  }, 20_000);

  it('clips up to EOF, and rejects a start past EOF', async () => {
    expect(inspect(await cutM4aToMp3(memoryReader(faststart), 179, 185))).toBeCloseTo(1, 1);
    await expect(cutM4aToMp3(memoryReader(faststart), 190, 195)).rejects.toMatchObject({ code: 'out_of_range' });
  }, 20_000);

  it('supports the existing maximum of 600 seconds within the bounded MP3 output', async () => {
    const source = join(dir, 'long-silence.m4a');
    ffmpeg(['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '620',
      '-c:a', 'aac', '-movflags', '+faststart', source]);
    const data = await cutM4aToMp3(memoryReader(readFileSync(source)), 10, 610);
    expect(inspect(data)).toBeCloseTo(600, 1);
    expect(data.length).toBeLessThan(12 * 1024 * 1024);
  }, 30_000);

  it('does not make any source request for invalid or oversized spans', async () => {
    const read = vi.fn(memoryReader(faststart));
    for (const [start, end] of [[-1, 3], [3, 3.5], [2, 603], [NaN, 10]]) {
      await expect(cutM4aToMp3(read, start, end)).rejects.toMatchObject({ code: 'out_of_range' });
    }
    expect(read).not.toHaveBeenCalled();
  });

  it('rejects an incorrect container and premature source failure; never returns a partial file', async () => {
    await expect(cutM4aToMp3(memoryReader(mp3), 10, 15)).rejects.toMatchObject({ code: 'unsupported_audio' });
    const read = memoryReader(faststart);
    await expect(cutM4aToMp3(async (a, b, s) => {
      if (a > 0) throw new Error('fixture connection failed');
      return read(a, b, s);
    }, 70, 75)).rejects.toMatchObject({ code: 'source_unavailable' });
  }, 20_000);

  it('bounds simultaneous conversions and releases slots even on failure', async () => {
    let release!: () => void;
    const wait = new Promise<void>((resolve) => { release = resolve; });
    const stalled: M4aRangeReader = async () => {
      await wait;
      return { bytes: new Uint8Array(64), total: 64 };
    };
    const a = cutM4aToMp3(stalled, 1, 3);
    const b = cutM4aToMp3(stalled, 2, 4);
    await expect(cutM4aToMp3(stalled, 3, 5)).rejects.toMatchObject({ code: 'conversion_busy' });
    release();
    await expect(a).rejects.toMatchObject({ code: 'unsupported_audio' });
    await expect(b).rejects.toMatchObject({ code: 'unsupported_audio' });
    expect(inspect(await cutM4aToMp3(memoryReader(faststart), 1, 3))).toBeCloseTo(2, 1);
  }, 20_000);
});

describe('strict M4A Range source', () => {
  const signal = () => new AbortController().signal;
  it('uses exact HTTPS allowlist, bounded range, identity encoding and rejects redirects', async () => {
    for (const u of ['http://episodes.s3.arvanstorage.ir/a.m4a', 'https://evil.example/a.m4a',
      'https://arvanstorage.ir.evil.example/a.m4a', 'https://u:p@episodes.s3.arvanstorage.ir/a.m4a',
      'https://episodes.s3.arvanstorage.ir:444/a.m4a']) {
      expect(() => httpM4aRangeReader(u)).toThrow('source_unavailable');
    }
    const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(new Uint8Array([0, 1, 2]), {
      status: 206, headers: { 'content-range': 'bytes 10-12/100', 'content-length': '3' },
    }));
    expect(await httpM4aRangeReader(SOURCE)(10, 12, signal())).toMatchObject({ total: 100, bytes: Buffer.from([0, 1, 2]) });
    expect(fetch).toHaveBeenLastCalledWith(SOURCE, expect.objectContaining({
      redirect: 'error', headers: { range: 'bytes=10-12', 'accept-encoding': 'identity' },
    }));
    await expect(httpM4aRangeReader(SOURCE)(0, 1024 * 1024, signal())).rejects.toMatchObject({ code: 'range_unsupported' });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it.each([
    [200, {}, 10],
    [206, { 'content-range': 'bytes 1-3/10' }, 3],
    [206, { 'content-range': 'bytes 0-2/10', 'content-length': '4' }, 3],
    [206, { 'content-range': 'bytes 0-2/10' }, 4],
  ])('refuses invalid or overlong ranges (%s %j)', async (status, headers, bytes) => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(new Uint8Array(bytes as number), { status: status as number, headers: headers as HeadersInit }));
    await expect(httpM4aRangeReader(SOURCE)(0, 2, signal())).rejects.toMatchObject({ code: 'range_unsupported' });
  });

  it('refuses a short/truncated body and failed source', async () => {
    const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(new Uint8Array(2), {
      status: 206, headers: { 'content-range': 'bytes 0-2/10' },
    })).mockRejectedValueOnce(new Error('redirect or unreachable'));
    await expect(httpM4aRangeReader(SOURCE)(0, 2, signal())).rejects.toMatchObject({ code: 'source_unavailable' });
    await expect(httpM4aRangeReader(SOURCE)(0, 2, signal())).rejects.toMatchObject({ code: 'source_unavailable' });
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});

describe('actual GET /clips/:id/audio, with fake signed accounts and Range storage', () => {
  const id = '11111111-2222-4333-8444-555555555555';
  const owner = 'test-premium-owner';
  let clip: { content_id: string; start_s: number; end_s: number; note: string };
  let hits: string[];
  let upstreamFailure = false;

  beforeEach(() => {
    clip = { content_id: 'episodes/episode-10', start_s: 70, end_s: 75.5, note: 'PRIVATE NOTE' };
    hits = [];
    upstreamFailure = false;
    db.one.mockImplementation(async (_sql, args) => ({ id: args[0], tier: args[0] === 'free' ? 'free' : 'premium' }));
    db.query.mockImplementation(async (sql, args) => {
      if (!/where id = \$1 and user_id = \$2/i.test(sql)) throw new Error('unexpected/unscoped query');
      return args[0] === id && args[1] === owner ? { rowCount: 1, rows: [clip] } : { rowCount: 0, rows: [] };
    });
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      if (!url.startsWith('https://episodes.s3.ir-thr-at1.arvanstorage.ir/')) throw new Error('unexpected network URL: ' + url);
      hits.push(url);
      if (upstreamFailure) return new Response('unavailable', { status: 503 });
      const file = url.includes('.m4a') ? faststart : mp3;
      const match = /^bytes=(\d+)-(\d+)$/.exec(String((init?.headers as Record<string, string>)?.range ?? ''));
      if (!match) throw new Error('unbounded storage call');
      const from = Number(match[1]), to = Math.min(file.length - 1, Number(match[2]));
      if (from > to) return new Response(null, { status: 416 });
      return new Response(file.subarray(from, to + 1), { status: 206, headers: { 'content-range': `bytes ${from}-${to}/${file.length}` } });
    });
  });
  const session = (user: string) => config.session.cookieName + '=' + encodeURIComponent(app.signCookie(user));
  const get = (user?: string) => app.inject({ method: 'GET', url: '/clips/' + id + '/audio',
    headers: user ? { cookie: session(user) } : {} });

  it('enforces login, premium and ownership before accessing any media', async () => {
    expect((await get()).statusCode).toBe(401);
    expect((await get('free')).statusCode).toBe(402);
    expect((await get('other')).statusCode).toBe(404);
    expect(hits).toEqual([]);
  });

  it('delivers episode 10 as a playable MP3 with unchanged MIME, filename and source tags; no private note', async () => {
    const res = await get(owner);
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toBe('audio/mpeg');
    expect(res.headers['content-disposition']).toBe('attachment; filename="DentCast-ep10-01m10s-01m15s.mp3"');
    expect(Number(res.headers['content-length'])).toBe(res.rawPayload.length);
    expect(res.rawPayload.subarray(0, 3).toString('ascii')).toBe('ID3');
    expect(res.rawPayload.includes(Buffer.from('https://dentcast.ir/episodes/episode-10.html'))).toBe(true);
    expect(res.rawPayload.includes(Buffer.from(clip.note))).toBe(false);
    expect(res.rawPayload.includes(Buffer.from(clip.note, 'utf16le'))).toBe(false);
    expect(inspect(res.rawPayload)).toBeCloseTo(5.5, 1);
    expect(toneHz(res.rawPayload)).toBeCloseTo(880, -1);
  }, 20_000);

  it('preserves the original MP3 byte-range cutter, rather than re-encoding MP3 episodes', async () => {
    clip.content_id = 'episodes/episode-101';
    const expected = await cutMp3(async (a, b) => ({ bytes: mp3.subarray(a, b + 1), total: mp3.length }), clip.start_s, clip.end_s);
    const res = await get(owner);
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toBe('audio/mpeg');
    expect(res.headers['content-disposition']).toBe('attachment; filename="DentCast-ep101-01m10s-01m15s.mp3"');
    const info = readStreamInfo(res.rawPayload, 0, true);
    expect(info).not.toBeNull();
    // ID3 tag's sync-safe size, and precisely the original MP3 frames after it.
    const b = res.rawPayload;
    const tagBytes = 10 + ((b[6] & 127) << 21 | (b[7] & 127) << 14 | (b[8] & 127) << 7 | b[9] & 127);
    expect(b.subarray(tagBytes)).toEqual(Buffer.from(expected.audio));
  });

  it('still distinguishes an unavailable source (502) from a clip beyond EOF (422)', async () => {
    upstreamFailure = true;
    const failed = await get(owner);
    expect(failed.statusCode).toBe(502);
    expect(failed.json().error).toBe('source_unavailable');
    upstreamFailure = false;
    clip.start_s = 190; clip.end_s = 195;
    const range = await get(owner);
    expect(range.statusCode).toBe(422);
    expect(range.json().error).toBe('out_of_range');
  }, 20_000);
});
