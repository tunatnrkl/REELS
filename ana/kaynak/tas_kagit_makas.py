"""Taş-kağıt-makas arenası. Yakalanan taraf değiştirir, alan daralır, tek takım kalır.
python3 tas_kagit_makas.py ara                     -> heyecanlı maçları (tohum) bulur
python3 tas_kagit_makas.py TOHUM cikti.mp4         -> video
python3 tas_kagit_makas.py TOHUM cikti.png 1,5,9   -> önizleme
TEMA=futbol python3 tas_kagit_makas.py ...         -> GS / FB / BJK sürümü
"""
import sys, os, subprocess, wave, tempfile
import numpy as np
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFont
os.environ.setdefault('OPENBLAS_NUM_THREADS', '1')
W, H, FPS, EACH, WAIT, OUTRO = 1080, 1920, 30, 35, 1.5, 2.8
CX, CY, R0, R1, TR = 540, 905, 496, 250, 27          # arena merkezi, ilk/son yarıçap, taş yarıçapı
NAMES, EMO = ['TAŞ', 'KAĞIT', 'MAKAS'], ['🪨', '📄', '✂️']       # k, (k-1)'i yener; taş makası yener
TEAM = [(112, 92, 230), (28, 172, 196), (232, 52, 72)]
BG, INK, CREAM, YEL, RED = (255, 122, 26), (24, 20, 16), (255, 243, 220), (255, 203, 46), (214, 40, 57)
FUT = os.environ.get('TEMA') == 'futbol'; FIELD, LINE = ((38, 32, 44), (50, 43, 58)); SHORT = NAMES
if FUT:
    NAMES, SHORT = ['GALATASARAY', 'FENERBAHÇE', 'BEŞİKTAŞ'], ['GS', 'FB', 'BJK']
    TEAM = [(200, 16, 46), (255, 222, 0), (250, 250, 250)]; FIELD, LINE = (34, 128, 62), (120, 190, 134)
    KIT = [((178, 8, 42), (253, 185, 18), (253, 185, 18)), ((255, 226, 0), (0, 35, 93), (0, 35, 93)), ((16, 16, 18), (255, 255, 255), (255, 255, 255))]  # zemin, halka, yazı
CD = float(os.environ.get('CD', 1.1))
HERE = os.path.dirname(os.path.abspath(__file__))

