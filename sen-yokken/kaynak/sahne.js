import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const {sin,cos,PI,max,min,abs,floor}=Math,cl=(x,a=0,b=1)=>max(a,min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,sm=x=>{x=cl(x);return x*x*(3-2*x)},back=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2;
let T,E,DUR,R,sc,cam,g,o={},L={};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const M=(c,r=.5,x={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,...x});
function add(p,geo,mat,x=0,y=0,z=0,s){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(s)Array.isArray(s)?m.scale.set(...s):m.scale.setScalar(s);m.castShadow=!mat.transparent;m.receiveShadow=true;p.add(m);return m}
const sph=(r=1,a=40,b=28)=>new THREE.SphereGeometry(r,a,b),grp=(p,x=0,y=0,z=0)=>{const q=new THREE.Group();q.position.set(x,y,z);p.add(q);return q};
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
// --- yüz: göz, kapak, ağız
function yuz(p,{y=0,z=0,sep=.2,r=.15,skin='#fff',my=-.24,mw=.13,brow,bw=1}){const f=grp(p,0,y,z),eyes=[];
 for(const q of[-1,1]){const e=grp(f,q*sep,0,0);add(e,sph(r),M('#fff',.15));const pu=grp(e);add(pu,sph(r*.56),M('#150d1a',.12),0,0,r*.72,[1,1,.62]);add(pu,sph(r*.16),new THREE.MeshBasicMaterial({color:'#fff'}),-r*.18,r*.2,r*1.0);
  const lid=add(e,new THREE.SphereGeometry(r*1.08,40,20,0,2*PI,0,PI/2),M(skin,.55,{side:2}));const b=brow&&add(f,new THREE.CapsuleGeometry(r*.17*bw,r*1.1,6,12),M(brow,.9),q*sep,r*1.55,r*.5);if(b)b.rotation.z=PI/2;eyes.push({e,pu,lid,b,q})}
 const mo=grp(f,0,my,r*.35),ac=add(mo,sph(1),M('#4a0f1c',.6)),dil=add(mo,sph(1),M('#ff6f7d',.5));
 const arc=new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(-1,.25,0),V(0,-.5,.12),V(1,.25,0)),16,.13,8),ka=add(mo,arc,M('#3a1420',.6));
 return{f,set({o=0,lid=0,px=0,py=0,sm:s=1,br=0,wide=1,bt=0}){for(const h of eyes){h.pu.rotation.set(-py*.6,px*.6,0);h.lid.rotation.x=lerp(-1.0,PI/2,lid);h.e.scale.setScalar(wide);if(h.b){h.b.position.y=r*(1.5+br*.5+(wide-1));h.b.rotation.z=PI/2+h.q*bt}}
  const a=o>.07;ac.visible=dil.visible=a;ka.visible=!a;ac.scale.set(mw*(1-.15*o),mw*(.25+o*1.15),mw*.35);dil.scale.set(mw*.6,mw*(.1+o*.45),mw*.34);dil.position.set(0,-mw*o*.55,mw*.07);ka.scale.set(mw,mw*s,mw)}}}
