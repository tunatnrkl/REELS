"""python3 ses.py CIKTI [id...] : konuşmaları üretir, tanıma ile en anlaşılır denemeyi seçer. Ses: Supertonic 3 (OpenRAIL-M)."""
import os,sys,json,re,difflib; os.environ['HF_HUB_DISABLE_XET']='1'
import numpy as np,soundfile as sf
from supertonic import TTS; from faster_whisper import WhisperModel
from metin import L
O=sys.argv[1];sec=sys.argv[2:];os.makedirs(O,exist_ok=True)
tts=TTS(auto_download=True);wm=WhisperModel('Systran/faster-whisper-small',compute_type='int8',cpu_threads=4);sr=tts.sample_rate
nz=lambda s:re.sub(r'[^a-zçğıöşü0-9]','',s.replace('I','ı').replace('İ','i').lower())
J=json.load(open(O+'/kel.json')) if os.path.exists(O+'/kel.json') else {}
for id,v,sp,oku,yaz,_ in L:
    if sec and id not in sec: continue
    en=None
    for dn in range(6):
        np.random.seed(dn*7+1);w,_d=tts.synthesize(oku,voice_style=tts.get_voice_style(v),lang='tr',total_steps=16,speed=sp,silence_duration=.1)
        w=np.asarray(w).squeeze().astype('float32');on=np.flatnonzero(abs(w)>.012);w=w[max(0,on[0]-int(.02*sr)):on[-1]+int(.08*sr)]
        g=np.interp(np.arange(0,len(w),sr/16000),np.arange(len(w)),w).astype('float32')
        W=[x for s in wm.transcribe(np.pad(g,(3200,8000)),language='tr',word_timestamps=True,beam_size=5)[0] for x in s.words]
        p=difflib.SequenceMatcher(None,nz(yaz),nz(''.join(x.word for x in W))).ratio()
        if en is None or p>en[0]: en=(p,w,W)
        if p>.97: break
    p,w,W=en;sf.write(f'{O}/{id}.wav',w/abs(w).max()*.85,sr);d=len(w)/sr
    a=[(max(0,x.start-.2),min(d,x.end-.2),nz(x.word)) for x in W] or [(0,d,'x')]
    cum=np.cumsum([0]+[len(x[2]) for x in a]);tm=np.maximum.accumulate([a[0][0]]+[x[1] for x in a]);k=yaz.split();tc=sum(len(nz(q)) for q in k);c=0;P=[]
    for q in k:
        s=np.interp(c/tc*cum[-1],cum,tm);c+=len(nz(q));P.append([q,round(float(s),3),round(float(np.interp(c/tc*cum[-1],cum,tm)),3)])
    J[id]=dict(d=round(d,3),w=P);print(id,v,round(d,2),round(p,2),'|',''.join(x.word for x in W),flush=True)
json.dump(J,open(O+'/kel.json','w'),ensure_ascii=False)
