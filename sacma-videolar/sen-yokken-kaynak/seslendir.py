"""python3 seslendir.py [satır...] -> ses/*.wav + kelimeler.json. Ses: Supertonic 3 (OpenRAIL-M, yapay zekâ sesi)"""
import os,sys,json,re,difflib; os.environ['HF_HUB_DISABLE_XET']='1'
import numpy as np, soundfile as sf
from supertonic import TTS; from faster_whisper import WhisperModel
os.makedirs('ses',exist_ok=True); tts=TTS(auto_download=True); sr=tts.sample_rate
wm=WhisperModel('Systran/faster-whisper-small',compute_type='int8',cpu_threads=4)
nz=lambda s:re.sub(r'[^a-zçğıöşü0-9]','',s.replace('I','ı').replace('İ','i').lower())
K=json.load(open('kelimeler.json')) if os.path.exists('kelimeler.json') else {}
for id,v,hiz,oku,yaz,_ in json.load(open('metin.json')):
    if len(sys.argv)>1 and id not in sys.argv[1:]: continue
    st=tts.get_voice_style(v); en=None
    for d in range(6):
        np.random.seed(d*7+1); w,_x=tts.synthesize(oku,voice_style=st,lang='tr',total_steps=16,speed=hiz,silence_duration=.14)
        w=np.asarray(w).squeeze().astype('float32'); on=np.flatnonzero(abs(w)>.012); w=w[max(0,on[0]-int(.02*sr)):on[-1]+int(.09*sr)]
        g=np.interp(np.arange(0,len(w),sr/16000),np.arange(len(w)),w).astype('float32')
        W=[x for s in wm.transcribe(g,language='tr',word_timestamps=True,beam_size=3)[0] for x in s.words]
        p=difflib.SequenceMatcher(None,nz(yaz),nz(''.join(x.word for x in W))).ratio()
        if en is None or p>en[0]: en=(p,w,W)
        if p>.97: break
    p,w,W=en; L=len(w)/sr; kel=yaz.split()
    a=[(x.start,x.end,nz(x.word)) for x in W]; cum=np.cumsum([0]+[max(1,len(x[2])) for x in a]); tm=np.array([a[0][0]]+[x[1] for x in a]) if a else np.array([0,L]); cum=cum if a else np.array([0,1])
    tc=sum(len(nz(q)) for q in kel); c=0; pos=[]
    for q in kel:
        s=float(np.interp(c/tc*cum[-1],cum,tm)); c+=len(nz(q)); pos.append([q,round(s,3),round(min(L,float(np.interp(c/tc*cum[-1],cum,tm))),3)])
    K[id]=dict(L=round(L,3),w=pos); sf.write(f'ses/{id}.wav',w/abs(w).max()*.9,sr)
    print(id,v,round(L,2),round(p,2),'|',''.join(x.word for x in W))
json.dump(K,open('kelimeler.json','w'),ensure_ascii=False)
