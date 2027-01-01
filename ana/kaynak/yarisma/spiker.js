// olaylara göre spiker cümleleri: [an, ses, ekrandaki yazı, takım]
const AD = ['GALATASARAY', 'FENERBAHÇE', 'BEŞİKTAŞ'], fs = require('fs'), path = require('path');
module.exports = (V, D = JSON.parse(fs.readFileSync(path.join(__dirname, 'ses/sure.json')))) => { const K = [], bos = (t, s) => K.every(k => t > k[0]+D[k[1]]+.1 || t+D[s] < k[0]-.1), koy = (t, s, y, k = -1) => bos(t, s) && K.push([t, s, y, k]); koy(.05, V.oyun, null);
  koy(V.son+.05, 'kaz'+V.kaz, null, V.kaz); koy(V.son+.1+D['kaz'+V.kaz]+.15, 'kimi', null);
  if (V.oyun === 'zemin') { for (let k = 0; k < 3; k++) { const t = Math.max(...V.ol.filter((_, i) => V.tm[i] === k)); if (t < V.son-.3) koy(t+.1, 'elendi'+k, AD[k]+' ELENDİ!', k); } koy(V.iki+1.35, 'son2', 'SON 2 TAKIM!'); }
  if (V.oyun === 'saha') { koy(4.9, 'top2', '+1 TOP!'); koy(9.95, 'top3', '+1 TOP DAHA!'); koy(11.3, 'bes', null); }
  if (V.oyun !== 'zemin') { let o = null, sn = -9; V.lider.forEach((l, f) => { const t = f/30; if (o === null) o = l; if (l !== o) { o = l; if (t > 1.6 && t < V.son-1 && t-sn > 2.2 && V.lider.slice(f, f+22).every(x => x === l) && bos(t+.1, 'onde'+l)) { koy(t+.1, 'onde'+l, AD[l]+' ÖNDE!', l); sn = t; } } }); } return K.sort((a, b) => a[0]-b[0]); };
