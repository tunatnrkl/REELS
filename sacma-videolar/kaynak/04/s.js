function stars(n=60,c='#fff'){for(let i=0;i<n;i++){const r=3+3*rnd(i+4)+2*sin(t*4+i);g.beginPath();g.arc(rnd(i)*W,rnd(i+60)*H,Math.max(1,r),0,7);paint(c,0)}}
function fishbowl(x,y,s){at(x,y,s,.15*sin(t),()=>{fish(0,0,.42,'#ffb703',{sm:1});el(18,0,135,110,'rgba(200,240,255,.3)',9)})}

function slipper(x,y,s,r=0){at(x,y,s,r,()=>{g.beginPath();g.ellipse(0,0,112,46,0,0,7);paint('#ff5d8f',11);g.beginPath();g.ellipse(-8,-3,84,27,0,0,7);paint('#ffc2d4',0);g.beginPath();g.moveTo(8,-48);g.quadraticCurveTo(46,-86,92,-26);g.lineTo(96,22);g.quadraticCurveTo(52,2,8,44);g.closePath();paint('#d6336c',10);el(56,-22,17,17,'#fff',6);el(56,-22,5,5,'#ffd60a',0)})}
function tea(x,y,s,r=0){at(x,y,s,r,()=>{el(0,64,62,16,'#fff',8);g.beginPath();g.moveTo(-34,-56);g.quadraticCurveTo(-30,-20,-18,0);g.quadraticCurveTo(-36,30,-24,58);g.lineTo(24,58);g.quadraticCurveTo(36,30,18,0);g.quadraticCurveTo(30,-20,34,-56);g.closePath();paint('#c1440e',8);g.beginPath();g.moveTo(-31,-48);g.lineTo(31,-48);paint(null,10,'#fff3e0')})}
function borek(x,y,s){at(x,y,s,0,()=>{rr(-62,-26,124,52,12,'#f0b252',8);for(const q of [-26,0,26]){g.beginPath();g.moveTo(q-10,-16);g.lineTo(q+10,12);paint(null,6,'#b86f1d')}})}
function woman(x,y,s,o){const T2=o.t;at(x,y,s,o.r||0,()=>{const d=T2?'#7b2cbf':'#4895ef',sk='#ffd6ba';
 limb(-42,290,-42,330,-42,365,sk,34);limb(42,290,42,330,42,365,sk,34);if(!o.ns)el(-54,380,44,20,'#d6336c',8);el(54,380,44,20,'#d6336c',8);
 g.beginPath();g.moveTo(-78,20);g.quadraticCurveTo(-170,270,-160,300);g.lineTo(160,300);g.quadraticCurveTo(170,270,78,20);g.closePath();paint(d,11);
 if(T2)for(let i=0;i<9;i++){const a=-95+(i%3)*95,b=110+Math.floor(i/3)*68;for(let j=0;j<4;j++)el(a+10*cos(j*PI/2),b+10*sin(j*PI/2),9,9,'#ffd60a',0);el(a,b,6,6,'#fff',0)}else{g.beginPath();g.moveTo(-62,80);g.lineTo(62,80);g.lineTo(88,272);g.lineTo(-88,272);g.closePath();paint('#fff',8);rr(-40,170,80,54,14,'#ffccd5',6)}
 const L=o.l||[-165,170],R=o.h||[165,170];limb(-82,64,-155,100,...L,d,42);el(...L,29,29,sk);if(o.item)at(R[0],R[1],1,0,o.item);limb(82,64,155,100,...R,d,42);el(...R,29,29,sk);
 const hc=T2?'#adb5bd':'#6f4518';if(T2){for(let i=0;i<11;i++){const a=PI*.92+i/10*PI*1.16;el(128*cos(a),-90+128*sin(a),44,44,hc,9)}}else{el(0,-238,58,50,hc,10);el(0,-100,136,140,hc,10)}
 el(0,-78,114,118,sk,10);if(!T2){g.beginPath();g.moveTo(-114,-90);g.quadraticCurveTo(-90,-205,0,-200);g.quadraticCurveTo(90,-205,114,-90);g.quadraticCurveTo(70,-150,0,-152);g.quadraticCurveTo(-70,-150,-114,-90);paint(hc,8)}
 eye(-46,-84,38,o.px||0,o.py||0,o.pr);eye(46,-84,38,o.px||0,o.py||0,o.pr);if(T2){for(const q of [-46,46]){g.beginPath();g.arc(q,-84,47,0,7);paint(null,8,'#c9184a')}g.beginPath();g.moveTo(-5,-84);g.lineTo(5,-84);paint(null,8,'#c9184a')}
 if(o.angry){brow(-48,-140,36,14);brow(48,-140,36,-14)}el(0,-44,17,14,'#f4a78b',7);el(-74,-26,20,13,'#ffb3b3',0);el(74,-26,20,13,'#ffb3b3',0);mouth(0,-4,30,o.m||0,o.sm)})}
