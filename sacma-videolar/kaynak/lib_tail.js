// --- altyazı
const COL={dalgic:'#ffd60a',balik:'#ffb703',kurye:'#90e0ef',not:'#ff8fab',deve:'#ffb703',uzman:'#90e0ef',kedi:'#ff9f5a',horoz:'#ff8f8f',dunya:'#80ed99',dunya2:'#80ed99',anne:'#ff9ecb',anne2:'#ff9ecb',cocuk:'#90e0ef',teyze:'#ff9ecb',teyze2:'#ff9ecb',uzayli:'#9ef01a'};let CH;
function chunks(){CH=[];for(const id in T){let c=[];T[id].w.forEach((w,i,a)=>{c.push(w);const L=c.map(q=>q[0]).join(' ').length,nx=a[i+1];if(!nx||/[.?!]$/.test(w[0])||c.length==3||L+nx[0].length>19){CH.push({id,w:c});c=[]}})}CH.forEach((c,i)=>{c.s=c.w[0][1];const n=CH[i+1],e=c.w[c.w.length-1][2];c.e=n?Math.min(n.w[0][1],e+.45):e+.6})}
function caption(){const c=CH.find(c=>t>=c.s-.02&&t<c.e-.02);if(!c)return;const up=s=>s.toLocaleUpperCase('tr').replace(/[.,]$/,'');let z=100;g.font=`${z}px Lil`;const sp=40;let ws=c.w.map(w=>g.measureText(up(w[0])).width),tw=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);const k=Math.min(1,830/tw)*(.9+.1*back(cl((t-c.s+.03)/.15)));
 at(W/2,1455,k,0,()=>{let x=-tw/2;c.w.forEach((w,i)=>{const on=t>=w[1]&&(i==c.w.length-1||t<c.w[i+1][1]);at(x+ws[i]/2,0,on?1.07:1,0,()=>txt(up(w[0]),0,0,z,on?(COL[c.id]||'#ffd60a'):'#fff',K,.24));x+=ws[i]+sp})})}
function render(f){fr=f;t=f/30;boil=Math.floor(t*7);g.setTransform(1,0,0,1,0,0);const b=TL.sc;let i=0;while(i<SC.length-1&&t>=b[i+1])i++;
 const u=t-b[i],q=i?ease(cl(u/.2)):1;g.save();
 if(q<1){g.save();g.translate(-W*q,0);const tt=t;SC[i-1](tt-b[i-1],b[i-1]);g.restore();g.translate(W*(1-q),0);g.beginPath();g.rect(0,0,W,H);g.clip()}
 const z=1+.018*cl(u/5);g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);SC[i](u,b[i]);g.restore();caption()}
async function init(tl){TL=tl;T=tl.T;E=tl.E;chunks();await document.fonts.load('50px Lil','Aa');await document.fonts.load('50px Lil','ğşİı');g=document.getElementById('c').getContext('2d')}
