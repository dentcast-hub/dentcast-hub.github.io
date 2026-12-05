"""Mix Soltan's drill whine into the voice track: python3 drill_whine.py voice.wav START END (seconds, in place)."""
import sys, wave
import numpy as np

path, d0, d1 = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
w = wave.open(path); sr, ch, sw = w.getframerate(), w.getnchannels(), w.getsampwidth()
y = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768; w.close()
assert ch == 1 and sw == 2, 'mono 16-bit wav expected'
n = int((d1 - d0) * sr); tt = np.arange(n) / sr
f = 1250 + 80 * np.sin(2 * np.pi * 6 * tt); ph = 2 * np.cumsum(f) / sr * np.pi
dr = (.55 * np.sin(ph) + .25 * np.sin(2 * ph) + .12 * np.random.default_rng(7).standard_normal(n)) * (.6 + .4 * np.sin(2 * np.pi * 3 * tt) ** 2)
env = np.minimum(1, np.minimum(tt / .08, (d1 - d0 - tt) / .15))
i0 = int(d0 * sr); m = min(n, len(y) - i0)
y[i0:i0 + m] += .10 * dr[:m] * env[:m]
w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
print(f'drill whine {d0:.2f}..{d1:.2f} s')