function kid(x,y,s,o){at(x,y,s,o.r||0,()=>{const fl=14*sin(t*7);
 limb(-34,190,-60,240,-88,262+fl,'#3a506b',38);limb(34,190,60,240,92,256-fl,'#3a506b',38);el(-100,272+fl,38,22,'#fff',8,.4);el(106,266-fl,38,22,'#fff',8,-.4);
 g.beginPath();g.moveTo(-66,20);g.quadraticCurveTo(-92,190,-76,200);g.lineTo(76,200);g.quadraticCurveTo(92,190,66,20);g.closePath();paint('#ffd60a',10);g.beginPath();g.moveTo(-82,110);g.lineTo(82,110);paint(null,22,'#ef476f');
 const L=o.l||[-170,-10+fl],R=o.h||[170,-10-fl];limb(-64,56,-130,60,...L,'#ffd60a',36);el(...L,27,27,'#ffd6ba');limb(64,56,130,60,...R,'#ffd60a',36);el(...R,27,27,'#ffd6ba');
 el(0,-80,122,120,'#ffd6ba',11);g.beginPath();g.moveTo(-120,-95);for(let i=0;i<7;i++)g.lineTo(-104+i*34,i%2?-212:-256-8*sin(t*8+i));g.lineTo(120,-95);g.quadraticCurveTo(50,-160,-120,-95);paint('#3d2b1f',9);
 eye(-46,-82,40,o.px||0,o.py||0,o.pr);eye(46,-82,40,o.px||0,o.py||0,o.pr);el(0,-44,15,12,'#f4a78b',7);if(o.tongue){mouth(0,-10,36,.75);el(0,38,19,26,'#ff6b7a',7)}else mouth(0,-8,32,o.m||0,o.sm);
 if(o.hit){g.save();g.globalAlpha=.85;at(70,-30,.62,1.1,()=>{g.beginPath();g.ellipse(0,0,90,38,0,0,7);paint('#ff6b6b',0)});g.restore()}})}
function alien(x,y,s,o){at(x,y,[s,s],o.r||0,()=>{const b=o.b||0,c='#9ef01a',d='#70c900';
 limb(-34,190,-40,230,-46,262,d,34);limb(34,190,40,230,46,262,d,34);if(o.boots!==0){for(const q of [-1,1])rr(q*54-40,244,80,48,16,'#495057',9)}else for(const q of [-1,1])el(q*56,276,40,18,c,8);
 const L=o.l||[-150,160],R=o.h||[150,160];el(0,110,82+b*105,104+b*34,d,11);if(b>.3){g.beginPath();g.arc(0,130+b*14,10,0,7);paint(null,7)}limb(-70-b*50,70,-130-b*60,90,...L,d,32);el(...L,26,26,c);limb(70+b*50,70,130+b*60,90,...R,d,32);el(...R,26,26,c);
 for(const q of [-1,1]){limb(q*48,-180,q*70,-240,q*82+6*sin(t*6),-268,c,12);el(q*82+6*sin(t*6),-278,20,20,'#ffd60a',8)}
 g.beginPath();g.moveTo(0,38);g.bezierCurveTo(-90,30,-190,-70,-150,-150);g.bezierCurveTo(-110,-235,110,-235,150,-150);g.bezierCurveTo(190,-70,90,30,0,38);paint(c,11);
 for(const q of [-1,1]){at(q*64,-98,1,q*-.25,()=>{el(0,0,50,62,K,0);g.beginPath();g.arc((o.px||0)*16+12,(o.py||0)*18-18,17,0,7);paint('#fff',0);g.beginPath();g.arc((o.px||0)*16-12,(o.py||0)*18+16,8,0,7);paint('#fff',0);if(o.lid){g.save();g.beginPath();g.ellipse(0,0,52,64,0,0,7);g.clip();g.fillStyle=d;g.fillRect(-60,-70,120,70*o.lid+10);g.restore()}})}
 if(o.angry){brow(-70,-170,40,16);brow(70,-170,40,-16)}mouth(0,-8,25,o.m||0,o.sm);if(o.sweat)for(const q of [-1,1])el(q*168,-70+((t*90+q*20)%70),12,17,'#48cae4',6)})}
