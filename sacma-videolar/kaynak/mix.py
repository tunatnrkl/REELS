import json,wave,numpy as np
from lines import L
SR=44100;rng=np.random.default_rng(4)
def rd(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
W=json.load(open('words.json'));t=.12;T={};caps=[]
for id,sid,_,tx,p in L:
    x=rd(f'out/{id}.wav');d=len(x)/SR;T[id]=dict(s=round(t,3),e=round(t+d,3))
    ws=tx.split();a=W[id]
    if id=='n5' and len(a)==len(ws)-1: a=[[a[0][0],a[0][1]*.35,''],[a[0][1]*.35,a[0][1],'']]+a[1:]
    if len(a)!=len(ws):
        print('prop',id);c=np.cumsum([0]+[len(w)+1 for w in ws])/sum(len(w)+1 for w in ws)*d;a=[[c[i],c[i+1],''] for i in range(len(ws))]
    T[id]['w']=[[w,round(t+q[0],3),round(t+q[1],3)] for w,q in zip(ws,a)]
    h=SR//30;T[id]['env']=[round(float(min(1,np.sqrt((x[k:k+h]**2).mean())*5)),2) for k in range(0,len(x),h)]
    t+=d+p
DUR=round(t,2);N=int(DUR*SR)
def wt(id,i): return T[id]['w'][i][1]
voice=np.zeros(N+SR);fx=np.zeros(N+SR);mus=np.zeros(N+SR)
def add(b,x,t,g=1): i=int(max(0,t)*SR);x=x[:len(b)-i];b[i:i+len(x)]+=x*g
for id,*_ in L: add(voice,rd(f'out/{id}.wav'),T[id]['s'])
tt=lambda d:np.arange(int(d*SR))/SR
def sweep(f0,f1,d,k=5): q=tt(d);f=f0*(f1/f0)**(q/d);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k*q/d)*np.minimum(1,q*300)
def noise(d,lo,hi):
    n=int(d*SR);F=np.fft.rfft(rng.normal(size=n));f=np.fft.rfftfreq(n,1/SR);F[(f<lo)|(f>hi)]=0;x=np.fft.irfft(F,n);return x/abs(x).max()
def whoosh(d=.35): q=tt(d);return noise(d,400,4000)*np.sin(np.pi*q/d)**2
def splash(d=.9): q=tt(d);x=noise(d,300,7000)*np.exp(-6*q)*np.minimum(1,q*80);
def splash(d=.9):
    q=tt(d);x=noise(d,300,7000)*np.exp(-6*q)*np.minimum(1,q*80)
    for i in range(9): y=sweep(rng.uniform(300,700),rng.uniform(900,1800),.08);k=int(rng.uniform(.1,.6)*SR);x[k:k+len(y)]+=.25*y
    return x
