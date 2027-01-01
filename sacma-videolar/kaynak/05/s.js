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

function city(){for(let i=0;i<7;i++){const h=180+rnd(i+2)*260,x=-40+i*170;rr(x,1290-h,150,h+800,6,i%2?'#3d348b':'#2b2370',10);for(let a=0;a<2;a++)for(let b=0;b<4;b++)if(1330-h+b*72<1250){g.fillStyle=rnd(i*9+a*3+b)>.45?'#ffd60a':'#191350';g.fillRect(x+28+a*58,1330-h+b*72,34,40)}}}
function balcony(y=1270){g.fillStyle='#e07a5f';g.fillRect(-60,y+95,W+120,900);rr(-60,y+70,W+120,46,6,'#fff',11);for(let i=0;i<16;i++){g.beginPath();g.moveTo(20+i*72,y-60);g.lineTo(20+i*72,y+70);paint(null,13)}rr(-60,y-84,W+120,34,10,'#f4a261',11)}
function pot(x,y,c){at(x,y,1,0,()=>{for(let i=0;i<5;i++)el(-40+i*20,-70-(i%2)*22,22,22,c,7);poly([[-48,-50],[48,-50],[34,30],[-34,30]],'#bc6c25',9)})}
function boots(x,y){for(const q of [0,1]){rr(x+q*62,y-60,40,60,10,'#495057',9);rr(x+q*62,y-20,62,32,12,'#495057',9)}}
function D0(u){const q=t>E.isg?cl(1-(t-E.isg)/.5)*16*sin(t*90):0;grad('#10002b','#7b2cbf');stars(40);g.save();g.translate(q,0);city();const y=lerp(765,815,ease(P(0,.5)))+14*sin(t*3);
 g.globalAlpha=.38+.1*sin(t*16);poly([[340,y+60],[740,y+60],[960,1345],[120,1345]],'#9ef01a',0);g.globalAlpha=1;
 for(let i=0;i<5;i++){const w=(t*.6+i/5)%1,x=540+(rnd(i)-.5)*420*(1-w*.4);at(x,lerp(1420,y+150,w),lerp(1,.35,w),t*2+i,()=>i%2?el(0,0,70,40,'#fff',9):rr(-50,-34,100,68,12,'#ef476f',9))}
 ufo(540,y,1.3,.05*sin(t*4));
 g.fillStyle='#240046';g.fillRect(-60,1345,W+120,700);g.beginPath();g.moveTo(-60,1345);g.lineTo(W+60,1345);paint(null,11);for(let i=0;i<4;i++){const x=150+i*235;at(x,1190+10*Math.abs(sin(t*9+i)),.72,0,()=>{limb(-50,40,-90,-30,-80,-90+14*sin(t*14+i),['#ef476f','#06d6a0','#3a86ff','#ff9f1c'][i],26);limb(50,40,90,-30,80,-90+14*sin(t*13+i),['#ef476f','#06d6a0','#3a86ff','#ff9f1c'][i],26);person(0,0,1,['#ef476f','#06d6a0','#3a86ff','#ff9f1c'][i],['#3d2b1f','#14213d','#c1121f','#6c584c'][i],0,0,i);mouth(0,-28,24,.8)})}g.restore();
 title('UZAYLILAR','İŞGALE GELİRSE?',.95+.05*back(P(0,.3)))}
function D1(u,s){const talk=t>T.teyze.s-.1,off=t>T.teyze.e;if(talk)rays(540,800,'#ffb703','#ffc933',.3);else{grad('#10002b','#7b2cbf');stars(40);city()}
 if(!talk){g.globalAlpha=.3;poly([[120,430],[420,430],[520,1400],[20,1400]],'#9ef01a',0);g.globalAlpha=1;const d=ease(P(s,.8));alien(190,lerp(600,960,d),.82,{angry:1,sm:-1,px:.8,h:[150,40]});alien(430,lerp(560,1000,ease(P(s+.15,.8))),.7,{angry:1,sm:-1,px:.8});
  const k=back(P(E.tey-.1,.3));if(k>0)woman(800,lerp(1500,950,k),.92,{t:1,px:-.8,pr:.36,sm:-.8,angry:1,l:[-70,140],h:[70,150]})}
 else{const e=env('teyze');woman(650,930,1.2,{t:1,angry:1,m:e,sm:-1,px:-.5,py:.5,pr:.32,r:.02*sin(t*40)*e,l:[-235,130+12*sin(t*16)],h:[120,170]});alien(170,1060,.66,{px:.8,py:-.6,sm:-1,m:.5,boots:off?0:1,l:[-90,90],h:[90,90]});at(560,520,1+.05*e,-.03,()=>tf('AYAKKABILAR!',0,0,118,'#fff'))}
 balcony();if(!talk){pot(60,1190,'#ef476f')}if(off){for(let i=0;i<3;i++){const k=back(P(T.teyze.e+.02+i*.09,.2));at(0,(1-k)*-200,1,0,()=>boots(60+i*150,1345))}}
 banner('İLK DURAK',345,'#7b2cbf','#fff',100,back(P(s+.05,.3)))}
