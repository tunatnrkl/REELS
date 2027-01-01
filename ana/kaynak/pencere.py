"""80 pencere, biri hiç sönmüyor. Kusursuz döngü (16 sn).
python3 pencere.py cikti.mp4 [TOHUM] [SUTUNSATIR]   örn: python3 pencere.py ../pencere.mp4 5 F4
"""
import sys, os, subprocess, wave, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT = sys.argv[1]; SEED = int(sys.argv[2]) if len(sys.argv) > 2 else 5; ANS = sys.argv[3] if len(sys.argv) > 3 else 'F4'
W, H, FPS, TICK, NT = 1080, 1920, 30, .5, 32; TOTAL = TICK * NT; HERE = os.path.dirname(os.path.abspath(__file__))
NC, NR, CW, CH, BX, BY = 8, 10, 114, 103, 104, 452
INK, CREAM, YEL = (24, 20, 16), (255, 243, 220), (255, 203, 46)
rng = np.random.default_rng(SEED); target = (int(ANS[1:]) - 1, ord(ANS[0]) - 65)
F = lambda s: ImageFont.truetype(HERE + '/Anton.ttf', s)

# --- yanma düzeni: hedef dışında her pencere en az 2 kez söner, döngü dikişsiz
def seq():
    while True:
        a, v = [], rng.random() < .6
        while len(a) < NT: a += [v] * int(rng.integers(2, 9) if v else rng.integers(2, 6)); v = not v
        a = np.roll(a[:NT], rng.integers(NT)); off = (~a & np.roll(a, 1)).sum()
        runs = max(len(x) for x in ''.join('1' if q else '0' for q in np.r_[a, a]).split('0'))
        offs = min(len(x) for x in ''.join('1' if q else '0' for q in np.r_[a, a, a]).strip('0').split('1') if x)
        if off >= 2 and runs <= 12 and offs >= 2: return a
on = np.array([[seq() for _ in range(NC)] for _ in range(NR)]); on[target] = True
assert (on.all(2).sum() == 1) and on.all(2)[target]; print('cevap', ANS, '| anlık yanan oranı', on.mean((0, 1)).min().round(2), on.mean((0, 1)).max().round(2))