function ufo(x,y,s,r=0){at(x,y,s,r,()=>{g.beginPath();g.arc(0,-40,150,PI,0);g.closePath();paint('#bde0fe',11);alien(0,-62,.42,{angry:1,sm:-1,py:.6});g.beginPath();g.arc(0,-40,150,PI,0);g.closePath();paint('rgba(190,225,255,.25)',11);el(0,0,350,82,'#adb5bd',12);el(0,-22,290,44,'#ced4da',0);for(let i=0;i<7;i++){const a=(i-3)/3.4;el(a*310,30-a*a*22,22,22,Math.floor(t*6+i)%2?'#ffd60a':'#ef476f',8)}})}
function earth(x,y,s,o){at(x,y,s,o.r||0,()=>{if(o.arms){limb(-170,60,-250,70,...o.l,'#4cc9f0',42);limb(170,60,250,70,...o.h,'#4cc9f0',42);el(...o.l,32,32,'#4cc9f0');el(...o.h,32,32,'#4cc9f0')}
 const red=o.red||0;el(0,0,200,200,red?'#ff8a7a':'#4cc9f0',12);g.save();g.beginPath();g.arc(0,0,193,0,7);g.clip();const c=red?'#b5543c':'#57cc60';el(-130,-120,110,66,c,8,.4);el(130,-150,80,46,c,8,-.3);el(150,110,96,70,c,8,.5);el(-120,150,100,56,c,8);g.restore();
 if(o.sleep){for(const q of [-66,66]){g.beginPath();g.arc(q,-34,40,.25,PI-.25);paint(null,11)}}else{eye(-66,-34,48,o.px||0,o.py||0,o.pr);eye(66,-34,48,o.px||0,o.py||0,o.pr)}
 if(o.angry){brow(-66,-94,50,20);brow(66,-94,50,-20)}el(0,14,28,22,red?'#ff6b5a':'#38b0de',8);mouth(0,82,38,o.m||0,o.sm);g.beginPath();g.moveTo(0,40);g.quadraticCurveTo(-54,18,-104,66);g.quadraticCurveTo(-50,82,0,62);g.quadraticCurveTo(50,82,104,66);g.quadraticCurveTo(54,18,0,40);paint('#3d2b1f',6)})}

function room(c1='#ffe5b4',c2='#ffd08a'){g.fillStyle=c1;g.fillRect(-200,-200,W+400,H+400);g.fillStyle=c2;for(let i=-1;i<9;i++)g.fillRect(i*150,-200,70,H+400)}
function lampT(x,y,s,r){at(x,y,s,r,()=>{g.beginPath();g.moveTo(0,0);g.lineTo(0,140);paint(null,12);g.beginPath();g.moveTo(-44,140);g.lineTo(44,140);g.lineTo(95,230);g.lineTo(-95,230);g.closePath();paint('#ef476f',10);el(0,236,34,24,'#ffd60a',8)})}
function C0(u){room();const f=i=>24*sin(t*2+i*2);const rise=P(0,.9);
 g.fillStyle='#b5835a';g.fillRect(-60,1330,W+120,700);g.beginPath();g.moveTo(-60,1330);g.lineTo(W+60,1330);paint(null,11);
 rr(60,520,250,230,12,'#8ecae6',12);g.beginPath();g.moveTo(185,520);g.lineTo(185,750);g.moveTo(60,635);g.lineTo(310,635);paint(null,9);
 at(860,lerp(1250,1130,rise)+f(1),.62,.15*sin(t*1.4)-.12,()=>{rr(-210,-130,420,170,50,'#06a77d',12);rr(-250,-40,90,170,34,'#06d6a0',11);rr(160,-40,90,170,34,'#06d6a0',11);rr(-180,20,360,90,24,'#06d6a0',11)});
 tea(190,lerp(1150,940,rise)+f(3),.9,t*.9);slipper(200,lerp(1290,1180,rise)+f(4),.75,-t*.7);fishbowl(880,lerp(900,800,rise)+f(5),.62);
 kid(540,lerp(1040,880,ease(rise))+f(0),1.28,{m:.85,pr:.24,r:.32*sin(t*2.1)-.15,px:.3*sin(t*5),py:.2});
 const k=back(P(E.izin,.25));if(k>0)at(840,600,k,.08+.05*sin(t*5),()=>{g.beginPath();g.moveTo(-90,-62);g.lineTo(0,-112);g.lineTo(90,-62);paint(null,7);rr(-150,-66,300,136,16,'#fffbe6',10);tf('YER ÇEKİMİ',0,-30,40,K,K,0,260);tf('İZİNDE',0,26,70,'#d90429',K,0,260)});
 title('YER ÇEKİMİ','İZNE ÇIKARSA?',.95+.05*back(P(0,.3)))}
