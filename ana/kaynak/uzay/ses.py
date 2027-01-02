import json, wave, sys, os, numpy as np, soundfile as sf
V = json.load(open(sys.argv[1])); D = os.path.dirname(os.path.abspath(__file__)); SR = 44100; n = int(V['sure']*SR); S = V['son']; x, v = np.zeros((n+SR*5, 2)), np.zeros(n); g = np.random.default_rng(2); T = lambda d: np.arange(int(d*SR))/SR; hz = lambda m: 440*2**((m-69)/12)
def add(t, s, a, pan=.5): i = max(0, int(t*SR)); m = min(len(s), len(x)-i); x[i:i+m] += s[:m, None]*a*np.array([np.cos(pan*np.pi/2), np.sin(pan*np.pi/2)])
def lp(s, fc): X = np.fft.rfft(s); f = np.fft.rfftfreq(len(s), 1/SR); return np.fft.irfft(X/(1+(f/fc)**4), len(s))
pent = [0, 2, 4, 7, 9]
for q, o in enumerate(V['ev']):
    t, k, u = o['t'], o['k'], o.get('u', 0)
    if k == 'zip': d = T(.22); f = 520*(1-u)+170; add(t, np.sin(2*np.pi*(f*d+f*.5*d*d/.22))*np.exp(-d*16)*np.minimum(1, d*900), .34, .45+.1*(q % 2)); d = T(.3); add(t, np.sin(2*np.pi*hz(62+pent[q % 5]+12*(q//5 % 2))*d)*np.exp(-d*12), .12)
    elif k == 'gec': [add(t+i*.07, np.sin(2*np.pi*hz(m)*T(.5))*np.exp(-T(.5)*8), .17, .4+.1*i) for i, m in enumerate((74, 81))]
    elif k == 'vin': d = T(.75); add(t, lp(g.normal(size=len(d)), 1700-900*u)*np.sin(np.pi*d/.75)**2, .3)
    elif k == 'yut': d = T(.5); f = 190-70*u; add(t, np.sin(2*np.pi*(f*d-f*.55*d*d/.5))*np.exp(-d*8)*np.minimum(1, d*400), .75); d = T(.1); add(t, lp(g.normal(size=len(d)), 900)*np.exp(-d*40), .7)
    elif k == 'kon': d = T(.5); f = 190*(1-u)+48; add(t, np.sin(2*np.pi*(f*d+3*(1-np.exp(-d*30))))*np.exp(-d*9), .75); add(t, lp(g.normal(size=len(d)), 1100)*np.exp(-d*35), .5); add(t, np.sin(2*np.pi*hz(62+pent[q % 5]+12*(q//5 % 2))*d)*np.exp(-d*7), .15)
    elif k == 'geri': d = T(1.9); add(t, np.sin(2*np.pi*(120*d+230*d*d/1.9))*np.sin(np.pi*d/1.9), .16); add(t, lp(g.normal(size=len(d)), 2200)*(d/1.9)**2*np.minimum(1, (1.9-d)*12), .35)
    elif k == 'son':
        d = T(1.6); add(t-1.6, lp(g.normal(size=len(d)), 1700)*(d/1.6)**3, .45); d = T(2.2); add(t, np.sin(2*np.pi*(36*d+8*(1-np.exp(-d*10))))*np.exp(-d*2.4), 1); add(t, lp(g.normal(size=len(d)), 800)*np.exp(-d*4), .6)
        for i, m in enumerate([50, 57, 62, 66, 69, 74, 78, 81]): d = T(2.6); add(t+.04+i*.06, np.sin(2*np.pi*hz(m)*d)*np.exp(-d*1.7)*np.minimum(1, d*200), .13, .25+.07*i)
for b in np.arange(0, S, 2):
    root = [38, 43, 45, 40][int(b/2) % 4]; L = min(2.3, S-b+.1); d = T(L); e = np.minimum(1, d/.3)*np.minimum(1, np.maximum(0, L-d)/.1)
    for q, a in ((0, .1), (7, .05), (12, .06), (16 if root != 40 else 15, .035), (24, .03)): add(b, np.sin(2*np.pi*hz(root+q)*d)*e, a*(.55+.6*b/S), .3+.05*(q % 9))
for b in np.arange(0, S-.3, .5): d = T(.3); add(b, np.sin(2*np.pi*(46*d+5*(1-np.exp(-d*28))))*np.exp(-d*12), .3+.25*b/S); d = T(.05); add(b+.25, g.normal(size=len(d))*np.exp(-d*90), .035)
x = x[:n]
for t, k in V['konus']:
    w, r = sf.read(f'{D}/ses/{k}.wav'); w = np.interp(np.arange(0, len(w)/r, 1/SR), np.arange(len(w))/r, w); i = int(t*SR); m = min(len(w), n-i); m < len(w) and print('ses kesildi', k, (len(w)-m)/SR); v[i:i+m] += w[:m]
e = np.convolve(abs(v), np.ones(4410)/4410, 'same'); x = x*(1-.6*np.clip(e/.06, 0, 1))[:, None]*.8+v[:, None]
x = np.tanh(x*1.4); x *= .83/abs(x).max(); q = int(.06*SR); x[-q:] *= np.linspace(1, 0, q)[:, None]; w = wave.open(sys.argv[2], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
