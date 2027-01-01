// "Sen Yokken" 1. bölüm: buzdolabı. draw(kare) her kareyi zamandan hesaplar (tekrar üretilebilir).
import * as T from 'three';
import { RoomEnvironment } from 'a/environments/RoomEnvironment.js'; import { RoundedBoxGeometry } from 'a/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,PI=Math.PI,$=q=>document.querySelector(q);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mx=(a,b,t)=>a+(b-a)*t,back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2};
let sd=5;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
const {D,S,E}=await(await fetch('zaman.json')).json();
await Promise.all([document.fonts.load('40px Lil','a'),document.fonts.load('40px Lil','ğşİ')]);
const ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H);$('#g').append(ren.domElement);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;
const env=new T.PMREMGenerator(ren).fromScene(new RoomEnvironment(),.04).texture;
const sc=new T.Scene();sc.environment=env;sc.background=new T.Color('#05070d');
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const M=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.6,...o}),GR=()=>new T.Group();
const add=(g,geo,m,x=0,y=0,z=0,r)=>{const a=new T.Mesh(geo,m);a.position.set(x,y,z);r&&a.rotation.set(...r);a.castShadow=a.receiveShadow=true;g.add(a);return a};
const SP=(r,a=40,b=28)=>new T.SphereGeometry(r,a,b),RB=(w,h,d,r=.05)=>new RoundedBoxGeometry(w,h,d,4,r),CY=(a,b,h,n=48)=>new T.CylinderGeometry(a,b,h,n),CAP=(r,l)=>new T.CapsuleGeometry(r,l,8,18);
// ---------- yüz: göz, kapak, kaş, ağız
const WH=M('#fff',{roughness:.25}),BK=M('#0b0b10',{roughness:.15}),MO=M('#5a1020',{roughness:.5}),TO=M('#f0606e',{roughness:.5});
function yuz(g,k,y,z,lid,o={}){const f=GR();f.position.set(0,y,z);f.scale.setScalar(k);g.add(f);const ey=[];const dx=o.dx??.21;
  for(const s of[-1,1]){const e=GR();e.position.set(s*dx,.12,0);f.add(e);const q=GR();q.scale.z=.45;e.add(q);add(q,SP(.17),WH);const p=add(e,SP(.085),BK,0,0,.062);p.scale.z=.35;const h=add(e,SP(.026),new T.MeshBasicMaterial({color:'#fff'}),.03,.035,.092);h.castShadow=false;
    const L=add(q,new T.SphereGeometry(.19,32,16,0,2*PI,0,PI/2),M(lid,{side:T.DoubleSide}));const A=add(q,new T.SphereGeometry(.188,32,16,0,2*PI,PI/2,PI/2),M(lid,{side:T.DoubleSide}));L.castShadow=A.castShadow=false;const b=add(f,CAP(.03,.17),M(o.kas??'#2a1c14'),s*dx,.38,.05,[0,0,PI/2]);ey.push({e,p,h,L,A,b,s})}
  const m=add(f,SP(.14),MO,0,-.2,-.005);const t=add(f,SP(.08),TO,0,-.25,.02);const c=add(f,new T.TorusGeometry(.1,.02,10,24,PI),BK,0,-.17,.03);
  f.set_=(q)=>{const{open=1,gx=0,gy=0,mouth=0,brow=0,by=0,smile=.5,wide=1}=q;for(const v of ey){v.p.position.x=v.h.position.x=gx*.075;v.h.position.x+=.03;v.p.position.y=gy*.07;v.h.position.y=v.p.position.y+.035;v.e.scale.setScalar(wide);
      v.L.rotation.x=mx(.75,-.95,open);v.A.rotation.x=.8;v.p.visible=v.h.visible=open>.2;v.b.position.y=.38+by;v.b.rotation.z=PI/2+v.s*brow}
    const on=mouth>.06;m.visible=t.visible=on;c.visible=!on;m.scale.set(.75+mouth*.25,.25+mouth*.85,.35);t.scale.set(.8,.25+mouth*.4,.5);t.position.y=-.2-.1*mouth;c.rotation.z=smile>=0?PI:0;c.scale.set(1,Math.max(.12,Math.abs(smile)),1);c.position.y=smile>=0?-.17:-.22};
  return f}
