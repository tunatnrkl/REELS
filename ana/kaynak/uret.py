"""Tablo tahmin reels'i: dolan her kutu 4'e bölünür, 1 piksele kadar.
Kullanım: python3 uret.py yildizli-gece.png "YILDIZLI GECE" "Vincent van Gogh · 1889" cikti.mp4
"""
import sys, os, subprocess, wave, tempfile
import numpy as np
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFont

SRC, NAME, ARTIST, OUT = sys.argv[1:5]
HERE = os.path.dirname(os.path.abspath(__file__))
W, H, N, FPS = 1080, 1920, 1024, 30
X0, Y0 = 28, 452
FILL_END, REVEAL, TOTAL = 13.2, 16.0, 19.0     # dolma biter / cevap / video sonu
BG, INK, CREAM = (255, 122, 26), (24, 20, 16), (255, 243, 220)
YEL, RED, DARK = (255, 203, 46), (214, 40, 57), (20, 18, 24)
rng = np.random.default_rng(7)
art = np.asarray(Image.open(SRC).convert('RGB').resize((N, N))).astype(np.float32)
F = lambda s: ImageFont.truetype(HERE + '/Anton.ttf', s)
FT = {s: F(s) for s in (30, 34, 40, 46, 52, 60, 84, 96, 104, 116)}

# --- her seviyenin ortalama renkleri
avg = [None] * 11
avg[10] = art
for L in range(9, -1, -1):
    a = avg[L + 1]
    avg[L] = (a[::2, ::2] + a[1::2, ::2] + a[::2, 1::2] + a[1::2, 1::2]) / 4

# --- boyama yolları: top duvardan duvara gider, en çok boş alanı kapatan yönü seçer
R, BALL = .15, .072
def template(seed, res):
    r = np.random.default_rng(seed)
    g = (np.arange(64) + .5) / 64
    gx, gy = np.meshgrid(g, g)
    def cap(p, q, x, y):
        d = q - p
        s = np.clip(((x - p[0]) * d[0] + (y - p[1]) * d[1]) / (d @ d + 1e-9), 0, 1)
        return np.hypot(x - p[0] - s * d[0], y - p[1] - s * d[1]) < R
    def wall(side, v):
        lo, hi = BALL, 1 - BALL
        v = lo + v * (hi - lo)
        return np.array([(lo, v), (hi, v), (v, lo), (v, hi)][side])
    pts, side = [np.array([.5, .5])], -1
    done = np.zeros((64, 64), bool)
    while done.mean() < .985 and len(pts) < 30:
        best = None
        for _ in range(24):
            s = r.integers(4)
            if s == side: continue
            q = wall(s, r.random()); m = cap(pts[-1], q, gx, gy)
            k = (m & ~done).sum() / (np.linalg.norm(q - pts[-1]) + .15)
            if best is None or k > best[0]: best = (k, s, q, m)
        _, side, q, m = best
        pts.append(q); done |= m
    pts = np.array(pts)
    cum = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]
    cum = cum / cum[-1]
    g = (np.arange(res) + .5) / res
    x, y = np.meshgrid(g.astype(np.float32), g.astype(np.float32))
    T = np.full((res, res), .985, np.float32)
    for u in np.linspace(0, 1, 500)[::-1]:
        bx, by = np.interp(u, cum, pts[:, 0]), np.interp(u, cum, pts[:, 1])
        a, b = [slice(max(0, int((c - R) * res)), int((c + R) * res) + 2) for c in (by, bx)]
        t = T[a, b]; t[(x[a, b] - bx) ** 2 + (y[a, b] - by) ** 2 < R * R] = u * .985
    return T, pts, cum
NT = 12
tpl = [[template(100 * L + i, N >> L) for i in range(1 if L == 0 else 4 if L == 1 else NT)] for L in range(7)]

# --- zaman çizelgesi
base = [2.7, 2.1, 1.7, 1.25, .95, .75, .6, .5, .42, .36]
birth, end, pick = [np.zeros((1, 1))], [], []
up = lambda a: a.repeat(2, 0).repeat(2, 1)
for L in range(10):
    n = 1 << L
    d = base[L] * (rng.uniform(.62, 1.4, (n, n)) if L else np.ones((1, 1)))
    end.append(birth[L] + d); birth.append(up(end[L]))
    pick.append(rng.integers(len(tpl[L]), size=(n, n)) if L < 7 else None)
k = (FILL_END - base[0]) / (birth[10].max() - base[0])
warp = lambda a: np.where(a <= base[0], a, base[0] + (a - base[0]) * k)
birth = [warp(b).astype(np.float32) for b in birth]; end = [warp(e).astype(np.float32) for e in end]
splits = np.sort(np.concatenate([e.ravel() for e in end]))
TM = []
for L in range(7):
    n, r = 1 << L, N >> L
    stack = np.stack([t[0] for t in tpl[L]])
    TM.append(stack[pick[L]].transpose(0, 2, 1, 3).reshape(N, N))
