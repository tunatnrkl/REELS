function dunes(y1=1130,y2=1290){g.beginPath();g.moveTo(-60,y1+30);g.quadraticCurveTo(260,y1-150,620,y1);g.quadraticCurveTo(860,y1+90,W+60,y1-40);g.lineTo(W+60,H+60);g.lineTo(-60,H+60);g.closePath();paint('#f4c95d',11);
 g.beginPath();g.moveTo(-60,y2+40);g.quadraticCurveTo(400,y2-110,W+60,y2+60);g.lineTo(W+60,H+60);g.lineTo(-60,H+60);g.closePath();paint('#e9b44c',11);for(let i=0;i<34;i++){g.fillStyle='#c98f2b';g.beginPath();g.arc(rnd(i)*W,y2+70+rnd(i+33)*560,6,0,7);g.fill()}}
function cactus(x,y,s,o=0){at(x,y,s,.03*sin(t*2),()=>{limb(-10,20,-110,20,-105,-70,'#2a9d8f',50);limb(10,70,105,60,100,-20,'#2a9d8f',50);limb(0,170,0,0,0,-150,'#2a9d8f',88);eye(-20,-130,20,-.8,.3);eye(24,-130,20,-.8,.3);mouth(2,-88,17,o)})}
function shoe(x,y,r=0){at(x,y,1,r,()=>{g.beginPath();g.moveTo(-42,-36);g.lineTo(22,-36);g.quadraticCurveTo(36,-8,74,-2);g.quadraticCurveTo(88,26,70,30);g.lineTo(-42,30);g.closePath();paint('#e63946',9);g.beginPath();g.moveTo(-42,26);g.lineTo(74,26);paint(null,14,'#fff');g.beginPath();g.moveTo(8,-22);g.lineTo(-8,-6);g.moveTo(26,-12);g.lineTo(10,4);paint(null,6,'#fff')})}
function camel(x,y,s,o){at(x,y,s,o.r||0,()=>{const c='#d4a373',w=o.walk?t*9:0;
 [[-190,0],[-110,2],[90,3.1],[175,1]].forEach(([lx,ph],i)=>{const sw=o.walk?40*sin(w+ph):0;if(i==3&&o.lift){limb(lx,120,lx+90,170,lx+190,80,c,46);shoe(lx+230,70,.95)}else{limb(lx,120,lx+sw*.4,210,lx+sw,300,c,46);shoe(lx+sw+8,325)}});
 g.beginPath();g.moveTo(-255,60);g.bezierCurveTo(-240,-60,-200,-190,-120,-165);g.bezierCurveTo(-60,-140,-50,-60,-20,-60);g.bezierCurveTo(10,-60,20,-180,90,-165);g.bezierCurveTo(170,-150,190,-40,235,20);g.bezierCurveTo(250,190,-250,210,-255,60);g.closePath();paint(c,11);
 limb(-250,20,-310,60,-300,130+10*sin(t*6),c,16);limb(190,50,330,60,300,-170,c,78);
 at(330,-240,1,o.hr||0,()=>{el(-62,-62,24,34,c,9,-.5);el(40,35,112,66,'#e6c29a',10);el(-5,-15,92,84,c,10);g.beginPath();g.arc(5,-20,70,0,7);paint(c,0);eye(-24,-38,36,o.px||0,o.py||0,o.pr);eye(46,-38,36,o.px||0,o.py||0,o.pr);el(118,18,8,11,K,0);mouth(70,52,32,o.m||0,o.sm)});
 if(o.lift)for(let i=0;i<26;i++){const q=(t*1.5+rnd(i))%1;el(420+rnd(i+3)*36+q*26,125+q*q*330,7,7,'#ffd166',3)}})}
function cat(x,y,s,o){at(x,y,s,0,()=>{const c='#ff9f45',d='#e07a1f';el(0,330,230,260,c,11);el(0,370,130,190,'#ffe8cc',0);
 for(const q of [-1,1]){poly([[q*190,-60],[q*165,-250],[q*50,-165]],c,11);poly([[q*160,-110],[q*150,-200],[q*90,-160]],'#ffb3c1',0)}
 el(0,0,215,182,c,11);for(const q of [-1,0,1]){g.beginPath();g.moveTo(q*42,-172+Math.abs(q)*6);g.lineTo(q*34,-112);paint(null,20,d)}
 el(0,62,98,66,'#ffe8cc',0);eye(-82,-22,54,o.px,o.py,o.pr);eye(82,-22,54,o.px,o.py,o.pr);el(-150,58,34,20,'#ff7b7b',0);el(150,58,34,20,'#ff7b7b',0);poly([[-22,24],[22,24],[0,46]],'#ff5d8f',7);
 mouth(0,74,32,o.m||0,o.sm);for(const q of [-1,1])for(const k of [-1,0,1]){g.beginPath();g.moveTo(q*112,56+k*14);g.lineTo(q*235,50+k*36);paint(null,6)}})}
