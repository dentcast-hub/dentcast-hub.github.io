#!/usr/bin/env python3
"""Shorten only true silences in a voice file; never cut or speed up words.

    python3 tighten.py voice.wav tight.wav [--db -50] [--min 0.2] [--keep 0.09]

Silences are found with ffmpeg silencedetect at --db (default -50 dB, so quiet word
endings count as speech) lasting at least --min seconds; each keeps --keep seconds on
both sides. Prints the cut list and a map old_time -> new_time to retime LINES.
"""
import argparse, re, subprocess, json

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--db', type=float, default=-50); ap.add_argument('--min', type=float, default=0.2)
ap.add_argument('--keep', type=float, default=0.09)
a = ap.parse_args()

log = subprocess.run(['ffmpeg', '-hide_banner', '-i', a.src, '-af', f'silencedetect=n={a.db}dB:d={a.min}', '-f', 'null', '-'],
                     capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
dur = float(re.search(r'Duration: (\d+):(\d+):([\d.]+)', log).groups()[2]) + 60 * int(re.search(r'Duration: (\d+):(\d+)', log).group(2))
cuts = [(s + a.keep, e - a.keep) for s, e in zip(st, en) if s > 0.05 and e < dur - 0.05 and e - s > 2 * a.keep]
keep, t = [], 0.0
for s, e in cuts:
    keep.append((t, s)); t = e
keep.append((t, dur))
parts = ''.join(f'[0:a]atrim={s:.3f}:{e:.3f},asetpts=PTS-STARTPTS[a{i}];' for i, (s, e) in enumerate(keep))
fc = parts + ''.join(f'[a{i}]' for i in range(len(keep))) + f'concat=n={len(keep)}:v=0:a=1[o]'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', a.src, '-filter_complex', fc, '-map', '[o]', a.out], check=True)

def m(x):
    removed = sum(e - s for s, e in cuts if e <= x) + sum(x - s for s, e in cuts if s < x < e)
    return round(x - removed, 2)
print(json.dumps({'duration_before': round(dur, 2), 'duration_after': m(dur), 'cuts': [[round(s, 3), round(e, 3)] for s, e in cuts]}, indent=1))
print('map: old -> new; use it on every LINES time measured on the original file')
for s, e in cuts:
    print(f'  {e:.2f} -> {m(e):.2f}')