// ---------- buzdolabı
const ic=M('#eef4fa',{roughness:.45}),metal=M('#b9c6d4',{metalness:.7,roughness:.3});
add(sc,RB(.2,9,5.2),ic,-2.15,0,.2);add(sc,RB(.2,9,5.2),ic,2.15,0,.2);add(sc,RB(4.6,.2,5.2),ic,0,4.1,.2);add(sc,RB(4.6,.2,5.2),ic,0,-3.1,.2);
for(let i=0;i<5;i++)for(const s of[-1,1])add(sc,RB(.12,.07,4.4,.03),ic,s*2.02,-2+i*1.25,.1);
const glass=new T.MeshPhysicalMaterial({color:'#bfe3ee',roughness:.12,transparent:true,opacity:.42,clearcoat:1});
const sh=add(sc,RB(4.1,.07,3.7,.03),glass,0,-.04,-.15);add(sc,RB(4.12,.15,.1,.04),metal,0,-.04,1.72);add(sc,RB(4.12,.15,.1,.04),metal,0,-.04,-2);
add(sc,RB(4.1,.07,3.5,.03),glass,0,-2.15,-.15);
const lamp=add(sc,RB(1.2,.1,.5,.05),new T.MeshStandardMaterial({color:'#fff',emissive:'#fff2d0',emissiveIntensity:0}),0,3.96,-.6);
// alt raf: sebzeler
for(let i=0;i<5;i++){const x=-1.3+i*.62;const t=add(sc,SP(.34),M(['#e0352b','#d8402c','#e8a820','#dd3a2e','#e0352b'][i],{roughness:.25}),x,-1.8,.5+(i%2)*.35);t.scale.y=.86;for(let k=0;k<5;k++){const a=k/5*2*PI;add(sc,new T.ConeGeometry(.04,.2,6),M('#3e8a34'),x+Math.cos(a)*.08,-1.5,t.position.z+Math.sin(a)*.08,[Math.sin(a)*1.2,0,-Math.cos(a)*1.2])}}
for(const x of[-1.3,-.2,.9]){const c=add(sc,CY(.3,.34,1.1),M('#5fae4a',{transparent:true,opacity:.85,roughness:.2}),x+.2,-1.5,-.8);add(sc,CY(.32,.32,.16),M('#d8b23a',{metalness:.5,roughness:.35}),x+.2,-.88,-.8)}
// üst arka raf kenarları: kavanozlar
const et=(t,c,f='#fff',w=512,h=256,s=62)=>cv(w,h,(x)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle=f;x.textAlign='center';x.textBaseline='middle';x.font=s+'px Lil';for(const k of[.25,.75])x.fillText(t,w*k,h/2)});
// ---------- kapı
const door=GR();door.position.set(2.05,0,-2.45);sc.add(door);const dm=M('#e6edf5',{roughness:.5});add(door,RB(4.1,7.2,.3,.1),dm,-2.05,.5,-.15);add(door,RB(3.7,6.7,.1,.05),ic,-2.05,.5,.02);
const conta=M('#8e9bab');for(const s of[0,1]){add(door,RB(.09,7,.1,.03),conta,-.1-s*3.9,.5,.06);add(door,RB(3.9,.09,.1,.03),conta,-2.05,-2.95+s*6.9,.06)}
for(const y of[-.55,1.55]){add(door,RB(3.5,.08,.62,.03),ic,-2.05,y,.33);add(door,RB(3.5,.34,.05,.02),new T.MeshPhysicalMaterial({color:'#cfe8f5',transparent:true,opacity:.5,roughness:.1}),-2.05,y+.2,.62);}
const sise=(x,y,c,l,lc,h=1,r=.2)=>{add(door,CY(r,r,h*.75),M(c,{roughness:.2}),x,y+h*.375,.34);add(door,CY(r*.4,r,h*.2),M(c,{roughness:.2}),x,y+h*.85,.34);add(door,CY(r*.42,r*.42,h*.13),M('#f4f4f4'),x,y+h*1.01,.34);const b=add(door,CY(r+.005,r+.005,h*.35),new T.MeshStandardMaterial({map:et(l,lc),roughness:.6}),x,y+h*.42,.34,[0,PI/2,0])};
sise(-3.35,1.6,'#c5231c','KETÇAP','#8d1410',1.15);sise(-2.75,1.6,'#e9b92a','HARDAL','#b5851a',.95);sise(-2.1,1.6,'#5b2a18','NAR','#7c1d2d',1.2,.17);sise(-1.4,1.6,'#4c8f3a','TURŞU','#2f6426',.95,.26);sise(-.75,1.6,'#f2ead0','MAYONEZ','#2c6aa8',1.05);
sise(-3.3,-.5,'#2f8f5a','SODA','#1d6a40',1.3,.18);sise(-2.8,-.5,'#2f8f5a','SODA','#1d6a40',1.3,.18);sise(-1.0,-.5,'#e07a1e','ŞALGAM','#8a2050',1.4,.24);
// ---------- mutfak (kapı açılınca)
const kit=GR();sc.add(kit);const kw=cv(1024,1024,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f2b56a');g.addColorStop(1,'#c9783c');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#8a4f2c';for(let i=0;i<4;i++)x.fillRect(40+i*250,90,220,260);x.fillStyle='#a8683c';for(let i=0;i<4;i++)x.fillRect(58+i*250,108,184,224);x.fillStyle='#f6dcae';for(let i=0;i<9;i++)for(let j=0;j<3;j++)x.fillRect(8+i*114,380+j*84,106,76);x.fillStyle='#6d3d22';x.fillRect(0,650,w,374)});
const wall=add(kit,new T.PlaneGeometry(20,20),new T.MeshBasicMaterial({map:kw}),0,2,-10);wall.castShadow=false;
// ---------- insan
const ten=M('#e8a983',{roughness:.65}),sac=M('#3a2418',{roughness:.9});const ins=GR();sc.add(ins);const kafa=GR();ins.add(kafa);
const hb=add(kafa,SP(1,48,36),ten);hb.scale.set(.92,1.06,.9);for(const s of[-1,1]){const k=add(kafa,SP(.22),ten,s*.95,-.02,0);k.scale.set(.5,1,.8)}
const bn=add(kafa,SP(.17),M('#dd9673'),0,-.12,.93);bn.scale.set(1,.9,1);
for(let i=0;i<46;i++){const a=R()*2*PI,u=R(),p=.15+u*1.15,x=Math.sin(p)*Math.cos(a),z=Math.sin(p)*Math.sin(a),y=Math.cos(p);if(z>.55&&y<.72)continue;const c=add(kafa,new T.ConeGeometry(.2+.1*R(),.62+.35*R(),9),sac,x*.95,y*1.08+.02,z*.92);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(x+(R()-.5)*.9,y+.15+(R()-.5)*.5,z+(R()-.5)*.7).normalize())}
const sb=add(kafa,SP(1,40,28),sac,0,.1,-.1);sb.scale.set(.97,1.05,.9);
const iy=yuz(kafa,1.55,-.02,.82,'#dd9c77',{kas:'#3a2418',dx:.24});
for(const s of[-1,1]){const t=add(kafa,SP(.2),M('#c98470'),s*.38,-.02,.74);t.scale.set(1,.42,.5)}
const pj=cv(512,512,(x)=>{x.fillStyle='#4a6fb5';x.fillRect(0,0,512,512);x.fillStyle='#e9eefb';for(let i=0;i<16;i++)x.fillRect(i*32,0,9,512)});
const gv=add(ins,CAP(.95,6),M('#fff',{map:pj,roughness:.9}),0,-4.6,-.25);gv.scale.set(1.15,1,.75);
// el
const el=GR();el.scale.setScalar(1.45);sc.add(el);add(el,RB(.62,.7,.24,.11),ten,0,0,-.12);for(let i=0;i<4;i++){add(el,CAP(.085,.34),ten,-.5+.02*i,.27-i*.18,.14,[PI/2,0,.1]);add(el,CAP(.083,.16),ten,-.43,.27-i*.18,.42,[0,0,PI/2])}add(el,CAP(.1,.34),ten,.46,.12,.16,[PI/2,0,0]);
const kol=add(el,CY(.3,.44,3.2),M('#fff',{map:pj,roughness:.9}),0,-.35,-1.85,[PI/2-.2,0,0]);
// ---------- süt
const sut=GR();sc.add(sut);const sk=GR();sut.add(sk);{const t=cv(512,1024,(x,w,h)=>{x.fillStyle='#fbfdff';x.fillRect(0,0,w,h);x.fillStyle='#2f86e0';x.beginPath();x.moveTo(0,h*.6);x.bezierCurveTo(w*.3,h*.5,w*.6,h*.72,w,h*.58);x.lineTo(w,h);x.lineTo(0,h);x.fill();x.fillStyle='#fff';x.font='210px Lil';x.textAlign='center';x.fillText('SÜT',w/2,h*.87);});
  const a=M('#f4f8fc'),f=M('#fff',{map:t,roughness:.45});add(sk,new T.BoxGeometry(.92,1.5,.8),[a,a,a,a,f,f],0,.75,0);
  const s=new T.Shape();s.moveTo(-.4,0);s.lineTo(.4,0);s.lineTo(.04,.36);s.lineTo(.04,.5);s.lineTo(-.04,.5);s.lineTo(-.04,.36);add(sk,new T.ExtrudeGeometry(s,{depth:.92,bevelEnabled:false}),M('#2f86e0',{roughness:.45}),-.46,1.5,0,[0,PI/2,0]);}
