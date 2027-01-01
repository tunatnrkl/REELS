const W=1080,H=1920,K='#14213d';let g,TL,T,E,t,fr,boil;
const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const P=(a,d)=>cl((t-a)/d),ease=x=>1-(1-x)**3,back=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2;
const rnd=i=>{const x=sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const jit=i=>(rnd(i+boil*31)-.5)*3;
function paint(f,lw=9,s=K){if(f){g.fillStyle=f;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=s;g.lineJoin=g.lineCap='round';g.stroke()}}
function el(x,y,rx,ry,f,lw=9,rot=0){g.beginPath();g.ellipse(x+jit(x),y+jit(y),Math.abs(rx),Math.abs(ry),rot,0,7);paint(f,lw)}
function rr(x,y,w,h,r,f,lw=9){g.beginPath();g.roundRect(x+jit(x),y+jit(y),w,h,r);paint(f,lw)}
function poly(p,f,lw=9){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0]+jit(i+q[0]),q[1]+jit(i+q[1])):g.moveTo(q[0],q[1]));g.closePath();paint(f,lw)}
function limb(x0,y0,cx,cy,x1,y1,c,w=34){for(const [s,l] of [[K,w+18],[c,w]]){g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,x1,y1);g.lineWidth=l;g.strokeStyle=s;g.lineCap='round';g.stroke()}}
function zm(x,y,s,f){at(x,y,s,0,()=>{g.translate(-x,-y);f()})}
function at(x,y,s,r,f){g.save();g.translate(x,y);g.rotate(r||0);if(Array.isArray(s))g.scale(...s);else g.scale(s,s);f();g.restore()}
function txt(s,x,y,z,f,o=K,lw=.2){g.font=`${z}px Lil`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(lw){g.lineWidth=z*lw;g.strokeStyle=o;g.strokeText(s,x,y)}g.fillStyle=f;g.fillText(s,x,y)}
function eye(x,y,r,px=0,py=0,pr=.45){const b=((t+Math.abs(g.getTransform().a)*7+.5)%2.9)<.11;if(b){g.beginPath();g.moveTo(x-r,y);g.lineTo(x+r,y);paint(null,8);return}el(x,y,r,r,'#fff',8);g.beginPath();g.arc(x+px*r*.45,y+py*r*.45,r*pr,0,7);paint(K,0);g.beginPath();g.arc(x+px*r*.45+r*.14,y+py*r*.45-r*.16,r*.14,0,7);paint('#fff',0)}
function env(id){const q=T[id],k=Math.floor((t-q.s)*30);return t>=q.s&&t<=q.e?(q.env[k]||0):0}
function mouth(x,y,w,o,smile=1){if(o<.08){g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x,y+w*.6*smile,x+w,y);paint(null,9);return}el(x,y+o*w*.3,w*.8,w*(.2+o*.85),'#7a1f2b',8);g.save();g.beginPath();g.ellipse(x,y+o*w*.3,w*.7,w*(.1+o*.75),0,0,7);g.clip();el(x,y+w*.9*o+10,w*.5,w*.4,'#ff6b7a',0);g.restore()}
function grad(a,b,y0=0,y1=H){const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(-200,y0,W+400,y1-y0)}
function rays(x,y,c1,c2,sp=.15){g.fillStyle=c1;g.fillRect(-200,-200,W+400,H+400);g.fillStyle=c2;for(let i=0;i<14;i++){const a=i/14*2*PI+t*sp;g.beginPath();g.moveTo(x,y);g.lineTo(x+2500*cos(a),y+2500*sin(a));g.lineTo(x+2500*cos(a+PI/14),y+2500*sin(a+PI/14));g.fill()}}
function cloud(x,y,s){at(x,y,s,0,()=>{g.beginPath();g.arc(-80,0,55,PI*.5,PI*1.5);g.arc(-20,-50,70,PI,PI*1.9);g.arc(70,-15,58,PI*1.4,PI*.5);g.closePath();paint('#fff',8)})}
function sun(x,y,cool){for(let i=0;i<12;i++){const a=i/12*2*PI+t*.4;limb(x+150*cos(a),y+150*sin(a),x+165*cos(a),y+165*sin(a),x+185*cos(a),y+185*sin(a),'#ffc300',14)}el(x,y,118,118,'#ffd60a');if(cool){poly([[x-95,y-35],[x+95,y-35],[x+80,y+20],[x+20,y+20],[x,y-10],[x-20,y+20],[x-80,y+20]],K,6)}else{eye(x-38,y-18,26,0,1);eye(x+38,y-18,26,0,1)}mouth(x,y+50,34,0)}
const wv=(x,y,a=16,f=.012,s=3)=>y+a*sin(x*f+t*s);
function sea(y,c,lw=10,bot=H+50,a=16,f=.012,s=3){g.beginPath();g.moveTo(-60,bot);for(let x=-60;x<=W+60;x+=20)g.lineTo(x,wv(x,y,a,f,s));g.lineTo(W+60,bot);g.closePath();paint(c,lw)}
function bubbles(n,y0=300,seed=0){for(let i=0;i<n;i++){const v=120+rnd(i+seed)*160,y=H+50-((t*v+rnd(i+9+seed)*2000)%(H-y0+100)),r=10+rnd(i+3)*20,x=rnd(i+5+seed)*W+18*sin(t*3+i);g.beginPath();g.arc(x,y,r,0,7);paint('rgba(255,255,255,.25)',5,'#e0fbff');g.beginPath();g.arc(x-r*.3,y-r*.3,r*.2,0,7);paint('#fff',0)}}
function drops(x,y,t0,n=14,c='#48cae4'){const u=t-t0;if(u<0||u>1)return;for(let i=0;i<n;i++){const a=-PI*(.15+.7*rnd(i)),v=500+600*rnd(i+4);el(x+cos(a)*v*u,y+sin(a)*v*u+1100*u*u,(16+12*rnd(i+2))*(1-u*.5),(18+12*rnd(i+1))*(1-u*.5),c,6)}}
function burst(x,y,r,f,n=14){const p=[];for(let i=0;i<n*2;i++){const a=i/n*PI+t*.3,q=i%2?r*.78:r;p.push([x+q*1.25*cos(a),y+q*sin(a)])}poly(p,f,11)}
function banner(s,y,f,fg='#fff',z=82,k=1){at(W/2,y,k,-.03,()=>{g.font=`${z}px Lil`;const w=g.measureText(s).width+80;rr(-w/2,-z*.72,w,z*1.4,26,f,11);txt(s,0,4,z,fg,K,.14)})}
// --- karakterler
function scientist(x,y,s,o={}){at(x,y,s,o.r||0,()=>{
 limb(-45,250,-45,300,-45,345,'#3a506b',40);limb(45,250,45,300,45,345,'#3a506b',40);el(-58,360,44,22,K,6);el(58,360,44,22,K,6);
 g.beginPath();g.moveTo(-75,20);g.quadraticCurveTo(-130,280,-120,290);g.lineTo(120,290);g.quadraticCurveTo(130,280,75,20);g.closePath();paint('#f8f9fa');poly([[-22,20],[22,20],[0,110]],'#ef476f',7);g.beginPath();g.moveTo(0,110);g.lineTo(0,285);paint(null,7);
 const L=o.l||[-150,170],R=o.h||[150,140];limb(-85,70,-140,100,L[0],L[1],'#f8f9fa',42);el(L[0],L[1],28,28,'#ffd6ba');
 for(const q of [-1,1]){for(let i=0;i<4;i++)el(q*(115+i*9),-110+i*26-(i%2)*14,42,30,'#e5e5e5',8,q*.3)}
 el(0,-85,122,128,'#ffd6ba');g.beginPath();g.moveTo(-60,-195);g.quadraticCurveTo(-20,-260,10,-205);g.quadraticCurveTo(50,-250,62,-192);paint('#e5e5e5',8);
 const px=o.px||0,py=o.py||0;eye(-52,-95,46,px,py,o.pr||.38);eye(52,-95,46,px,py,o.pr||.38);g.beginPath();g.moveTo(-8,-95);g.lineTo(8,-95);paint(null,9);el(0,-50,20,16,'#f4a78b',7);mouth(0,-12,30,o.m||0,o.sm===undefined?1:o.sm);
 if(o.mag){const m=R;limb(m[0],m[1],m[0]+20,m[1]-40,m[0]+32,m[1]-64,'#9c6644',20);el(m[0]+62,m[1]-128,72,72,'rgba(173,232,244,.6)',14);g.beginPath();g.arc(m[0]+50,m[1]-142,42,PI,PI*1.5);paint(null,9,'#fff')}
 limb(85,70,140,100,R[0],R[1],'#f8f9fa',42);el(R[0],R[1],28,28,'#ffd6ba')})}
