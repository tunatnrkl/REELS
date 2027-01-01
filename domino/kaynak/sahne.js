import * as T from 'three';
import { RoundedBoxGeometry } from 'a/geometries/RoundedBoxGeometry.js';
const { K, LAST, Q, H0, TH, FALL, FPS } = Z, W = 1080, H = 1920, LQ = Math.log(Q);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x-a)/(b-a)); return x*x*(3-2*x); };
let sd = 5; const rnd = () => { sd = (sd*1664525+1013904223)>>>0; return sd/4294967296; };
const C = h => new T.Color(h), $ = i => document.getElementById(i);
const ren = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); ren.setSize(W, H); $('c').append(ren.domElement);
ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.15;
const sc = new T.Scene(), cam = new T.PerspectiveCamera(38, W/H, .02, 400);
sc.fog = new T.Fog(0, 7, 30);
const sun = new T.DirectionalLight(0xfff2dd, 3); sun.position.set(-4, 8, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -7, right: 9, top: 9, bottom: -5, near: .1, far: 30 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.target.position.set(2,0,0);
const hemi = new T.HemisphereLight(0xffffff, 0x666666, 1.5); sc.add(sun, sun.target, hemi);

// ---- ortam renkleri (domino sırasına göre)
const PAL = [[0,'#ff8a2b','#ffd08a','#b5682c'],[9,'#ff8a2b','#ffd08a','#b5682c'],[13,'#3d9cf5','#c9ecff','#5cab3c'],[27,'#2f8cf0','#c4e8ff','#5cab3c'],[35,'#1f62c8','#a5d2f5','#7c8d5c'],
 [43,'#0a2668','#5f9fe6','#2f5f7c'],[49,'#030616','#1d3f8a','#101c40'],[60,'#02030c','#10163f','#0a0e22'],[82,'#090314','#34114a','#120820'],[108,'#0a0320','#4a1560','#140828'],[126,'#030310','#1a1450','#080716'],[140,'#030310','#1a1450','#080716']]
 .map(([k,...c]) => [k, ...c.map(C)]);
const pal = (k, i) => { for (let j = 1; j < PAL.length; j++) if (k <= PAL[j][0]) return PAL[j-1][i].clone().lerp(PAL[j][i], clamp((k-PAL[j-1][0])/(PAL[j][0]-PAL[j-1][0]))); return PAL.at(-1)[i].clone(); };
const NO = `float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}`;
const bgU = { a: { value: C(0) }, b: { value: C(0) }, neb: { value: 0 }, z: { value: 0 }, hz: { value: .5 } };
const bg = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false, toneMapped: false,
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
  fragmentShader: `varying vec2 v;uniform vec3 a,b;uniform float neb,z,hz;${NO}
  void main(){vec3 c=mix(b,a,smoothstep(hz,1.05,v.y));vec2 p=(v-.5)*vec2(1.,1.78);float q=fb(p*3.+z*.05),r=fb(p*4.+q*2.-z*.03);
  c+=neb*(vec3(.55,.12,.5)*pow(q,2.5)*1.3+vec3(.08,.25,.6)*pow(r,2.5)*1.3);gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }` }));
bg.frustumCulled = false; bg.renderOrder = -10; sc.add(bg);