# --- sahne (2x çizilir)
S = 2; bg = Image.new('RGB', (W, H)); g = np.linspace(0, 1, H)[:, None]
sky = np.array([255, 110, 18]) * (1 - g) + np.array([255, 168, 74]) * g; bg = Image.fromarray(np.repeat(sky[:, None, :], W, 1).astype(np.uint8)).resize((W * S, H * S)); d = ImageDraw.Draw(bg)
R = lambda *a, **k: d.rectangle([v * S for v in a], **k)
for x, w, h in [(0, 74, 760), (60, 90, 930), (925, 90, 980), (1000, 80, 700)]: R(x, 1700 - h, x + w, 1700, fill=(226, 92, 20))
d.ellipse([v * S for v in (850, 372, 930, 452)], fill=CREAM)
R(BX - 24, BY - 26, BX + NC * CW + 24, 1640, fill=(44, 36, 52)); R(BX - 40, BY - 44, BX + NC * CW + 40, BY - 24, fill=INK)
R(200, BY - 100, 300, BY - 44, fill=INK); R(700, BY - 84, 706, BY - 44, fill=INK); R(676, BY - 80, 730, BY - 75, fill=INK)
R(0, 1640, W, H, fill=INK)
def win(lit, v, r):
    im = Image.new('RGB', (CW * S, CH * S), (44, 36, 52)); q = ImageDraw.Draw(im); B = lambda a, b, c, e, f: q.rectangle([a * S, b * S, c * S, e * S], fill=f)
    x0, y0, x1, y1 = 15, 11, CW - 15, CH - 15; lo = (36, 32, 48)
    B(x0 - 5, y0 - 5, x1 + 5, y1 + 5, (84, 70, 90) if not lit else (130, 92, 60)); B(x0, y0, x1, y1, YEL if lit else lo); B(x0 - 9, y1 + 5, x1 + 9, y1 + 10, (104, 88, 108))
    sh = (196, 120, 24) if lit else (27, 24, 37); cur = (255, 232, 150) if lit else (48, 43, 62); dk = (70, 40, 20) if lit else (24, 21, 33); cx = (x0 + x1) / 2
    if v in (0, 4): B(x0, y0, x0 + 15, y1, cur); B(x1 - 15, y0, x1, y1, cur)
    if v == 1: [B(x0, y0 + k * 8, x1, y0 + k * 8 + 2, sh) for k in range(5)]
    if v == 2: B(x0 + 12, y1 - 12, x0 + 28, y1, dk); [q.ellipse([(x0 + 20 + a - 8) * S, (y1 - 28 + b - 8) * S, (x0 + 20 + a + 8) * S, (y1 - 28 + b + 8) * S], fill=dk) for a, b in ((-7, 4), (7, 4), (0, -7))]
    if v == 3: q.ellipse([(x1 - 42) * S, (y1 - 23) * S, (x1 - 12) * S, (y1 + 8) * S], fill=dk); q.ellipse([(x1 - 48) * S, (y1 - 35) * S, (x1 - 29) * S, (y1 - 17) * S], fill=dk); [q.polygon([((x1 - c) * S, (y1 - 29) * S), ((x1 - c + 3.5) * S, (y1 - 41) * S), ((x1 - c + 8) * S, (y1 - 31) * S)], fill=dk) for c in (48, 38)]; B(x0, y1, x1, y1 + 4, (84, 70, 90) if not lit else (130, 92, 60))
    if v == 5: q.ellipse([(cx - 11) * S, (y0 + 18) * S, (cx + 11) * S, (y0 + 41) * S], fill=dk); q.pieslice([(cx - 23) * S, (y0 + 41) * S, (cx + 23) * S, (y1 + 30) * S], 180, 360, fill=dk); B(cx - 30, y1 + 5, cx + 30, y1 + 10, (104, 88, 108)); B(cx - 30, y1 + 10.5, cx + 30, CH, (44, 36, 52))
    if v == 6: B(cx - 1, y0, cx + 1, y0 + 12, dk); q.polygon([((cx - 5) * S, (y0 + 12) * S), ((cx + 5) * S, (y0 + 12) * S), ((cx + 15) * S, (y0 + 25) * S), ((cx - 15) * S, (y0 + 25) * S)], fill=dk)
    if v != 5: B(cx - 1.5, y0, cx + 1.5, y1, (84, 70, 90) if not lit else (150, 100, 50))
    return im
var = rng.integers(0, 7, (NR, NC)); A, B = bg.copy(), bg.copy(); mask = Image.new('L', (W, H), 0); md = ImageDraw.Draw(mask)
for i in range(NR):
    for j in range(NC):
        xy = ((BX + j * CW) * S, (BY + i * CH) * S); A.paste(win(False, var[i, j], rng), xy); B.paste(win(True, var[i, j], rng), xy)
A, B = [np.asarray(x.resize((W, H), Image.LANCZOS)).astype(np.float32) for x in (A, B)]
one = Image.new('L', (CW * 3, CH * 3), 0); ImageDraw.Draw(one).rectangle((CW + 12, CH + 8, 2 * CW - 12, 2 * CH - 12), fill=255)
halo = np.asarray(one.filter(ImageFilter.GaussianBlur(16))).astype(np.float32)[..., None] / 255 * np.array([255, 150, 30]) * .5
# sabit yazılar
T = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(T)
def line(y, parts, f):
    x = (W - sum(f.getlength(t) for t, _ in parts)) / 2
    for t, c in parts: d.text((x, y), t, font=f, fill=c, anchor='ls'); x += f.getlength(t)
line(222, [('80 ', CREAM), ('PENCERE', INK)], F(112)); line(338, [('BİRİ ', INK), ('HİÇ SÖNMÜYOR', CREAM)], F(104))
for j in range(NC): d.text((BX + (j + .5) * CW, BY - 9), 'ABCDEFGH'[j], font=F(28), fill=CREAM, anchor='mm')
for i in range(NR): d.text((BX - 8, BY + i * CH + 44), str(i + 1), font=F(28), fill=CREAM, anchor='mm')
d.rounded_rectangle((210, 1524, 870, 1616), 22, fill=YEL); d.text((W / 2, 1570), 'HANGİSİ? YORUMA YAZ', font=F(56), fill=INK, anchor='mm')
ta = np.asarray(T).astype(np.float32); al = ta[..., 3:] / 255; tc = ta[..., :3]