function boat(x,y,s,r=0,c='#e63946'){at(x,y,s,r,()=>{poly([[-330,-50],[330,-50],[240,95],[-240,95]],c,11);g.beginPath();g.moveTo(-305,-5);g.lineTo(305,-5);paint(null,14,'#fff')})}
function diver(x,y,s,o){at(x,y,s,o.r||0,()=>{
 rr(-150,40,70,210,34,'#adb5bd');g.beginPath();g.moveTo(-90,30);g.quadraticCurveTo(-125,300,-105,300);g.lineTo(105,300);g.quadraticCurveTo(125,300,90,30);g.closePath();paint('#212d40');g.beginPath();g.moveTo(-98,170);g.lineTo(98,170);paint(null,22,'#ffd60a');
 limb(-80,90,-170,120,...o.l,'#212d40',46);el(...o.l,32,32,'#ffd6ba');
 el(0,-80,132,136,'#212d40');el(0,-62,100,106,'#ffd6ba');limb(-132,-60,-170,-170,-150,-260,'#ff9f1c',20);
 rr(-98,-135,196,98,42,'#caf0f8',13);eye(-42,-86,34,o.px||0,o.py||0,o.pr);eye(42,-86,34,o.px||0,o.py||0,o.pr);mouth(0,-4,38,o.m,o.sm);
 limb(80,90,170,o.ey||120,...o.h,'#212d40',46);el(...o.h,34,34,'#ffd6ba');})}
