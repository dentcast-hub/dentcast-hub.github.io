import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { allowedAudioHost, ClipAudioError, readStreamInfo, type RangeResult } from './clip-audio.js';

/**
 * Old DentCast episodes are AAC in M4A (ISO-BMFF), not MP3 frames.
 *
 * The download contract stays MP3: this branch decodes/encodes only the
 * requested time interval; the existing MP3 cutter and source ID3 tag are
 * unchanged. FFmpeg never gets the upstream URL, a filename, a user's note,
 * or a shell. Its only input is a token-protected, ephemeral loopback HTTP
 * server which translates media seeks into bounded, validated Range reads
 * against the catalog's allowlisted HTTPS origin. Nothing is written to disk.
 */
const HEAD_BYTES = 64;
const FIRST_BLOCK_BYTES = 256 * 1024;
const BLOCK_BYTES = 1024 * 1024;
const MAX_INPUT_BYTES = 40 * 1024 * 1024; // same ceiling as the MP3 cutter
const MAX_OUTPUT_BYTES = 12 * 1024 * 1024; // 600 s at 128 kbps, with encoder padding
const REQUEST_TIMEOUT_MS = 15_000;
const JOB_TIMEOUT_MS = 25_000; // the client's ordinary GET deadline is 30 s
const MAX_CONCURRENT = 2;
let active = 0;

export function isM4aSource(url: string): boolean {
  try { return /\.m4a$/i.test(new URL(url).pathname); } catch { return false; }
}

export type M4aRangeReader = (from: number, to: number, signal: AbortSignal) => Promise<RangeResult>;

/** No redirects, no open-ended upstream requests, and no oversized body. */
export function httpM4aRangeReader(url: string): M4aRangeReader {
  if (!allowedAudioHost(url)) throw new ClipAudioError('source_unavailable');
  const source = new URL(url);
  if (source.username || source.password || source.port) throw new ClipAudioError('source_unavailable');

  return async (from, to, signal) => {
    if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from < 0 || to < from
        || to - from + 1 > BLOCK_BYTES) {
      throw new ClipAudioError('range_unsupported');
    }
    const boundedSignal = AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]);
    let res: Response;
    try {
      res = await fetch(url, {
        headers: { range: `bytes=${from}-${to}`, 'accept-encoding': 'identity' },
        redirect: 'error',
        signal: boundedSignal,
      });
    } catch { throw new ClipAudioError('source_unavailable'); }
    const range = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(res.headers.get('content-range') || '');
    const total = Number(range?.[3]);
    const size = Math.min(to, total - 1) - from + 1;
    const length = res.headers.get('content-length');
    if (res.status !== 206 || !range || !Number.isSafeInteger(total) || total <= from
        || Number(range[1]) !== from || Number(range[2]) !== from + size - 1
        || (length !== null && Number(length) !== size) || !res.body) {
      await res.body?.cancel().catch(() => undefined);
      throw new ClipAudioError(res.ok ? 'range_unsupported' : 'source_unavailable');
    }

    const out = Buffer.allocUnsafe(size);
    const reader = res.body.getReader();
    let offset = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (offset + value.length > size) throw new ClipAudioError('range_unsupported');
        out.set(value, offset);
        offset += value.length;
      }
      if (offset !== size) throw new ClipAudioError('source_unavailable');
      return { bytes: out, total };
    } catch (error) {
      await reader.cancel().catch(() => undefined);
      throw error instanceof ClipAudioError ? error : new ClipAudioError('source_unavailable');
    } finally { reader.releaseLock(); }
  };
}

function transcode(url: string, start: number, end: number, signal: AbortSignal): Promise<Buffer> {
  const args = [
    '-nostdin', '-v', 'error', '-xerror',
    // Fix the demuxer and disallow external tracks / other input protocols.
    '-threads', '1', '-f', 'mov', '-protocol_whitelist', 'http,tcp',
    '-enable_drefs', '0', '-use_absolute_path', '0',
    // The local proxy fills an open-ended range in finite blocks. Resume at
    // the next byte when a block ends, with the real source length unchanged.
    '-reconnect', '1', '-reconnect_streamed', '1', '-reconnect_delay_max', '1',
    '-ss', String(start), '-i', url, '-t', String(end - start),
    '-map', '0:a:0', '-vn', '-sn', '-dn', '-map_metadata', '-1', '-map_chapters', '-1',
    '-c:a', 'libmp3lame', '-b:a', '128k', '-ac', '2', '-ar', '44100', '-threads', '1',
    // The existing buildClipTag will be the only ID3 tag on the resulting file.
    '-id3v2_version', '0', '-write_id3v1', '0', '-write_xing', '0',
    '-f', 'mp3', 'pipe:1',
  ];

  return new Promise((resolve, reject) => {
    let failed = false;
    let size = 0;
    const chunks: Buffer[] = [];
    // No inherited production secrets/proxy config; no shell and no disk.
    const child = spawn('ffmpeg', args, {
      stdio: ['ignore', 'pipe', 'ignore'],
      env: { PATH: '/usr/local/bin:/usr/bin:/bin', LANG: 'C' },
      shell: false,
      signal,
      killSignal: 'SIGKILL',
    });
    child.once('error', () => { failed = true; });
    child.stdout.on('error', () => { failed = true; child.kill('SIGKILL'); });
    child.stdout.on('data', (chunk: Buffer) => {
      if (failed) return;
      size += chunk.length;
      if (size > MAX_OUTPUT_BYTES) {
        failed = true;
        child.kill('SIGKILL');
        return;
      }
      chunks.push(chunk);
    });
    // Close (rather than exit) means stdout is completely drained.
    child.once('close', (code) => {
      if (failed || code !== 0 || signal.aborted) reject(new ClipAudioError('source_unavailable'));
      else resolve(Buffer.concat(chunks, size));
    });
  });
}