def pop(f=500): return sweep(f,f*2.4,.09,4)
def boing(d=.6): q=tt(d);return np.sin(2*np.pi*(170*q+18*np.sin(2*np.pi*9*q)*np.exp(-3*q)/2))*np.exp(-5*q)
def ding(f=1320,d=1.1): q=tt(d);return sum(a*np.sin(2*np.pi*f*m*q)*np.exp(-k*q) for a,m,k in((.6,1,4),(.3,2.76,7),(.15,5.4,11)))
def thud(): return sweep(150,45,.35,5)+.3*noise(.35,100,900)*np.exp(-25*tt(.35))
def slurp(d): q=tt(d);return noise(d,500,2600)*(.5+.5*np.sign(np.sin(2*np.pi*(22*q+6*q*q))))*np.linspace(.4,1,len(q))*np.minimum(1,(d-q)*20)
def cricket(d=.9): q=tt(d);return np.sin(2*np.pi*4300*q)*(np.sin(2*np.pi*28*q)>0)*((q%.42)<.2)
E={}  # görsel olaylarla paylaşılan anlar
order=[('hook','hook'),('n1','dalgic'),('n2','balik'),('n3','kurye'),('n4','n4'),('n5','not'),('n6','son')]
sc=[0]+[round(T[a]['s']-.14,3) for a,_ in order[1:]]+[DUR]
for s in sc[1:-1]: add(fx,whoosh(),s-.12,.35)
E['dip']=T['n1']['w'][4][1];E['ding']=T['n1']['w'][7][1]
add(fx,pop(),.15,.4);add(fx,splash(),E['dip']+.15,.4);add(fx,ding(),E['ding'],.22);add(fx,ding(1760),E['ding']+.12,.2)
add(fx,boing(),T['dalgic']['e'],.35)
E['news']=wt('n2',2)
for i,f in enumerate((660,660,880)): add(fx,ding(f,.35),E['news']+i*.11,.16)
for i in range(3): add(fx,pop(420+i*130),wt('n2',5)+i*.13,.4)
E['fall']=wt('n3',5)-.15;E['splash']=E['fall']+.45
add(fx,sweep(1500,500,.42,.6),E['fall'],.1);add(fx,splash(1.1),E['splash'],.5);add(fx,pop(260),T['kurye']['s']-.25,.45);add(fx,boing(),T['kurye']['e']+.05,.25)
E['drink']=wt('n4',5);E['empty']=wt('n4',7);E['thud']=T['n4']['e']-.05
for i in range(3): add(fx,pop(300+80*i),E['drink']+i*.2,.35)
add(fx,slurp(E['thud']-E['empty']),E['empty'],.28);add(fx,thud(),E['thud'],.8);add(fx,cricket(),E['thud']+.25,.05)
E['tipa']=wt('n5',4);E['notu']=wt('n5',7)
add(fx,pop(200),E['tipa'],.5);add(fx,whoosh(.25),E['notu'],.4)
E['hmm']=wt('n6',3);add(fx,sweep(300,420,.3,2),E['hmm'],.2)
for i,f in enumerate((392,370,349,330)): add(fx,ding(f*2,.5),T['son']['e']+.05+i*.13,.13)
# müzik: sinsi pizzicato
def pl(f,d=.35,b=6): q=tt(d);return sum(np.sin(2*np.pi*f*k*q)/k**1.6*np.exp(-b*k**.6*q) for k in range(1,7))*np.minimum(1,q*400)
bpm=116;b8=60/bpm/2;n2=lambda m:440*2**((m-69)/12)
bass=[38,0,45,0,38,0,45,44,43,0,38,0,45,0,49,45];mel=[62,0,65,69,0,68,69,0,67,0,65,0,64,61,0,57]
i=0;t=.12
while t<DUR-.3:
    mute=E['thud']-.5<t<T['n5']['s']-.1 or T['dalgic']['s']-.1<t<T['dalgic']['e'] or T['balik']['s']-.45<t<T['balik']['e']
    if not mute:
        if bass[i%16]: add(mus,pl(n2(bass[i%16]),.4),t,.5)
        if mel[i%16] and (i//16)%3!=2: add(mus,pl(n2(mel[i%16]+12),.25,10),t,.2)
        if i%2: add(mus,noise(.04,6000,14000)*np.exp(-90*tt(.04)),t,.07)
    t+=b8;i+=1
# ses altında kıs
e=np.convolve(abs(voice)>.03,np.ones(6000)/6000,'same');duck=1-.55*np.minimum(1,e*2)
mixx=voice*.95+fx*.75+mus*.42*duck
mixx=np.tanh(mixx[:N]*1.1)*.9;fo=int(.25*SR);mixx[-fo:]*=np.linspace(1,0,fo)
w=wave.open('mix.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((mixx*32767).astype('<i2').tobytes());w.close()
json.dump(dict(T=T,E=E,sc=sc,dur=DUR),open('tl.json','w'),ensure_ascii=False)
print(DUR,sc,{k:round(v,2) for k,v in E.items()})