function fish(x,y,s,c,o={}){at(x,y,[s*(o.f||1),s],o.r||0,()=>{const w=22*sin(t*9+x);
 g.beginPath();g.moveTo(-130,0);g.quadraticCurveTo(-220,-120+w,-260,-95+w);g.quadraticCurveTo(-215,0,-260,95+w);g.quadraticCurveTo(-220,110+w,-130,0);paint(o.c2||'#ff7b00');
 g.beginPath();g.moveTo(-60,-100);g.quadraticCurveTo(0,-200,70,-95);paint(o.c2||'#ff7b00');el(0,0,175,122,c);
 g.save();g.beginPath();g.ellipse(0,0,168,115,0,0,7);g.clip();g.globalAlpha=.25;el(-10,90,190,60,'#fff',0);g.globalAlpha=1;g.fillStyle=o.st||'rgba(255,255,255,.55)';g.fillRect(-75,-130,36,260);g.restore();
 g.beginPath();g.ellipse(-20,35,46,24,.4+w*.02,0,7);paint(o.c2||'#ff7b00',8);const e=o.e||1;eye(58,-42,38*e,o.px===undefined?.6:o.px,o.py||0,o.pr||.42);eye(128,-46,30*e,o.px===undefined?.6:o.px,o.py||0,o.pr||.42);mouth(112,38,27,o.m||0,o.sm===undefined?-1:o.sm)})}
function octo(x,y,s,o){at(x,y,s,0,()=>{for(let i=0;i<6;i++){const a=(i-2.5)*78;limb(a*.8,90,a*1.2,210,a*1.45+30*sin(t*4+i),270+16*cos(t*3+i),'#b5179e',44)}
 g.beginPath();g.moveTo(-165,110);g.bezierCurveTo(-240,-260,240,-260,165,110);g.quadraticCurveTo(0,175,-165,110);paint('#d63bbd',11);
 // bigudiler
 for(let i=-2;i<=2;i++)at(i*66,-172+Math.abs(i)*Math.abs(i)*16,1,i*.28,()=>{rr(-29,-30,58,54,20,'#ffd60a',8);g.beginPath();g.moveTo(-10,-28);g.lineTo(-10,22);g.moveTo(10,-28);g.lineTo(10,22);paint(null,5)});
 eye(-58,-30,50,o.px,o.py,.4);eye(58,-30,50,o.px,o.py,.4);for(const q of [-1,1])for(let i=0;i<3;i++){g.beginPath();g.moveTo(q*(75+i*16),-76+i*14);g.lineTo(q*(90+i*22),-100+i*16);paint(null,8)}
 el(-108,40,26,16,'#ff8fe0',0);el(108,40,26,16,'#ff8fe0',0);mouth(0,58,30,o.m||0,o.sm)})}
