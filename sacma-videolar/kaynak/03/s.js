function stars(n=60,c='#fff'){for(let i=0;i<n;i++){const r=3+3*rnd(i+4)+2*sin(t*4+i);g.beginPath();g.arc(rnd(i)*W,rnd(i+60)*H,Math.max(1,r),0,7);paint(c,0)}}
function lamp(x,y,s,pull,cool,sad){at(x,y,s,0,()=>{g.globalAlpha=.25;el(0,0,290+14*sin(t*5),290+14*sin(t*5),'#ffe97a',0);g.globalAlpha=1;sun(0,0,cool);g.beginPath();g.moveTo(0,122);g.lineTo(0,265+pull);paint(null,9);el(0,285+pull,24,24,'#ef476f',9)})}
function moon(x,y,s){at(x,y,s,-.15,()=>{g.beginPath();g.arc(0,0,105,PI*.35,PI*1.75);g.quadraticCurveTo(-45,-10,48,94);g.closePath();paint('#e9ecef',10);eye(-58,-18,22,.9,0,.4);brow(-58,-50,26,12);mouth(-50,32,18,0,-1)})}
function rooster(x,y,s,o){at(x,y,s,o.r||0,()=>{for(let i=0;i<4;i++)limb(-150,90,-270-i*10,40-i*50,-250+i*34,-70-i*36+8*sin(t*5+i),['#06a77d','#3a86ff','#ef476f','#ff9f1c'][i],36);
 limb(-40,210,-40,270,-40,300,'#ffb703',18);limb(50,210,50,270,50,300,'#ffb703',18);el(-40,312,40,14,'#ffb703',8);el(56,312,40,14,'#ffb703',8);
 el(0,90,178,148,'#fff',11);limb(40,20,70,-60,70,-120,'#fff',130);for(let i=0;i<3;i++)el(28+i*44,-258+Math.abs(i-1)*16,32,42,'#d90429',9);el(70,-160,112,108,'#fff',10);g.beginPath();g.arc(62,-90,66,0,7);paint('#fff',0);
 eye(40,-178,40,o.px||0,o.py||0,o.pr);eye(112,-178,38,o.px||0,o.py||0,o.pr);if(o.tired){for(const q of [40,112]){g.beginPath();g.arc(q,-178,38,PI,0);g.closePath();paint('#ffd6d6',7);g.beginPath();g.arc(q,-142,34,.2,PI-.2);paint(null,8,'#9d6b9d')}}
 const m=o.m||0;poly([[128,-142],[218,-128-m*18],[128,-112]],'#ffb703',9);poly([[126,-112],[196,-102+m*44],[122,-88+m*14]],'#f08c00',9);el(130,-58+m*22,22,34,'#d90429',8);
 el(-40,90,86,62,'#f1f3f5',9,.3);})}
function mug(x,y,s){at(x,y,s,0,()=>{g.beginPath();g.arc(62,0,34,-1.4,1.4);paint(null,18,K);rr(-60,-55,120,118,16,'#3a86ff',10);txt('KAHVE',0,6,32,'#fff',K,0);for(let i=0;i<2;i++){g.beginPath();g.moveTo(-20+i*40,-75);g.quadraticCurveTo(-40+i*40+14*sin(t*5),-110,-20+i*40,-145);paint(null,9,'#fff')}})}
function clock(x,y,s,h){at(x,y,s,0,()=>{rr(-170,-72,340,144,26,K,10);txt(h,0,6,104,'#ff6b6b',K,0)})}
function earth(x,y,s,o){at(x,y,s,o.r||0,()=>{if(o.arms){limb(-170,60,-250,70,...o.l,'#4cc9f0',42);limb(170,60,250,70,...o.h,'#4cc9f0',42);el(...o.l,32,32,'#4cc9f0');el(...o.h,32,32,'#4cc9f0')}
 const red=o.red||0;el(0,0,200,200,red?'#ff8a7a':'#4cc9f0',12);g.save();g.beginPath();g.arc(0,0,193,0,7);g.clip();const c=red?'#b5543c':'#57cc60';el(-130,-120,110,66,c,8,.4);el(130,-150,80,46,c,8,-.3);el(150,110,96,70,c,8,.5);el(-120,150,100,56,c,8);g.restore();
 if(o.sleep){for(const q of [-66,66]){g.beginPath();g.arc(q,-34,40,.25,PI-.25);paint(null,11)}}else{eye(-66,-34,48,o.px||0,o.py||0,o.pr);eye(66,-34,48,o.px||0,o.py||0,o.pr)}
 if(o.angry){brow(-66,-94,50,20);brow(66,-94,50,-20)}el(0,14,28,22,red?'#ff6b5a':'#38b0de',8);mouth(0,82,38,o.m||0,o.sm);g.beginPath();g.moveTo(0,40);g.quadraticCurveTo(-54,18,-104,66);g.quadraticCurveTo(-50,82,0,62);g.quadraticCurveTo(50,82,104,66);g.quadraticCurveTo(54,18,0,40);paint('#3d2b1f',6)})}