function A0(u){const k=t>E.kum,z=1+.14*ease(P(E.kum,.2));rays(540,950,'#ffd166','#ffdd80',.25);at(170,660,.68,0,()=>sun(0,0,true));dunes();cactus(905,1000,.9);
 zm(540,1000,z,()=>{scientist(430,920,1.08,{mag:1,h:[180,175+22*sin(t*6)],l:k?[-190,-60]:[-150,170],px:.7,py:.9,pr:k?.22:.38,m:k?.9:env('hook')*.0,sm:-.5,r:.07});
 at(700,1235,1,0,()=>{for(let i=0;i<46;i++){const a=rnd(i);el(-85+a*170,30-(1-Math.abs(a-.5)*2)*95*rnd(i+70),11,11,i%3?'#ffd166':'#ffe08a',4)}});if(k)at(700,1055,back(P(E.kum,.25)),.06*sin(t*9),()=>{limb(0,10,0,30,0,60,'#ef476f',30);poly([[-46,46],[46,46],[0,104]],'#ef476f',9)})});
 title('ÇÖLDE KUM','BULURSAK?',.95+.05*back(P(0,.3)))}
function A1(u,s){const talk=t>T.deve.s-.1,f=t>E.fark;
 if(talk){rays(600,800,'#ff9f1c','#ffb24a',.3);dunes(1180,1330);camel(390+5*sin(t*40)*env('deve'),990,1.0,{lift:1,m:env('deve'),sm:-1,px:.5,py:.9,pr:.3,hr:.12});at(540,505,1+.05*env('deve'),-.03,()=>tf('KUM KAÇTI!',0,0,130,'#fff'))}
 else{grad('#8be0ff','#fff3d1');at(190,620,.68,0,()=>sun(0,0,true));dunes();cactus(930,1000,.7);const x=lerp(-420,420,ease(P(s,T.n1.w[5][1]-s)));camel(x,950,1,{walk:!f,px:f?0:.8,py:f?.9:0,pr:f?.2:.42,m:f?.8:0,hr:f?.15:.05*sin(t*9)});if(f)for(let i=0;i<3;i++)at(640+i*105,505+Math.abs(i-1)*22,back(P(E.fark+i*.06,.25)),(i-1)*.2,()=>txt('!',0,0,120,'#ef476f'))}
 banner('1. GÜN',345,'#ef476f','#fff',104,back(P(s+.05,.3)))}
function A2(u,s){const r=P(E.ruz,.8),talk=t>T.uzman.s-.1,wind=r>0&&!talk;rays(540,900,talk?'#48bfe3':'#ffd166',talk?'#5fcbea':'#ffdd80',.2);dunes(1160,1300);
 const hs=[215,865];if(!talk){scientist(250,900,.88,{px:.8,py:wind?-.8:.8,pr:wind?.2:.38,l:[-150,170],h:[175,180+20*sin(t*26)],m:wind?1:.3*Math.abs(sin(t*13)),r:wind?-.15:0});at(830,900,[-.88,.88],0,()=>scientist(0,0,1,{px:.8,py:wind?-.8:.8,pr:wind?.2:.38,h:[175,180+20*sin(t*26+2)],m:wind?1:.3*Math.abs(sin(t*13+2)),r:wind?.15:0}));}
 else scientist(540,915,1.2,{px:.5*sin(t*5),py:-.6,pr:.24,m:env('uzman'),sm:-1,l:[-150,-40],h:[150,-40],r:.03*sin(t*8)});
 if(!talk)for(let i=0;i<60;i++){const a=rnd(i),h=(1-Math.abs(a-.5)*2)*190*rnd(i+70),q=cl(r*1.7-rnd(i+9)*.5);el(425+a*230+q*q*900,1225-h-q*330*rnd(i+5),13,13,i%3?'#ffd166':'#ffe08a',5)}
 if(r>0&&r<1)for(let i=0;i<7;i++){const y=640+i*95,x=((t*2600+i*370)%1700)-400;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+170,y-34,x+340,y);paint(null,12,'#fff')}
 const n=Math.floor(cl((t-E.say)/(E.ruz-E.say))*4);const lab=talk?'???':r>.35?'0':t<E.say?'0':['999.998','999.999','1.000.000','1.000.001','1.000.002'][n];
 at(540,540,1+.05*Math.abs(sin(t*28))*(t>E.say&&r==0),wind?.06*sin(t*40):0,()=>{rr(-330,-82,660,164,26,K,11);tf(lab,0,6,118,talk||r>.35?'#ff6b6b':'#80ed99',K,0,600)});
 banner('2. GÜN',345,'#3a0ca3','#fff',104,back(P(s+.05,.3)))}
