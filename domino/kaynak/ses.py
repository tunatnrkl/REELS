import sys, json, wave
import numpy as np
Z = json.load(open(sys.argv[1])); hit, TH, TOTAL, FALL = Z['hit'], Z['TH'], Z['TOTAL'], Z['FALL']
sr = 44100; n = int(TOTAL*sr); mix = np.zeros((n+sr*4, 2)); r = np.random.default_rng(1)
T = lambda d: np.arange(int(d*sr))/sr
def add(t, s, g=1, pan=.5):
    i = int(t*sr); m = min(len(s), len(mix)-i)
    mix[i:i+m] += s[:m, None]*g*np.array([np.cos(pan*np.pi/2), np.sin(pan*np.pi/2)])
def lp(x, fc):                      # FFT alçak geçiren
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1/sr); return np.fft.irfft(X/(1+(f/fc)**4), len(x))
hz = lambda m: 440*2**((m-69)/12)
pent = [0, 2, 4, 7, 9]
# domino tıkırtısı: küçükken tiz, büyüdükçe tok; hızlandıkça hafifler
for k, t in enumerate(hit[1:]):
    u = k/131; f = 2300*(1-u)**2.2+95; d = .07+.34*u; x = T(d)
    s = np.sin(2*np.pi*(f*x+f*.012*(1-np.exp(-x*40))))*np.exp(-x*(5.5/d)) + .5*np.sin(2*np.pi*f*2.76*x)*np.exp(-x*(13/d))
    c = lp(r.normal(size=len(x)), 1200+6000*(1-u))*np.exp(-x*90)
    add(t, (s*.55+c*.9)*np.minimum(1, x*2000), .42 if k < 40 else .34, .5+.12*np.sin(k))
    m = 62+12*((k//5) % 2)+pent[k % 5]                  # üstüne ezgi
    if k < 62 or k % 2 == 0: x = T(.4); add(t, np.sin(2*np.pi*hz(m)*x)*np.exp(-x*11)*np.minimum(1, x*300), .11, .35+.3*(k % 2))
# yavaş yükselen akor zemini
for b in np.arange(0, TH, 2):
    root = [38, 43, 45, 40][int(b/2) % 4]; x = T(2.3); e = np.minimum(1, x/.3)*np.minimum(1, (2.3-x)/.3); g = .5+.7*b/TH
    for q, a in ((0, .1), (7, .05), (12, .06), (16 if root != 40 else 15, .035), (24, .03)): add(b, np.sin(2*np.pi*hz(root+q)*x)*e, a*g, .3+.05*(q % 9))
x = T(.3); kick = np.sin(2*np.pi*(46*x+5*(1-np.exp(-x*28))))*np.exp(-x*12)
for b in np.arange(hit[0], TH, .5): add(b, kick, .25+.25*b/TH)
# finale: yükselen hışırtı, galaksi devrilir, darbe
im = TH+FALL; d = 3.2; x = T(d); add(im-d, lp(r.normal(size=len(x)), 1500)*(x/d)**3, .5)
x = T(FALL); add(TH, np.sin(2*np.pi*(260*x-85*x**2/FALL*1.0))*(x/FALL)**1.5*np.minimum(1, (FALL-x)/.03), .16)
x = T(2.5); add(im, np.sin(2*np.pi*(34*x+9*(1-np.exp(-x*9))))*np.exp(-x*2.1), 1.1); add(im, lp(r.normal(size=len(x)), 700)*np.exp(-x*3.5), .7)
for q, m in enumerate([50, 57, 62, 66, 69, 74, 78, 81, 86]): x = T(3.2); add(im+.05+q*.07, np.sin(2*np.pi*hz(m)*x)*np.exp(-x*1.6)*np.minimum(1, x*200), .13, .2+.07*q)
mix = np.tanh(mix[:n]*1.35); mix *= .84/abs(mix).max(); f = int(.6*sr); mix[-f:] *= np.linspace(1, 0, f)[:, None]
w = wave.open(sys.argv[2], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix*32767).astype('<i2').tobytes())