sk.scale.set(1.05,1.16,1.05);const sy=yuz(sk,.95,1.13,.42,'#cfe0f2');
// ---------- yumurta
const yum=GR();sc.add(yum);const yk=GR();yum.add(yk);{const p=[];for(let i=0;i<=30;i++){const a=i/30*PI,y=-Math.cos(a);p.push(new T.Vector2(Math.max(0,Math.sin(a))*.36*(1-.14*y),y*.46+.5))}add(yk,new T.LatheGeometry(p,48),M('#f3d3ac',{roughness:.55}));
  add(yum,CY(.4,.3,.3,10),M('#8d8f86',{roughness:1,flatShading:true}),0,.15,0)}
const yy=yuz(yk,.68,.6,.32,'#e5bf94',{dx:.19});
// ---------- limon (kurumuş yarım)
const lim=GR();sc.add(lim);const lk=GR();lim.add(lk);{const t=cv(512,512,(x)=>{const c=256;x.fillStyle='#e6c23a';x.fillRect(0,0,512,512);x.fillStyle='#f4ecc4';x.beginPath();x.arc(c,c,232,0,7);x.fill();for(let i=0;i<9;i++){const a=i/9*2*PI;x.save();x.translate(c,c);x.rotate(a);x.fillStyle=i%3?'#e7c648':'#cfa63a';x.beginPath();x.moveTo(0,-22);x.arc(0,0,206,-PI/2-.29,-PI/2+.29);x.closePath();x.fill();x.restore()}
    for(let i=0;i<90;i++){x.fillStyle=`rgba(110,70,20,${.05+R()*.14})`;x.beginPath();const a=R()*7,r=90+R()*150;x.arc(c+Math.cos(a)*r,c+Math.sin(a)*r,4+R()*18,0,7);x.fill()}});
  const k=new T.SphereGeometry(.5,48,24,0,2*PI,0,PI/2),q=k.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),n=1+.025*Math.sin(x*23+z*17)*Math.sin(y*19);q.setXYZ(i,x*n,y*n*1.15,z*n)}k.computeVertexNormals();
  add(lk,k,M('#dcb02c',{roughness:.7}),0,.5,0,[-PI/2,0,0]);add(lk,new T.CircleGeometry(.5,64),M('#fff',{map:t,roughness:.55}),0,.5,.002);add(lk,new T.TorusGeometry(.49,.03,12,64),M('#d3a42a'),0,.5,0);lk.rotation.x=-.1;lk.scale.setScalar(.84)}
