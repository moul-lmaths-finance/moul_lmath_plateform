let n = 20, vus = [], tirages = 0, albums = [], minuteur;
const H = k => { let s = 0; for (let i = 1; i <= k; i++) s += 1 / i; return s; };
const remplir = k => { const s = new Set(); let t = 0; while (s.size < k) { s.add(Math.floor(Math.random() * k)); t++; } return t; };
function album() {
  const cv = $("album"), d = devicePixelRatio || 1, W = cv.clientWidth, h = cv.clientHeight; cv.width = W * d; cv.height = h * d; const c = cv.getContext("2d"); c.scale(d, d);
  let col = 1, t = 0; for (let k = 1; k <= n; k++) { const e = Math.min(W / k, h / Math.ceil(n / k)); if (e > t) { t = e; col = k; } }
  t = Math.min(t, 74); const ox = (W - t * Math.min(col, n)) / 2, oy = (h - t * Math.ceil(n / col)) / 2; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `600 ${Math.max(11, t * .3)}px Oxanium, sans-serif`;
  for (let i = 0; i < n; i++) { const x = ox + (i % col) * t + 3, y = oy + Math.floor(i / col) * t + 3, e = t - 6; c.fillStyle = couleur(vus[i] ? i === dernier ? "--trace" : "--accent" : "--fond"); c.strokeStyle = couleur("--trait"); c.lineWidth = 1.5; c.beginPath(); c.rect(x, y, e, e); c.fill(); if (!vus[i]) c.stroke(); else { c.fillStyle = couleur("--sur"); c.fillText("×" + vus[i], x + e / 2, y + e / 2 + 1); } }
}
let dernier = -1; const trouves = () => vus.filter(Boolean).length;
function tirer() { if (trouves() === n) return false; dernier = Math.floor(Math.random() * n); vus[dernier] = (vus[dernier] || 0) + 1; tirages++; return true; }
function dire() { const k = trouves(); $("r").innerHTML = k === n ? `Complete after <strong>${tirages}</strong> tokens. The average is n × H(n) = ${nombre(n * H(n), 1)}.` : `<strong>${k}</strong> of ${n} found with ${tirages} token${tirages === 1 ? "" : "s"}. Chance that the next one is new: ${nombre(100 * (n - k) / n, 0)}%.`; $("un").disabled = $("tout").disabled = k === n; }
function vider() { clearInterval(minuteur); vus = new Array(n).fill(0); tirages = 0; dernier = -1; }
const maj = reglages(v => {
  if (v.n !== n || !vus.length) { n = v.n; albums = []; vider(); } album(); dire();
  const m = n * H(n), max = Math.max(m * 2.4, 10), b = 40, h = histo(albums, 0, max, b), haut = Math.max(8, ...h.map(x => albums.length ? 100 * x / albums.length : 0)) * 1.15;
  const g = graphe($("g"), { x: [0, max], y: [0, haut], nomX: "Tokens needed", nomY: "Collections (%)" });
  h.forEach((x, i) => g.barre(i * max / b, (i + 1) * max / b, albums.length ? 100 * x / albums.length : 0, "--trace")); g.ligne([[m, 0], [m, haut]], "--accent", 2.5); g.texte(m, haut * .86, `theory: ${nombre(m, 1)}`, "--accent");
  $("bilan").textContent = albums.length ? `Over ${nombre(albums.length, 0)} collections: ${nombre(albums.reduce((a, b) => a + b) / albums.length, 1)} tokens on average, and 1 in 10 needs more than ${quantile(albums, .9)}.` : "Run 1,000 collections to see the spread.";
});
$("un").onclick = () => { tirer(); album(); dire(); };
$("tout").onclick = () => { clearInterval(minuteur); minuteur = setInterval(() => { for (let i = 0; i < Math.max(1, Math.round(n / 25)); i++) if (!tirer()) { clearInterval(minuteur); break; } album(); dire(); }, 45); };
$("vide").onclick = () => { vider(); album(); dire(); }; $("mille").onclick = () => { for (let i = 0; i < 1000; i++) albums.push(remplir(n)); maj(); };