def sim(seed, tmax=24):
    """60 Hz fizik; her video karesi için (konum, takım, son dönüşüm zamanı, yarıçap) döner."""
    r = np.random.default_rng(seed); n = EACH * 3; team = np.repeat([0, 1, 2], EACH); ang0 = r.uniform(0, 6.283)
    c = np.array([[np.cos(ang0 + k * 2.0944), np.sin(ang0 + k * 2.0944)] for k in range(3)]) * 290
    p = c[team] + r.normal(size=(n, 2)) * 58; v = np.zeros((n, 2)); conv = np.full(n, -9.); ate = np.full(n, -9.); frames, ev = [], []
    spd = r.uniform(.9, 1.1, n) * 215; wob = r.uniform(0, 6.283, n); dt = 1 / 60; eye = np.eye(n) * 1e9
    for s in range(int(tmax * 60)):
        t = s * dt; rad = R0 + (R1 - R0) * np.clip((t - WAIT) / 15, 0, 1); go = t >= WAIT
        d = p[None] - p[:, None]; D = np.hypot(d[..., 0], d[..., 1]) + eye          # d[i,j] = j - i
        rel = (team[:, None] - team[None]) % 3                                     # 1: i, j'yi yener; 2: j, i'yi yener
        f = np.zeros((n, 2))
        if go:
            for k, g in ((1, 1.), (2, -1.)):
                M = np.where(rel == k, D, 1e9); j = M.argmin(1); m = M[np.arange(n), j]; ok = m < 1e8
                w = g * (1. if k == 1 else np.clip(1.7 - m / 150, 0, 1.45)) * ok
                f += (d[np.arange(n), j] / m[:, None]) * np.asarray(w)[:, None]
            wob += r.normal(size=n) * .25; f += .45 * np.c_[np.cos(wob), np.sin(wob)]
            q = np.hypot(*p.T); f -= (p / (q[:, None] + 1e-6)) * np.clip((q - rad + 90) / 90, 0, 1)[:, None] * .55
        v += (f * spd[:, None] - v) * min(1, 5 * dt); p = p + v * dt
        for _ in range(2):                                                         # üst üste binmeyi çöz
            d = p[None] - p[:, None]; D = np.hypot(d[..., 0], d[..., 1]) + eye; o = np.clip(TR * 1.84 - D, 0, None)
            p = p - (d / D[..., None] * o[..., None]).sum(1) * .3
            q = np.hypot(*p.T); L = rad - TR - 5; out = q > L; p[out] *= (L / q[out])[:, None]
        if go:
            z = np.clip(1 - (t - WAIT) / 11, 0, 1); cd = .06 + CD * z                # zamanla hızlanır
            can = (rel == 2) & (D < TR * 2.05) & (t - ate > cd)[None]               # avcı: av başına cd sn bekler
            hit = np.zeros(n, bool)
            for i in np.where(can.any(1) & (t - conv > .35 + .45 * z))[0]:
                js = [j for j in np.where(can[i])[0] if ate[j] < t and not hit[j]]
                if js: ate[js[0]] = t; hit[i] = True
            for i in np.where(hit)[0]: conv[i] = ate[i] = t; ev.append((t, (team[i] + 1) % 3, p[i, 0]))
            team = np.where(hit, (team + 1) % 3, team)
        if s % 2 == 0: frames.append((p.astype(np.float32), team.copy(), conv.copy(), rad))
        if go and (team == team[0]).all():
            frames.append((p.astype(np.float32), team.copy(), conv.copy(), rad))
            return frames, ev, t
    return frames, ev, None

def score(seed):
    fr, ev, end = sim(seed, 20)
    if end is None or end < 12.5: return None
    c = np.array([np.bincount(f[1], minlength=3) for f in fr]); win = c[-1].argmax(); two = (c.min(1) > 0).sum() / FPS
    lead = c.argmax(1); ch = (np.diff(lead) != 0).sum(); low = c[:, win].min()
    return (min(two, 13) * .8 + min(ch, 7) - low * .6 + (3 if 1 <= low <= 4 else 0), seed, round(end, 1), NAMES[win], int(low), int(ch), round(two, 1))

if sys.argv[1] == 'ara':
    with Pool(os.cpu_count()) as p:
        res = [x for x in p.imap_unordered(score, range(int(sys.argv[2]) if len(sys.argv) > 2 else 150)) if x]
    for x in sorted(res, reverse=True)[:8]: print(x)
    print(len(res), 'uygun'); sys.exit()

SEED, OUT = int(sys.argv[1]), sys.argv[2]
frames, events, END = sim(SEED); TOTAL = END + OUTRO; cnt = np.array([np.bincount(f[1], minlength=3) for f in frames]); WIN = int(cnt[-1].argmax())
F = lambda s: ImageFont.truetype(HERE + '/Anton.ttf', s); FT = {s: F(s) for s in (44, 48, 52, 84, 112, 120)}
EF = ImageFont.truetype(subprocess.check_output(['fc-match', '-f', '%{file}', 'Noto Color Emoji'], text=True), 109)
def emoji(k, s):
    im = Image.new('RGBA', (180, 180), (0, 0, 0, 0)); ImageDraw.Draw(im).text((90, 90), EMO[k], font=EF, embedded_color=True, anchor='mm')
    if k == 2: c = Image.new('RGBA', im.size, CREAM + (255,)); c.putalpha(im.getchannel('A')); im = c      # makas: açık siluet
    if k == 0: a = im.getchannel('A'); im = im.convert('RGB').point(lambda v: min(255, int(v * 1.55))); im.putalpha(a)
    im = im.crop(im.getbbox()); q = s / max(im.size); return im.resize((max(1, round(im.width * q)), max(1, round(im.height * q))), Image.LANCZOS)