const ly=yuz(lk,.8,.53,.03,'#d2ab45',{kas:'#6a4a14'});
// ---------- dondurma kutusu
const sakl=GR();sc.add(sakl);add(sakl,RB(1.35,.38,1.2,.08),M('#f7f3e6',{roughness:.4}),.72,.2,-.55);add(sakl,RB(1.45,.12,1.3,.05),M('#36a6a0',{roughness:.35}),.72,.43,-.55);const kut=GR();sc.add(kut);const kk=GR();kut.add(kk);const kt=cv(2048,512,(x,w,h)=>{x.fillStyle='#fff3d6';x.fillRect(0,0,w,h);for(let i=0;i<2;i++){const c=w*(.25+.5*i);x.fillStyle='#ef5f8f';x.fillRect(c-512,h*.62,1024,h);x.fillStyle='#fff';x.textAlign='center';x.font='138px Lil';x.fillText('DONDURMA',c,h*.92);}});
add(kk,CY(.66,.55,.82,64),[M('#fff',{map:kt,roughness:.4}),M('#fff3d6'),M('#fff3d6')],0,.41,0,[0,0,0]).rotation.y=PI/2*3;
const kap=GR();kk.add(kap);add(kap,CY(.71,.71,.14,64),M('#ef5f8f',{roughness:.35}),0,.87,0);add(kap,CY(.58,.58,.03,64),M('#f47ba3',{roughness:.35}),0,.95,0);
const ky=yuz(kk,.72,.6,.66,'#f3dcae');ky.rotation.x=.12;
// sarmalar
const sar=GR();kk.add(sar);const sm=cv(256,256,(x)=>{x.fillStyle='#4d6a25';x.fillRect(0,0,256,256);for(let i=0;i<40;i++){x.strokeStyle=R()<.5?'#36501a':'#7a9440';x.lineWidth=1+R()*4;x.beginPath();x.moveTo(R()*256,0);x.quadraticCurveTo(R()*256,128,R()*256,256);x.stroke()}});
for(let j=0;j<3;j++)for(let i=0;i<5-(j%2);i++){const z=-.38+i*.19+(j%2)*.095,l=Math.sqrt(Math.max(.02,.3-z*z))*1.5;const a=add(sar,CAP(.1,Math.max(.1,l-.2)),M('#fff',{map:sm,roughness:.32}),(R()-.5)*.06,.66+j*.13,z,[0,(R()-.5)*.2,PI/2])}
// ---------- ışıklar
const hem=new T.HemisphereLight('#8fb8ff','#1c2a4a',1);sc.add(hem);
const key=new T.SpotLight('#fff',1,14,.9,.7,1.2);key.position.set(-1.2,3.7,2.2);key.target.position.set(0,.3,-.3);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=6;key.shadow.camera.near=.5;sc.add(key,key.target);
const rim=new T.PointLight('#4d8dff',1,8,1.3);rim.position.set(1.7,1.9,-1.5);sc.add(rim);const sic=new T.PointLight('#ffc27a',0,12,1.2);sic.position.set(-.6,3,-3.2);sc.add(sic);const yl=new T.PointLight('#fff0d8',0,9,1.1);yl.position.set(0,2.4,.6);sc.add(yl);
// ---------- yönetim
const cam=new T.PerspectiveCamera(38,W/H,.05,60);const V=(...a)=>new T.Vector3(...a);
const say=(id,t)=>{const s=S[id],i=Math.floor((t-s.a)*30);return s.env[i]??0};const kon=(t,...ids)=>ids.reduce((m,i)=>Math.max(m,say(i,t)),0);
const kapi=t=>{ // 0 kapalı 1 açık
  const ac=(a)=>back((t-a)/.42)*.97, ka=(k)=>1-ss(k-.3,k,t)**1.5;
  if(t<E.o1)return .78*(1-cl(t/E.k0)**2);if(t<E.o2)return Math.min(t<E.k1-.3?ac(E.o1):1,ka(E.k1));if(t<E.o3)return Math.min(t<E.k2-.3?ac(E.o2):1,ka(E.k2));return .78*ss(E.o3,E.o3+.38,t)};
