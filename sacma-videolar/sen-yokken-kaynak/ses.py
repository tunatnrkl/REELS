"""python3 ses.py -> zaman.json (görsel zamanlar) + ses/mix.wav (konuşma + efekt + müzik, hepsi burada sentezlenir)"""
import json,numpy as np,soundfile as sf
SR=44100; rng=np.random.default_rng(3); M=json.load(open('metin.json')); K=json.load(open('kelimeler.json'))
t=.1; S={}
for id,*_,bos in M: S[id]=dict(a=round(t,3),b=round(t+K[id]['L'],3),w=[[w,round(t+x,3),round(t+y,3)] for w,x,y in K[id]['w']]); t+=K[id]['L']+bos
D=round(t*30)/30; N=int(D*SR)
def rd(f):
    x,r=sf.read(f); return np.interp(np.arange(0,len(x),r/SR),np.arange(len(x)),x)
V=np.zeros(N+SR*2); F=V.copy(); U=V.copy()
def add(b,x,t,g=1): i=int(max(0,t)*SR); x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
T=lambda d:np.arange(int(d*SR))/SR
def nz(d,lo,hi):
    n=int(d*SR); f=np.fft.rfftfreq(n,1/SR); X=np.fft.rfft(rng.normal(size=n)); X[(f<lo)|(f>hi)]=0; x=np.fft.irfft(X,n); return x/abs(x).max()
def sw(a,b,d,k=5): q=T(d); return np.sin(2*np.pi*np.cumsum(a*(b/a)**(q/d))/SR)*np.exp(-k*q/d)*np.minimum(1,q*300)
def slam(): return sw(130,42,.4,5)*1.0+.5*nz(.4,80,1400)*np.exp(-22*T(.4))
def acil(): q=T(.35); return .5*nz(.35,500,5000)*np.exp(-18*q)+.5*sw(90,220,.35,4)      # conta açılma sesi
def sise(): return sum(np.sin(2*np.pi*f*T(.5))*np.exp(-9*T(.5)) for f in (2100,2870,3920))/3*(1+.6*np.sin(2*np.pi*23*T(.5)))
def pop(f): return sw(f,f*2.2,.09,4)
def boing(): q=T(.6); return np.sin(2*np.pi*(170*q+9*np.sin(2*np.pi*9*q)*np.exp(-3*q)))*np.exp(-5*q)
def ding(f,d=.9): q=T(d); return sum(a*np.sin(2*np.pi*f*m*q)*np.exp(-k*q) for a,m,k in((.6,1,4),(.3,2.76,7),(.1,5.4,11)))
E=dict(k0=.5,o1=S['i1']['a']-.7,k1=S['i1']['b']+.3,o2=S['i2']['a']-.6,tut=S['i2']['b']+.12,k2=S['i2']['b']+.62,dis=S['i3']['a']-.22,ic=S['i3']['b']+.3,o3=D-.55,koy=D-.14)
env={}
for id,*_ in M:
    x=rd(f'ses/{id}.wav'); g={'i1':.95,'i2':1}.get(id,1); add(V,x,S[id]['a'],g); h=SR//30
    S[id]['env']=[round(float(min(1,np.sqrt((x[k:k+h]**2).mean())*5)),2) for k in range(0,len(x),h)]
for k in ('k0','k1','k2'): add(F,slam(),E[k],.85); add(F,sise(),E[k]+.03,.1)
for k in ('o1','o2','o3'): add(F,acil(),E[k],.5); add(F,ding(1568,.5),E[k]+.16,.07)
for i in range(3): add(F,pop(380+i*120),E['k0']+.28+i*.09,.3)               # gözler açılıyor
add(F,boing(),S['s2']['b']+.02,.3); add(F,pop(300),E['tut'],.5); add(F,sw(500,1500,.35,3),E['tut']+.1,.12)
q=T(.5); add(F,nz(.5,2500,6000)*(np.sin(2*np.pi*13*q)>.2)*np.exp(-3*q),S['l1']['b']+.18,.05)   # cırcır böceği
add(F,nz(.16,300,4000)*np.sin(np.pi*T(.16)/.16),E['dis']-.05,.4)
for i,f in enumerate((220,233,311)): add(F,ding(f,1.0),E['dis']+.05,.16)
add(F,ding(262*1.5,.5),E['dis'],.1)
def gul(f,n,v):                                                              # kıkırdama
    for i in range(n):
        d=.075; q=T(d); x=sum(np.sin(2*np.pi*f*(1.12-.03*i)*m*q)/m**1.3 for m in range(1,8))*np.sin(np.pi*q/d)**1.2+.25*nz(d,1500,5000)*np.sin(np.pi*q/d)
        add(F,x,E['ic']+.05+i*.115+rng.uniform(0,.02),v)
gul(520,6,.11); gul(250,6,.13); gul(170,5,.13)
add(F,slam(),E['koy'],.55)
# uğultu + sinsi pizzicato
hum=(np.sin(2*np.pi*50*T(D))+.5*np.sin(2*np.pi*100*T(D))+.25*np.sin(2*np.pi*150*T(D))); add(U,hum,0,.02)
def pl(f,d=.35,b=6): q=T(d); return sum(np.sin(2*np.pi*f*k*q)/k**1.6*np.exp(-b*k**.6*q) for k in range(1,7))*np.minimum(1,q*400)
n=lambda m:440*2**((m-69)/12); bass=[43,0,50,0,46,0,50,0,41,0,48,0,45,0,42,0]; mel=[0,67,0,70,74,0,73,0,0,65,0,69,72,0,66,0]
b8=60/112/2; t=E['k0']+.3; i=0
sus=[(S['l1']['b']-.05,E['k1']+.15),(S['i1']['a']-.7,S['s2']['b']+.1),(E['o2'],S['y3']['a']),(S['l2']['b'],D)]
while t<D-.3:
    if not any(a<t<b for a,b in sus):
        if bass[i%16]: add(U,pl(n(bass[i%16]),.45),t,.3)
        if mel[i%16]: add(U,pl(n(mel[i%16]),.25,10),t,.1)
        if i%4==2: add(U,nz(.04,6000,14000)*np.exp(-90*T(.04)),t,.04)
    t+=b8; i+=1
e=np.convolve(abs(V)>.03,np.ones(6000)/6000,'same'); x=(V*.95+F*.75+U*(1-.5*np.minimum(1,e*2)))[:N]; x=np.tanh(x*1.1)*.9; f=int(.02*SR); x[-f:]*=np.linspace(1,0,f); x[:200]*=np.linspace(0,1,200)
sf.write('ses/mix.wav',x,SR); json.dump(dict(D=D,S=S,E={k:round(v,3) for k,v in E.items()}),open('zaman.json','w'),ensure_ascii=False); print(D,E,{k:v['a'] for k,v in S.items()})