function bottle(x,y,s,r=0){at(x,y,s,r,()=>{rr(-34,-150,68,55,10,'#1d4ed8');g.beginPath();g.moveTo(-38,-96);g.quadraticCurveTo(-100,-80,-100,-30);g.lineTo(-100,110);g.quadraticCurveTo(-100,140,-70,140);g.lineTo(70,140);g.quadraticCurveTo(100,140,100,110);g.lineTo(100,-30);g.quadraticCurveTo(100,-80,38,-96);g.closePath();paint('#90e0ef',11);rr(-98,0,196,66,4,'#fff',7);txt('SU',0,36,58,'#1d4ed8',K,0);g.beginPath();g.moveTo(-72,-40);g.lineTo(-72,-14);paint(null,11,'#fff')})}
function courier(x,y,s,o){at(x,y,s,o.r||0,()=>{g.beginPath();g.moveTo(-85,20);g.quadraticCurveTo(-120,250,-110,260);g.lineTo(110,260);g.quadraticCurveTo(120,250,85,20);g.closePath();paint('#1d4ed8');rr(20,80,64,40,6,'#fff',6);txt('SU',52,101,30,'#1d4ed8',K,0);
 limb(-80,70,-150,120,...o.l,'#1d4ed8',44);el(...o.l,30,30,'#e0a37e');el(0,-75,116,122,'#e0a37e');
 eye(-42,-82,32,o.px,o.py);eye(42,-82,32,o.px,o.py);el(4,-45,24,19,'#cf8a63',7);mouth(0,14,28,o.m,1);g.beginPath();g.moveTo(0,-20);g.quadraticCurveTo(-40,-38,-72,-4);g.quadraticCurveTo(-35,8,0,-4);g.quadraticCurveTo(35,8,72,-4);g.quadraticCurveTo(40,-38,0,-20);paint('#3d2b1f',5);
 g.beginPath();g.arc(0,-112,118,PI,0);g.closePath();paint('#1d4ed8');g.beginPath();g.moveTo(-60,-112);g.quadraticCurveTo(-150,-118,-180,-92);g.quadraticCurveTo(-90,-82,-20,-104);paint('#173bb0');
 limb(80,70,160,110,...o.h,'#1d4ed8',44);el(...o.h,30,30,'#e0a37e')})}
function person(x,y,s,c,hair,drink,belly,i){at(x,y+8*Math.abs(sin(t*5+i)),s,0,()=>{limb(-28,150,-28,185,-28,215,'#3a506b',28);limb(28,150,28,185,28,215,'#3a506b',28);
 el(0,75,72+belly*58,92+belly*12,c);el(0,-70,74,78,['#ffd6ba','#e0a37e','#a9714b'][i%3]);g.beginPath();g.arc(0,-82,76,PI*1.02,-.06);g.quadraticCurveTo(0,-120,-76,-84);paint(hair,8);eye(-26,-72,21,0,drink?-.8:.8);eye(26,-72,21,0,drink?-.8:.8);
 const hx=lerp(95,20,drink),hy=lerp(40,-38,drink);if(!drink)mouth(0,-28,20,0);limb(60,40,110,40,hx+12,hy+14,c,26);at(hx,hy-14,1,lerp(0,-.9,drink),()=>{poly([[-26,-38],[26,-38],[20,36],[-20,36]],'#e0fbff',7);if(drink<.5&&t<E.empty)poly([[-22,-14],[22,-14],[18,32],[-18,32]],'#48cae4',0)})})}
function low(a,b){fish(150+((t*60+a)%900),1690,.5,'#ffb703',{px:.4,py:-1,sm:1});fish(950-((t*45+b)%900),1600,.42,'#ff8fab',{f:-1,c2:'#fb6f92',py:-1,sm:1})}
// --- sahneler
function S0(u){grad('#8be0ff','#d9f7ff');at(900,640+10*sin(t*2),.72,0,()=>sun(0,0,true));cloud(200+u*25,620,1);cloud(640-u*20,760,.7);
 const b=14*sin(t*3);sea(1180,'#0096c7');
 scientist(540,905+b,.95,{mag:1,h:[190,190+20*sin(t*5)],py:1,px:.7,pr:.38,m:0,sm:-.6,r:.05+.02*sin(t*3)});boat(540,1235+b,1.15,.03*sin(t*3));
 sea(1270,'#00b4d8',10,H+50,18,.011,-3);sea(1480,'#0077b6',0,H+50,14,.014,2.4);fish(200+u*70,1690,.5,'#ffb703',{sm:1,px:.4,py:-1});fish(880-u*60,1610,.42,'#ff8fab',{f:-1,sm:1,c2:'#fb6f92',py:-1});
 for(let i=0;i<3;i++){const k=back(P(.5+i*.25,.3));at([160,330,790][i],[900,800,860][i]+12*sin(t*4+i),k*(1+i*.1),(i-1)*.2,()=>txt('?',0,0,150,'#ffd60a'))}
 const k=.94+.06*back(P(0,.3));at(540,330,k,0,()=>{txt('OKYANUSTA SU',0,-62,118,'#fff',K,.2);txt('BULURSAK?',0,80,150,'#ffd60a',K,.2)})}