const KP={sut:[-.8,-.35],kut:[.72,-.55],yum:[-.2,.66],lim:[.72,.72]},KY=.5;
// çekimler: başlangıç, [kamera, hedef, fov] -> [son kamera, son hedef]
const C=[[0,[0,1.55,7.7],[0,1.5,0],38,[0,1.4,6.9],[0,1.3,0]],
 [S.y1.a-.12,[-.25,.85,3.6],[-.2,.42,.5],38,[-.22,.82,3.25],[-.2,.45,.5]],
 [S.s1.a-.1,[-.3,1.45,4.5],[-.55,.95,-.4],38,[-.38,1.42,4.15],[-.58,.98,-.4]],
 [S.l1.a-.12,[1.0,.75,3.7],[.68,.35,.6],38,[.88,.68,2.85],[.7,.3,.6]],
 [E.o1-.12,[0,1.5,7.5],[0,1.2,0],38,[0,1.5,7.0],[0,1.2,0]],
 [S.s2.a-.45,[0,1.35,5.2],[0,.8,0],38,[-.2,1.4,4.2],[-.45,.98,0]],
 [S.y2.a-.1,[-.9,.85,3.9],[-.3,.58,.3],38,[-.7,.9,3.4],[-.3,.52,.3]],
 [E.o2-.12,[.05,1.5,7.3],[0,1.2,0],38,[.15,1.45,6.6],[.1,1.2,0]],
 [S.y3.a-.3,[.15,1.1,4.9],[.1,.6,.2],38,[.1,1.05,4.5],[.1,.58,.2]],
 [S.l2.a-.08,[.9,.7,3.2],[.7,.3,.6],38,[.8,.64,2.7],[.7,.27,.6]],
 [S.l2.b+.25,[0,1.3,6.4],[0,1.05,0],38,[0,1.3,6.0],[0,1.05,0]],
 [E.dis,[0,1.9,-14.0],[0,1.15,-20],38,[0,1.8,-14.6],[0,1.15,-20]],
 [E.ic,[0,1.4,6.4],[0,1.15,0],38,[0,1.55,7.7],[0,1.5,0]]];
