// node uret.js W s 1.2 3.4 ...  -> W/s1.2.jpg kareleri | node uret.js W p i n -> W/p{i}.mp4 | W k saniye -> kapak
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const b64=f=>fs.readFileSync(path.join(__dirname,'node_modules/@fontsource/baloo-2/files',f)).toString('base64');
(async()=>{const [W,mode,...a]=process.argv.slice(2);
const js=require('esbuild').buildSync({entryPoints:[__dirname+'/sahne.js'],bundle:true,write:false,minify:true,format:'iife'}).outputFiles[0].text.replace(/<\/script/g,'<\\/script');
const html=`${W}/paket${process.pid}.html`;fs.writeFileSync(html,`<meta charset=utf8><style>@font-face{font-family:B;src:url(data:font/woff2;base64,${b64('baloo-2-latin-800-normal.woff2')})}@font-face{font-family:B;src:url(data:font/woff2;base64,${b64('baloo-2-latin-ext-800-normal.woff2')});unicode-range:U+0100-0130,U+0132-02BA,U+1E00-1E9F}</style><body><canvas id=c width=1080 height=1920></canvas><script>${js}</script>`);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage();
p.on('pageerror',e=>{console.error(e.message);process.exit(1)});p.on('console',m=>m.type()=='error'&&console.error(m.text()));
await p.goto('file://'+path.resolve(html));const tl=JSON.parse(fs.readFileSync(W+'/tl.json'));await p.evaluate(tl=>basla(tl),tl);
const fm=(t,k)=>p.evaluate(([t,k])=>{ciz(t,k);return document.getElementById('c').toDataURL('image/jpeg',.95).split(',')[1]},[t,k]).then(x=>Buffer.from(x,'base64'));
if(mode=='s')for(const s of a)fs.writeFileSync(`${W}/s${s}.jpg`,await fm(+s));
else if(mode=='k')fs.writeFileSync(`${W}/kapak.jpg`,await fm(+a[0],1));
else{const k=+a[0],n=+a[1],N=Math.floor(tl.dur*30),f0=Math.floor(N*k/n),f1=Math.floor(N*(k+1)/n);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-threads','1','-preset','fast','-crf','16','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`${W}/p${k}.mp4`],{stdio:['pipe',1,2]});
for(let f=f0;f<f1;f++)if(!ff.stdin.write(await fm(f/30)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close();fs.unlinkSync(html)})()
