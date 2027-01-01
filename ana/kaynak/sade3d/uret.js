// Sade 3B takım maçı.  node uret.js kura cikti.mp4   |   node uret.js TOHUM cikti.mp4   |   node uret.js TOHUM onizleme.png 1,5,9
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const [seed, out, prev] = process.argv.slice(2), dir = __dirname, kare = path.join(dir, 'kareler'), run = (c, a, o = {}) => { if (spawnSync(c, a, { stdio: 'inherit', ...o }).status) process.exit(1); };
(async () => {
  // tohum 'kura' ise kazananı bilgisayarın rastgele üreteci belirler; kimse seçmez
  const { mac, uygun, TR, R, N } = require('./mac.js'); let s = seed === 'kura' ? require('crypto').randomInt(2**31) : +seed; while (seed === 'kura' && !uygun(mac(s))) s = require('crypto').randomInt(2**31);
  const m = mac(s, true); fs.writeFileSync(path.join(dir, 'veri.json'), JSON.stringify({ ...m, TR, R, N, total: m.son+2.8 })); run('python3', [path.join(dir, 'ses.py'), path.join(dir, 'veri.json'), path.join(dir, 'ses.wav')]); console.log('tohum', s, 'kazanan', ['GS', 'FB', 'BJK'][m.kazanan], 'süre', m.son.toFixed(1), 'lider değişimi', m.lider);
  const V = JSON.parse(fs.readFileSync(path.join(dir, 'veri.json'))), mime = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.ttf': 'font/ttf', '.json': 'application/json' };
  const srv = http.createServer((q, r) => fs.readFile(path.join(dir, path.normalize(q.url)), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': mime[path.extname(q.url)] || 'text/plain' }); r.end(d); })).listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
  const fr = prev ? prev.split(',').map(s => Math.round(s*30)) : [...Array(Math.floor(V.total*30)).keys()]; fs.rmSync(kare, { recursive: true, force: true }); fs.mkdirSync(kare); let c = 0; const t0 = Date.now();
  await Promise.all([...Array(Math.min(4, fr.length))].map(async () => {
    const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    p.on('pageerror', e => { console.log('HATA', e.message); process.exit(1); }); p.on('console', m => m.type() === 'error' && console.log(m.text())); await p.goto(`http://127.0.0.1:${srv.address().port}/sahne.html`); await p.waitForFunction('window.ready', null, { timeout: 60000 });
    for (let i; (i = c++) < fr.length;) { await p.evaluate(f => { draw(f); }, fr[i]); await p.screenshot({ path: path.join(kare, String(i).padStart(5, '0')+'.jpg'), type: 'jpeg', quality: 96 }); } await b.close(); }));
  srv.close(); console.log(fr.length, 'kare', (Date.now()-t0)/1000, 'sn');
  if (prev) run('ffmpeg', ['-v', 'error', '-y', '-i', kare+'/%05d.jpg', '-vf', `scale=500:-1,tile=${fr.length}x1`, '-frames:v', '1', out]);
  else run('ffmpeg', ['-v', 'error', '-y', '-r', '30', '-i', kare+'/%05d.jpg', '-i', path.join(dir, 'ses.wav'), '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709', '-c:v', 'libx264', '-preset', 'fast', '-crf', '19', '-maxrate', '16M', '-bufsize', '24M', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out]);
  fs.rmSync(kare, { recursive: true });
})();
