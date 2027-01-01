import json,subprocess,numpy as np
def au(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
from faster_whisper import WhisperModel
from lines import L
m=WhisperModel('wm',device='cpu',compute_type='int8',cpu_threads=4);o={}
for id,_,_,tx,_ in L:
    s,_=m.transcribe(au(f'out/{id}.wav'),language='tr',word_timestamps=True,beam_size=5)
    w=[(round(float(x.start),2),round(float(x.end),2),x.word.strip()) for g in s for x in g.words]
    o[id]=w; print(id,len(tx.split()),len(w),'|',' '.join(x[2] for x in w))
json.dump(o,open('words.json','w'),ensure_ascii=False)