/** Read the actual container bytes, let FFmpeg seek, and return raw MP3 frames. */
export async function cutM4aToMp3(read: M4aRangeReader, start: number, end: number): Promise<Buffer> {
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end - start < 1 || end - start > 600) {
    throw new ClipAudioError('out_of_range');
  }
  if (active >= MAX_CONCURRENT) throw new ClipAudioError('conversion_busy');
  active += 1;

  const job = new AbortController();
  const timeout = setTimeout(() => job.abort(), JOB_TIMEOUT_MS);
  let requested = 0;
  let total: number | null = null;
  let fatal: ClipAudioError | null = null;
  let server: ReturnType<typeof createServer> | null = null;

  // Account for attempted reads, including ones canceled by a normal seek.
  const boundedRead = async (from: number, to: number, signal: AbortSignal) => {
    if (job.signal.aborted || signal.aborted || to < from || from < 0 || requested + to - from + 1 > MAX_INPUT_BYTES) {
      throw new ClipAudioError('source_unavailable');
    }
    requested += to - from + 1;
    const part = await read(from, to, AbortSignal.any([job.signal, signal]));
    const count = part.total === null ? 0 : Math.min(to, part.total - 1) - from + 1;
    if (part.total === null || !Number.isSafeInteger(part.total) || count <= 0
        || part.bytes.length !== count || (total !== null && total !== part.total)) {
      throw new ClipAudioError('range_unsupported');
    }
    total = part.total;
    return part;
  };

  try {
    const head = await boundedRead(0, HEAD_BYTES - 1, job.signal);
    if (head.bytes.length < 12 || Buffer.from(head.bytes.subarray(4, 8)).toString('ascii') !== 'ftyp') {
      throw new ClipAudioError('unsupported_audio');
    }
    const length = head.total!;
    const tokenPath = '/' + randomBytes(24).toString('hex');

    server = createServer((req, res) => {
      // Only our FFmpeg process has this unguessable route. The upstream
      // address is held in the closure and cannot be supplied by a caller.
      if (req.socket.remoteAddress !== '127.0.0.1' || req.url !== tokenPath
          || (req.method !== 'GET' && req.method !== 'HEAD')) {
        res.writeHead(404).end();
        return;
      }
      const range = req.headers.range;
      const match = typeof range === 'string' ? /^bytes=(\d+)-(\d*)$/.exec(range) : null;
      const from = match ? Number(match[1]) : 0;
      const requestedEnd = match && match[2] ? Math.min(Number(match[2]), length - 1) : length - 1;
      if ((range && !match) || !Number.isSafeInteger(from) || !Number.isSafeInteger(requestedEnd)
          || from < 0 || from >= length || requestedEnd < from) {
        res.writeHead(416, { 'content-range': `bytes */${length}` }).end();
        return;
      }
      if (req.method === 'HEAD') {
        res.writeHead(200, {
          'content-type': 'audio/mp4', 'content-length': length, 'accept-ranges': 'bytes',
        }).end();
        return;
      }

      // Never fill an open-ended request speculatively: FFmpeg asks for the
      // next block only if it actually needs it. In particular its initial
      // metadata read cannot prefetch the episode before the user-time seek.
      const blockSize = from === 0 ? FIRST_BLOCK_BYTES : BLOCK_BYTES;
      const to = Math.min(requestedEnd, from + blockSize - 1);
      const connection = new AbortController();
      res.once('close', () => connection.abort()); // FFmpeg normally closes to seek elsewhere
      res.once('error', () => connection.abort());
      void (async () => {
        try {
          const part = await boundedRead(from, to, connection.signal);
          if (connection.signal.aborted) return;
          res.writeHead(206, {
            'content-type': 'audio/mp4',
            'content-length': part.bytes.length,
            'content-range': `bytes ${from}-${to}/${length}`,
            'accept-ranges': 'bytes',
          });
          res.end(part.bytes);
        } catch (error) {
          if (!connection.signal.aborted) {
            fatal = error instanceof ClipAudioError ? error : new ClipAudioError('source_unavailable');
            job.abort();
            res.destroy();
          }
        }
      })();
    });
    server.on('error', () => {
      fatal = new ClipAudioError('source_unavailable');
      job.abort();
    });
    await new Promise<void>((resolve, reject) => {
      server!.once('error', reject);
      server!.listen(0, '127.0.0.1', () => {
        server!.off('error', reject);
        resolve();
      });
    });

    const address = server.address() as AddressInfo;
    const audio = await transcode(`http://127.0.0.1:${address.port}${tokenPath}`, start, end, job.signal);
    if (fatal) throw fatal;
    if (!audio.length) throw new ClipAudioError('out_of_range');
    if (!readStreamInfo(audio, 0, true)) throw new ClipAudioError('source_unavailable');
    return audio;
  } catch (error) {
    throw fatal ?? (error instanceof ClipAudioError ? error : new ClipAudioError('source_unavailable'));
  } finally {
    clearTimeout(timeout);
    job.abort();
    if (server) {
      // Also terminate sockets for a canceled child, without awaiting a long
      // keep-alive timer. No service is left listening after the conversion.
      server.closeAllConnections();
      await new Promise<void>((resolve) => server!.close(() => resolve()));
    }
    active -= 1;
  }
}
