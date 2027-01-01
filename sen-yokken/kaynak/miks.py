"""python3 miks.py W : konuşma + efekt + müzik (hepsi burada sentezlenir) -> W/mix.wav ve W/tl.json"""
import sys,json,subprocess,numpy as np,soundfile as sf
from metin import L
O=sys.argv[1];SR=44100;rng=np.random.default_rng(7);J=json.load(open(O+'/kel.json'))
PIT=dict(F3=1.16,M5=.93,M4=.86,M1=1.0,M3=1.0)
def rd(id,v):
    p=PIT[v];af=f'asetrate={{}}*{p},aresample={SR},atempo={1/p:.5f}'
    r=sf.info(f'{O}/{id}.wav').samplerate
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{O}/{id}.wav','-af',af.format(r),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
t=.1;T={};X={}
for id,v,_,_,_,p in L:
    x=rd(id,v);d=len(x)/SR;X[id]=x;h=SR//30
    T[id]=dict(v=v,s=round(t,3),e=round(t+d,3),w=[[w,round(t+a,3),round(t+b,3)] for w,a,b in J[id]['w']],env=[round(float(min(1,np.sqrt((x[k:k+h]**2).mean())*5)),2) for k in range(0,len(x),h)])
    t+=d+p
DUR=round(t,2);N=int(DUR*SR);e=lambda i:T[i]['e'];s=lambda i:T[i]['s']
E=dict(kapa1=e('kanca')+.22,parti=e('bakti')+.12,ac2=e('ikinci')+.02,kapa2=e('yok')+.2,ac3=e('ucuncu')-.02,kap=e('dondurma')+.05,kapak=e('dondurma')+.95,ac4=e('bidaha')-.3)
E={k:round(v,3) for k,v in E.items()}
tt=lambda d:np.arange(int(d*SR))/SR
voice,fx,mus=(np.zeros(N+2*SR) for _ in range(3))
def add(b,x,t,g=1): i=int(max(0,t)*SR);x=x[:len(b)-i];b[i:i+len(x)]+=x*g
def noise(d,lo,hi):
    n=int(d*SR);F=np.fft.rfft(rng.normal(size=n));f=np.fft.rfftfreq(n,1/SR);F[(f<lo)|(f>hi)]=0;x=np.fft.irfft(F,n);return x/abs(x).max()
def sweep(a,b,d,k=5): q=tt(d);return np.sin(2*np.pi*np.cumsum(a*(b/a)**(q/d))/SR)*np.exp(-k*q/d)*np.minimum(1,q*300)
def cam(f,d=.5): q=tt(d);return (np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*f*2.76*q))*np.exp(-14*q)
def lp(x,fc): F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(f/fc)**4),len(x))
for id,*_ in L:
    x=X[id]
    if T[id]['v']=='M1':
        if id=='bidaha': x=lp(x,1700)*1.25          # kapalı kapının arkasından
        y=np.concatenate([x,np.zeros(9000)]);y[2600:2600+len(x)]+=.16*x;y[6100:6100+len(x)]+=.07*x;x=y   # mutfak yankısı
    add(voice,x,s(id),.92)
def kapi_ac(t):
    add(fx,noise(.09,300,2500)*np.exp(-30*tt(.09)),t,.5);add(fx,sweep(90,160,.22,3),t,.5)
    for i,f in enumerate((2100,2650,1850,3100)): add(fx,cam(f),t+.07+i*.055,.1)
def kapi_kapa(t):
    q=tt(.22);add(fx,noise(.22,200,2500)*(q/.22)**2,t-.22,.3);add(fx,sweep(120,42,.4,4),t,1);add(fx,noise(.2,80,900)*np.exp(-22*tt(.2)),t,.6)
    for i,f in enumerate((2300,1750,2900)): add(fx,cam(f),t+.04+i*.06,.1)