function astro(x,y,s,o){at(x,y,s,o.r||0,()=>{rr(-120,-10,240,190,40,'#adb5bd');limb(-50,210,-60,270,-90,310,'#f1f3f5',56);limb(50,210,60,270,40,320,'#f1f3f5',56);rr(-92,20,184,210,60,'#f1f3f5',11);rr(-44,90,88,52,10,'#3a86ff',7);limb(80,80,150,110,120,170,'#f1f3f5',46);limb(-80,80,-160,70,...o.l,'#f1f3f5',46);el(...o.l,30,30,'#ff9f1c');el(0,-70,134,128,'#f1f3f5',11);rr(-98,-140,196,140,62,'#1d3557',10);eye(-40,-72,32,o.px,o.py,o.pr);eye(40,-72,32,o.px,o.py,o.pr);mouth(0,-22,16,o.m||0)})}
function fishbowl(x,y,s){at(x,y,s,.15*sin(t),()=>{fish(0,0,.42,'#ffb703',{sm:1});el(18,0,135,110,'rgba(200,240,255,.3)',9)})}
function B0(u){const on=t>E.ac;grad('#14145a','#3a0ca3');stars();moon(170,720,.8);zm(540,900,1+.05*ease(P(E.ac,.15)),()=>lamp(560,735,1.08,on&&t<E.ac+.15?36:0,true));
 clock(865,985,.62,'03:0'+Math.floor(t*2)%10);
 rr(90,1010,64,390,20,'#7f4f24',11);rr(900,1190,60,210,20,'#7f4f24',11);rr(120,1235,810,120,24,'#a47148',11);rr(140,1085,290,150,56,'#fff',11);
 el(330,1095,112,108,'#ffd6ba',11);g.beginPath();g.arc(330,1068,112,PI,0);g.quadraticCurveTo(420,990,500,1030);g.quadraticCurveTo(400,930,218,1068);paint('#3a86ff',10);const j=t>E.ac?3*sin(t*50):0;for(const q of [290,372]){eye(q+j,1100,42,.3,-.8,.2)}mouth(335,1158,24,.25,-1);
 g.beginPath();g.moveTo(400,1290);g.quadraticCurveTo(420,1140,560,1155);g.quadraticCurveTo(760,1120,915,1190);g.lineTo(925,1300);g.lineTo(400,1300);g.closePath();paint('#06d6a0',11);title('GÜNEŞİ AÇIK','UNUTURSAK?',.95+.05*back(P(0,.3)))}
function B1(u,s){const talk=t>T.horoz.s-.1,ot=t>E.ot,cr=cl(sin((t-E.ot)*9))*ot;if(talk)rays(540,850,'#ef476f','#f4657f',.3);else{grad('#14145a','#ff9f5a');stars(40);lamp(840,690,.62,0,true)}
 g.beginPath();g.moveTo(-60,1290);g.lineTo(540,1180);g.lineTo(W+60,1290);g.lineTo(W+60,H+60);g.lineTo(-60,H+60);g.closePath();paint('#9d3c2f',11);for(let r=0;r<5;r++)for(let i=0;i<9;i++){g.beginPath();g.arc(i*140+(r%2)*70-20,1345+r*120,70,0,PI);paint(null,7,'#6f2519')}
 if(talk){rooster(400,930,1.25,{tired:1,m:env('horoz'),py:.5,r:.02*sin(t*30)*env('horoz')});mug(190,1235,.9);const k=back(P(T.horoz.s+.25,.25));if(k>0)at(830,1120,k,.1+.03*sin(t*8),()=>{rr(-130,-165,260,330,10,'#fffbe6',10);tf('İSTİFA',0,-95,64,'#d90429',K,0,220);for(let i=0;i<4;i++){g.beginPath();g.moveTo(-95,-30+i*38);g.lineTo(i==3?10:95,-30+i*38);paint(null,7,'#adb5bd')}})}
 else{rooster(390,910,1.05,{pr:.24,m:cr,r:-.16*cr,py:-.3});const hh=['03:00','04:00','05:00','06:00','07:00'][Math.min(4,Math.floor(u/.55))];clock(205,540,.6,hh);if(ot)at(740,975,back(P(E.ot,.25))*(1+.08*cr),.08,()=>tf('ÜÜRÜÜÜ!',0,0,110,'#ffd60a',K,.2,390));else for(let i=0;i<3;i++)at([150,660,920][i],[760,820,1000][i]-20*((t*1.5+i*.3)%1),.9,0,()=>txt('Z',0,0,70+i*10,'#fff'))}
 banner('1. GECE',345,'#3a86ff','#fff',104,back(P(s+.05,.3)))}