function C1(u,s){const talk=t>T.anne.s-.12,thr=t>T.n2.s-.05,a=P(E.at,.28);room(talk?'#caf0f8':'#ffe5b4',talk?'#ade8f4':'#ffd08a');
 if(!talk){const k=back(P(E.yap-.25,.4));g.fillStyle='#fffaf0';g.fillRect(-60,430,W+120,90);g.beginPath();g.moveTo(-60,520);g.lineTo(W+60,520);paint(null,11);lampT(540,520,.8,.1*sin(t*4));
  const cs=['#ef476f','#3a86ff','#06d6a0'];[170,800,905].slice(0,2).forEach((x,i)=>{const d=back(P(E.yap-.25+i*.12,.35));at(x+40,lerp(1080,760,d),[1.15,-1.15],0,()=>person(0,0,1,cs[i],['#3d2b1f','#c1121f'][i],0,0,i))});
  const d=back(P(E.yap+.02,.35));at(520,lerp(1120,1040,d),1.0,PI+.2*sin(t*3),()=>kid(0,0,1,{m:.8,pr:.25}));tea(95,1230+20*sin(t*3),.8,t);slipper(975,1240+20*sin(t*3+1),.7,-t)}
 else{g.fillStyle='#fffaf0';g.fillRect(-60,1290,W+120,800);g.beginPath();g.moveTo(-60,1290);g.lineTo(W+60,1290);paint(null,11);at(925,1290,.9,PI,()=>lampT(0,0,1,0));
  for(let i=0;i<6;i++)at(120+i*72,1345+(i%2)*34,.5,.2,()=>{el(0,0,46,24,'#8d6e53',0);el(-62,0,20,18,'#8d6e53',0)});
  const e=env('anne');woman(430,905,1.05,{angry:1,m:thr?.6:e,sm:-1,px:.7,py:.3,pr:.34,ns:thr,r:thr?lerp(-.14,.14,a):.02*sin(t*40)*e,l:[-165,160],h:thr?[lerp(40,255,a),lerp(-290,0,a)]:[175,60+14*sin(t*14)],item:thr?(a<.6?()=>slipper(0,-20,.9,-.6):null):()=>{g.beginPath();g.moveTo(40,-190);g.lineTo(20+16*sin(t*14),330);paint(null,26,K);g.beginPath();g.moveTo(40,-190);g.lineTo(20+16*sin(t*14),330);paint(null,11,'#b5835a');for(let j=0;j<6;j++)limb(20+16*sin(t*14),320,j*18-20,350,-50+j*30+20*sin(t*14),376,'#fff',16)}});
  if(thr&&a>=.6)slipper(700+(t-E.at-.17)*2600,880-(t-E.at-.17)*300,.95,t*14);
  if(!thr)at(600,525,1+.05*e,-.03,()=>tf('YENİ SİLDİM!',0,0,118,'#fff'))}
 banner(thr?'1. SAAT':'1. DAKİKA',345,thr?'#d6336c':'#ef476f','#fff',100,back(P(thr?T.n2.s-.05:s+.05,.3)))}