kapi_ac(.0);kapi_kapa(E['kapa1']);kapi_ac(E['ac2']);kapi_kapa(E['kapa2']);kapi_ac(E['ac3']);kapi_ac(E['ac4'])
def pop(f): return sweep(f,f*2.3,.1,4)
add(fx,pop(330),s('gitti')-.2,.4);add(fx,pop(520),s('bakti')-.12,.4)
add(fx,pop(430),s('biz')-.12,.35);add(fx,sweep(150,60,.3,4),s('limon')-.03,.7)
add(fx,noise(.3,400,4000)*np.sin(np.pi*tt(.3)/.3)**2,E['kap'],.4);add(fx,pop(240),E['kap']+.22,.5)
for i in range(7): add(fx,noise(.03,1500,6000)*np.exp(-60*tt(.03)),E['kapak']-.62+i*.075,.12+.03*i)   # gergin tıkırtı
add(fx,pop(300),E['kapak'],.75);add(fx,noise(.18,800,6000)*np.exp(-22*tt(.18)),E['kapak'],.3)
q=tt(.9);wah=np.sin(2*np.pi*np.cumsum(196*(1-.12*q))/SR);wah=np.tanh(3*(wah+.4*np.sin(2*np.pi*np.cumsum(392*(1-.12*q))/SR)))*np.exp(-2.6*q)*np.minimum(1,q*60)
add(fx,lp(wah,1100),e('sarma')+.08,.34)
for i in range(5): add(fx,sweep(900+70*(i%2),620,.07,2),e('kaniyor')-.02+i*.085,.1)
# dolap uğultusu: yalnız kapalıyken
q=tt(DUR+1);hum=.6*np.sin(2*np.pi*50*q)+.4*np.sin(2*np.pi*100*q)+.15*np.sin(2*np.pi*150*q);g=np.zeros(len(q))
for a,b in((E['kapa1'],E['ac2']),(E['kapa2'],E['ac3']),(e('sarma')+.6,E['ac4'])): g[int(a*SR):int(b*SR)]=1
add(fx,hum*np.convolve(g,np.ones(800)/800,'same'),0,.07)
# müzik
m=lambda n:440*2**((n-69)/12)
def pl(f,d=.35,b=7): q=tt(d);return sum(np.sin(2*np.pi*f*k*q)/k**1.5*np.exp(-b*k**.6*q) for k in range(1,7))*np.minimum(1,q*400)
def sinsi(a,b,kok=0):
    bas=[40,0,0,47,0,0,46,45];me=[64,0,67,0,70,69,0,0];i=0;t=a
    while t<b-.1:
        if bas[i%8]: add(mus,pl(m(bas[i%8]+kok),.45),t,.5)
        if me[i%8] and i//8%2: add(mus,pl(m(me[i%8]+12+kok),.25,11),t,.17)
        if i%2: add(mus,noise(.05,6000,14000)*np.exp(-80*tt(.05)),t,.07)
        t+=.235;i+=1
sinsi(.05,E['kapa1']-.1);sinsi(E['kapa1']+.5,e('bakti'));sinsi(s('biz'),E['ac3'],2);sinsi(s('kaniyor')-.1,E['ac4'],0)
b=60/132;t=E['parti'];i=0
while t<E['ac2']-.03:   # parti: kapı açılınca kesilir
    lim=int((E['ac2']-t)*SR)
    if i%2==0: add(mus,sweep(150,45,.2,4)[:lim],t,1.1)
    if i%4==2: add(mus,(noise(.14,900,9000)*np.exp(-24*tt(.14)))[:lim],t,.5)
    if i%2: add(mus,(noise(.06,7000,15000)*np.exp(-60*tt(.06)))[:lim],t,.3)
    add(mus,np.tanh(2.5*pl(m([40,52,40,52,43,55,45,57][i%8]),.2,8))[:lim],t,.33)
    if i%8 in(0,3,6):
        for n in((64,67,71) if i//8%2==0 else (65,69,72)): add(mus,pl(m(n+12),.2,8)[:lim],t,.24)
    t+=b/2;i+=1
duck=1-.55*np.minimum(1,np.convolve(abs(voice)>.03,np.ones(6000)/6000,'same')*2)
mix=voice+fx*.7+mus*.5*duck;mix=np.tanh(mix[:N]*1.1)*.9;mix[-900:]*=np.linspace(1,0,900)
sf.write(O+'/mix.wav',mix,SR);json.dump(dict(T=T,E=E,dur=DUR),open(O+'/tl.json','w'),ensure_ascii=False);print(DUR,E)