def token(k, r, flash=0):
    S = 4; n = int(r * 2 + 6); im = Image.new('RGBA', (n * S, n * S), (0, 0, 0, 0)); d = ImageDraw.Draw(im); m = n * S / 2
    if FUT:
        c, ring, tx = KIT[k]; d.ellipse((m - r * S, m - r * S, m + r * S, m + r * S), fill=ring); q = r * .85 * S; d.ellipse((m - q, m - q, m + q, m + q), fill=c)
        d.text((m, m), SHORT[k], font=F(int(r * S * (1.12 if k < 2 else .86))), fill=tx, anchor='mm'); im = im.resize((n, n), Image.BOX)
        if flash: w = Image.new('RGBA', im.size, CREAM + (0,)); w.putalpha(im.getchannel('A').point(lambda a: int(a * flash))); im.alpha_composite(w)
        return im
    d.ellipse((m - r * S, m - r * S, m + r * S, m + r * S), fill=CREAM); q = (r - 3) * S
    d.ellipse((m - q, m - q, m + q, m + q), fill=TEAM[k]); im = im.resize((n, n), Image.BOX); e = emoji(k, r * 1.42); im.alpha_composite(e, ((n - e.width) // 2, (n - e.height) // 2))
    if flash: w = Image.new('RGBA', im.size, CREAM + (0,)); w.putalpha(im.getchannel('A').point(lambda a: int(a * flash))); im.alpha_composite(w)
    return im
TOK = {(k, j): token(k, TR * (1 + .5 * j / 6), .75 * j / 6) for k in range(3) for j in range(7)}
ICON = [token(k, 48) for k in range(3)]; BIG = token(WIN, 190)
def text(d, y, parts, f):
    x = (W - sum(f.getlength(t) for t, _ in parts)) / 2
    for t, c in parts: d.text((x, y), t, font=f, fill=c, anchor='ls'); x += f.getlength(t)
def pill(d, cy, t, bg, fg):
    w = FT[48].getlength(t) / 2 + 36; d.rounded_rectangle((W/2 - w, cy - 40, W/2 + w, cy + 40), 20, fill=bg); d.text((W / 2, cy), t, font=FT[48], fill=fg, anchor='mm')

def frame(i):
    t = i / FPS; p, team, conv, rad = frames[min(i, len(frames) - 1)]; c = cnt[min(i, len(cnt) - 1)]; e = t - END
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, 235, [('GS  ', INK), ('FB  ', CREAM), ('BJK', INK)] if FUT else [('TAŞ ', INK), ('KAĞIT ', CREAM), ('MAKAS', INK)], FT[120])
    few = [k for k in range(3) if 0 < c[k] <= 4]
    if t < WAIT: pill(d, 318, 'HANGİ TAKIMI TUTUYORSUN?' if FUT else 'HANGİSİNİ TUTUYORSUN?', YEL, INK)
    elif e >= 0: pill(d, 318, 'TAKIMIN KAZANDI MI?' if FUT else 'TUTTUĞUN KAZANDI MI?', YEL, INK)
    elif few: pill(d, 318, f'{NAMES[few[0]]}: SADECE {c[few[0]]} KALDI!', RED, CREAM)
    else: pill(d, 318, 'YAKALANAN TARAF DEĞİŞTİRİR', INK, CREAM)
    S = 2; a = Image.new('RGB', (W * S // 1, 1060 * S), BG); ad = ImageDraw.Draw(a); oy = CY - 530
    for q, col in ((rad + 14, INK), (rad + 5, CREAM), (rad, FIELD)): ad.ellipse([(CX - q) * S, (530 - q) * S, (CX + q) * S, (530 + q) * S], fill=col)
    for q in (.33, .66): ad.ellipse([(CX - rad * q) * S, (530 - rad * q) * S, (CX + rad * q) * S, (530 + rad * q) * S], outline=LINE, width=6)
    if FUT: ad.line([(CX - rad) * S, 530 * S, (CX + rad) * S, 530 * S], fill=LINE, width=6)
    im.paste(a.resize((W, 1060), Image.BOX), (0, oy))
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ld = ImageDraw.Draw(L)
    for k in np.argsort(conv):
        g = (t - conv[k]) / .32; x, y = CX + p[k, 0], CY + p[k, 1]
        if t < WAIT: y += 5 * np.sin(t * 9 + k)
        if 0 <= g < 1: q = TR * (1 + 1.5 * g); ld.ellipse((x - q, y - q, x + q, y + q), outline=TEAM[team[k]] + (int(255 * (1 - g)),), width=5)
        T = TOK[team[k], int(round(6 * max(0, 1 - g))) if g >= 0 else 0]; L.alpha_composite(T, (max(0, int(x - T.width / 2)), int(y - T.height / 2)))
    im.paste(L, (0, 0), L)
    # puan çubuğu
    x0, x1, y = 60, 1020, 1452; d.rounded_rectangle((x0 - 8, y - 8, x1 + 8, y + 44), 16, fill=INK); x = x0
    for k in range(3): w = (x1 - x0) * c[k] / c.sum(); w and d.rectangle((x, y, x + w - 1, y + 36), fill=TEAM[k]); x += w
    for k in range(3):
        cx = 205 + 335 * k; im.paste(ICON[k], (cx - 105, 1520), ICON[k]); dead = c[k] == 0
        d.text((cx + 10, 1571), str(c[k]), font=FT[84], fill=(178, 78, 10) if dead else CREAM, anchor='lm')
    if e >= 0:
        o = min(1, e / .35); im = Image.blend(im, Image.composite(Image.new('RGB', (W, H), INK), im, WM), .72 * o); z = o if o >= 1 else 1 - (1 - o) ** 3; s = (.3 + .7 * z) * (1 + .03 * np.sin(e * 6))
        B = BIG.resize((int(BIG.width * s), int(BIG.height * s)), Image.LANCZOS); im.paste(B, (CX - B.width // 2, CY - 110 - B.height // 2), B)
        d = ImageDraw.Draw(im); tx = f'{NAMES[WIN]} KAZANDI!'; w = FT[112].getlength(tx) / 2 + 40; d.rounded_rectangle((CX - w, CY + 112, CX + w, CY + 288), 24, fill=YEL); d.text((CX, CY + 200), tx, font=FT[112], fill=INK, anchor='mm')
    return im.tobytes()
WM = Image.new('L', (W, H), 0); ImageDraw.Draw(WM).ellipse((CX - R0, CY - R0, CX + R0, CY + R0), fill=255)

def audio(path):
    sr = 44100; n = int(TOTAL * sr); mix = np.zeros((n + 4 * sr, 2)); r = np.random.default_rng(2); T = lambda d: np.arange(int(d * sr)) / sr; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(t, s, g, pan=.5): i = int(t * sr); mix[i:i + len(s)] += s[:, None] * g * np.array([np.cos(pan * np.pi / 2), np.sin(pan * np.pi / 2)])
    def note(m, d): x = T(d); return (np.sin(2*np.pi*hz(m)*x) + .4*np.sin(4*np.pi*hz(m)*x)*np.exp(-12*x) + .15*np.sin(6*np.pi*hz(m)*x)*np.exp(-22*x)) * np.exp(-x*5/d) * np.minimum(1, x*400)
    chord = [[57, 60, 64, 67, 69], [53, 57, 60, 65, 67], [55, 59, 62, 67, 69], [52, 55, 59, 64, 67]]; last = -1; K = 0
    for t, k, x in events:                                   # her dönüşüm bir nota; takımın kendi oktavı var
        q = np.ceil(t / .0625) * .0625
        if q <= last: continue
        last = q; c = chord[int(q // 2) % 4]; add(q, note(c[K % 5] + [0, 12, 24][k], .38), [.3, .24, .17][k], .5 + x / 1300); K += 1
    x = T(.3); kick = np.sin(2*np.pi*(48*x + 5*(1 - np.exp(-x*28)))) * np.exp(-x*13); h = T(.05); hat = np.diff(r.normal(size=len(h) + 1)) * np.exp(-h*90)
    for b in np.arange(0, END - .05, .5): add(b, kick, .6 if b >= WAIT else .4); b >= WAIT and add(b + .25, hat, .12)
    for b in np.arange(0, END, 2):
        d = min(2.1, TOTAL - b); x = T(d); e = np.minimum(1, x/.05) * np.minimum(1, (d - x)/.1)
        for j, m in enumerate(chord[int(b // 2) % 4][:3]): add(b, np.sin(2*np.pi*hz(m - 12)*x) * e, .06, .3 + .2*j)
        for s in np.arange(0, min(2, END - b), .25): add(b + s, note(chord[int(b // 2) % 4][0] - 24, .22), .32)
    for s in (0, .5, 1): add(s, note(81, .15), .25)
    add(WAIT, note(93, .4), .25); x = T(1.); add(END - 1, np.diff(r.normal(size=len(x) + 1)) * x ** 3, .07)
    add(END, kick, 1); [add(END + .06 * j, note(m, 2.4), .2, .2 + .1 * j) for j, m in enumerate([57, 64, 69, 73, 76, 81, 85])]
    if FUT:                                                  # tribün uğultusu, sonda gol sevinci
        x = T(.45); bang = lambda g, lo: np.fft.irfft(np.fft.rfft(r.normal(size=len(x))) / (1 + (np.fft.rfftfreq(len(x), 1 / sr) / lo) ** 2), len(x)) * np.exp(-x * 13) * g + .5 * g * np.sin(2*np.pi*(60*x + 4*(1 - np.exp(-x*30)))) * np.exp(-x * 11); lb = -1
        for t, k, px in events:                              # her yakalamada küçük patlama
            if t - lb > .09: lb = t; add(t, bang(.42, 900), .6, .5 + px / 1300)
        for k in range(3):                                   # takım elenince / maç bitince büyük patlama
            z = np.where(cnt[:, k] == 0)[0]; len(z) and add(z[0] / FPS, bang(1.2, 500), 1)
        add(END, bang(1.8, 400), 1)
        q = np.fft.rfft(r.normal(size=(len(mix), 2)), axis=0); f = np.fft.rfftfreq(len(mix), 1 / sr)[:, None]
        q = np.fft.irfft(q * np.exp(-((f - 750) / 520) ** 2), len(mix), axis=0); q /= q.std(); x = np.arange(len(mix)) / sr
        g = .018 + .03 * np.clip((x - 4) / (END - 4), 0, 1) ** 2 + .16 * np.clip((x - END) / .25, 0, 1) * np.exp(-np.clip(x - END, 0, 9) * .5); mix += q * (g * (1 + .2 * np.sin(x * 2.1)))[:, None]
    mix = np.tanh(mix[:n] * 1.4); mix *= .84 / abs(mix).max(); f = int(.5 * sr); mix[-f:] *= np.linspace(1, 0, f)[:, None]
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix * 32767).astype('<i2').tobytes())

if OUT.endswith('.json'):                                    # 3B sahne için veri + ses
    import json
    json.dump(dict(end=END, total=TOTAL, wait=WAIT, win=WIN, names=NAMES, f=[[[round(float(v), 1) for v in p.ravel()], t.tolist(), [round(float(c), 3) for c in cv], round(float(q), 1)] for p, t, cv, q in frames]), open(OUT, 'w'))
    audio(OUT.replace('veri.json', 'ses.wav')); print('bitiş', END, NAMES[WIN]); sys.exit()
if len(sys.argv) > 3:
    ts = [float(x) for x in sys.argv[3].split(',')]; o = Image.new('RGB', (360 * len(ts), 640))
    for k, t in enumerate(ts): o.paste(Image.frombytes('RGB', (W, H), frame(int(t * FPS))).resize((360, 640), Image.LANCZOS), (360 * k, 0))
    o.save(OUT); print('bitiş', END, NAMES[WIN]); sys.exit()
wav = tempfile.mktemp('.wav'); audio(wav)
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', wav, '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
    '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
with Pool(os.cpu_count()) as p:
    for b in p.imap(frame, range(int(TOTAL * FPS)), 4): ff.stdin.write(b)
ff.stdin.close(); assert ff.wait() == 0; os.remove(wav)