function C2(u,s){grad('#0b0b3b','#3a0ca3');stars();at(150,590,.5,0,()=>sun(0,0,true));const a=u*3.1-2.6,x=540+420*cos(a),y=920+150*sin(a)-40*cos(a),b=sin(a)<0;
 g.setLineDash([22,26]);g.beginPath();g.ellipse(540,920,420,150,-.09,0,7);paint(null,8,'rgba(255,255,255,.5)');g.setLineDash([]);
 const sl=()=>{for(let i=1;i<5;i++){const q=a-i*.13;g.globalAlpha=.45-i*.09;el(540+420*cos(q),920+150*sin(q)-40*cos(q),26-i*3,26-i*3,'#ffc2d4',0)}g.globalAlpha=1;slipper(x,y,b?.7:1.0,a+PI/2+t*3)};
 if(b)sl();at(540,920,1.25,0,()=>{el(0,0,200,200,'#4cc9f0',12);g.save();g.beginPath();g.arc(0,0,193,0,7);g.clip();const c='#57cc60';el(-130,-120,110,66,c,8,.4);el(130,-150,80,46,c,8,-.3);el(150,110,96,70,c,8,.5);el(-120,150,100,56,c,8);g.restore();eye(-60,-20,46,cos(a),sin(a),.35);eye(60,-20,46,cos(a),sin(a),.35);mouth(0,76,30,.55)});if(!b)sl();
 fishbowl(900,1230,.5);const km=Math.floor(cl(u/2.6)*40)*1000;at(540,530,1,0,()=>{rr(-235,-58,470,116,24,K,10);tf(km.toLocaleString('tr')+' KM',0,5,82,'#80ed99',K,0,420)});
 banner('1. SAAT',345,'#d6336c','#fff',100,1)}
function C3(u,s){const say=t<T.n3.s-.1,hit=t>=E.sak,mom=t>T.anne2.s-.15,sh=hit?cl(1-(t-E.sak)/.35)*26*sin(t*110):0;
 if(say)rays(540,880,'#00b4d8','#25c4e3',.3);else{room();g.fillStyle='#b5835a';g.fillRect(-60,1300,W+120,800);g.beginPath();g.moveTo(-60,1300);g.lineTo(W+60,1300);paint(null,11)}zm(540+sh,900,1,()=>{g.translate(sh,0);
 if(!say){rr(590,500,400,430,16,'#14145a',13);g.save();g.beginPath();g.rect(597,507,386,416);g.clip();for(let i=0;i<14;i++)el(600+rnd(i)*380,510+rnd(i+9)*400,4,4,'#fff',0);g.restore()}
 const q=cl((t-E.gel)/(E.sak-E.gel)),e=env('cocuk');
 if(!mom){const kx=hit?lerp(400,330,ease(P(E.sak,.2))):say?540:400;kid(kx,930+14*sin(t*3),say?1.45:1.3,{tongue:say&&t>T.cocuk.e-.02||(!say&&!hit&&q<.75),m:say?e:hit?.9:.5,pr:hit?.16:.36,px:say?0:hit?.4*sin(t*30):q>.75?.9:-.5,py:say?0:-.2,l:[-150,-90],h:[150,-90],hit,r:hit?-.4:.06*sin(t*6)});
  if(!say&&!hit&&q>0)slipper(lerp(880,500,q*q*q),lerp(560,830,q*q*q),lerp(.1,1.25,q*q),t*13);
  if(hit){at(620,800,back(P(E.sak,.12)),-.1,()=>{burst(0,0,240,'#ffd60a');txt('ŞAK!',0,6,170,'#fff')});slipper(620+(t-E.sak)*260,1100+(t-E.sak)*60,.9,t*6)}}
 else{kid(330,870+22*sin(t*3),1.0,{hit:1,m:.3,sm:-1,px:.8,py:.1,pr:.34,r:-.25+.1*sin(t*2)});woman(745,930,.98,{m:env('anne2'),sm:1,px:-.8,py:-.3,pr:.42,l:[-190,-40+20*sin(t*12)],h:[150,130],item:()=>{for(const [w,c] of [[30,K],[14,'#adb5bd']]){g.beginPath();g.moveTo(0,0);g.lineTo(40,-170);paint(null,w,c)}el(44,-190,44,30,'#adb5bd',9)},ns:1});at(300,1235+14*sin(t*3),.9,.1*sin(t*2),()=>{el(0,0,120,34,'#fff',9);el(0,-16,86,36,'#f77f00',8);for(let i=0;i<3;i++){g.beginPath();g.moveTo(-40+i*40,-64);g.quadraticCurveTo(-60+i*40+14*sin(t*5),-94,-40+i*40,-124);paint(null,8,'#fff')}})}});
 if(say)at(540,520,back(P(T.cocuk.s,.2)),.03*sin(t*12),()=>tf('NA NA NAAA!',0,0,118,'#ffd60a'));
 banner(say?'1. SAAT':mom?'AKŞAM':'VE SONRA...',345,say?'#d6336c':'#3a0ca3','#fff',100,say?1:back(P(mom?T.anne2.s-.15:T.n3.s-.1,.3)))}
const SC=[C0,C1,C2,C3];
window.NOCUP=1;