function bill(x,y,k){const h=lerp(60,720,k);rr(x,y,390,h,8,'#fff',10);g.save();g.beginPath();g.rect(x,y,390,h-8);g.clip();tf('ELEKTRİK',x+195,y+62,62,'#d90429',K,0,330);tf('1 GÜNEŞ',x+195,y+165,48,K,K,0,330);tf('x 30 GÜN',x+195,y+235,48,K,K,0,330);for(let i=0;i<4;i++){g.beginPath();g.moveTo(x+40,y+310+i*44);g.lineTo(x+350-(i%2)*70,y+310+i*44);paint(null,8,'#ced4da')}rr(x+22,y+500,346,150,14,'#ffd60a',8);tf('ÇOK TL',x+195,y+580,84,K,K,0,300);g.restore()}
function B2(u,s){const talk=t>T.dunya.s-.1;if(talk)rays(440,900,'#7209b7','#8a1fd0',.3);else{grad('#0b0b3b','#240a6b');stars();at(420,590,.42,0,()=>sun(0,0,true));fishbowl(150+u*30,620,.62)}
 const k=ease(P(E.fat,.68)),e=env('dunya');if(!talk){earth(310,950+10*sin(t*3),1.0,{px:k>0?.9:.3,py:k>.5?.8:0,pr:k>.5?.2:.42,m:k>.9?.9:0,sm:.6});if(k>0)bill(575,655,k)}
 else{earth(540+6*sin(t*60)*e,960,1.5,{red:1,angry:1,m:e,sm:-1,arms:1,l:[-235,-60],h:[245,-90+20*sin(t*14)],pr:.3});at(830,715,.9,.15*sin(t*14),()=>{});for(let i=0;i<3;i++){const q=(t*1.6+i/3)%1;for(const d of [-1,1])el(540+d*(240+q*90),700-q*120-i*12,26+q*26,22+q*20,'#fff',8)}}
 banner('AY SONU',345,'#d90429','#fff',104,back(P(s+.05,.3)))}
function B3(u,s){const dark=t>E.klik&&t<E.ac2,back2=t>=E.ac2,wake=t>E.goz,e=env('dunya2');grad('#1b1464','#4a1d96');stars(40);
 lamp(250,690,.74,0,!back2);
 const ax=lerp(1300,800,ease(P(s+.1,1.1)))+(t>E.bul?0:0),fl=10*sin(t*3);
 rr(560,540,150,210,24,'#fff',11);const offs=t>E.klik&&!back2;rr(592,578,86,134,12,'#dee2e6',8);rr(600,offs?648:588,70,56,10,offs?'#adb5bd':'#ffd60a',7);tf('GÜNEŞ',635,500,54,'#fff',K,.2,200);
 astro(ax+30,760+fl,.74,{l:t>E.klik-.25&&t<E.klik+.2?[-205,-120]:t>E.bul?[-185,-60]:[-170,140],px:back2?-.6:-.9,py:back2?.8:t>E.bul?-.3:0,pr:back2?.2:.4,m:back2?.9:0,r:-.06});
 rr(120,960,640,260,90,'#9d0208',12);const sh=wake?5*sin(t*60)*e:0;at(440+sh,1075+(wake?0:6*sin(t*3)),[1.02,wake?1.02:1+.03*sin(t*3)],wake?0:-.1,()=>earth(0,0,1,{sleep:!wake,angry:wake,m:wake?e:.22+.2*sin(t*3),sm:-1,px:.7,py:-.5,pr:.3,arms:back2,l:[-240,110],h:[270,-70+14*sin(t*16)]}));
 rr(95,1085,140,255,50,'#d00000',12);rr(645,1085,140,255,50,'#d00000',12);rr(190,1235,500,110,30,'#d00000',12);
 if(!wake&&!dark)for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;at(610+q*110,980-q*190,.5+q*.7,.15,()=>txt('Z',0,0,90,'#fff'))}
 banner('GECE YARISI',345,'#3a0ca3','#fff',92,back(P(s+.05,.3)));
 if(dark){g.fillStyle='#05050f';g.fillRect(-300,-300,W+600,H+600);const ey=(x,y,r,px,py,pr)=>eye(x,y,r,px,py,pr);ey(803,705+fl,32,t>E.goz?-.8:.9*sin(t*9),t>E.goz?.8:0,.4);ey(862,705+fl,32,t>E.goz?-.8:.9*sin(t*9),t>E.goz?.8:0,.4);if(wake){const k=back(P(E.goz,.15));ey(373,1040,50*k,.7,-.5,.3);ey(507,1040,50*k,.7,-.5,.3);g.lineCap='round';for(const [x,d] of [[373,20],[507,-20]]){brow(x,972,54,d,'#fff')}if(e>.05)mouthW(440,1160,e)}}}
function mouthW(x,y,e){el(x,y+e*12,32,8+e*34,'#ff6b7a',0)}
const SC=[B0,B1,B2,B3];
