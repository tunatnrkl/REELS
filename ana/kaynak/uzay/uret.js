// node uret.js 1-zipla cikti.mp4       -> tam video
// node uret.js 1-zipla onizleme.png 1,5,9 -> seçili saniyeler
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const [v, out, prev] = process.argv.slice(2), dir = __dirname, kare = path.join(dir, 'kareler-'+v+(prev ? '-o' : ''));
(async () => {
  const mime = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.ttf': 'font/ttf' };
  const srv = http.createServer((q, r) => { const f = path.join(dir, path.normalize(q.url.split('?')[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': mime[path.extname(f)] || 'text/plain' }); r.end(d); }); }).listen(0, '127.0.0.1');
  await new Promise(r => srv.on('listening', r)); const url = `http://127.0.0.1:${srv.address().port}/sahne.html?v=${v}`; let V, fr;
  fs.rmSync(kare, { recursive: true, force: true }); fs.mkdirSync(kare); let c = 0; const t0 = Date.now();
  await Promise.all([...Array(prev ? 1 : 4)].map(async () => {
    const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    p.on('console', m => m.type() === 'error' && console.log(m.text())); p.on('pageerror', e => { console.log('HATA', e.message); process.exit(1); });
    await p.goto(url); await p.waitForFunction('window.ready', null, { timeout: 60000 }); if (!V) { V = await p.evaluate('V'); const N = Math.round(V.sure*30); fr = prev ? prev.split(',').map(s => Math.min(N-1, Math.round((s < 0 ? V.son-s : +s)*30))) : [...Array(N).keys()]; }
    for (;;) { const i = c++; if (i >= fr.length) break; await p.evaluate(f => { draw(f); }, fr[i]); await p.screenshot({ path: path.join(kare, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 96 }); }
    await b.close();
  }));
  srv.close(); console.log(fr.length, 'kare', (Date.now()-t0)/1000, 'sn;', v, 'süre', V.sure.toFixed(2));
  const ff = a => { const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' }); if (r.status) process.exit(1); };
  if (prev) ff(['-i', kare + '/%05d.jpg', '-vf', `scale=300:-1,tile=${Math.min(8, fr.length)}x${Math.ceil(fr.length/8)}`, '-frames:v', '1', out]);
  else { fs.writeFileSync(kare + '/z.json', JSON.stringify(V)); if (spawnSync('python3', [path.join(dir, 'ses.py'), kare + '/z.json', kare + '/ses.wav'], { stdio: 'inherit' }).status) process.exit(1);
    ff(['-r', '30', '-i', kare + '/%05d.jpg', '-i', kare + '/ses.wav', '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-maxrate', '16M', '-bufsize', '24M', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out]); }
  fs.rmSync(kare, { recursive: true });
})();
