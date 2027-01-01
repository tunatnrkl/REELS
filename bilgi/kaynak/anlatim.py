"""python3 anlatim.py telefon [SES]  ->  telefon/anlatim.wav + telefon/zaman.json (sahne ve kelime zamanları)
Ses: Supertonic 3 (OpenRAIL-M; ticari kullanım serbest, yapay zekâ sesi olduğunun belirtilmesi şart)."""
import os, sys, json, re, difflib; os.environ['HF_HUB_DISABLE_XET'] = '1'
import numpy as np, soundfile as sf
from supertonic import TTS; from faster_whisper import WhisperModel
ad, ses = sys.argv[1], (sys.argv + ['M3'])[2]; os.makedirs(ad, exist_ok=True); D = json.load(open('metin.json'))[ad]
tts = TTS(auto_download=True); wm = WhisperModel('Systran/faster-whisper-small', compute_type='int8', cpu_threads=4); st = tts.get_voice_style(ses); sr = tts.sample_rate
nz = lambda s: re.sub(r'[^a-zçğıöşü0-9]', '', s.replace('I', 'ı').replace('İ', 'i').lower().replace('â', 'a'))
t, parca, Z, oran = .12, [np.zeros(int(.12*sr), 'float32')], [], []
for k, oku, yaz in D:
    en = None
    for dn in range(5):                                       # en anlaşılır okunuşu seç (konuşma tanıma ile)
        np.random.seed(dn*7+1); w, _ = tts.synthesize(oku, voice_style=st, lang='tr', total_steps=14, speed=1.13, silence_duration=.12); w = np.asarray(w).squeeze().astype('float32')
        on = np.flatnonzero(abs(w) > .012); w = w[max(0, on[0]-int(.02*sr)):on[-1]+int(.09*sr)]
        g = np.interp(np.arange(0, len(w), sr/16000), np.arange(len(w)), w).astype('float32')
        seg = list(wm.transcribe(g, language='tr', word_timestamps=True, beam_size=3)[0]); W = [x for s in seg for x in s.words]
        p = difflib.SequenceMatcher(None, nz(yaz), nz(''.join(x.word for x in W))).ratio()
        if en is None or p > en[0]: en = (p, w, W)
        if p > .97: break
    p, w, W = en; oran.append(p); kel = yaz.split(); L = len(w)/sr
    a = [(x.start, x.end, nz(x.word)) for x in W]; top = ''.join(x[2] for x in a) or 'x'; c0 = 0; tc = sum(len(nz(q)) for q in kel); pos = []; 
    cum = np.cumsum([0]+[len(x[2]) for x in a]); tm = np.array([a[0][0]]+[x[1] for x in a]) if a else np.array([0, L]); cum = cum if a else np.array([0, 1])
    for q in kel: s = np.interp(c0/tc*cum[-1], cum, tm); c0 += len(nz(q)); e = np.interp(c0/tc*cum[-1], cum, tm); pos.append([q, round(t+float(s), 3), round(t+float(e), 3)])
    Z.append(dict(k=k, a=round(t, 3), b=round(t+L, 3), w=pos)); print(k, round(t, 2), round(p, 3), '|', ''.join(x.word for x in W))
    bos = .22; parca += [w, np.zeros(int(bos*sr), 'float32')]; t += len(w)/sr+int(bos*sr)/sr
x = np.concatenate(parca); sf.write(f'{ad}/anlatim.wav', x/abs(x).max()*.9, sr); json.dump(dict(sure=round(len(x)/sr, 3), s=Z), open(f'{ad}/zaman.json', 'w'), ensure_ascii=False); print(ses, 'süre', len(x)/sr, 'uyum', np.mean(oran))