function A3(u,s){const k=ease(P(E.zoom,E.kedi-E.zoom)),up=back(P(E.kedi,.35)),talk=t>T.kedi.s-.08;grad('#ffc8dd','#ffe5ec');g.lineWidth=5;g.strokeStyle='#ffafcc';for(let i=0;i<9;i++){g.beginPath();g.moveTo(i*140,0);g.lineTo(i*140,1300);g.moveTo(-50,i*150);g.lineTo(W+50,i*150);g.stroke()}g.fillStyle='#a2d2ff';g.fillRect(-60,1290,W+120,700);g.beginPath();g.moveTo(-60,1290);g.lineTo(W+60,1290);paint(null,11);
 if(k<.6){g.globalAlpha=1-k/.6;grad('#8be0ff','#fff3d1');g.globalAlpha=1}
 const z=lerp(3.6,1,k);zm(207,1060,z*(talk?1.0:1),()=>{
  if(up>0){g.save();g.beginPath();g.rect(-200,-200,1500,1360);g.clip();cat(540,lerp(1500,790,up)+(talk?4*sin(t*50)*env('kedi'):0),1,{px:talk?0:.1*sin(t*4),py:talk?0:.7,pr:talk?.24:.5,m:talk?env('kedi'):0,sm:talk?-.6:.8});g.restore()}
  g.beginPath();g.moveTo(90,1150);g.quadraticCurveTo(230,1050,400,1100);g.quadraticCurveTo(560,1140,720,1085);g.quadraticCurveTo(880,1050,990,1150);g.lineTo(990,1230);g.lineTo(90,1230);g.closePath();paint('#f4c95d',k<.5?5:10);
  camel(235,1045,.13,{px:0,py:-.9,pr:.25,m:up>0?.8:0});at(345,1052,.14,0,()=>scientist(0,0,1,{py:-.9,pr:.25,m:up>0?.8:0}));
  g.beginPath();g.moveTo(50,1140);g.lineTo(1030,1140);g.lineTo(965,1375);g.quadraticCurveTo(960,1390,940,1390);g.lineTo(140,1390);g.quadraticCurveTo(120,1390,115,1375);g.closePath();paint('#4361ee',11);rr(35,1120,1010,52,24,'#5f7bff',11);
  if(talk&&t>T.kedi.s+.3)at(540,1275,back(P(T.kedi.s+.3,.25)),-.04,()=>{rr(-170,-62,340,124,20,'#d90429',10);txt('DOLU',0,6,92,'#fff',K,0)});else if(!talk&&k>.97)at(540,1280,1,0,()=>tf('PAMUK',0,0,80,'#fff',K,.12));
  if(up>0)for(const q of [-1,1]){el(540+q*250,1135,66,46,'#ff9f45',11);for(const j of [-1,1]){g.beginPath();g.moveTo(540+q*250+j*18,1150);g.lineTo(540+q*250+j*18,1174);paint(null,7)}}
  fish(930,1100,.17,'#ffb703',{f:-1,sm:1,py:-.8});});
 if(k<.6)at(0,k*1700,1,0,()=>{g.beginPath();g.moveTo(-60,1290);g.quadraticCurveTo(400,1190,W+60,1225);g.lineTo(W+60,3400);g.lineTo(-60,3400);g.closePath();paint('#e9b44c',11)});
 banner('3. GÜN',345,'#06a77d','#fff',104,back(P(s+.05,.3)))}
function A4(u,s){const k=t>E.gun;grad('#3a0ca3','#f77f00');dunes(1180,1310);for(let i=0;i<14;i++)el(rnd(i)*W,560+rnd(i+8)*420,5,5,'#fff',0);at(770,760+8*sin(t*3),1.05,0,()=>{sun(0,0,false);const d=t>DUR2()-.35?40:0;g.beginPath();g.moveTo(0,125);g.lineTo(0,300+d);paint(null,9);el(0,318+d,24,24,'#ef476f',9)});
 scientist(330,950,1.02,{px:.9,py:-.7,pr:.24,l:[-150,170],h:t>DUR2()-.5?[190,-30]:[130,-10],m:k?.8:0,sm:-.5});title('GÜNEŞİ AÇIK','UNUTURSAK?',back(P(s,.3)))}
const DUR2=()=>TL.dur,SC=[A0,A1,A2,A3,A4];