function S1(u,s){const talk=t>T.dalgic.s-.1,dip=ease(P(E.dip,.3)),eu=t>E.ding;
 if(talk)rays(540,950,'#ffb703','#ffc933',.3);else{grad('#ffd6a5','#fff1d6');cloud(840,660,.9);cloud(250,780,.7)}
 const b=10*sin(t*3);sea(1210,'#0096c7');const sh=talk?8*env('dalgic'):0,z=talk?1.16:1;
 zm(540,1200,z,()=>{diver(400+sh*sin(t*70),880+b,1.05,{r:lerp(0,.12,dip)-(talk?.12:0),l:talk?[-185,-60]:[-165,200],h:talk?[195,-120]:[lerp(190,262,dip),lerp(10,300,dip)],ey:talk?40:100,px:talk?0:.8,py:talk?0:.9*dip,pr:eu?.2:.42,m:talk?env('dalgic'):eu?.7:0});
  boat(360,1230+b,1,.02*sin(t*3),'#06d6a0');
  if(talk){for(let i=0;i<3;i++){const q=(t*1.3+i/3)%1;el(600+i*16,800+q*260+b,11,16,'#48cae4',6)}}});
 sea(1300,'#00b4d8',10,H+50,18,.011,-3);sea(1500,'#0077b6',0,H+50,14,.014,2.4);low(300,100);drops(700,1260,E.dip+.15);
 if(eu&&!talk){const k=back(P(E.ding,.3));at(790,830,k,.1,()=>{burst(0,0,190,'#ef476f');txt('TARİHİ',0,-38,78,'#fff');txt('KEŞİF!',0,44,86,'#ffd60a')})}
 banner('1. GÜN',330,'#ef476f','#fff',110,back(P(s+.05,.35)));if(talk){at(540,515,1+.06*env('dalgic'),-.04,()=>txt('ISLAAAK!',0,0,132,'#fff',K,.2))}}
function S2(u,s){const talk=t>T.balik.s-.12,ne=t>E.news,sh=t>T.n2.w[5][1];grad('#00b4d8','#023e8a');
 g.globalAlpha=.12;for(let i=0;i<5;i++){g.beginPath();g.moveTo(100+i*220,0);g.lineTo(200+i*220,0);g.lineTo(60+i*240+60*sin(t+i),H);g.lineTo(-120+i*240+60*sin(t+i),H);g.fillStyle='#fff';g.fill()}g.globalAlpha=1;
 for(let i=0;i<6;i++){const x=60+i*195;limb(x,1930,x+60*sin(t*2+i),1700,x+40*sin(t*2+i+1),1560+rnd(i)*120,i%2?'#06d6a0':'#0aa57c',34)}bubbles(14);
 const z=talk?ease(P(T.balik.s-.12,.25)):0,e=sh?1.25:1,pr=sh?.2:.42;
 zm(540,1000,1,()=>{
  at(lerp(0,-700,z),0,1,0,()=>fish(290,800+14*sin(t*3),.95,'#ff8fab',{c2:'#fb6f92',e,pr,m:sh?.9:0,px:.5,py:sh?0:-.5}));
  at(lerp(0,700,z),0,1,0,()=>fish(810,960+14*sin(t*3+2),.95,'#80ed99',{f:-1,c2:'#38b000',e,pr,m:sh?.9:0,py:sh?0:-.5}));});
 fish(lerp(430,500,z),lerp(1230,1010,z)+12*sin(t*3+4)*(1-z),lerp(.95,2.05,z),'#ffb703',{e,pr:talk?.34:pr,m:talk?env('balik'):sh?.9:0,px:talk?.1:.5,py:sh?0:-.5,r:talk?-.08+.05*sin(t*6):0,sm:-1});
 banner('2. GÜN',330,'#3a0ca3','#fff',110,back(P(s+.05,.35)));
 if(ne&&!talk){const k=ease(P(E.news,.25));at(lerp(-1100,0,k),0,1,0,()=>{rr(70,475,940,150,18,'#fff',11);rr(70,475,300,150,18,'#d90429',11);txt('SON',220,520,58,'#fff',K,0);txt('DAKİKA',220,584,58,'#fff',K,0);txt('HER YER SU!',690,553,84,K,K,0)})}
 if(talk)for(let i=0;i<2;i++)at([170,900][i],[560,540][i],back(P(T.balik.s+i*.1,.3)),(i%2?.25:-.25)+.08*sin(t*5+i),()=>txt('?',0,0,190,'#fff'))}