function pile(x,y,n){let k=0;for(let r=0;r<5&&k<n;r++)for(let i=0;i<4-Math.floor(r*.8)&&k<n;i++,k++)borek(x-150+r*40+i*100,y-r*44,.78)}
function D2(u,s){const talk=t>T.uzayli.s-.1,n=E.n.filter(x=>t>x).length,ft=n/7;if(talk)rays(540,850,'#06a77d','#12b88b',.3);else{g.fillStyle='#ffe5ec';g.fillRect(-200,-200,W+400,H+400);g.fillStyle='#ffccd5';for(let i=0;i<9;i++)for(let j=0;j<10;j++){g.beginPath();g.arc(i*140+(j%2)*70,j*150+60,15,0,7);g.fill()}rr(60,490,210,160,10,'#8ecae6',11);fish(165,570,.36,'#ffb703',{sm:1})}
 if(!talk){const ch=.4+.4*sin(t*22);alien(270,880,.9,{b:ft,m:ch,px:.3,py:.7,l:[-150,190],h:[150,190]});alien(600,900,.84,{b:ft*.9,m:.4+.4*sin(t*22+2),px:-.2,py:.7});woman(895,910,.84,{t:1,px:-.9,py:.3,sm:1,m:.0,l:[-215,40+30*sin(t*13)],h:[80,170]});borek(895-215*.84-60,905+30*sin(t*13),.8)}
 else{const e=env('uzayli');alien(480,905,1.3,{b:1.15,m:e||.15,sm:-1,sweat:1,px:.7,py:-.2,l:[-235,60],h:[215,-20+12*sin(t*18)],r:.03*sin(t*9)});const a=ease(P(T.uzayli.s+.2,.9));at(lerp(1250,850,a),800,1,0,()=>{limb(330,90,200,80,90,40,'#7b2cbf',46);el(85,38,32,32,'#ffd6ba');limb(70,34,10,14,-50,0,'#ced4da',12);borek(-80,-6,1.15)})}
 g.fillStyle='#b5835a';rr(-60,1215,W+120,70,10,'#c89b6d',11);g.fillStyle='#a47148';g.fillRect(-60,1290,W+120,800);if(!talk){el(440,1206,260,26,'#fff',9);pile(440,1180,Math.max(2,16-n*2));tea(90,1150,.9);tea(800,1150,.9)}else for(let i=0;i<4;i++)tea(100+i*72,1155,.8);
 banner('5 DAKİKA SONRA',345,'#d90429','#fff',92,back(P(s+.05,.3)))}
function D3(u,s){const talk=t>T.teyze2.s-.12,ip=t>E.ipt,kk=t>E.kalk;g.fillStyle='#cdb4db';g.fillRect(-200,-200,W+400,H+400);g.fillStyle='#d8c3e5';for(let i=-1;i<9;i++)g.fillRect(i*150,-200,70,H+400);g.fillStyle='#8d5a34';g.fillRect(-60,1300,W+120,800);g.beginPath();g.moveTo(-60,1300);g.lineTo(W+60,1300);paint(null,11);
 if(!talk){const st=kk?Math.abs(sin((t-E.kalk)*10))*30*Math.exp(-(t-E.kalk)*1.2):0;rr(70,930,900,290,70,'#3a86ff',12);alien(300,920-st,.95,{b:1.25,lid:kk?.3:.7,sm:-1,m:kk?.5:0,boots:0,l:[-190,170],h:[190,170]});alien(740,930-st*.8,.92,{b:1.3,lid:kk?.3:.7,sm:-1,m:kk?.5:0,boots:0,l:[-190,170],h:[190,170]});rr(40,1160,960,120,40,'#2667cc',12);rr(20,1030,110,260,46,'#2667cc',12);rr(915,1030,110,260,46,'#2667cc',12);
  at(540,550,.84*back(P(s+.2,.3)),-.03,()=>{rr(-270,-120,540,250,12,'#fffbe6',11);tf('İŞGAL PLANI',0,-68,62,K,K,0,480);tf('1. Dünyayı al',0,10,46,'#5c677d',K,0,420);tf('2. Gülerek uzaklaş',0,68,46,'#5c677d',K,0,420);if(ip)at(0,20,lerp(2.2,1,P(E.ipt-.0,.1)),-.2,()=>{rr(-210,-66,420,132,14,null,16);tf('İPTAL',0,6,128,'#d90429','#fff',.12,380)})});if(kk)at(540,1222,back(P(E.kalk,.25)),.04*sin(t*20),()=>tf('HNNNGH!',0,0,100,'#ffd60a'))}
 else{const e=env('teyze2'),m=t>E.mey;alien(190,1010,.72,{b:1.3,boots:0,px:.8,py:-.5,m:m?.9:.3,sm:-1,sweat:1});alien(905,1030,.64,{b:1.3,boots:0,px:-.8,py:-.5,m:m?.9:.3,sm:-1,sweat:1});
  woman(550,900,1.12,{t:1,px:.3*sin(t*3),sm:1,m:e,pr:.45,l:m?[-215,195]:[-120,170],h:m?[215,195]:[200,-60]});
  if(m){const k=back(P(E.mey,.25));at(550,1095,k*.85,.02*sin(t*9),()=>{const C=['#d90429','#ff9f1c','#80ed99','#ffd60a','#7209b7'];for(let r=0;r<4;r++)for(let i=0;i<7-r;i++)el(-200+r*34+i*67,10-r*50,38,38,C[(i+r*2)%5],8);poly([[-170,-170],[-20,-230],[20,-150]],'#d90429',9);g.beginPath();g.moveTo(-170,-170);g.lineTo(20,-150);paint(null,20,'#06a77d');g.beginPath();g.moveTo(-290,30);g.lineTo(290,30);g.quadraticCurveTo(200,130,0,130);g.quadraticCurveTo(-200,130,-290,30);paint('#fff',12)});for(const q of [-1,1])el(550+q*242,1124,32,32,'#ffd6ba',10)}}
 banner('3 SAAT SONRA',345,'#7b2cbf','#fff',98,back(P(s+.05,.3)))}
const SC=[D0,D1,D2,D3];
window.NOCUP=1;
