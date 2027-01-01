// Ortak zaman çizelgesi: t (sn) -> kaçıncı domino devriliyor. Hem görüntü hem ses bunu kullanır.
(function (g) {
  const FPS = 30, LAST = 132, START = .5, END = 3.9, Q = 1.5, H0 = .005;
  const R = [[0,2],[3,2.9],[8,4],[14,4.6],[30,5.6],[50,6.2],[65,6.6],[71,11],[78,11],[83,7.5],[88,7.5],[95,13],[106,13],[112,9],[124,8],[129,4],[132,1.7]];
  const rate = k => { for (let i = 1; i < R.length; i++) if (k <= R[i][0]) { const [a, x] = R[i-1], [b, y] = R[i]; return x + (y-x)*(k-a)/(b-a); } return 1.7; };
  const hit = [START]; let k = 0, t = START; const dt = 1/2000, tab = [];
  while (k < LAST) { k += rate(k)*dt; t += dt; tab.push(k); if (k >= hit.length) hit.push(t); }
  const TH = hit[LAST];
  const K = t => t <= START ? 0 : t >= TH ? LAST : tab[Math.min(tab.length-1, Math.floor((t-START)/dt))];
  g.Z = { FPS, LAST, Q, H0, hit, TH, FALL: 1.35, TOTAL: TH + END, K };
})(typeof window === 'undefined' ? module.exports : window);
