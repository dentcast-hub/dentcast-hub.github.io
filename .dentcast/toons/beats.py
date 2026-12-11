#!/usr/bin/env python3
"""Beat map of a song for toon music clips (README «کنسرت گروه دنت‌کست»).

python3 beats.py song.mp3 > beats.js

Writes three JS constants that toon-engine.js reads (beatPhase, beatHit, loudAt, onsetAt):
  BEATS  beat times in seconds (tempo from autocorrelation, each beat snapped to the nearest onset peak)
  LOUD   loudness 0..1 per frame at 30 fps
  ONS    onset strength 0..1 per frame at 30 fps
Needs only ffmpeg and numpy. The song file stays in the agent's scratch folder, never in Git.
"""
import subprocess, sys
import numpy as np

FPS, SR, HOP = 30, 22050, 512


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def main(path):
    a = load(path)
    dur = len(a) / SR
    n = 1 + (len(a) - 2048) // HOP
    win = np.hanning(2048).astype(np.float32)
    spec = np.abs(np.fft.rfft(np.stack([a[i * HOP:i * HOP + 2048] * win for i in range(n)]), axis=1))
    logs = np.log1p(spec * 10)
    flux = np.maximum(0, np.diff(logs, axis=0)).sum(1)
    flux = np.concatenate([[0], flux])
    flux = np.maximum(0, flux - np.convolve(flux, np.ones(16) / 16, 'same'))
    rate = SR / HOP
    # tempo: autocorrelation peak between 70 and 180 BPM
    ac = np.correlate(flux, flux, 'full')[len(flux) - 1:]
    lo, hi = int(rate * 60 / 180), int(rate * 60 / 70)
    lag = lo + int(np.argmax(ac[lo:hi]))
    y0, y1, y2 = ac[lag - 1], ac[lag], ac[lag + 1]
    period = (lag + .5 * (y0 - y2) / (y0 - 2 * y1 + y2 + 1e-9)) / rate  # sub-frame peak
    # phase: the offset whose comb collects the most onset energy
    best, off = -1, 0
    for k in range(lag):
        s = flux[k::lag].sum()
        if s > best:
            best, off = s, k
    def track(t0, period):
        out, t, w = [], t0, period * .15
        while t < dur:
            i0, i1 = int(max(0, t - w) * rate), int(min(dur, t + w) * rate) + 1
            seg = flux[i0:i1]
            tb = (i0 + int(np.argmax(seg))) / rate if len(seg) and seg.max() > 0 else t
            out.append(tb)
            t = tb + period
        return out
    beats = track(off / rate, period)
    # second pass: tempo from a straight-line fit of the snapped beats
    k = np.arange(len(beats)); period, t0 = np.polyfit(k, beats, 1)
    beats = [round(float(b), 2) for b in track(max(0, t0), period)]
    # per-frame loudness and onsets
    frames = int(np.ceil(dur * FPS))
    rms = np.array([np.sqrt(np.mean(a[int(f / FPS * SR):int((f + 1) / FPS * SR)] ** 2) + 1e-12) for f in range(frames)])
    db = 20 * np.log10(rms)
    loud = np.clip((db - np.percentile(db, 5)) / (np.percentile(db, 98) - np.percentile(db, 5) + 1e-9), 0, 1)
    fr = np.interp(np.arange(frames) / FPS, np.arange(len(flux)) / rate, flux)
    ons = np.clip(fr / (np.percentile(fr, 99) + 1e-9), 0, 1)
    sys.stderr.write(f'tempo {60 / period:.2f} BPM, {len(beats)} beats, {dur:.2f} s\n')
    print('const BEATS=' + str(beats) + ';')
    print('const LOUD=[' + ','.join(f'{v:.2f}' for v in loud) + '];')
    print('const ONS=[' + ','.join(f'{v:.2f}' for v in ons) + '];')


if __name__ == '__main__':
    main(sys.argv[1])
