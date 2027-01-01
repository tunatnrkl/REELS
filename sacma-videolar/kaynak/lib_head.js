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
 const hx=lerp(95,20,drink),hy=lerp(40,-38,drink);if(!drink)mouth(0,-28,20,0);limb(60,40,110,40,hx+12,hy+14,c,26);if(!window.NOCUP)at(hx,hy-14,1,lerp(0,-.9,drink),()=>{poly([[-26,-38],[26,-38],[20,36],[-20,36]],'#e0fbff',7);if(drink<.5&&t<E.empty)poly([[-22,-14],[22,-14],[18,32],[-18,32]],'#48cae4',0)})})}
function low(a,b){fish(150+((t*60+a)%900),1690,.5,'#ffb703',{px:.4,py:-1,sm:1});fish(950-((t*45+b)%900),1600,.42,'#ff8fab',{f:-1,c2:'#fb6f92',py:-1,sm:1})}
function tf(s,x,y,z,f,o=K,lw=.2,mw=820){g.font=`${z}px Lil`;const w=g.measureText(s).width;txt(s,x,y,Math.min(z,z*mw/w),f,o,lw)}
function title(a,b,k=1){at(540,350,k,0,()=>{tf(a,0,-58,122,'#fff',K,.2,800);tf(b,0,80,150,'#ffd60a',K,.2,800)})}
function brow(x,y,w,tilt,c=K){g.beginPath();g.moveTo(x-w,y-tilt);g.lineTo(x+w,y+tilt);paint(null,16,c)}
