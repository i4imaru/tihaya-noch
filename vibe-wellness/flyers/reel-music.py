# An original, gentle track for the reel: kalimba, soft pad, bass, shaker, sea. 100 bpm, 8 bars, 19.2 s.
import sys, wave
import numpy as np
R, BEAT, L = 44100, .6, 19.2
n = int(R * L); mix = np.zeros((n, 2)); rng = np.random.default_rng(9)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def put(sig, at, gain=1, pan=0):
    i = int(at * R); sig = sig[:max(0, n - i)]
    mix[i:i + len(sig), 0] += sig * gain * np.cos((pan + 1) * np.pi / 4); mix[i:i + len(sig), 1] += sig * gain * np.sin((pan + 1) * np.pi / 4)
def kalimba(m, d=1.7):
    t = np.arange(int(R * d)) / R; f = hz(m)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.4) + .28 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 6) + .12 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t * 26)
    return s * np.minimum(1, t / .003) * np.minimum(1, (d - t) / .1)
def pad(ms, d):
    t = np.arange(int(R * d)) / R; s = 0
    for m in ms:
        for det in (-.06, .05): s = s + np.sin(2 * np.pi * hz(m + det) * t + m) + .22 * np.sin(4 * np.pi * hz(m + det) * t)
    return s * np.minimum(1, t / .6) * np.minimum(1, (d - t) / .7)
def smooth(x, k): return np.convolve(x, np.ones(k) / k, 'same')
# G  D  Em  C, twice
chords = [(43, [67, 71, 74], [79, 83, 86, 81, 83, 86, 91, 86]), (38, [66, 69, 74], [78, 81, 86, 81, 78, 81, 88, 86]),
          (40, [64, 67, 71], [79, 83, 88, 83, 79, 83, 86, 83]), (36, [64, 67, 72], [79, 84, 88, 84, 79, 84, 86, 83])]
for bar in range(8):
    bass, ch, tune = chords[bar % 4]; t0 = bar * 4 * BEAT; last = bar == 7
    put(pad(ch, 4 * BEAT + .7), t0, .034)
    for b in (0, 1.5, 2.5) if not last else (0,):
        t = np.arange(int(R * .9)) / R; put((np.sin(2 * np.pi * hz(bass) * t) + .3 * np.sin(4 * np.pi * hz(bass) * t)) * np.exp(-t * 3) * np.minimum(1, t / .008), t0 + b * BEAT, .22)
    for i, m in enumerate(tune):
        if last and i > 3: break
        if bar < 1 and i % 2: continue
        put(kalimba(m - 12), t0 + i * BEAT / 2 + rng.uniform(0, .008), .2 * (1 if i % 2 == 0 else .72), .45 * np.sin(i * 1.7))
    if 1 <= bar < 7:
        for i in range(8):
            t = np.arange(int(R * .07)) / R; x = rng.normal(size=len(t)); put((x - smooth(x, 5)) * np.exp(-t * 60), t0 + i * BEAT / 2, .035 if i % 2 else .018, .3)
for i, m in enumerate((67, 71, 74, 79)): put(kalimba(m, 3), 7 * 4 * BEAT + 2 * BEAT + i * .07, .17, i * .2 - .3)
# paper swish on every scene change
for c in (4.8, 7.2, 9.6, 12, 14.4):
    d = .7; t = np.arange(int(R * d)) / R; x = rng.normal(size=len(t)); x = smooth(x, 4) - smooth(x, 40); put(x * np.sin(np.pi * t / d) ** 2, c - .4, .06)
# sea
x = smooth(rng.normal(size=n), 28); t = np.arange(n) / R; x = x / x.std()
mix += (x * (.5 + .5 * np.sin(2 * np.pi * t / 6.4 - 1.3)) * .012 + x * .004)[:, None]
# a little room
for delay, g in ((.031, .16), (.047, .13), (.083, .1), (.151, .07), (.24, .05)):
    k = int(delay * R); wet = np.zeros_like(mix); wet[k:] = mix[:-k][:, ::-1]; mix += wet * g
mix *= np.minimum(1, np.minimum(t / .05, (L - t) / 1.3))[:, None]
mix = np.tanh(mix / np.abs(mix).max() * 1.25); mix *= .84 / np.abs(mix).max()
w = wave.open(sys.argv[1], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((mix * 32767).astype('<i2').tobytes()); w.close()