// altyazı öbekleri
const REN={y:'#ffd9a0',s:'#6fc8ff',l:'#ffe23c',i:'#ff9d5c'},ob=[];for(const[k,s]of Object.entries(S)){if(k==='hook')continue;let b=[],n=0;s.w.forEach((w,i)=>{b.push(w);n+=w[0].length+1;const N=s.w[i+1];if(!N||/[.,!?]$/.test(w[0])&&n>6||b.length===3||n+N[0].length>16){b.c=REN[k[0]];ob.push(b);b=[];n=0}})}
ob.forEach((b,i)=>{b.a=b[0][1];b.b=Math.min(b.at(-1)[2]+.35,ob[i+1]?ob[i+1][0][1]:1e9)});
const BR=(t,o)=>{const q=((t+o)%2.7)/.16;return q<1?Math.abs(q*2-1):1};
window.N=Math.round(D*30);
window.draw=i=>{const t=i/30,o=kapi(t),dis=t>=E.dis&&t<E.ic,L=dis?1:ss(.03,.3,o);
  // kapı, ışık
  door.rotation.y=-o*1.9;door.visible=!dis;const sars=[E.k0,E.k1,E.k2].reduce((m,k)=>t>=k?Math.max(m,Math.exp(-(t-k)*9)):m,0)+(t>=E.koy?Math.exp(-(t-E.koy)*12)*.5:0);
  hem.intensity=mx(1.25,1.3,L);hem.color.set(L>.5?'#fff3e0':'#86b0ff');key.intensity=mx(26,34,L);key.color.set('#9fc2ff').lerp(new T.Color('#fff1d8'),L);rim.intensity=mx(16,3,L);sic.intensity=L*16;yl.intensity=L*9;lamp.material.emissiveIntensity=L*2.2;sc.environmentIntensity=mx(.16,.42,L);ren.toneMappingExposure=mx(1.12,.98,L);
  // insan
  const ac1=t>E.o1&&t<E.k1,ac2=t>E.o2&&t<E.k2;ins.visible=dis||o>.02;const im=kon(t,'i1','i2','i3');
  ins.position.set(mx(-1.1,.34,ss(.35,.85,o)),2.5+Math.sin(t*2)*.03,mx(-6.2,-4.1,ss(.45,1,o)));kafa.rotation.set(.16,0,0);
  let iq={open:.62,mouth:im,gy:-.5,smile:-.4,brow:-.12};
  if(ac1){const u=t-E.o1;iq.gx=Math.sin(u*3.1)*.9;kafa.rotation.y=Math.sin(u*3.1)*.22;kafa.rotation.z=.06;iq.by=.02}
  if(ac2){const u=ss(S.i2.a-.1,S.i2.a+.15,t);iq={open:mx(.62,1,u),mouth:im,gx:.75*u,gy:-.7,smile:1,by:.1*u,wide:1+.15*u};kafa.rotation.y=.2*u;kafa.rotation.x=.2}
  // kutu + el
  sakl.visible=!dis;const kx=V(KP.kut[0],KY,KP.kut[1]);el.visible=false;kut.visible=true;kap.visible=true;kap.position.set(0,0,0);kap.rotation.set(0,0,0);sar.visible=false;ky.visible=true;kut.rotation.set(0,-.12,0);
  if(ac2&&t>S.i2.a+.35){const g=ss(S.i2.a+.35,E.tut,t),c=ss(E.tut+.08,E.k2-.12,t);el.visible=true;kx.add(V(-.5*c,.75*ss(0,.5,c),-3.6*c));el.position.copy(kx).add(V(0,.45,mx(-3.2,-.78,g)));kut.rotation.z=Math.sin(t*50)*.03*(g>.98)}
  else if(t>=E.k2-.3&&t<E.dis)kut.visible=false;else if(t>=E.ic&&t<E.o3+.12)kut.visible=false;
  else if(t>=E.ic){const g=ss(E.o3+.12,E.koy,t);kx.add(V(-.6*(1-g),.9*(1-g),-3.3*(1-g)));el.visible=true;el.position.copy(kx).add(V(0,.45,-.78))}
  if(t<.34){const g=ss(0,.3,t);el.visible=true;el.position.copy(kx).add(V(-.5*g,.45+.3*g,-.78-3.2*g))}
  // dışarı planı (mutfak): kutu açık, sarma
  const Z=dis?-20:0;kit.position.z=dis?-16:0;if(dis){const u=t-E.dis;kx.set(0,.0,-20+1.0);kut.rotation.set(.4,0,0);sar.scale.set(1.12,1.1,1.2);el.visible=true;el.position.set(0,.4,-19.78);kap.visible=false;sar.visible=true;ky.visible=false;ins.position.set(0,2.25,-20.9);kafa.rotation.set(.3,0,Math.sin(u*38)*.02*Math.exp(-u*3));const s=back(u/.18);iq={open:1,wide:1+.28*s,gy:-.75,mouth:Math.max(.25,im),by:.14*s,brow:-.25};
    yl.position.set(0,3,-17.4);yl.intensity=14;key.position.set(-1.8,4.4,-16.4);key.target.position.set(0,1,-20);key.intensity=42}else{yl.position.set(0,2.4,.6);key.position.set(-1.2,3.7,2.2);key.target.position.set(0,.3,-.3)}
  key.target.updateMatrixWorld();iy.set_(iq);kut.position.copy(kx);
  // yiyecekler
  const don=o>.04&&!dis,w0=t<E.k0?0:back((t-E.k0-.28)/.2),gul=t>=E.ic&&t<E.o3+.06,zip=[E.k0,E.k1,E.k2].reduce((m,k)=>t>=k&&t<k+.45?Math.sin((t-k)/.45*PI)*Math.exp(-(t-k)*3):m,0);
  const govde=(g,k,m,f,ox)=>{const n=don?0:1,h=gul?Math.abs(Math.sin(t*27+f)):0,sq=1+.05*m+n*.012*Math.sin(t*3.2+f)+.07*h;g.position.set(k[0],zip*.12+.07*h,k[1]);g.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));g.rotation.z=n*(.02*Math.sin(t*2.1+f)+m*.05*Math.sin(t*9+f))+(gul?.09*Math.sin(t*13+f):0)+(don?.008*Math.sin(t*70+f):0);g.rotation.y=ox};
  const ms=kon(t,'s1','s2'),mY=kon(t,'y1','y2','y3'),ml=kon(t,'l1','l2');const bak=(x)=>x;
  const wy=(a,b)=>t>=a&&t<b;
  let sg=[0,0],yg=[0,0],lg=[0,0];
  if(wy(S.y1.a-.2,S.s1.a-.1)){yg=[Math.sin((t-S.y1.a)*9)>0?.9:-.9,.2]}
  if(wy(S.s1.a-.1,S.l1.a-.1)){sg=[.3,-.3];yg=[-.5,.9];lg=[-.9,.5]}
  if(wy(S.l1.a-.1,E.o1)){lg=t>S.l1.b?[0,-.7]:[-.2,.1];sg=[.9,-.6];yg=[.9,0]}
  if(wy(E.k1,S.s2.b+.15)){const u=t>S.s2.a-.3;sg=u?[0,0]:[.8,-.5];yg=u?[-.6,.9]:[.8,.2];lg=u?[0,0]:[-.9,.2]}
  if(wy(S.y2.a-.1,E.o2)){yg=[-.3,.35];sg=[.5,-.9];lg=[-.9,.2]}
  if(wy(E.tut,E.k2)){sg=[1,.1];yg=[1,.6];lg=[.6,.9]}
  if(wy(E.k2,S.l2.a-.1)){yg=t<S.y3.a?[.9,.5]:[1,.1];sg=[.9,-.4];lg=t<S.y3.a?[.5,.8]:[-.9,.1]}
  if(wy(S.l2.a-.1,S.l2.b+.25)){lg=t>S.l2.a+.45?[0,0]:[-.8,.1]}
  if(wy(S.l2.b+.25,E.dis)){sg=[.5,.9];yg=[.4,1];lg=[.2,1]}
  const ko=don&&t>E.k0?1:0;const aL=(f)=>t<E.k0+.05&&t<.6?.95:cl(w0)*BR(t,f);
  govde(sut,KP.sut,ms,0,.1+(wy(S.s2.a-.2,S.s2.b+.3)?-.05:.06));govde(yum,KP.yum,mY,1.7,.02);govde(lim,KP.lim,ml,3.1,-.1);sut.visible=yum.visible=lim.visible=!dis;
  const G={open:.12,smile:1,mouth:gul?.45+.5*Math.abs(Math.sin(t*27)):0,by:.06};
  sy.set_(gul?G:don?{open:1,wide:1.1,smile:-.15,gx:sg[0],gy:sg[1]}:{open:aL(0)*(wy(S.s2.a-.3,S.s2.b+.3)?.6:.92),gx:sg[0],gy:sg[1],mouth:ms,smile:wy(E.k1,E.o2)?-.7:.7,brow:wy(E.k1,S.y2.a)?-.3:.05});
  yy.set_(gul?{...G}:don?{open:1,wide:1.22,smile:-.3,gx:yg[0],gy:yg[1],by:.06,brow:-.3}:{open:aL(.9),wide:1.08,gx:yg[0],gy:yg[1],mouth:mY,smile:-.2,brow:wy(S.y2.a,E.o2)?.3:-.3,by:.04});
  ly.set_(gul?{...G,open:.3}:don?{open:.95,smile:-.1,gx:lg[0],gy:lg[1]}:{open:aL(1.6)*(t>S.l1.b-.1&&t<E.o1?.5:.58),gx:lg[0],gy:lg[1],mouth:ml*.85,smile:t>S.l2.b?1:-.7,brow:wy(S.l2.a,E.dis)?.28:-.34});
  const kor=ac2&&t>S.i2.a+.1;ky.set_({open:t<.6?.95:aL(2.2),wide:kor?1.3:1.05,gx:kor?-.1:wy(S.s1.a,E.o1)?-.9:(Math.sin(t*2)>0?-.8:.8),gy:kor?.6:.1,mouth:kor?.7:0,smile:-.5,brow:-.38,by:.05});
  kk.position.x=don?0:Math.sin(t*41)*.004;if(!dis&&kut.visible&&!ac2&&t<E.k2)kut.position.y+=zip*.1;
  // kamera
  let c=0;while(C[c+1]&&t>=C[c+1][0])c++;const q=C[c],e=C[c+1]?.[0]??D,u=ss(0,1,(t-q[0])/(e-q[0]));const A=V(...q[1]).lerp(V(...q[4]),u),Bk=V(...q[2]).lerp(V(...q[5]),u);const j=sars*.07;A.x+=Math.sin(t*91)*j;A.y+=Math.cos(t*77)*j;cam.position.copy(A);cam.up.set(Math.sin(t*63)*j*.25,1,0);cam.lookAt(Bk);cam.fov=q[3];cam.updateProjectionMatrix();
  ren.render(sc,cam);
  // yazılar
  const hk=t<S.y1.a-.12;$('#b').innerHTML=hk?'<small>SEN YOKKEN · 1</small><b>BUZDOLABI KAPANINCA</b><br>İÇERİDE NE OLUYOR?':'';$('#b').style.transform=`scale(${1+.05*sars})`;
  const sy_=ac1||(t>=E.o1&&t<E.k1)?[E.o1,'3. AÇILIŞ']:ac2?[E.o2,'4. AÇILIŞ']:null;$('#s').textContent=sy_?sy_[1]:'';if(sy_)$('#s').style.transform=`scale(${.6+.4*back((t-sy_[0])/.2)})`;
  const b=ob.find(b=>t>=b.a-.05&&t<b.b);if(b){$('#a').innerHTML='<span>'+b.map((w,j)=>{const n=b[j+1],on=t>=w[1]-.04&&!(n&&t>=n[1]-.04),x=w[0].toLocaleUpperCase('tr').replace(/[.,]/g,'');return on?`<i style="color:${b.c}">${x}</i>`:x}).join(' ')+'</span>';$('#a').style.top=dis?'200px':ac1||ac2?'1395px':'1290px';$('#a').style.transform=`scale(${.84+.16*back((t-b.a+.05)/.13)})`}else $('#a').innerHTML='';
};
draw(0);window.ready=true;
