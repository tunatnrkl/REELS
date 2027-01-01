import json, wave, sys, numpy as np
V = json.load(open(sys.argv[1])); SR = 44100; n = int(V['total']*SR); x = np.zeros((n, 2)); g = np.random.default_rng(2); T = lambda d: np.arange(int(d*SR))/SR; hz = lambda m: 440*2**((m-69)/12)
def add(t, s, a, pan=.5): i = int(t*SR); m = min(len(s), n-i); m > 0 and x.__setitem__(slice(i, i+m), x[i:i+m]+s[:m, None]*a*np.array([np.cos(pan*np.pi/2), np.sin(pan*np.pi/2)]))
def pop(m): t = T(.14); return np.sin(2*np.pi*(hz(m)*t+6*(1-np.exp(-t*60))/6.28))*np.exp(-t*34)
son = -1
for t, k, px in V['ev']:
    pan = .5+px/486*.35
    if k == 3: t2 = T(.03); add(t, np.sin(2*np.pi*240*t2)*np.exp(-t2*160), .09, pan)
    elif t-son > .035: add(t, pop([64, 69, 74][k]), .3, pan); son = t
b = 60/112; j = 0
while j*b < V['son']: # sade ritim
    t = T(.28); add(j*b, np.sin(2*np.pi*(48*t+3*(1-np.exp(-t*30))))*np.exp(-t*13), .5); t = T(.05); add((j+.5)*b, np.diff(g.normal(size=len(t)+1))*np.exp(-t*90), .05); t = T(.4); add(j*b, np.sin(2*np.pi*hz([45, 45, 48, 43][j//4 % 4])*t)*np.exp(-t*5), .2); j += 1
for i, m in enumerate((60, 64, 67, 72, 76)): t = T(1.6); add(V['son']+.25+i*.09, sum(np.sin(2*np.pi*hz(m)*h*t)/h**2 for h in (1, 2, 3))*np.exp(-t*2.6), .24)
t = T(2.2); z = np.fft.rfft(g.normal(size=len(t))); f = np.fft.rfftfreq(len(t), 1/SR); add(V['son']+.25, np.fft.irfft(z*np.exp(-((f-1100)/700)**2), len(t))*np.minimum(1, t*6)*np.exp(-t*1.3)*2, .25)
x = np.tanh(x*1.5); x *= .82/abs(x).max(); q = int(.2*SR); x[-q:] *= np.linspace(1, 0, q)[:, None]; w = wave.open(sys.argv[2], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
