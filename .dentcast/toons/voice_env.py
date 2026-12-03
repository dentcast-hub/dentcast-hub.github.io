"""Write env.js (mouth loudness per frame, 30 fps) from the final voice track: python3 voice_env.py voice.wav env.js"""
import sys, wave
import numpy as np

w = wave.open(sys.argv[1])
sr, ch = w.getframerate(), w.getnchannels()
a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
if ch > 1:
    a = a.reshape(-1, ch).mean(1)
hop = sr // 30
n = len(a) // hop + 2
e = np.array([np.sqrt(np.mean(a[max(0, i * hop - hop // 2):i * hop + hop // 2] ** 2)) if i * hop < len(a) else 0.0 for i in range(n)])
e = np.nan_to_num(e)
ref = np.percentile(e[e > 0.01], 90)
e = np.clip(e / ref, 0, 1)
e = np.where(e < .08, 0, e)
open(sys.argv[2] if len(sys.argv) > 2 else 'env.js', 'w').write('const ENV=[' + ','.join(f'{x:.2f}' for x in e) + '];\n')
print(n, 'frames')
