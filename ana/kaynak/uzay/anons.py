"""Spiker sesleri (Supertonic 3, yapay zekâ sesi). python3 anons.py -> ses/*.wav + ses/sure.json"""
import os, re, json, difflib; os.environ['HF_HUB_DISABLE_XET'] = '1'
import numpy as np, soundfile as sf
from supertonic import TTS; from faster_whisper import WhisperModel
L = dict(zip1="Her zıplamada iki kat yükseğe! Andromeda'ya ulaşır mı?", zip2='Sen kaç tahmin ettin?', kd1='Her şeyi yutan kara delik kaç santim olur?', kd2='Sırada ne var?', kd3='Sadece iki santim!', yl1='En büyük yıldız hangisi?', yl2='İşte en büyüklerden biri!', yl3="Dünya'yı görebildin mi?", ds1='Elli metreden bıraksak, önce nerede düşer?', ds2='Plüton hâlâ düşüyor.', ds3='Sen nerede düşmek isterdin?', is1="Işık kadar hızlı gitsen, Andromeda kaç yıl sürer?", is2='İki buçuk milyon yıl!', is3='Sen gider miydin?', ay='Ay!', gunes='Güneş!', dunya='Dünya!', andromeda='Andromeda!', samanyolu='Bütün galaksi bitti!')
os.makedirs('ses', exist_ok=True); tts = TTS(auto_download=True); st = tts.get_voice_style('M3'); sr = tts.sample_rate; wm = WhisperModel('Systran/faster-whisper-small', compute_type='int8', cpu_threads=4); nz = lambda s: re.sub(r'[^a-zçğıöşü]', '', s.replace('I', 'ı').replace('İ', 'i').lower()); D = {}
import sys; D = json.load(open('ses/sure.json')) if len(sys.argv) > 1 else D
for k, t in L.items():
    if len(sys.argv) > 1 and k not in sys.argv: continue
    en = None
    for d in range(4):
        np.random.seed(d*5+2); w = np.asarray(tts.synthesize(t, voice_style=st, lang='tr', total_steps=14, speed=1.12)[0]).squeeze().astype('float32'); on = np.flatnonzero(abs(w) > .012); w = w[max(0, on[0]-300):on[-1]+2500]; g = np.interp(np.arange(0, len(w), sr/16000), np.arange(len(w)), w).astype('float32'); g = np.pad(g, 4000)
        h = ''.join(s.text for s in wm.transcribe(g, language='tr')[0]); p = difflib.SequenceMatcher(None, nz(t), nz(h)).ratio()
        if en is None or p > en[0]: en = (p, w, h)
        if p > .97: break
    sf.write(f'ses/{k}.wav', en[1]/abs(en[1]).max()*.9, sr); D[k] = round(len(en[1])/sr, 3); print(k, D[k], round(en[0], 2), en[2])
json.dump(D, open('ses/sure.json', 'w'))