function S3(u,s){const talk=t>T.kurye.s-.3;grad('#bde0fe','#fefae0');at(880,620,.8,0,()=>sun(0,0,false));cloud(560,560,.6);const b=12*sin(t*3);sea(1180,'#0096c7');
 const arr=ease(P(s,.7)),bx=lerp(-400,290,arr);
 const f=P(E.fall,.45),fell=t>E.splash,lk=talk?1:0;
 courier(bx,905+b,1,{l:[-150,200],h:talk?[170+10*sin(t*12),20+20*sin(t*12)]:[190,fell?-60:60],px:.8,py:talk?0:.4,m:talk?env('kurye'):fell?.5:0,r:.03*sin(t*3)});boat(bx,1215+b,.98,.03*sin(t*3),'#ff9f1c');bottle(bx-195,1080+b,.72,-.08);
 if(!talk||1){const up=back(P(T.kurye.s-.3,.35));if(up>0)octo(800,lerp(1600,1040,up)+b,.98,{px:-.8,py:-.2,m:0,sm:t>T.kurye.e?-1.4:-.3})}
 if(!fell)at(0,0,1,0,()=>bottle(lerp(530,690,f),lerp(930,1260,f)-330*sin(f*PI)*.8,lerp(.72,.85,f)*(P(s+.7,.2)),f*3.4));
 sea(1290,'#00b4d8',10,H+50,18,.011,-3);sea(1500,'#0077b6',0,H+50,14,.014,2.4);low(0,200);if(fell)bottle(690,Math.min(1740,1330+(t-E.splash)*260),.6,.5+.12*sin(t*2));drops(690,1270,E.splash,20);
 if(fell&&t<T.kurye.s-.3)at(700,760,back(P(E.splash,.25)),-.1,()=>{burst(0,0,170,'#ffd60a');txt('CUP!',0,4,130,'#fff')});
 if(t>T.kurye.e+.02)at(900,720,back(P(T.kurye.e+.02,.25)),.12,()=>txt('YOK.',0,0,130,'#fff'));
 banner('3. GÜN',330,'#1d4ed8','#fff',110,back(P(s+.05,.35)))}
function S4(u,s){const em=cl((t-E.empty)/(E.thud-E.empty)),d=P(E.drink,.35)*(1-P(E.empty+.9,.25)),done=t>=E.thud;
 grad(done?'#ffe5b4':'#8be0ff','#fff6e0');at(540,590,.85,0,()=>sun(0,0,!done));cloud(200-u*15,600,.75);cloud(900+u*10,570,.6);
 const lv=lerp(1010,1385,em*em*(3-2*em))+(t<E.empty?40*P(E.drink,.4):0);
 const shore=done?8*(1-P(E.thud,.35))*sin(t*90):0;at(0,shore,1,0,()=>{
 g.save();g.beginPath();g.moveTo(250,960);g.lineTo(320,1385);g.lineTo(760,1385);g.lineTo(830,960);g.closePath();g.clip();g.fillStyle='#8d5a34';g.fillRect(0,900,W,900);if(em<1){sea(lv,'#00b4d8',10);sea(lv+170,'#0077b6',0)}
 for(let i=0;i<5;i++)el(370+i*85,1385,34,20,'#a9714b',6);g.restore();
 g.beginPath();g.moveTo(-60,985);g.lineTo(255,985);g.quadraticCurveTo(290,1250,325,1370);g.lineTo(755,1370);g.quadraticCurveTo(790,1250,825,985);g.lineTo(W+60,985);g.lineTo(W+60,H+60);g.lineTo(-60,H+60);g.closePath();paint('#e9c46a',11);
 g.beginPath();g.moveTo(-60,985);g.lineTo(262,985);g.moveTo(820,985);g.lineTo(W+60,985);paint(null,26,'#f4e09b');
 const by=em<1?lv-10+8*sin(t*4)*(1-em):1350;boat(585,by-15,.42,done?-.16:.06*sin(t*3)*(1-em));
 const fy=em<1?lv+110+15*sin(t*4):1330;if(em<1){if(lv<1270)fish(480,fy,.3,'#ffb703',{sm:1})}else{fish(430,1325-60*Math.abs(sin(t*9)),.34,'#ffb703',{r:.25*sin(t*18),e:1.3,pr:.2,m:.7})}
 const cs=['#ef476f','#06d6a0','#3a86ff','#ff9f1c'],hs=['#3d2b1f','#14213d','#c1121f','#6c584c'];[[80,765],[205,765],[880,765],[1005,765]].forEach((p,i)=>person(p[0],p[1],.95,cs[i],hs[i],cl(P(E.drink+(i%2)*.15,.25)*(1-P(E.thud-.15,.2))),ease(P(E.empty,1.1)),i))});
 if(done)at(540,800,back(P(E.thud,.3))*.95,-.05,()=>txt('BİTTİ.',0,0,130,'#fff'));
 banner('1 HAFTA SONRA',330,'#06a77d','#fff',98,back(P(s+.05,.35)))}
