import sys,wave,numpy as np,sherpa_onnx as s
from lines import L
c=s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig('m/duration_predictor.onnx','m/text_encoder.onnx','m/vector_estimator.onnx','m/vocoder.onnx','m/tts.json','m/unicode_indexer.bin','m/voice.bin'),num_threads=4))
t=s.OfflineTts(c)
for id,sid,sp,tx,_ in L:
    if len(sys.argv)>1 and id not in sys.argv[1:]: continue
    g=s.GenerationConfig();g.sid=sid;g.num_steps=16;g.speed=sp;g.extra={'lang':'tr'}
    x=np.array(t.generate(tx,g).samples); e=np.where(abs(x)>.012)[0]
    x=x[max(0,e[0]-1300):e[-1]+3500]; x=x/abs(x).max()*.85
    w=wave.open(f'out/{id}.wav','wb');w.setparams((1,2,44100,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes());w.close()
    print(id,round(len(x)/44100,2))