// --- ince kol
const UP=V(0,1,0);function kol(p,x,y,c,z=.05){const m=add(p,new THREE.CylinderGeometry(.035,.035,1,10),M(c,.6)),h=add(p,sph(.075,20,14),M(c,.5));return(a,b,d=.18)=>{const A=V(x,y,z),B=V(x+a,y+b,z+d),D=B.clone().sub(A);m.position.copy(A).addScaledVector(D,.5);m.scale.set(1,D.length(),1);m.quaternion.setFromUnitVectors(UP,D.normalize());h.position.copy(B)}}
function kur(){
 sc=new THREE.Scene();sc.background=new THREE.Color('#0a0d1c');const pm=new THREE.PMREMGenerator(R);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
 cam=new THREE.PerspectiveCamera(46,1080/1920,.1,60);
 // dolap
 const ic=M('#e9f1f7',.35),d=o.dolap=grp(sc);o.arka=add(d,new THREE.BoxGeometry(4.6,9,.1),ic,0,3.9,-1.75);
 for(const q of[-1,1]){add(d,new THREE.BoxGeometry(.16,9,4),ic,q*2.32,3.9,.2);for(let i=0;i<3;i++)add(d,new RoundedBoxGeometry(.12,.1,3.2,3,.04),M('#cfdde8',.4),q*2.2,[.0,2.4,5.35][i]-.1,0)}
 add(d,new THREE.BoxGeometry(4.8,.16,4),ic,0,8.3,.2);add(d,new THREE.BoxGeometry(4.8,.2,4),ic,0,-.55,.2);
 const cm=new THREE.MeshStandardMaterial({color:'#bfe6f2',roughness:.08,transparent:true,opacity:.34,depthWrite:false});
 o.ust=grp(d);for(const y of[0,2.4,5.35]){const d=y>5?o.ust:o.dolap;const s=add(d,new THREE.BoxGeometry(4.4,.07,3.1),cm,0,y-.04,-.1);s.receiveShadow=true;add(d,new RoundedBoxGeometry(4.4,.13,.1,3,.04),M('#f7fbff',.25),0,y-.04,1.46);}
 o.arkaCizgi=grp(d);for(let i=0;i<7;i++)add(o.arkaCizgi,new RoundedBoxGeometry(.06,7.6,.05,2,.02),M('#d5e3ee',.4),-1.8+i*.6,3.9,-1.69);
 o.lamba=add(d,new RoundedBoxGeometry(1.3,.16,.5,4,.07),new THREE.MeshStandardMaterial({color:'#fff',emissive:'#fff1cf',emissiveIntensity:3}),0,8.12,0);
 // kapı
 o.kapi=grp(sc,-2.4,0,2.3);const km=M('#dfe9f1',.35);add(o.kapi,new RoundedBoxGeometry(4.8,9.2,.35,4,.1),km,2.4,3.9,.2);
 for(const y of[1.3,4.1]){add(o.kapi,new RoundedBoxGeometry(4,.8,.5,4,.08),M('#c7dbe8',.3),2.4,y,-.18)}
 [['#2f9e44',.9],['#d9480f',1.8],['#f8f9fa',2.9],['#862e9c',3.7]].forEach(([c,x],i)=>{const b=grp(o.kapi,x,1.7,-.2);add(b,new THREE.CylinderGeometry(.22,.24,1.1,24),M(c,.25),0,.3,0);add(b,new THREE.CylinderGeometry(.1,.2,.4,24),M(c,.25),0,1.02,0);add(b,new THREE.CylinderGeometry(.12,.12,.16,20),M('#ffd43b',.4),0,1.28,0)});
 // mutfak
 const mu=o.mutfak=grp(sc);add(mu,new THREE.PlaneGeometry(30,22),M('#2b3566',.9),0,4,13).rotation.y=PI;
 for(let i=0;i<3;i++){add(mu,new RoundedBoxGeometry(3.3,3.4,.6,4,.08),M('#3d4a86',.6),-5.1+i*3.5,-1.2,12.4);add(mu,sph(.1),M('#ffd43b',.3,{emissive:'#ffd43b',emissiveIntensity:.2}),-4+i*3.5,.1,12)}
 add(mu,new THREE.BoxGeometry(14,.25,1.2),M('#6b5b95',.5),0,.65,12.3);
 const pen=grp(mu,3,6.3,12.8);pen.rotation.y=PI;add(pen,new THREE.PlaneGeometry(2.6,3.4),new THREE.MeshBasicMaterial({map:tex(260,340,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1b2a6b');q.addColorStop(1,'#4a5fc1');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#fff';for(let i=0;i<26;i++)g.fillRect((i*73)%w,(i*131)%h,3,3);g.fillStyle='#fff3bf';g.beginPath();g.arc(120,110,44,0,7);g.fill();g.fillStyle='#20307a';g.beginPath();g.arc(140,98,38,0,7);g.fill()})}));
 for(const a of[[0,1.75,2.9,.16],[0,-1.75,2.9,.16],[-1.35,0,.16,3.6],[1.35,0,.16,3.6],[0,0,.1,3.4]])add(pen,new THREE.BoxGeometry(a[2],a[3],.12),M('#8f9be0',.6),a[0],a[1],.05);
 o.saat={};for(const s of['03:00','03:10','03:15']){const m=add(mu,new THREE.PlaneGeometry(2.5,1.05),new THREE.MeshBasicMaterial({map:tex(500,210,(g,w,h)=>{g.fillStyle='#10121f';g.beginPath();g.roundRect(0,0,w,h,40);g.fill();g.font='170px B';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff3b3b';g.shadowBlur=26;g.fillStyle='#ff6b5e';g.fillText(s,w/2,h/2+14)}),transparent:true}),-2.95,7.5,12.5);m.rotation.y=PI;o.saat[s]=m}
 // --- yumurta
 {const c=o.yum=grp(sc),b=grp(c);c.b=b;const pts=[];for(let i=0;i<=40;i++){const a=i/40*PI;pts.push(new THREE.Vector2(.47*sin(a)*(1+.14*cos(a)),-.62*cos(a)+.62))}const sk='#ffe3c8';add(b,new THREE.LatheGeometry(pts,48),M(sk,.42));c.y=yuz(b,{y:.72,z:.4,sep:.165,r:.145,skin:sk,my:-.25,mw:.12,brow:'#9c6b4a',bw:.7});for(const q of[-1,1])add(b,sph(.07,20,14),M('#ffb3a0',.8),q*.31,.5,.345,[1,.7,.4]);c.l=kol(b,-.42,.5,'#e0a984');c.r=kol(b,.42,.5,'#e0a984')}
 // --- limon (üç aylık, yaşlı)
 {const c=o.lim=grp(sc),b=grp(c);c.b=b;const sk='#e9c52e',ge=sph(.5,64,48),p=ge.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=1+.018*sin(x*31+y*9)*sin(y*27)*sin(z*29+x*7)+.02*sin(x*9+2)*sin(z*8);const k=abs(x)>.38?1+(abs(x)-.38)*1.5:1;p.setXYZ(i,x*1.12*k*n,y*.98*n,z*.95*n)}ge.computeVertexNormals();add(b,ge,M(sk,.62),0,.5,0);
  for(const[x,y,z,s]of[[.3,.83,.27,.1],[.42,.72,.24,.06],[-.36,.24,.3,.07]])add(b,sph(s,20,14),M('#7d9a4f',.95),x,y,z,[1,.9,.35]).lookAt(x*3,y*3-1,z*3);
  add(b,new THREE.CylinderGeometry(.04,.06,.14,10),M('#6b7a2c',.8),.72,.5,0).rotation.z=-PI/2;
  c.y=yuz(b,{y:.58,z:.41,sep:.17,r:.135,skin:sk,my:-.27,mw:.13,brow:'#fff',bw:1.9});
  for(const q of[-1,1]){const m=add(b,new THREE.CapsuleGeometry(.055,.17,6,14),M('#fff',.95),q*.115,.405,.51);m.rotation.z=q*(PI/2-.42)}
  c.l=kol(b,-.5,.42,'#c9a31d');c.r=kol(b,.5,.42,'#c9a31d')}
 // --- dondurma kutusu
 {const c=o.kutu=grp(sc);const et=tex(2048,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ff9ecb');q.addColorStop(1,'#ff5fa2');g.fillStyle=q;g.fillRect(0,0,w,h);for(let k=0;k<2;k++){g.save();g.translate(w*(.25+.5*k),0);g.fillStyle='#fff7e0';g.beginPath();g.ellipse(0,h*.5,330,170,0,0,7);g.fill();g.fillStyle='#7b2cbf';g.font='118px B';g.textAlign='center';g.textBaseline='middle';g.fillText('DONDURMA',0,h*.46);g.fillStyle='#ff3d8b';g.font='66px B';g.fillText('vanilyalı',0,h*.68);g.restore()}});
  const yan=new THREE.MeshStandardMaterial({map:et,roughness:.35});const bo=add(c,new THREE.CylinderGeometry(.62,.52,.82,64,1,true),yan,0,.42,0);bo.material.side=0;bo.rotation.y=PI*.5;add(c,new THREE.CylinderGeometry(.6,.5,.8,48,1,true),M('#fff4f8',.5,{side:1}),0,.43,0);add(c,new THREE.CylinderGeometry(.53,.53,.04,48),M('#fff4f8',.5),0,.03,0);
  const k=c.kapak=grp(c,0,.84,0);add(k,new THREE.CylinderGeometry(.67,.67,.14,64),M('#fff3f8',.3),0,.05,0);add(k,new THREE.CylinderGeometry(.5,.55,.04,64),M('#ff7fb5',.35),0,.135,0);
  const ic2=c.ic=grp(c,0,.42,0);const yap=tex(128,256,(g,w,h)=>{g.fillStyle='#4f6b2a';g.fillRect(0,0,w,h);for(let i=0;i<14;i++){g.strokeStyle=i%2?'#3b5320':'#6d8a3c';g.lineWidth=3+i%3;g.beginPath();g.moveTo(0,i*20);g.quadraticCurveTo(w/2,i*20+26,w,i*20+6);g.stroke()}}),sm_=new THREE.MeshStandardMaterial({map:yap,roughness:.32});
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){const s=add(ic2,new THREE.CapsuleGeometry(.105,[.22,.46,.56,.46,.22][i],8,20),sm_,(i-2)*.19,.05+j*.17-abs(i-2)*.01,0);s.rotation.set(PI/2,0,(i*j)%3*.05)}
  const s=c.sar=grp(ic2,0,.1,.0);add(s,new THREE.CapsuleGeometry(.2,.52,10,28),sm_,0,.3,0);c.y=yuz(s,{y:.48,z:.15,sep:.1,r:.088,skin:'#4f6b2a',my:-.16,mw:.075,brow:'#2c3d14',bw:.9});
  const ln=add(ic2,sph(.15,24,12),M('#ffe14d',.4),.33,.33,.2,[1,.35,1]);ln.rotation.z=-.4}
 // --- figüranlar
 {const c=o.sut=grp(sc);add(c,new RoundedBoxGeometry(.85,1.35,.8,4,.05),new THREE.MeshStandardMaterial({roughness:.4,map:tex(256,400,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#3a86ff';g.fillRect(0,h*.62,w,h);g.fillStyle='#3a86ff';g.font='96px B';g.textAlign='center';g.fillText('SÜT',w/2,92)})}),0,.68,0);const ca=add(c,new THREE.CylinderGeometry(.06,.6,.42,4,1),M('#3a86ff',.4),0,1.55,0);ca.rotation.y=PI/4;c.y=yuz(c,{y:.82,z:.41,sep:.17,r:.13,skin:'#fff',my:-.25,mw:.1});c.l=kol(c,-.43,.55,'#3a86ff');c.r=kol(c,.43,.55,'#3a86ff')}
 {const c=o.tur=grp(sc);for(let i=0;i<6;i++){const a=i*1.05;add(c,new THREE.CapsuleGeometry(.13,.6,8,16),M('#5f8a2f',.45),.27*cos(a),.58+.04*sin(i*3),.24*sin(a)).rotation.set(.1*sin(i*5),0,.12*cos(i*4))}
  add(c,new THREE.CylinderGeometry(.55,.55,1.2,40),new THREE.MeshStandardMaterial({color:'#d9f0a3',roughness:.05,transparent:true,opacity:.32,depthWrite:false}),0,.62,0);add(c,new THREE.CylinderGeometry(.5,.5,.2,40),M('#e63946',.35),0,1.32,0);c.y=yuz(c,{y:.7,z:.52,sep:.17,r:.13,skin:'#9dbb5c',my:-.26,mw:.11});c.l=kol(c,-.54,.55,'#5f8a2f');c.r=kol(c,.54,.55,'#5f8a2f')}
 {const c=o.pey=grp(sc),s=new THREE.Shape();s.moveTo(-.65,0);s.lineTo(.65,0);s.lineTo(.65,.75);s.lineTo(-.65,.35);const ge=new THREE.ExtrudeGeometry(s,{depth:.6,bevelSize:.05,bevelThickness:.05,bevelSegments:4});add(c,ge,M('#ffc93c',.5),0,.05,-.3);for(const[x,y,r]of[[-.45,.18,.07],[.5,.62,.08],[.48,.14,.06]])add(c,sph(r,20,12),M('#d99a12',.8),x,y,.34,[1,1,.25]);c.y=yuz(c,{y:.46,z:.33,sep:.15,r:.115,skin:'#ffc93c',my:-.22,mw:.1});c.l=kol(c,-.65,.25,'#d99a12');c.r=kol(c,.65,.3,'#d99a12')}
 o.dom=[0,1,2].map(i=>{const c=grp(sc);add(c,sph(.42),M(['#e63946','#f03e3e','#d62839'][i],.22),0,.38,0,[1.08,.92,1.05]);for(let k=0;k<5;k++){const l=add(c,new THREE.ConeGeometry(.06,.26,8),M('#3a7d34',.7),.1*cos(k*1.257),.78,.1*sin(k*1.257));l.rotation.set(1.3*sin(k*1.257),0,-1.3*cos(k*1.257))}c.y=yuz(c,{y:.46,z:.37,sep:.13,r:.1,skin:'#e63946',my:-.18,mw:.08});return c});
 // gizli ayrıntı: dolapta unutulmuş kumanda
 {const c=o.kum=grp(sc);add(c,new RoundedBoxGeometry(.36,1.05,.14,4,.06),M('#23252f',.45));for(let i=0;i<15;i++)add(c,sph(.038,12,8),M(i==0?'#ff3b3b':i%4==2?'#4dabf7':'#dee2e6',.5),-.1+(i%3)*.1,.4-floor(i/3)*.15,.075)}
 // --- insan
 {const c=o.ins=grp(sc),te='#f0b48c',h=c.h=grp(c,0,0,0);add(h,sph(1.5,64,48),M(te,.55),0,0,0,[1,1.1,.95]);add(h,sph(1.05),M(te,.55),0,-.85,.12,[1.02,.85,.95]);
  for(const q of[-1,1]){add(h,sph(.34),M('#e8a47c',.6),q*1.5,-.1,0,[.5,1,.8]);add(h,sph(.24,24,16),M('#f59a85',.9),q*.85,-.62,1.13,[1,.65,.3])}add(h,sph(.27),M('#e89f78',.5),0,-.28,1.5,[1,.85,.9]);
  c.y=yuz(h,{y:.2,z:1.2,sep:.52,r:.4,skin:'#dd9c74',my:-1.13,mw:.34,brow:'#3b2417',bw:1.15});
  const sa=M('#3b2417',.85);add(h,new THREE.SphereGeometry(1.58,48,30,0,2*PI,0,PI*.34),sa,0,.14,-.12,[1.02,1.1,1]);for(let i=0;i<34;i++){const a=i*2.4,r=.2+.034*i,x=r*cos(a),z=r*sin(a)-.12,y=.12+1.72*Math.sqrt(max(.05,1-(r/1.72)**2));const k=add(h,new THREE.ConeGeometry(.33,.66,14),sa,x,y,z);k.quaternion.setFromUnitVectors(UP,V(x+.5*sin(i*7),y*.9,z+.5*cos(i*5)).normalize())}
  const gv=add(c,new THREE.CapsuleGeometry(1.45,1.9,12,40),new THREE.MeshStandardMaterial({roughness:.85,map:tex(512,64,(g,w,h)=>{for(let i=0;i<32;i++){g.fillStyle=i%2?'#74c0fc':'#f1f7ff';g.fillRect(i*16,0,16,h)}})}),0,-3.9,-.4,[1.25,1,.8]);
  const el=c.el=grp(sc);add(el,sph(.42),M(te,.55),0,0,0,[1,.8,1.05]);for(let i=0;i<4;i++){const f=add(el,new THREE.CapsuleGeometry(.12,.42,8,16),M(te,.55),-.3+i*.2,.02,-.45);f.rotation.x=PI/2+.5}const ba=add(el,new THREE.CapsuleGeometry(.13,.3,8,16),M(te,.55),.42,0,-.15);ba.rotation.set(1.2,0,-.6);add(el,new THREE.CylinderGeometry(.33,.5,4,32),gv.material,0,-.35,2.2).rotation.x=PI/2-.18;
  c.eller=[-1,1].map(q=>{const e=grp(sc);add(e,sph(.3),M(te,.55),0,0,0,[.8,1,1]);for(let i=0;i<4;i++)add(e,new THREE.CapsuleGeometry(.085,.26,8,14),M(te,.55),-q*.16,.2-i*.15,-.2).rotation.z=PI/2+q*.15;return e})}
 // ışıklar
 const sp=L.ic=new THREE.SpotLight('#fff0d2',260,0,1.25,.7,1.7);sp.position.set(.3,7.95,1.9);sp.target.position.set(0,1.5,-.3);sp.castShadow=true;sp.shadow.mapSize.set(2048,2048);sp.shadow.radius=6;sp.shadow.bias=-.0004;sp.shadow.normalBias=.03;sc.add(sp,sp.target);
 L.yuz=new THREE.PointLight('#fff0d2',60,0,1.6);L.yuz.position.set(0,5.6,1.5);L.dol=new THREE.PointLight('#fff6e6',30,0,1.5);L.dol.position.set(.8,4.2,-3.6);
 L.ay=new THREE.DirectionalLight('#6f9bff',1);L.ay.position.set(-3,6,8);L.ay.castShadow=false;L.p=['#ff2e93','#21d4fd','#ffe14d'].map(c=>{const l=new THREE.PointLight(c,0,0,1.5);sc.add(l);return l});sc.add(L.yuz,L.dol,L.ay)}
// --- yardımcılar
const env=id=>{const q=T[id],k=floor((cur-q.s)*30);return cur>=q.s&&cur<=q.e?q.env[k]||0:0};let cur=0;
const blink=s=>((cur+s*1.37)%2.7)<.1?1:0;
function cek(p,a,f){cam.position.set(...p);cam.fov=f;cam.up.set(0,1,0);cam.lookAt(...a);cam.updateProjectionMatrix()}
function yer(c,x,y,z,ry=0,s=1){c.position.set(x,y,z);c.rotation.set(0,ry,0);c.scale.setScalar(s)}
function isik(acik,parti=0){L.ic.intensity=105*acik;L.yuz.intensity=17*acik;L.dol.intensity=0;sc.environmentIntensity=lerp(parti?.06:.17,.3,acik);L.ay.intensity=lerp(parti?.35:1.45,.2,acik);o.lamba.material.emissiveIntensity=.05+3*acik;
 L.p.forEach((l,i)=>{const a=cur*5+i*2.1;l.intensity=parti*(7+5*sin(cur*28+i*2));l.position.set(1.7*cos(a),4.6+1.2*sin(a*1.3),2.1)})}
function dans(t,f=1){const b=(t-E.parti)*132/60*PI,z=abs(sin(b));const D=(c,ph,A=1)=>{const k=abs(sin(b+ph));c.position.y+=.22*A*k*f;c.rotation.z=.2*A*sin(b+ph)*f;c.scale.y*=1+(.1*k-.06)*f;c.rotation.y+=.35*sin(b/2+ph)*f};
 D(o.yum,0);D(o.lim,.5,.9);D(o.sut,1,.5);D(o.tur,.3,.6);D(o.pey,.8,.8);o.dom.forEach((c,i)=>D(c,i*.9,1));
 const s=sin(b);o.yum.l(-.28,.3+.28*s);o.yum.r(.28,.3-.28*s);o.lim.l(-.3,.35-.2*s);o.lim.r(.25,.38+.2*s);for(const c of[o.sut,o.tur,o.pey]){c.l(-.3,.3+.25*s);c.r(.3,.3-.25*s)}}
function normal(){const Y=2.4;yer(o.yum,.62,Y,.65,-.18);yer(o.lim,-.72,Y,.7,.15,1.02);yer(o.kutu,-.02,Y,-.55,0,1);yer(o.sut,-1.5,Y,-.6,.25,1);yer(o.tur,1.52,Y,-.5,-.25,.95);yer(o.pey,.75,5.35,.5,-.1,1);o.dom.forEach((c,i)=>yer(c,-1.3+i*1.15,0,.5+.2*(i%2),.1-i*.1,1.15));yer(o.kum,-1,5.9,-.2,.25,1);o.kum.rotation.z=.12;
 for(const c of[o.yum,o.lim,o.sut,o.tur,o.pey,...o.dom])c.y.set({lid:blink(c.position.x),px:.2*sin(cur*2),sm:1});for(const c of[o.yum,o.lim,o.sut,o.tur,o.pey]){c.l(-.14,-.28);c.r(.14,-.28)}
 o.kutu.kapak.position.set(0,.84,0);o.kutu.kapak.rotation.set(0,0,0);o.kutu.sar.visible=false;o.kutu.ic.visible=false}
function gor(m){const B=m=='B',C=m=='C';o.arka.visible=o.arkaCizgi.visible=o.ust.visible=!B&&!C;o.mutfak.visible=o.kapi.visible=B||C;o.ins.visible=B||C;o.ins.el.visible=false;o.ins.eller.forEach(e=>e.visible=C);o.dolap.visible=!C;if(C)o.kapi.visible=false}
const ust=s=>{for(const k in o.saat)o.saat[k].visible=k==s};
// B: dolabın arkasından dışarı bakış. ac: kapı açıklığı
function B({ac,clk,uyku=.5,wide=1,yak=0,ag=0,sm_=-.5,px=0,py=-.35,panik=1}){gor('B');normal();ust(clk);isik(sm((ac-.03)*6));L.dol.intensity=11*sm((ac-.03)*6);
 o.kapi.rotation.y=-sm(ac)*1.95;
 const nef=.03*sin(cur/DUR*2*PI*6);
 o.ins.position.set(.1+.06*sin(cur/DUR*2*PI*3),5.35+nef+yak*.05,5.3-yak*.9+5.2*sm((1-ac)*2.4));o.ins.rotation.set(-.02,PI,0);o.ins.h.rotation.set(.06,0,.05*sin(cur/DUR*2*PI*3));o.ins.y.set({o:ag,lid:max(uyku,blink(3)),wide,px,py,sm:sm_,br:wide>1?1:0,bt:wide>1?-.15:-.1});
 // yiyecekler bize dönük, insana sırtı dönük donuk kalır
 const tr=panik*.008*sin(cur*70);yer(o.yum,.86+tr,2.4,.3,PI+.12,.86);yer(o.lim,-.88-tr,2.4,.3,PI-.12,.84);yer(o.kutu,0,2.4,.4,PI,.84);yer(o.sut,1.72,2.4,.9,PI,.9);yer(o.tur,-1.72,2.4,.9,PI,.9);for(const c of[o.yum,o.lim]){c.l(.0,-.22,.3);c.r(.0,-.22,.3)}o.pey.position.y=-9;o.kum.position.y=-9;o.dom.forEach(c=>c.position.y=-9);
 const g=.55*sin(cur*5);o.yum.y.set({wide:1.18,px:g,py:.1,sm:-.7,br:1,bt:-.35});o.lim.y.set({wide:1.12,px:-g,py:.1,sm:-.6,br:.8,bt:-.3});o.sut.y.set({wide:1.1,px:g});o.tur.y.set({wide:1.1,px:-g});
 cek([0,4.45,-4.6],[0,4.52,2],52)}
function A(p,a,f,acik=0,parti=0){gor('A');normal();isik(acik,parti);cek(p,a,f)}
const lin=(id,f=.3)=>cl((cur-T[id].s)/(T[id].e-T[id].s+f));
let shot='B';
function dunya(t){const e=i=>T[i].e,s=i=>T[i].s;
 if(t<s('gitti')-.25){shot='B';const k=(t-E.kapa1+.22)/.22;return B({ac:1-cl(k),clk:'03:00',uyku:.45,yak:1.25*sm(t/1.3),px:.6*sin(t*2.6)*sm(t*3),py:-.45})}
 if(t<E.parti){shot='A';const two=t<s('bakti')-.12;const u=(t-s('gitti')+.25);
  if(two)A([-.72-.06*u,3.3,4.7-.3*u],[-.62,3.02,.5],42);else A([.12,3.3,5.3-.3*(t-s('bakti'))],[.02,3.0,.5],46);
  o.lim.y.set({o:env('gitti')*1.1,lid:two?.25:blink(1),px:two?sin(t*9)*.9:.8,br:.6,bt:.15,sm:.8});o.lim.rotation.y=two?.15+.5*sin(t*6):.45;
  o.yum.y.set({o:env('bakti')*1.1,lid:t>s('bakti')+.5&&t<s('bakti')+1.2?.45:0,px:t>s('bakti')?-.7+.9*lin('bakti'):-.4,py:t>s('bakti')+.5?.3:0,br:.4});o.yum.rotation.y=-.35;if(!two){const k=sin(t*7)*.1;o.yum.l(-.25,.05+k);o.yum.r(.25,.1-k)}return}
 if(t<E.ac2+.42){shot='P';const don=t>E.ac2,tt=don?E.ac2:t,m=(s('ikinci')+.15),c1=t<m;
  if(c1)A([.5*sin((t-E.parti)*1.6),3.7,7.6-.5*(t-E.parti)],[0,3.55,0],50,don?1:0,don?0:1);else A([.5-.3*(tt-m),2.85,5.7-.3*(tt-m)],[0,3.2,.2],50,don?1:0,don?0:1);
  dans(tt);for(const c of[o.yum,o.lim,o.sut,o.tur,o.pey,...o.dom])c.y.set(don?{wide:1.2,px:0,py:.1,sm:-.6,br:1.2,bt:-.35}:{o:.45+.35*abs(sin(tt*9+c.position.x)),lid:0,br:.6});if(!don)o.lim.y.set({o:.6,lid:.2,br:.8});return}
 if(t<s('biz')-.18){shot='B';const k=(t-E.kapa2+.22)/.22;return B({ac:1-cl(k),clk:'03:10',uyku:.55,ag:env('yok')*.9,px:.7*sin(t*3),py:-.5,sm_:-.7})}
 if(t<s('limon')-.1){shot='A';const u=t-s('biz');A([.62,3.2,3.9-.35*u],[.58,3.06,.5],34);o.yum.y.set({o:env('biz')*1.25,px:0,br:-.5,bt:.4,sm:-.8});const k=sin(t*13)*.12;o.yum.l(-.32,.22+k);o.yum.r(.32,.22-k);o.yum.position.y+=.04*abs(sin(t*13));o.yum.rotation.y=0;return}
 if(t<s('ucuncu')-.12){shot='A';const u=cl((t-s('limon'))/1.3);A([-.72,3.05,4.1-1.15*sm(u)],[-.72,2.93,.5],39);o.lim.rotation.y=0;o.lim.y.set({o:env('limon')*1.35,br:-.6,bt:.45,sm:-.8,wide:1.05});o.lim.r(.3,.5+.06*sin(t*18));o.lim.position.x+=.012*sin(t*60)*env('limon');return}
 if(t<E.ac3+.3){shot='P';const don=t>E.ac3,k=cl((t-s('ucuncu')+.12)/.5);A([0,3.6,7.3-.4*k],[0,3.5,0],50,don?1:0);for(const c of[o.yum,o.lim,o.sut,o.tur,o.pey,...o.dom]){c.y.set({wide:1.2,px:don?0:sin(t*14+c.position.x),sm:-.7,br:1,bt:-.35});if(!don)c.position.y+=.1*abs(sin(t*20+c.position.x))}return}
 if(t<E.kapak-.5){shot='B';const k=sm((t-E.kap+.25)/.3),q=sm((t-E.kap-.12)/.3);B({ac:1,clk:'03:15',uyku:t<s('dondurma')-.05?.5:0,wide:t<s('dondurma')-.05?1:1.22,ag:max(env('dondurma')*1.1,t>e('dondurma')?.35:0),sm_:1,py:-.75,yak:.5});
  o.ins.el.visible=t>E.kap-.28;const hz=lerp(4.5,1.0,k)+q*3,hy=lerp(3.9,3.25,k)+q*1.1;o.ins.el.position.set(-.03,hy,hz);if(q>0)o.kutu.position.set(-.03,2.4+q*1.1,.35+q*3);o.yum.y.set({wide:1.2,px:.8,py:.2,sm:-.4,br:1});o.lim.y.set({wide:1.1,px:-.8,py:.2,sm:-.4,br:1});return}
 if(t<s('kaniyor')-.3){shot='C';const op=cl((t-E.kapak)/.28),so=t>s('sarma'),u=t-E.kapak+.5,hu=cl((t-e('sarma')-.05)/.3);gor('C');normal();ust('03:15');isik(1);L.ic.intensity=40;L.dol.intensity=30;L.yuz.intensity=9;
  for(const c of[o.yum,o.lim,o.sut,o.tur,o.pey,o.kum,...o.dom])c.position.y=-9;
  yer(o.kutu,0,3.1,2.4,PI,1.25);if(!op)o.kutu.position.x+=.012*sin(t*55);const kp=o.kutu.kapak;kp.position.set(op*1.5,.84+op*.9*sin(op*2.3),-op*.3);kp.rotation.z=-op*1.5;kp.visible=true;o.kutu.ic.visible=op>0;const ar=back((t-E.kapak-.12)/.35);o.kutu.sar.visible=ar>0;o.kutu.sar.position.y=-.35+.47*ar;
  const sr=max(0,env('sarma'));o.kutu.y.set({o:sr*1.1,lid:max(.32,blink(2)),sm:-.15,br:-.1,px:so?0:.5*sin(t*4),py:.15});
  const um=op<1?1:0;o.ins.position.set(0,5.75-.12*hu,4.9);o.ins.rotation.set(0,PI,0);o.ins.h.rotation.set(.3+.1*hu,0,.1*hu);o.ins.y.set({o:um?.45:.12*(1-hu),lid:um?0:lerp(0,.5,hu),wide:um?1.22:lerp(1.15,1,hu),py:-.85,sm:um?1:-1,br:um?1:lerp(1,-.3,hu),bt:um?-.1:-.4});
  o.ins.eller.forEach((h,i)=>{const q=i?-1:1;h.position.set(q*.88,3.55,2.25);h.rotation.y=0});
  cek([0,6.2-.15*u,-3.6+.35*min(u,1.6)],[0,4.15,2.6],47);return}
 if(t<s('bidaha')-.12){shot='A';const u=t-s('kaniyor');A([.05,3.3,5.5-.35*u],[-.03,3.0,.4],45);const gu=t>e('kaniyor')-.1?1:0;o.yum.rotation.y=-.45;o.lim.rotation.y=.45;o.yum.y.set({o:gu?.5+.3*sin(t*35):env('kaniyor')*1.15,lid:gu?.8:.25,px:-.8,br:.5});o.lim.y.set({o:gu?.5+.3*cos(t*35):0,lid:gu?.8:.2,px:.8,br:.5,sm:1.2});for(const c of[o.yum,o.lim])c.position.y+=gu*.035*abs(sin(t*35));o.yum.l(-.18,.12);o.yum.r(.12,.25+.05*sin(t*20));return}
 shot='B';const a=cl((t-E.ac4)/(DUR-E.ac4-.03));B({ac:a<=0?0:lerp(.1,1,a),clk:'03:00',uyku:.45,yak:0,px:0,py:-.45});
}
// --- yazılar
const RENK={M3:'#ffffff',F3:'#ffd9b8',M5:'#ffe34d',M1:'#8fd3ff',M4:'#b6e07a'};
function yaz(s,x,y,z,f='#fff',lw=.24,k='#150f2b'){g.font=`${z}px B`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*lw;g.strokeStyle=k;g.strokeText(s,x,y);g.fillStyle=f;g.fillText(s,x,y)}
function kutuYazi(s,y,z,bg,fg,k=1){g.save();g.translate(540,y);g.scale(k,k);g.rotate(-.025);g.font=`${z}px B`;const w=g.measureText(s).width+z*.8;g.fillStyle='#150f2b';g.beginPath();g.roundRect(-w/2-8,-z*.66-8,w+16,z*1.32+22,34);g.fill();g.fillStyle=bg;g.beginPath();g.roundRect(-w/2,-z*.66,w,z*1.32,28);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,z*.08);g.restore()}
function baslik(k=1){kutuYazi('Dolabı kapatınca',300,104,'#ffe34d','#150f2b',k);kutuYazi('içeride ne oluyor?',452,104,'#ff5fa2','#fff',k)}
function altyazi(t){for(const id in T){const q=T[id];if(id=='kanca')continue;if(t<q.s-.02||t>q.e+.22)continue;
  const P=[];let c=[];q.w.forEach((w,i)=>{c.push(w);if(c.length==3||/[.!?,]$/.test(w[0])&&c.length>1||i==q.w.length-1){P.push(c);c=[]}});let p=P[0];for(const a of P)if(t>=a[0][1]-.03)p=a;
  const y=shot=='B'?330:shot=='C'?1500:shot=='P'?1480:1440,z=112;g.save();const k=.86+.14*back((t-p[0][1]+.03)/.14);g.translate(540,y);g.scale(k,k);g.font=`${z}px B`;const bo=26,ws=p.map(w=>g.measureText(w[0]).width),tw=ws.reduce((a,b)=>a+b)+bo*(p.length-1),f=min(1,840/tw);g.scale(f,f);let x=-tw/2;
  p.forEach((w,i)=>{const ak=t>=w[1]-.03&&t<w[2]+.04;yaz(w[0],x+ws[i]/2,0,z,ak&&p.length>1?'#ff7ab5':RENK[q.v]);x+=ws[i]+bo});g.restore()}}
function rozet(t){const R=[[E.ac2-T.ikinci.e+T.ikinci.s-.1,E.ac2+.38,'03:10 · 2. ziyaret'],[T.ucuncu.s-.1,E.ac3+.28,'03:15 · 3. ziyaret']];for(const[a,b,s]of R)if(t>a&&t<b)kutuYazi(s,300,84,'#150f2b','#ff8a7a',back((t-a)/.2))}
window.basla=async tl=>{T=tl.T;E=tl.E;DUR=tl.dur;await Promise.all([document.fonts.load('100px B','abc'),document.fonts.load('100px B','ğşıİ')]);g=document.getElementById('c').getContext('2d');
 R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;kur()};
window.ciz=(t,kapak)=>{cur=t;dunya(t);R.render(sc,cam);g.drawImage(R.domElement,0,0);
 const v=g.createRadialGradient(540,900,700,540,960,1250);v.addColorStop(0,'rgba(8,6,25,0)');v.addColorStop(1,'rgba(8,6,25,.5)');g.fillStyle=v;g.fillRect(0,0,1080,1920);
 if(kapak){g.save();g.translate(0,45);baslik();g.restore();return}
 if(t<E.kapa1-.05)baslik();rozet(t);altyazi(t)};