function S5(u,s){const note=t>T.not.s-.15,k=ease(P(T.not.s-.15,.3));grad('#c98b55','#a9683a');g.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<40;i++){g.beginPath();g.ellipse(rnd(i)*W,rnd(i+50)*H,20+rnd(i+7)*40,10+rnd(i+3)*12,0,0,7);g.fill()}
 for(let i=0;i<7;i++){const x=90+i*150,y=1480+rnd(i)*260;g.beginPath();g.moveTo(x-70,y);g.lineTo(x,y+30);g.lineTo(x+40,y-10);g.lineTo(x+100,y+26);paint(null,7,'#7a4a24')}
 scientist(270,760,.9,{mag:1,h:[185,190],px:.9,py:.8,m:t>E.tipa?.5:0,pr:t>E.tipa?.25:.38});
 at(690,1210,back(P(E.tipa-.25,.4)),0,()=>{el(0,60,240,80,'#adb5bd',12);el(0,52,178,56,'#495057',9);g.beginPath();g.moveTo(-150,50);g.lineTo(-115,-30);g.quadraticCurveTo(0,-70,115,-30);g.lineTo(150,50);g.quadraticCurveTo(0,110,-150,50);paint('#2b2d42',12);g.beginPath();g.arc(0,-78,36,0,7);paint(null,26,K);g.beginPath();g.arc(0,-78,36,0,7);paint(null,11,'#dee2e6');for(let i=0;i<7;i++)el(40+i*45,-95-40*sin(i/6*PI)+i*12,24,13,'#dee2e6',7,i%2?.6:-.4)});
 if(t>E.tipa&&!note)at(700,930,back(P(E.tipa,.3)),.06,()=>txt('TIPA?!',0,0,140,'#ffd60a'));
 const q=back(P(E.notu,.35));if(q>0)at(lerp(310,540,k),lerp(1255,870,k),lerp(.36*q,1.06,k),lerp(.14,-.035,k)+.01*sin(t*3),()=>{rr(-380,-340,760,680,10,'#fffbe6',11);at(0,-340,1,-.05,()=>{g.globalAlpha=.85;rr(-95,-34,190,68,4,'#ffd60a',6);g.globalAlpha=1});g.lineWidth=4;g.strokeStyle='#bcd4e6';for(let i=0;i<5;i++){g.beginPath();g.moveTo(-340,-150+i*105);g.lineTo(340,-150+i*105);g.stroke()}
  ['LÜTFEN SUYU','ALDIĞINIZ YERE','GERİ KOYUN.'].forEach((a,i)=>txt(a,0,-205+i*125,78,i==2?'#d90429':K,K,0));txt('— İmza: Okyanus',90,225,58,'#5c677d',K,0)});
 banner('EN DİPTE',330,'#6f1d1b','#fff',110,back(P(s+.05,.35))*(1-P(T.not.s-.15,.01)*0))}
