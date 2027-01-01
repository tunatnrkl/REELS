# her cümle için birkaç aday üretir, ses tanımayla en doğru anlaşılanı seçer
import sys,re,wave,json,difflib,subprocess,numpy as np,sherpa_onnx as s,importlib.util
from faster_whisper import WhisperModel
ep=sys.argv[1];sp=importlib.util.spec_from_file_location('l',f'{ep}/lines.py');M=importlib.util.module_from_spec(sp);sp.loader.exec_module(M)
t=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig('m/duration_predictor.onnx','m/text_encoder.onnx','m/vector_estimator.onnx','m/vocoder.onnx','m/tts.json','m/unicode_indexer.bin','m/voice.bin'),num_threads=2)))
m=WhisperModel('wm',device='cpu',compute_type='int8',cpu_threads=2)
nz=lambda x:re.sub(r'[^a-zçğıöşü0-9 ]','',x.replace('I','ı').replace('İ','i').lower()).strip()
try: W=json.load(open(f'{ep}/words.json'))
except Exception: W={}
for id,sid,spd,tx,_ in M.L:
    if len(sys.argv)>2 and id not in sys.argv[2:]: continue
    best=None
    for k in (1,.95,1.05,.9):
        g=s.GenerationConfig();g.sid=sid;g.num_steps=16;pt=getattr(M,'PITCH',{}).get(id,1);g.speed=spd*k/pt;g.extra={'lang':'tr'}
        x=np.array(t.generate(tx,g).samples);x=np.interp(np.arange(0,len(x)-1,pt),np.arange(len(x)),x);e=np.where(abs(x)>.012)[0];x=x[max(0,e[0]-1300):e[-1]+3500];x=x/abs(x).max()*.85
        f=f'{ep}/_{id}.wav';w=wave.open(f,'wb');w.setparams((1,2,44100,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes());w.close()
        a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
        q=[z for y in m.transcribe(a,language='tr',word_timestamps=True)[0] for z in y.words];h=''.join(z.word for z in q)
        r=difflib.SequenceMatcher(None,nz(h),nz(tx)).ratio()
        if best is None or r>best[0]: best=(r,h,[[float(z.start),float(z.end),z.word] for z in q],open(f,'rb').read(),len(x)/44100)
        if r>.97: break
    open(f'{ep}/{id}.wav','wb').write(best[3]);W[id]=best[2];print(ep,id,round(best[0],2),round(best[4],2),best[1],flush=True)
json.dump(W,open(f'{ep}/words.json','w'),ensure_ascii=False)
