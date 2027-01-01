const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
const EP=process.argv[2];(async()=>{const [mode,...a]=process.argv.slice(3);const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
await p.goto('file://'+__dirname+'/'+EP+'/scene.html');const tl=JSON.parse(fs.readFileSync(__dirname+'/'+EP+'/tl.json'));await p.evaluate(tl=>init(tl),tl);
const fm=f=>p.evaluate(f=>{render(f);return document.getElementById('c').toDataURL('image/jpeg',.94).split(',')[1]},f).then(x=>Buffer.from(x,'base64'));
if(mode=='s'){for(const s of a)fs.writeFileSync(`${EP}/s${s}.jpg`,await fm(Math.round(s*30)))}
else{const k=+a[0],n=+a[1],N=Math.floor(tl.dur*30),f0=Math.floor(N*k/n),f1=Math.floor(N*(k+1)/n);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-threads','1','-preset','fast','-crf','17','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`${EP}/p${k}.mp4`],{stdio:['pipe',1,2]});
for(let f=f0;f<f1;f++)if(!ff.stdin.write(await fm(f)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close()})()