function S6(u,s){const end=t>T.son.s-.1;rays(540,900,end?'#f77f00':'#ffd166',end?'#fb8f1b':'#ffdd80',.25);at(150,640,.72,0,()=>sun(0,0,!end));
 g.beginPath();g.moveTo(-60,1160);g.quadraticCurveTo(260,980,620,1130);g.quadraticCurveTo(860,1220,W+60,1090);g.lineTo(W+60,H+60);g.lineTo(-60,H+60);g.closePath();paint('#f4c95d',11);
 at(905,1010,1,.03*sin(t*2),()=>{limb(-10,20,-110,20,-105,-70,'#2a9d8f',50);limb(10,70,105,60,100,-20,'#2a9d8f',50);limb(0,170,0,0,0,-150,'#2a9d8f',88);eye(-20,-130,20,-.8,.3);eye(24,-130,20,-.8,.3);mouth(2,-88,17,end?.4:0)});
 g.beginPath();g.moveTo(-60,1380);g.quadraticCurveTo(400,1230,W+60,1400);g.lineTo(W+60,H+60);g.lineTo(-60,H+60);g.closePath();paint('#e9b44c',11);for(let i=0;i<26;i++){g.fillStyle='#c98f2b';g.beginPath();g.arc(rnd(i)*W,1420+rnd(i+33)*480,6,0,7);g.fill()}
 const th=t<E.hmm+1.0;scientist(430,905,1.12,{mag:end,h:end?[170,150+20*sin(t*6)]:[72,26],l:end?[-170,210]:[-60,190],px:end?.6:.5,py:end?.9:-1,m:end&&t>T.son.e?.8:0,sm:-.5,pr:end?.25:.38,r:end?.08:.02*sin(t*3)});
 if(!end){const b=(x,y,r,i)=>el(x,y,r*back(P(E.hmm-.5+i*.12,.25)),r*back(P(E.hmm-.5+i*.12,.25)),'#fff');b(600,770,20,0);b(660,690,34,1);const k=back(P(E.hmm-.2,.3));at(740,500,k,0,()=>{rr(-230,-130,460,230,110,'#fff',11);txt('HMMM...',0,-12,82,K,K,0)})}
 else{const k=back(P(T.son.s-.1,.3));at(540,330,k,-.02,()=>{txt('ÇÖLDE KUM',0,-62,140,'#fff',K,.2);txt('BULURSAK?',0,86,150,'#ffd60a',K,.2)})}}
// --- altyazı
const COL={dalgic:'#ffd60a',balik:'#ffb703',kurye:'#90e0ef',not:'#ff8fab'};let CH;
function chunks(){CH=[];for(const id in T){let c=[];T[id].w.forEach((w,i,a)=>{c.push(w);const L=c.map(q=>q[0]).join(' ').length,nx=a[i+1];if(!nx||/[.?!]$/.test(w[0])||c.length==3||L+nx[0].length>19){CH.push({id,w:c});c=[]}})}CH.forEach((c,i)=>{c.s=c.w[0][1];const n=CH[i+1],e=c.w[c.w.length-1][2];c.e=n?Math.min(n.w[0][1],e+.45):e+.6})}
function caption(){const c=CH.find(c=>t>=c.s-.02&&t<c.e-.02);if(!c)return;const up=s=>s.toLocaleUpperCase('tr').replace(/[.,]$/,'');let z=100;g.font=`${z}px Lil`;const sp=40;let ws=c.w.map(w=>g.measureText(up(w[0])).width),tw=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);const k=Math.min(1,900/tw)*(.9+.1*back(cl((t-c.s+.03)/.15)));
 at(W/2,1455,k,0,()=>{let x=-tw/2;c.w.forEach((w,i)=>{const on=t>=w[1]&&(i==c.w.length-1||t<c.w[i+1][1]);at(x+ws[i]/2,0,on?1.07:1,0,()=>txt(up(w[0]),0,0,z,on?(COL[c.id]||'#ffd60a'):'#fff',K,.24));x+=ws[i]+sp})})}
function render(f){fr=f;t=f/30;boil=Math.floor(t*7);g.setTransform(1,0,0,1,0,0);const SC=[S0,S1,S2,S3,S4,S5,S6],b=TL.sc;let i=0;while(i<6&&t>=b[i+1])i++;
 const u=t-b[i],q=i?ease(cl(u/.2)):1;g.save();
 if(q<1){g.save();g.translate(-W*q,0);const tt=t;SC[i-1](tt-b[i-1],b[i-1]);g.restore();g.translate(W*(1-q),0);g.beginPath();g.rect(0,0,W,H);g.clip()}
 const z=1+.018*cl(u/5);g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);SC[i](u,b[i]);g.restore();caption()}
async function init(tl){TL=tl;T=tl.T;E=tl.E;chunks();await document.fonts.load('50px Lil','Aa');await document.fonts.load('50px Lil','ğşİı');g=document.getElementById('c').getContext('2d')}
