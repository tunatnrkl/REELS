"""python3 ses.py telefon cikti.wav : anlatım + sentez müzik + efektler"""
import sys, json, wave, numpy as np, soundfile as sf
ad, out = sys.argv[1:3]; Z = json.load(open(f'{ad}/zaman.json')); v, sv = sf.read(f'{ad}/anlatim.wav'); SR = 44100; sure = round((Z['sure']+.5)*30)/30; n = int(sure*SR); g = np.random.default_rng(4)
v = np.interp(np.arange(0, len(v)/sv, 1/SR), np.arange(len(v))/sv, v)[:n]; v = np.pad(v, (0, n-len(v))); S = {s['k']: s for s in Z['s']}; at = lambda k, i=0: S[k]['w'][i][1]; T = lambda d: np.arange(int(d*SR))/SR
fx, mz = np.zeros(n), np.zeros(n)
def add(b, t, s, a): i = max(0, int(t*SR)); m = min(len(s), n-i); m > 0 and b.__setitem__(slice(i, i+m), b[i:i+m]+s[:m]*a)
def bp(x, lo, hi): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1/SR); return np.fft.irfft(X/(1+(f/hi)**4)*(f**4/(f**4+lo**4)), len(x))
def vus(d=.5, hi=2600): t = T(d); return bp(g.normal(size=len(t)), 300, hi)*np.sin(np.pi*t/d)**2
def tik(f=1500): t = T(.08); return np.sin(2*np.pi*f*t)*np.exp(-t*60)+bp(g.normal(size=len(t)), 1500, 8000)*np.exp(-t*90)*.6
def tok(f=70): t = T(.3); return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*30))))*np.exp(-t*16)+bp(g.normal(size=len(t)), 60, 700)*np.exp(-t*26)*.5
def can(f): t = T(.9); return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(4+h*2))/h for h in (1, 2, 3.01))
hz = lambda m: 440*2**((m-69)/12)
for s in Z['s'][1:]: add(fx, s['a']-.28, vus(.45), .16)
if ad == 'telefon':
    for t in (at('kanca', 2)-.1, at('dene1', 3)-.08, S['dene2']['a']+.25, S['son']['a']+.6, S['son']['a']+2.9): add(fx, t, vus(.5, 3600), .3); add(fx, t+1.25, tok(), .55)
    b = at('uzay3', 0); [add(fx, b+k*.9+.5, vus(.35, 5000), .14) for k in range(4)]
    add(fx, at('eksen1', 4), can(880), .12); add(fx, at('eksen3', 5), can(988), .12); add(fx, at('eksen2', 5), tok(50), .7); add(fx, at('kalem', 7)+1.1, tok(90), .5); add(fx, at('dunya', 8), can(784), .14)
else:
    def say(k, a, b, n0, n1, f0): [add(fx, a+(b-a)*(i+1)/(n1-n0), tik(f0*2**((n0+i)/18)), .16) for i in range(n1-n0)]
    A = lambda k: S[k]['a']; i = [s['k'] for s in Z['s']]; D = lambda k: (Z['s'][i.index(k)+1]['a']-A(k)); K = lambda k, a, b, x, y: say(k, A(k)+a, A(k)+D(k)-b, x, y, 500)
    K('kanca', .25, .55, 34, 42); [add(fx, at('ince', 9)-.2+j*.78+.3, tok(140), .35) for j in range(3)]; K('k7', .05, .65, 3, 7); K('k14', .1, .9, 7, 14); K('k23', .1, .75, 14, 23); K('k27', .1, .7, 23, 27); K('k30', .05, .6, 27, 30); say('k42', A('k42')+.05, at('k42', 1)+.95, 30, 42, 500); add(fx, at('k42', 1)+.95, tok(45), .9); add(fx, at('k42', 1)+.95, can(523), .2)
    say('rekor', at('rekor', 11), A('rekor')+D('rekor')-.35, 5, 12, 500); add(fx, A('rekor')+D('rekor')-.35, can(784), .2); say('evren', A('evren'), at('evren', 4), 42, 72, 300); add(fx, at('evren', 4), tok(40), .9)
# müzik: sakin arpej + yumuşak bas
ak = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]]; vr = 60/96/2
for j in range(int(sure/vr)+1):
    c = ak[(j//16) % 4]; t = T(.5); add(mz, j*vr, np.sin(2*np.pi*hz(c[[0, 2, 1, 3, 2, 1, 3, 2][j % 8]]+12)*t)*np.exp(-t*9), .16)
    if j % 4 == 0: t = T(1.1); add(mz, j*vr, np.sin(2*np.pi*hz(c[0]-12)*t)*np.exp(-t*2.6)*np.minimum(1, t*80), .34); add(mz, j*vr, tok(48), .16)
    if j % 2: add(mz, j*vr, bp(g.normal(size=len(T(.05))), 5000, 12000)*np.exp(-T(.05)*80), .05)
e = np.convolve(abs(v), np.ones(4410)/4410, 'same'); duck = 1-.5*np.clip(e/.08, 0, 1); v = bp(v, 70, 15000)
x = np.tanh((v*1.15+fx*.55+mz*.55*duck)*1.35); x *= .84/abs(x).max(); q = int(.15*SR); x[-q:] *= np.linspace(1, 0, q)
w = wave.open(out, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