def frame(i):
    t = i / FPS; k = int(t / TICK); u = min(1, (t - k * TICK) / .1); a = on[..., k % NT] * 1.; p = on[..., k - 1] * 1.; L = p + (a - p) * u
    lm = np.zeros((H, W, 1), np.float32); lm[BY:BY + NR * CH, BX:BX + NC * CW, 0] = L.repeat(CH, 0).repeat(CW, 1)
    im = A + (B - A) * lm
    G = np.zeros((H, W + 2 * CW, 3), np.float32)
    for (r, c), v in np.ndenumerate(L):
        if v: G[BY + (r - 1) * CH:BY + (r + 2) * CH, BX + c * CW:BX + (c + 3) * CW] += halo * v
    im = im + G[:, CW:-CW] * (1 - .8 * lm)
    im = im * (1 - al) + tc * al
    return im.clip(0, 255).astype(np.uint8).tobytes()

def audio(path):
    sr = 44100; n = int(TOTAL * sr); mix = np.zeros((n, 2)); hz = lambda m: 440 * 2 ** ((m - 69) / 12); X = lambda q: np.arange(int(q * sr)) / sr; r = np.random.default_rng(4)
    def add(t, s, g, pan=.5): np.add.at(mix, (int(t * sr) + np.arange(len(s))) % n, s[:, None] * g * np.array([np.cos(pan * np.pi / 2), np.sin(pan * np.pi / 2)]))   # taşan kuyruk başa sarar
    def note(m, q, b=.3): x = X(q); return (np.sin(2*np.pi*hz(m)*x) + b*np.sin(4*np.pi*hz(m)*x)*np.exp(-9*x)) * np.exp(-x*4.5/q) * np.minimum(1, x*300)
    ch = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 65]]; x = X(.3); kick = np.sin(2*np.pi*(47*x + 4*(1 - np.exp(-x*28)))) * np.exp(-x*13)
    for b in range(8):
        c = ch[b % 4]; x = X(2.2); e = np.minimum(1, x/.15) * np.minimum(1, (2.2 - x)/.25)
        for j, m in enumerate(c): add(b * 2, np.sin(2*np.pi*hz(m)*x + .3*np.sin(2*np.pi*5*x)) * e, .05, .25 + .17*j)
        for s in (0, .75, 1.25): add(b * 2 + s, note(c[0] - 24, .5, .5), .38)
        for s in (0, 1): add(b * 2 + s, kick, .6)
        for s in (.5, 1.5): y = X(.13); add(b * 2 + s, np.diff(r.normal(size=len(y) + 1)) * np.exp(-y*32), .15)
    for k in range(NT):                                                   # pencere anahtarları: yanınca ince, sönünce kalın tık
        ch_ = np.argwhere(on[..., k] != on[..., k - 1]); c = ch[(k // 4) % 4]
        for q, (i, j) in enumerate(ch_[:7]):
            y = X(.03); up = on[i, j, k]; add(k * TICK + q * .012, np.sin(2*np.pi*(2600 if up else 1500)*y) * np.exp(-y*220), .13, .2 + .08*j)
        add(k * TICK, note(c[(k * 3) % 4] + 12 + 12 * (k % 2), .45), .16, .35 + .3 * (k % 2))
    m = np.tanh(mix * 1.5); m *= .7 / abs(m).max()
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m * 32767).astype('<i2').tobytes())

if OUT.endswith('.png'):
    o = Image.new('RGB', (540 * 3, 960)); [o.paste(Image.frombytes('RGB', (W, H), frame(q)).resize((540, 960), Image.LANCZOS), (540 * z, 0)) for z, q in enumerate((10, 160, 303))]; o.save(OUT); sys.exit()
from multiprocessing import Pool
wav = tempfile.mktemp('.wav'); audio(wav)
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', wav, '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:v', 'libx264', '-preset', 'fast', '-crf', '17',
    '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
with Pool(os.cpu_count()) as p:
    for b in p.imap(frame, range(int(TOTAL * FPS)), 4): ff.stdin.write(b)
ff.stdin.close(); assert ff.wait() == 0; os.remove(wav)
