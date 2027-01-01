import json, wave, sys, os, numpy as np, soundfile as sf
V = json.load(open(sys.argv[1])); D = os.path.dirname(os.path.abspath(__file__)); SR = 44100; n = int(len(V['F'])/30*SR); x, v = np.zeros((n, 2)), np.zeros(n); g = np.random.default_rng(2); T = lambda d: np.arange(int(d*SR))/SR; hz = lambda m: 440*2**((m-69)/12)
def add(t, s, a, pan=.5): i = int(t*SR); m = min(len(s), n-i); m > 0 and x.__setitem__(slice(i, i+m), x[i:i+m]+s[:m, None]*a*np.array([np.cos(pan*np.pi/2), np.sin(pan*np.pi/2)]))
def gur(d, lo, hi): t = T(d); z = np.fft.rfft(g.normal(size=len(t))); f = np.fft.rfftfreq(len(t), 1/SR); return np.fft.irfft(z*(f > lo)/(1+(f/hi)**4), len(t))
son = -1
for t, k, q in V['ev']:
    if t-son < .03: continue
    son = t; pan = float(np.clip(.5+q*.35, .1, .9)) if k != 2 else .5
    if k == 0: d = T(.07); add(t, np.sin(2*np.pi*(900+300*g.random())*d)*np.exp(-d*70), .2, pan)
    elif k == 1: d = T(.2); add(t, np.sin(2*np.pi*(330*d+18*(1-np.exp(-d*25))/6.28*3))*np.exp(-d*18), .42, pan)
    elif k == 2: d = T(.6); add(t, np.sin(2*np.pi*(620*d-420*d*d))*np.exp(-d*5), .28)
    else: d = T(.09); add(t, np.sin(2*np.pi*hz([72, 76, 79][k-3])*d)*np.exp(-d*48), .13, pan)
if V['oyun'] == 'zemin':
    for t in sorted(V['dus']):
        if t < 1e8: d = T(.12); add(t, np.sin(2*np.pi*(150*d-300*d*d))*np.exp(-d*30), .3)
b = .5; j = 0
while j*b < V['son']:
    if V['oyun'] == 'saha' and j*b >= 10 or j*b > V['son']-4: ek = [0, .25]
    else: ek = [0]
    for q in ek: d = T(.26); add(j*b+q, np.sin(2*np.pi*(48*d+3*(1-np.exp(-d*30))))*np.exp(-d*13), .5)
    d = T(.05); add((j+.5)*b, gur(.05, 5000, 14000)*np.exp(-d*80), .12); d = T(.4); add(j*b, np.sin(2*np.pi*hz([45, 45, 48, 43][j//4 % 4])*d)*np.exp(-d*5), .2); j += 1
S = V['son']
for i, m in enumerate((60, 64, 67, 72)): d = T(1.5); add(S+.05+i*.07, sum(np.sin(2*np.pi*hz(m)*h*d)/h**2 for h in (1, 2, 3))*np.exp(-d*3), .2)
d = T(2.); add(S+.05, gur(2., 300, 2400)*np.minimum(1, d*8)*np.exp(-d*1.2), .22)
for t, k, *_ in V['konus']:
    w, r = sf.read(f'{D}/ses/{k}.wav'); w = np.interp(np.arange(0, len(w)/r, 1/SR), np.arange(len(w))/r, w); i = int(t*SR); m = min(len(w), n-i); v[i:i+m] += w[:m]
e = np.convolve(abs(v), np.ones(4410)/4410, 'same'); x = x*(1-.6*np.clip(e/.06, 0, 1))[:, None]*.8+v[:, None]*1.0
x = np.tanh(x*1.5); x *= .83/abs(x).max(); q = int(.06*SR); x[-q:] *= np.linspace(1, 0, q)[:, None]; w = wave.open(sys.argv[2], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