// ---- zemin: sonsuz zoom (log ölçekli doku)
const gm = new T.MeshStandardMaterial({ roughness: .9, transparent: true, fog: false }); const gU = { k: { value: 0 }, sp: { value: 0 }, wd: { value: 0 } };
gm.onBeforeCompile = s => { Object.assign(s.uniforms, gU);
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 wp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwp=(modelMatrix*vec4(position,1.)).xz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 wp;uniform float k,sp,wd;${NO}
  float gr(vec2 p){vec2 w=fwidth(p)*1.5+.012;vec2 g=abs(fract(p-.5)-.5);vec2 l=1.-smoothstep(vec2(0.),w,g);return max(l.x,l.y)*(1.-smoothstep(.15,.6,max(fwidth(p).x,fwidth(p).y)));}`)
  .replace('#include <color_fragment>', `#include <color_fragment>
  {float e=k*${LQ}/log(4.),f=fract(e);float tx=0.,gd=0.;for(int i=-1;i<2;i++){float w=1.-abs(float(i)+(.5-f)*1.)/1.5;w=max(w,0.);vec2 p=wp*pow(4.,f-float(i));
   tx+=w*mix(fb(p*1.7+float(0)),fb(p*vec2(.7,7.)),wd);gd+=w*gr(p*.5);}
  tx/=1.5;diffuseColor.rgb*=mix(.55+tx*1.25,1.,sp*.6);diffuseColor.rgb+=sp*gd*vec3(.16,.22,.6);diffuseColor.a*=(1.-sp*.35)*(1.-smoothstep(9.,26.,length(wp)));}`); };
const ground = new T.Mesh(new T.PlaneGeometry(240, 240), gm); ground.rotation.x = -Math.PI/2; ground.receiveShadow = true; ground.renderOrder = -5; sc.add(ground);

// ---- yıldızlar: uzaklaştıkça içeri akar
const SN = 2600, sp = new Float32Array(SN*3), sdir = [], scol = new Float32Array(SN*3);
for (let i = 0; i < SN; i++) { const a = rnd()*6.283, y = rnd()*1.5-.12, r = Math.sqrt(Math.max(0,1-Math.min(1,y*y))); sdir.push([Math.cos(a)*r, y, Math.sin(a)*r, rnd()]); const c = new T.Color().setHSL(rnd()<.5?.6:.09, .7, .7+.3*rnd()); scol.set([c.r,c.g,c.b], i*3); }
const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'#fff'); g.addColorStop(.25,'#ffffffcc'); g.addColorStop(1,'#fff0'); x.fillStyle = g; x.fillRect(0,0,64,64); return new T.CanvasTexture(c); })();
const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); sg.setAttribute('color', new T.BufferAttribute(scol, 3));
const stars = new T.Points(sg, new T.PointsMaterial({ size: 7, sizeAttenuation: false, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); stars.frustumCulled = false; sc.add(stars);

// ---- dominolar
const TK = .2, WD = .52, X = 1.6, COL = ['#e8322f','#ff7a1a','#ffc21c','#35b548','#1aa6c9','#3567e8','#8a3fe0','#ee3f95'];
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const P = [[],[[1,1]],[[0,0],[2,2]],[[0,0],[1,1],[2,2]],[[0,0],[2,0],[0,2],[2,2]],[[0,0],[2,0],[1,1],[0,2],[2,2]],[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]];
const faces = [...Array(12)].map((_, i) => cv(266, 512, x => { x.fillStyle = '#fff8ea'; [1+i%6, 1+(i*5+2)%6].forEach((n, s) => P[n].forEach(([a, b]) => { x.beginPath(); x.arc(133+(a-1)*72, 128+s*256+(b-1)*72, 25, 0, 7); x.fill(); })); x.fillRect(34, 251, 198, 10); }));
const box = new RoundedBoxGeometry(TK, 1, WD, 4, .035), fp = new T.PlaneGeometry(WD, 1);
const pool = [...Array(28)].map(() => { const g = new T.Group(), m = new T.Mesh(box, new T.MeshPhysicalMaterial({ roughness: .32, clearcoat: .6, clearcoatRoughness: .25 })); m.castShadow = m.receiveShadow = true; m.position.set(-TK/2, .5, 0); g.add(m);
  const fm = new T.MeshStandardMaterial({ transparent: true, roughness: .5, depthWrite: false, alphaTest: .04, polygonOffset: true, polygonOffsetFactor: -2 }); g.f = fm; g.m = m.material;
  for (const s of [-1, 1]) { const p = new T.Mesh(fp, fm); p.rotation.y = s*Math.PI/2; p.position.set(s > 0 ? .002 : -TK-.002, .5, 0); p.receiveShadow = true; g.add(p); } sc.add(g); return g; });
// temas: küçük dominonun üst köşesi, büyüğün arka yüzüne dayanır (iç içe geçmez)
const gap = (th, ph) => { const px = X*Q - TK*Q*Math.cos(ph), py = TK*Q*Math.sin(ph), cx = X + Math.sin(th), cy = Math.cos(th); return (px-cx)*Math.cos(ph) - (py-cy)*Math.sin(ph); };
const lean = ph => { let a = 0, b = 1.55; if (gap(b, ph) > 0) return b; for (let i = 0; i < 30; i++) { const m = (a+b)/2; gap(m, ph) > 0 ? a = m : b = m; } return a; };
const HIT = lean(0);

// ---- karşılaştırma nesneleri, hepsi 1 birim boyunda
const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .75, ...o });
const add = (g, geo, m, x = 0, y = 0, z = 0, s = [1,1,1], r = [0,0,0]) => { const a = new T.Mesh(geo, m); a.position.set(x,y,z); a.scale.set(...s); a.rotation.set(...r); a.castShadow = a.receiveShadow = true; g.add(a); return a; };
const SP = new T.SphereGeometry(1, 48, 32), CY = (a, b, h, n = 20) => new T.CylinderGeometry(a, b, h, n);
const rod = (g, m, a, b, r) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), o = add(g, CY(r, r, A.distanceTo(B), 8), m); o.position.copy(A).add(B).multiplyScalar(.5); o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0), B.clone().sub(A).normalize()); };
const ball = (map, o = {}) => () => { const g = new T.Group(); g.spin = add(g, SP, M('#fff', { map, ...o }), 0, .5, 0, [.5,.5,.5]); if (o.emissiveIntensity) { g.spin.castShadow = false; const s = new T.Sprite(new T.SpriteMaterial({ map: dot, color: o.glow, transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending, fog: false })); s.position.y = .5; s.scale.setScalar(2.1); g.add(s); } return g; };
const blot = (x, w, h, n, cs, r0, r1, al) => { for (let i = 0; i < n; i++) { const r = r0 + (r1-r0)*rnd()**3, X = rnd()*w, Y = rnd()*h; x.globalAlpha = al; x.fillStyle = cs[i%cs.length]; for (const d of [-w,0,w]) { x.beginPath(); x.arc(X+d, Y, r, 0, 7); x.fill(); } } x.globalAlpha = 1; };
const moonT = cv(1024, 512, (x,w,h) => { x.fillStyle = '#b9b7b2'; x.fillRect(0,0,w,h); blot(x,w,h,26,['#8d8b88','#979590'],30,90,.35); for (let i = 0; i < 260; i++) { const r = 2+20*rnd()**3, X = rnd()*w, Y = 40+rnd()*(h-80); x.fillStyle = '#7c7a78'; x.globalAlpha=.55; x.beginPath(); x.arc(X,Y,r,0,7); x.fill(); x.strokeStyle = '#e8e6e0'; x.lineWidth = 1+r*.12; x.beginPath(); x.arc(X+1,Y+1,r,0,4); x.stroke(); } });
const jupT = cv(1024, 512, (x,w,h) => { const b = ['#a9764f','#e8d3b0','#c98e5c','#f1e2c8','#b5794c','#ead2a8','#d9a877','#f3e6cf','#a86f48','#dcb88c','#9d7355']; for (let y = 0; y < h; y++) { const q = y/h*b.length + .18*Math.sin(y*.23) + .1*Math.sin(y*.61), i = Math.floor(clamp(q,0,b.length-1.01)); x.fillStyle = '#'+C(b[i]).lerp(C(b[i+1]), ss(.35,.65,q-i)).getHexString(); x.fillRect(0,y,w,1); } blot(x,w,h,500,['#fff4dd','#8a5a3a'],2,9,.16); for (const o of [0,512]) { x.fillStyle = '#c2512e'; x.beginPath(); x.ellipse(200+o,330,58,30,0,0,7); x.fill(); x.strokeStyle='#f6e2c4'; x.lineWidth=7; x.stroke(); } });
const starT = (a, cs) => cv(1024, 512, (x,w,h) => { x.fillStyle = a; x.fillRect(0,0,w,h); blot(x,w,h,2600,cs,4,34,.2); });
const sunT = starT('#ff9d1c', ['#ffe066','#ff7a10','#fff2a8','#f25c05']), betT = starT('#d8300f', ['#ff7a2a','#8f1206','#ff4a1c','#ffb057']);
const earthT = new T.TextureLoader().load('dunya.jpg'); earthT.colorSpace = T.SRGBColorSpace;
const glowP = (m, n, f, size) => { const p = new Float32Array(n*3), c = new Float32Array(n*3); for (let i = 0; i < n; i++) { const [a, b] = f(i); p.set(a, i*3); c.set([b.r,b.g,b.b], i*3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p,3)); g.setAttribute('color', new T.BufferAttribute(c,3)); return new T.Points(g, new T.PointsMaterial({ size, map: m, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false, toneMapped: false })); };
const fitP = (g, s) => g.traverse(o => { if (o.isPoints) o.material.size = (o.b0 ??= o.material.size)*s; });
const gauss = () => (rnd()+rnd()+rnd()+rnd()-2);
const OBJ = [
 [-.6, 'KARINCA', () => { const g = new T.Group(), m = M('#2a1512', { roughness: .35 }); add(g,SP,m,-.5,.42,0,[.34,.25,.25]); add(g,SP,m,0,.4,0,[.2,.15,.15]); add(g,SP,m,.36,.46,0,[.21,.19,.19]); for (const s of [-1,1]) { for (const q of [-.16,0,.16]) { rod(g,m,[q,.4,s*.1],[q*2.2,.55,s*.42],.022); rod(g,m,[q*2.2,.55,s*.42],[q*3.2,0,s*.66],.018); } rod(g,m,[.48,.55,s*.07],[.72,.82,s*.2],.016); rod(g,m,[.72,.82,s*.2],[.92,.7,s*.26],.016); } return g; }],
 [10.1, 'KEDİ', () => { const g = new T.Group(), m = M('#f09a3e'), w = M('#fff1dc'), k = M('#1c1410',{roughness:.2}); add(g,SP,m,0,.3,0,[.25,.32,.22]); add(g,SP,w,-.12,.28,.08,[.16,.22,.16]); add(g,SP,m,-.1,.72,.02,[.21,.19,.2]); for (const s of [-1,1]) { add(g,new T.ConeGeometry(.08,.17,4),m,-.1+s*.09,.92,.02+s*.06); add(g,SP,k,-.1+s*.085-.08,.75,.17+s*.03,[.03,.042,.025]); rod(g,w,[-.12+s*.1,.3,.14],[-.16+s*.1,.03,.2],.05); } add(g,SP,M('#e86a6a'),-.18,.68,.2,[.022,.017,.02]); rod(g,m,[.2,.1,-.05],[.42,.16,.02],.045); rod(g,m,[.42,.16,.02],[.48,.42,.02],.042); return g; }],
 [14.4, 'İNSAN', () => { const g = new T.Group(), sk = M('#e0a27a'), sh = M('#ff5a36'), pn = M('#27406b'); for (const s of [-1,1]) { rod(g,pn,[s*.065,.48,0],[s*.08,.05,0],.055); add(g,SP,M('#fff'),s*.08,.03,.03,[.05,.03,.085]); rod(g,sh,[s*.14,.78,0],[s*.2,.6,.03],.042); rod(g,sk,[s*.2,.6,.03],[s*.19,.45,.08],.032); } add(g,new T.CapsuleGeometry(.115,.2,8,16),sh,0,.66,0,[1,1,.75]); add(g,SP,sk,0,.91,0,[.082,.095,.085]); add(g,SP,M('#3a2418'),0,.94,-.015,[.09,.085,.09]); return g; }],
 [17.3, 'ZÜRAFA', () => { const g = new T.Group(), m = M('#f0b64a'), b = M('#9a5a22'); add(g,SP,m,.08,.47,0,[.2,.115,.1]); rod(g,m,[-.06,.5,0],[-.2,.9,0],.045); add(g,SP,m,-.25,.92,0,[.09,.045,.045]); for (const s of [-1,1]) { rod(g,m,[-.04,.45,s*.05],[-.05,0,s*.055],.024); rod(g,m,[.2,.45,s*.05],[.21,0,s*.055],.024); rod(g,b,[-.2,.93,s*.02],[-.19,1.0,s*.03],.01); } for (let i = 0; i < 26; i++) { const a = rnd()*6.28, u = rnd()*1.7-.85, r = Math.sqrt(1-u*u); add(g,SP,b,.08+.2*u,.47+.113*r*Math.sin(a),.098*r*Math.cos(a),[.026,.022,.014]); } for (let i = 0; i < 12; i++) { const u = i/12; add(g,SP,b,-.06-.14*u,.53+.36*u,.042*(i%2?1:.6),[.02,.018,.012]); } return g; }],
 [23.3, 'GALATA KULESİ', () => { const g = new T.Group(), m = M('#d3b78f'), d = M('#3a2a20'), r = M('#4d6a86',{roughness:.5}); add(g,CY(.135,.15,.62,32),m,0,.31); add(g,CY(.16,.16,.025,32),d,0,.63); add(g,CY(.125,.125,.1,32),m,0,.69); add(g,CY(.15,.15,.02,32),m,0,.745); add(g,CY(.1,.1,.06,32),m,0,.78); add(g,new T.ConeGeometry(.15,.17,32),r,0,.89); add(g,CY(.005,.005,.05),M('#ffcb2e'),0,.985); for (let i = 0; i < 14; i++) { const a = i/14*6.283; add(g,new T.BoxGeometry(.022,.055,.02),d,Math.sin(a)*.125,.69,Math.cos(a)*.125,[1,1,1],[0,a,0]); if (i%2) for (const y of [.18,.36,.52]) add(g,new T.BoxGeometry(.016,.045,.02),d,Math.sin(a)*(.148-y*.02),y,Math.cos(a)*(.148-y*.02),[1,1,1],[0,a,0]); } return g; }],
 [27.4, 'EYFEL KULESİ', () => { const g = new T.Group(), m = M('#8a5f3c',{roughness:.5}), w = y => .2*Math.exp(-y*3.4)+.006; let N = 15; for (let i = 0; i < N; i++) { const y = (i/N)**1.15*.93, z = ((i+1)/N)**1.15*.93, a = w(y), b = w(z), q = .012*(1-.6*y); const c = [[-1,-1],[1,-1],[1,1],[-1,1]]; c.forEach(([p,s], j) => { const [u,v] = c[(j+1)%4]; rod(g,m,[p*a,y,s*a],[p*b,z,s*b],q); if (i > 1) { rod(g,m,[p*a,y,s*a],[u*b,z,v*b],q*.5); rod(g,m,[u*a,y,v*a],[p*b,z,s*b],q*.5); } }); } for (const [y,e] of [[.17,1.15],[.36,1.2],[.84,1.9]]) add(g,new T.BoxGeometry(2*w(y)*e,.022,2*w(y)*e),m,0,y); for (const r of [0,Math.PI/2]) for (const s of [-1,1]) add(g,new T.TorusGeometry(.125,.009,6,24,Math.PI),m,r?s*.19:0,.03,r?0:s*.19,[1,1,1],[0,r,0]); rod(g,m,[0,.92,0],[0,1,0],.005); return g; }],
 [35.5, 'EVEREST', () => { const g = new T.Group(), q = new T.PlaneGeometry(2.8,2.8,110,110); q.rotateX(-Math.PI/2); const p = q.attributes.position, c = []; const rg = (x,z) => { let s = 0, a = .5, f = 2.1; for (let i = 0; i < 6; i++) { s += a*(1-Math.abs(Math.sin(x*f+i*1.7+1.3*Math.sin(z*f*.7+i))*Math.cos(z*f*.9-i*2.1+Math.sin(x*f*.6)))); a *= .5; f *= 1.95; } return s; }; const r0 = rg(0,0); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x,z), y = Math.max(-.03, Math.max(0,1-r/1.3)**1.25*(1+(rg(x,z)-r0)*1.1*Math.min(1,r*3))); p.setY(i,y); const k = C('#5d5a5c').lerp(C('#ffffff'), ss(.34,.5,y+.16*(rg(x*2,z*2)-.6))); c.push(k.r,k.g,k.b); } q.setAttribute('color', new T.Float32BufferAttribute(c,3)); q.computeVertexNormals(); add(g,q,M('#fff',{vertexColors:true,flatShading:true})); return g; }, 1.25],
 [50.2, 'AY', ball(moonT)], [53.4, 'DÜNYA', ball(earthT, { roughness: .6, emissiveMap: earthT, emissive: '#fff', emissiveIntensity: .9 })], [59.3, 'JÜPİTER', ball(jupT)],
 [65, 'GÜNEŞ', ball(sunT, { emissiveMap: sunT, emissive: '#fff', emissiveIntensity: .75, color: '#553311', glow: '#ff9a2a' })],
 [81.4, 'BETELGEUSE', ball(betT, { emissiveMap: betT, emissive: '#fff', emissiveIntensity: .9, color: '#552211', glow: '#ff3a12' })],
 [86.7, 'GÜNEŞ SİSTEMİ', () => { const g = new T.Group(), i = new T.Group(); g.add(i); i.position.y = .5; i.rotation.set(1.05,0,.25); const s = new T.Sprite(new T.SpriteMaterial({map:dot,color:'#ffd060',blending:T.AdditiveBlending,depthWrite:false,fog:false})); s.scale.setScalar(.28); i.add(s); [[.08,'#b9a08a',.011],[.12,'#f0c070',.016],[.165,'#4aa0ff',.018],[.21,'#ff6a3a',.014],[.3,'#e0b080',.042],[.39,'#f0d890',.036],[.5,'#8fe0f0',.027],[.6,'#4a70ff',.027]].forEach(([r,c,z],k) => { i.add(new T.Mesh(new T.RingGeometry(r-.0022,r+.0022,90), new T.MeshBasicMaterial({color:'#9db4ff',side:2,transparent:true,opacity:.75,fog:false}))); const a = k*2.4+.5; add(i,SP,new T.MeshBasicMaterial({color:c,fog:false}),r*Math.cos(a),r*Math.sin(a),0,[z,z,z]); if (k===5) i.add(Object.assign(new T.Mesh(new T.RingGeometry(.048,.066,40), new T.MeshBasicMaterial({color:'#e8d8a8',side:2,fog:false})),{}).translateX(r*Math.cos(a)).translateY(r*Math.sin(a))); }); g.orb = i; return g; }, 1.1],
 [111.7, 'ORİON BULUTSUSU', () => { const g = new T.Group(); const cs = ['#ff4f9a','#b04aff','#4a8cff','#ff8a5a'].map(C); g.add(glowP(dot,420,i => { const a = rnd()*6.28, r = Math.abs(gauss())*.5, k = cs[Math.floor(clamp(r*6+rnd()*1.3,0,3))].clone().multiplyScalar(.13); return [[r*Math.cos(a)*1.25+.12*Math.sin(r*9), .55+r*Math.sin(a)*.95, gauss()*.16], k]; }, .42)); g.add(glowP(dot,160,i => [[gauss()*.6,.55+gauss()*.48,gauss()*.2], C('#fff')], .035)); return g; }, 1.1],
].map(([k, n, f, z = 1]) => { const g = f(); sc.add(g); return { k, n, g, z }; });

// ---- Samanyolu: dik duran disk, sonra yere yatıp doğal haline gelir
const gal = new T.Group(), disc = new T.Group(); gal.add(disc); sc.add(gal); disc.position.y = .5; disc.rotation.y = Math.PI/2;
{ const arm = (r, j) => j*Math.PI + Math.log(r/.045)*2.15, cs = [C('#ffe2a8'), C('#ffb9d8'), C('#8fb4ff'), C('#6f8cff')];
  const f = (al, sp) => i => { const core = rnd() < .24; let r, a; if (core) { r = Math.abs(gauss())*.11; a = rnd()*6.283; return [[r*Math.cos(a)*1.5, r*Math.sin(a), gauss()*.035], C('#ffdf9c').multiplyScalar(al)]; }
    r = .06 + .44*rnd()**.75; a = arm(r, i%2) + gauss()*sp + (rnd()<.3 ? 1.57 : 0); const c = cs[Math.min(3, Math.floor(r*7+rnd()))].clone().multiplyScalar(al*(1.15-r*1.3)); return [[r*Math.cos(a), r*Math.sin(a), gauss()*.012], c]; };
  disc.add(glowP(dot, 15000, f(.95, .5), .015), glowP(dot, 1500, f(.11, .38), .11)); const s = new T.Mesh(new T.PlaneGeometry(.42,.42), new T.MeshBasicMaterial({map:dot,color:'#ffe0a0',transparent:true,opacity:.9,toneMapped:false,side:2,blending:T.AdditiveBlending,depthWrite:false,fog:false})); disc.add(s); }
const ring = new T.Mesh(new T.RingGeometry(.93, 1, 128), new T.MeshBasicMaterial({ color: '#9db8ff', transparent: true, side: 2, blending: T.AdditiveBlending, depthWrite: false, fog: false })); ring.rotation.x = -Math.PI/2; sc.add(ring);

const LY = 9.4607e15, nf = (x, d) => x.toLocaleString('tr-TR', { maximumFractionDigits: d, minimumFractionDigits: 0 }), r2 = x => { const p = 10**(Math.floor(Math.log10(x))-1); return Math.round(x/p)*p; };
const size = m => m < .01 ? nf(m*1e3,1)+' mm' : m < 1 ? nf(m*100,m<.1?1:0)+' cm' : m < 1e3 ? nf(m,m<10?1:0)+' m' : m < 1e9 ? nf(m<1e4?m/1e3:r2(m/1e3),1)+' km' : m < 1e12 ? nf(r2(m/1e9),1)+' milyon km' : m < .1*LY ? nf(r2(m/1e12),1)+' milyar km' : nf(r2(m/LY),1)+' ışık yılı';

window.draw = i => {
  const t = i/FPS, kf = K(t), F = Math.min(LAST, Math.floor(kf)), p = kf-F, e = Math.max(0, t-TH), fall = clamp(e/FALL);
  const kc = kf + (e ? .25*(1-Math.exp(-1.7*e/.25)) - 1.1*ss(.3,2.6,e) : 0), rise = ss(.5, 2.4, e);
  // dominolar
  const gth = Math.PI/2*fall**2.1, th = {}; th[LAST] = gth; let first = F;
  if (F < LAST) th[F] = HIT*p*(.4+.6*p); 
  for (let k = F-1; k > F-22 && k >= 0; k--) th[k] = lean(th[k+1]);
  let n = 0; const space = ss(44, 54, kc);
  for (let k = Math.max(0, F-20); k <= Math.min(LAST-1, F+6); k++) { const g = pool[n++], s = Q**(k-kc); g.visible = true; g.position.set(X*s,0,0); g.scale.setScalar(s); g.rotation.z = -(th[k]||0); g.m.color.set(COL[k%8]); g.m.emissive.set(COL[k%8]); g.m.emissiveIntensity = .06+.16*space; g.f.map = faces[(k*7)%12]; g.f.emissiveMap = g.f.map; g.f.emissive.set('#fff'); g.f.emissiveIntensity = .12+.2*space; }
  for (; n < pool.length; n++) pool[n].visible = false;
  // nesneler
  let name = '';
  for (const o of OBJ) { const d = o.k-kc, s = Q**d*ss(2.9, 1.5, d); o.g.visible = d > -9 && d < 2.85; if (!o.g.visible) continue; o.g.scale.setScalar(s); fitP(o.g, s); o.g.position.set(X*s*.96, 0, -(.42+.6*o.z)*s); if (o.g.spin) o.g.spin.rotation.y = 3.6+t*.7; if (o.g.orb) o.g.orb.rotation.z = .25+t*.5; if (kf > o.k-1.1 && kf < o.k+2.4) name = o.n; }
  { const s = Q**(LAST-kc)*1.0; gal.visible = kc > LAST-8; gal.scale.setScalar(s); fitP(gal, s); gal.position.set(X*s-.0, 0, 0); gal.rotation.z = -gth; disc.rotation.set(0, Math.PI/2, 0); disc.rotateZ(-t*.35); disc.position.y = .5; if (kf > LAST-1.5) name = 'SAMANYOLU'; }
  const im = e-FALL; ring.visible = im > 0 && im < 1.1; if (ring.visible) { const s = Q**(LAST-kc); ring.position.set(X*s+.5*s, .01, 0); ring.scale.setScalar(.4+im*5); ring.material.opacity = .9*(1-im/1.1); }
  // ortam
  const a = pal(kc,1), b = pal(kc,2); bgU.a.value.copy(a); bgU.b.value.copy(b); bgU.neb.value = ss(66,84,kc)*(.75); bgU.z.value = kc; sc.fog.color.copy(b); sc.fog.near = 7; sc.fog.far = 30;
  gm.color.copy(pal(kc,3)); gU.k.value = kc; gU.sp.value = space*(1-.75*rise); gU.wd.value = 1-ss(9,13,kc); hemi.color.copy(b).lerp(C('#fff'),.6); hemi.intensity = 1.5-.5*space; sun.intensity = 3-.3*space;
  const so = ss(42, 50, kc); stars.visible = so > 0; stars.material.opacity = so; if (so) { const RG = 3; for (let j = 0; j < SN; j++) { const d = sdir[j]; let u = d[3]-kc*LQ*.55/RG; u -= Math.floor(u); const r = 9*Math.exp(u*RG); sp[j*3] = d[0]*r; sp[j*3+1] = d[1]*r; sp[j*3+2] = d[2]*r; const f = Math.min(1,u*6,(1-u)*6), q = sdir[j][4] ??= [scol[j*3],scol[j*3+1],scol[j*3+2]]; scol[j*3]=q[0]*f; scol[j*3+1]=q[1]*f; scol[j*3+2]=q[2]*f; } sg.attributes.position.needsUpdate = sg.attributes.color.needsUpdate = true; }
  // kamera
  const sh = im > 0 ? .07*Math.exp(-im*6) : 0, sw = .12*Math.sin(t*.45);
  const gx = (X+.5)*Q**(LAST-kc); const c0 = new T.Vector3(-1.9+sw, 1.75, 5.9), c1 = new T.Vector3(gx-.5, 4.3, 2.7), l0 = new T.Vector3(1.45, .62, 0), l1 = new T.Vector3(gx, 0, .12);
  cam.position.lerpVectors(c0, c1, rise).add(new T.Vector3(sh*Math.sin(i*2.3), sh*Math.cos(i*3.1), 0)); cam.lookAt(l0.lerp(l1, rise)); 
  const hv = new T.Vector3(50,0,-90).add(cam.position).setY(0).project(cam); bgU.hz.value = clamp((hv.y+1)/2, 0, 1.0);
  ren.render(sc, cam);
  // yazılar
  const done = im > 0; $('t1').innerHTML = done ? '5 MM\'DEN BAŞLADI' : 'HER DOMİNO <b>1,5 KAT</b> BÜYÜK'; $('t2').innerHTML = done ? '<b>SAMANYOLU DEVRİLDİ!</b>' : '<b>SAMANYOLU\'NU</b> DEVİRİR Mİ?';
  $('nm').innerHTML = name && !done ? `<span>${name}</span>` : ''; const num = Math.min(LAST, F+1);
  $('sz').textContent = done ? '132 DOMİNO' : size(F >= LAST ? H0*Q**LAST : H0*Q**F); $('no').textContent = done ? 'KAÇ TANE TAHMİN ETTİN?' : F >= LAST ? 'SIRA GALAKSİDE' : num+'. DOMİNO';
  $('fl').style.opacity = im > 0 ? .75*Math.exp(-im*9) : 0;
  return { t, kf, name };
};
await document.fonts.load('40px Anton'); await new Promise(r => earthT.image?.complete ? r() : setTimeout(r, 1500));
window.ready = true;