big = lambda a: a if a.shape[0] == N else a.repeat(N // a.shape[0], 0).repeat(N // a.shape[0], 1)

def center(d, y, parts, f, sp=0):
    w = sum(f.getlength(t) for t, _ in parts); x = (W - w) / 2
    for t, c in parts:
        d.text((x, y), t, font=f, fill=c, anchor='ls'); x += f.getlength(t)
def pill(d, cy, t, bg, fg, f=None):
    f = f or FT[46]; w = f.getlength(t) / 2 + 34
    d.rounded_rectangle((W / 2 - w, cy - 38, W / 2 + w, cy + 38), 20, fill=bg)
    d.text((W / 2, cy), t, font=f, fill=fg, anchor='mm')
dots = lambda n: f'{n:,}'.replace(',', '.')

def board(t):
    img = np.empty((N, N, 3), np.float32); img[:] = DARK
    grid = np.zeros((N, N), bool); balls = []
    for L in range(11):
        act = birth[L] <= t
        if not act.any(): break
        if L < 10 and (end[L] <= t).all(): continue
        c = big(avg[L]); a = big(act)
        if L < 7:
            fr = np.clip((t - birth[L]) / (end[L] - birth[L]), 0, 1)
            paint = (TM[L] <= big(fr)) & a
            if L: img[a] = big(avg[L - 1])[a] * .28 + np.array(DARK) * .3
            img[paint] = c[paint]
            s = N >> L
            if s >= 16:
                w = 3 if s >= 128 else 2 if s >= 64 else 1
                e = np.arange(N) % s; e = (e < w) | (e >= s - w)
                grid = np.where(a, e[:, None] | e[None, :], grid)
            if s >= 32:
                for i, j in np.argwhere(act & (fr < 1)):
                    _, p, cu = tpl[L][pick[L][i, j]]
                    u = min(fr[i, j] / .985, 1)
                    balls.append(((j + np.interp(u, cu, p[:, 0])) * s, (i + np.interp(u, cu, p[:, 1])) * s, s * BALL))
        else:
            img[a] = c[a]; grid &= ~a
    # ızgara sadece büyük kutularda belirgin
    lv = np.where(grid)
    img[lv] = img[lv] * .35 + np.array(CREAM, np.float32) * .65
    im = Image.fromarray(img.clip(0, 255).astype(np.uint8))
    if balls:
        S = 2; lay = Image.new('RGBA', (N * S, N * S), CREAM + (0,)); d = ImageDraw.Draw(lay)
        for x, y, r in balls:
            for q, al in ((r * 1.7, 80), (r, 255)):
                d.ellipse([(x - q) * S, (y - q) * S, (x + q) * S, (y + q) * S], fill=CREAM + (al,))
        lay = lay.resize((N, N), Image.BOX); im.paste(lay, (0, 0), lay)
    return im

def frame(i):
    t = i / FPS
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    center(d, 246, [('BU HANGİ ', INK), ('TABLO?', CREAM)], FT[116])
    center(d, 318, [('DOLAN HER KUTU ', INK), ("4'E BÖLÜNÜYOR", CREAM)], FT[52])
    rev = t >= REVEAL
    if t < base[0]:
        pill(d, 385, f'İLK TAHMİNİN NE?  {3 - int(t / base[0] * 3)}', YEL, INK)
    elif not rev:
        left = int(np.ceil(REVEAL - t - 1e-6))
        pill(d, 385, f'CEVABA  0:{left:02d}', RED if left <= 3 else INK, CREAM)
    else: pill(d, 385, 'BİLDİN Mİ?', YEL, INK)
    b = 12 if rev else 8
    d.rounded_rectangle((X0 - b, Y0 - b, X0 + N + b - 1, Y0 + N + b - 1), 10, fill=YEL if rev else INK)
    b = board(t) if t < FILL_END + .05 else Image.fromarray(art.astype(np.uint8))
    im.paste(b, (X0, Y0))
    if rev:
        fl = max(0, 1 - (t - REVEAL) / .3)
        if fl: im.paste(Image.blend(b, Image.new('RGB', b.size, CREAM), fl * .8), (X0, Y0))
        s = 104; e = min(1, (t - REVEAL) / .22); pop = 1 + .25 * (1 - e) ** 2
        lab = Image.new('RGBA', (W, 180), (0, 0, 0, 0)); ld = ImageDraw.Draw(lab)
        f = FT[s]; w = f.getlength(NAME) / 2 + 40
        ld.rounded_rectangle((W / 2 - w, 10, W / 2 + w, 165), 22, fill=INK)
        ld.text((W / 2, 87), NAME, font=f, fill=YEL, anchor='mm')
        if pop > 1.001: lab = lab.resize((int(W * pop), int(180 * pop)), Image.LANCZOS)
        im.paste(lab, ((W - lab.width) // 2, 1590 - lab.height // 2), lab)
        center(d, 1740, [(ARTIST, INK)], FT[46])
    else:
        n = 1 + 3 * int(np.searchsorted(splits, t, 'right'))
        # en yaygın kutu boyu
        area = [((birth[L] <= t) & ((end[L] > t) if L < 10 else True)).mean() for L in range(11)]
        px = N >> int(np.argmax(area))
        d.text((W / 2, 1602), dots(n), font=FT[116], fill=CREAM, anchor='ms')
        center(d, 1662, [('KUTU', INK), (f'   ·   HER BİRİ {px} PİKSEL', INK)], FT[40])
    return im.tobytes()

def audio(path):
    sr = 44100; n = int(TOTAL * sr); mix = np.zeros((n + sr * 3, 2)); r = np.random.default_rng(3)
    def add(t, s, g=1, pan=.5):
        i = int(t * sr); m = min(len(s), len(mix) - i)
        mix[i:i + m] += s[:m, None] * g * np.array([np.cos(pan * np.pi / 2), np.sin(pan * np.pi / 2)])
    def pluck(f, d=.35):
        x = np.arange(int(d * sr)) / sr
        return (np.sin(2 * np.pi * f * x) + .35 * np.sin(4 * np.pi * f * x) * np.exp(-9 * x) + .12 * np.sin(8 * np.pi * f * x) * np.exp(-25 * x)) * np.exp(-x * 5 / d) * np.minimum(1, x * 400)
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    pent = [0, 3, 5, 7, 10]
    deg = lambda k: hz(50 + 12 * (k // 5) + pent[k % 5])
    # top sekmeleri (ilk 4 seviye), yoğunluk sınırı ile
    ev = []
    for L in range(5):
        for i, j in np.ndindex(1 << L, 1 << L):
            _, p, cu = tpl[L][pick[L][i, j]]
            for c, q in zip(cu[1:-1], p[1:-1]):
                ev.append((birth[L][i, j] + c * .985 * (end[L][i, j] - birth[L][i, j]), L, (j + q[0]) / (1 << L), (i + q[1]) / (1 << L)))
    ev.sort(); last = -1
    for t, L, x, y in ev:
        if t - last < .05: continue
        last = t
        add(t, pluck(deg(4 + 2 * L + int((1 - y) * 5)), .3), .16, .2 + .6 * x)
    for L in range(4):                                    # bölünme akoru
        for e, _ in zip(np.sort(end[L].ravel()), range(8)):
            for q in (0, 2, 4): add(e, pluck(deg(5 + q + L), .6), .1)
    # piksel yağmuru: bölünme yoğunluğuna bağlı ince taneler
    for t in np.arange(base[0] + 3, FILL_END, .045):
        p = (t - base[0]) / (FILL_END - base[0])
        add(t + r.uniform(0, .02), pluck(deg(int(8 + 9 * p + r.integers(-2, 4))), .16), .05 + .04 * p, r.uniform(.1, .9))
    # kalp atışı gibi bas + akor zemini
    def kick():
        x = np.arange(int(.3 * sr)) / sr
        return np.sin(2 * np.pi * (48 * x + 5 * (1 - np.exp(-x * 28)))) * np.exp(-x * 13)
    for b in np.arange(0, REVEAL - .3, .5): add(b, kick(), .55)
    for b, m in zip(np.arange(0, TOTAL, 2), [38, 34, 41, 36] * 3):
        if b >= REVEAL: break
        x = np.arange(int(2.1 * sr)) / sr; e = np.minimum(1, x / .15) * np.minimum(1, (2.1 - x) / .15)
        for q, g in ((0, .1), (12, .07), (19, .045), (24, .03)):
            add(b, np.sin(2 * np.pi * hz(m + q) * x) * e, g, .3 + .1 * (q % 5))
    for s in (3, 2, 1): add(REVEAL - s, pluck(hz(86), .12), .3)     # geri sayım
    x = np.arange(int(1.2 * sr)) / sr                          # yükseliş
    nz = np.diff(r.normal(size=len(x) + 1)); add(REVEAL - 1.2, nz * (x / 1.2) ** 3, .07)
    add(REVEAL, kick(), .9)
    for q, m in enumerate([50, 57, 62, 66, 69, 74, 78]): add(REVEAL + q * .035, pluck(hz(m), 2.6), .17, .25 + .08 * q)
    mix = mix[:n]; mix = np.tanh(mix * 1.5); mix *= .84 / abs(mix).max()
    f = int(.5 * sr); mix[-f:] *= np.linspace(1, 0, f)[:, None]
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix * 32767).astype('<i2').tobytes())

if __name__ == '__main__':
    if len(sys.argv) > 5:                                      # önizleme: saniyeler
        ts = [float(x) for x in sys.argv[5].split(',')]
        o = Image.new('RGB', (360 * len(ts), 640))
        for k_, t in enumerate(ts): o.paste(Image.frombytes('RGB', (W, H), frame(int(t * FPS))).resize((360, 640)), (360 * k_, 0))
        o.save(OUT); sys.exit()
    wav = tempfile.mktemp('.wav'); audio(wav)
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', wav,
        '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-maxrate', '14M', '-bufsize', '20M', '-pix_fmt', 'yuv420p',
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
    with Pool(os.cpu_count()) as p:
        for b in p.imap(frame, range(int(TOTAL * FPS)), 4): ff.stdin.write(b)
    ff.stdin.close(); assert ff.wait() == 0; os.remove(wav)
