import json, sys, os, wave
import numpy as np
J = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'turlar.json'))); F = J['fps']; sr = 44100
N = sum(r['len'] for r in J['rounds']) / F; n = int(N * sr); mix = np.zeros((n, 2)); g = np.random.default_rng(3); T = lambda d: np.arange(int(d * sr)) / sr
def add(t, s, a, pan=.5): i = int(t * sr); m = min(len(s), n - i); mix[i:i+m] += s[:m, None] * a * np.array([np.cos(pan*np.pi/2), np.sin(pan*np.pi/2)])
def lp(x, fc, hp=0): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1/sr); return np.fft.irfft(X / (1 + (f/fc)**4) * (f > hp), len(x))
ns = lambda d: g.normal(size=len(T(d))); kick = lambda: np.sin(2*np.pi*(46*T(.3) + 5*(1 - np.exp(-T(.3)*28)))) * np.exp(-T(.3)*12); hz = lambda m: 440*2**((m-69)/12)
t0 = 0
for k, r in enumerate(J['rounds']):
    la, pa, fi = J['launch']/F, r['pass']/F, r['fit']/F; x = T(pa)
    rpm = np.interp(x, [0, la, la+.12, pa], [62, 118, 150, 205]); ph = 2*np.pi*np.cumsum(rpm)/sr                       # motor: devir yükselir, havada bağırır
    e = sum(np.sin(ph*h + .6*np.sin(ph*.5)) / h**.9 for h in (1, 1.5, 2, 3, 4, 5, 7)) * (1 + .35*np.sin(ph*.5)); add(t0, np.tanh(lp(e, 2600)*.9), 1 * .13, .5)
    mix[int(t0*sr):int(t0*sr)+len(x)] *= np.interp(x, [0, la, pa], [.55, .9, 1.9])[:, None]
    y = T(.35); add(t0+la-.03, lp(ns(.35), 5000, 300)*np.exp(-y*16), .5); add(t0+la-.03, sum(np.sin(2*np.pi*q*y) for q in (523, 811, 1290))*np.exp(-y*14), .1); add(t0+la-.03, kick(), .8)   # rampa
    w = T(pa-la); add(t0+la, lp(ns(pa-la), 1500, 150)*(w/w[-1])**3, .5)                                                # üstüne gelen uğultu
    for q in np.arange(0, 1, .2): add(t0+la+(fi-la)*q, np.sin(2*np.pi*hz(74+2*int(q*5))*T(.09))*np.exp(-T(.09)*40), .2)  # siluete doğru yükselen bipler
    b = T(.9); add(t0+pa, lp(ns(.9), 700)*np.exp(-b*6), 1.5); add(t0+pa, np.sin(2*np.pi*(38*b + 9*(1-np.exp(-b*12))))*np.exp(-b*5), 1.1); add(t0+pa, lp(ns(.9), 12000, 3000)*np.exp(-b*11), .55)
    for _ in range(26): d = T(.12); add(t0+pa+.04+g.exponential(.11), np.sin(2*np.pi*g.uniform(2600, 7500)*d)*np.exp(-d*45), .1, g.random())   # cam kırıkları
    t0 += r['len']/F
for b in np.arange(0, N-.1, .5): add(b, kick(), .32); add(b, np.sin(2*np.pi*hz([33, 33, 36, 31][int(b//2) % 4])*T(.45))*np.exp(-T(.45)*4), .22)
mix = np.tanh(mix*1.25); mix *= .8/abs(mix).max(); q = int(.02*sr); mix[:q] *= np.linspace(0, 1, q)[:, None]; mix[-q:] *= np.linspace(1, 0, q)[:, None]
w = wave.open(sys.argv[1], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix*32767).astype('<i2').tobytes())
