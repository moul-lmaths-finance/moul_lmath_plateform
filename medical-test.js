/* 1 000 personnes, rangées 40 par ligne. Bouton : ne garder que les tests positifs. */
const cv = $("g"), N = 1000, ordre = Array.from({ length: N }, (_, i) => i); for (let i = N - 1, a = 7; i > 0; i--) { a = a * 16807 % 2147483647; const j = a % (i + 1); [ordre[i], ordre[j]] = [ordre[j], ordre[i]]; }
let seuls = false, phase = 0, v0, anim;
const compter = ({ prev, sens, fp }) => { const m = Math.round(N * prev / 100), vp = Math.round(m * sens / 100), f = Math.round((N - m) * fp / 100); return { m, vp, fn: m - vp, f }; };
function dessiner() {
  const d = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; cv.width = W * d; cv.height = H * d; const c = cv.getContext("2d"); c.scale(d, d);
  const n = compter(v0), pos = n.vp + n.f, col = W < 500 ? 32 : 50, lig = Math.ceil(N / col), pas = Math.min(W / col, H / lig), ox = (W - pas * col) / 2, oy = (H - pas * lig) / 2;
  const cp = Math.max(1, Math.ceil(Math.sqrt(pos * W / H * 1.05))), pp = Math.min(W / cp, H / Math.max(1, Math.ceil(pos / cp)), 46), px = (W - pp * Math.min(cp, pos)) / 2, py = (H - pp * Math.ceil(pos / cp)) / 2;
  const e = phase * phase * (3 - 2 * phase);
  /* les malades sont dispersés : ordre fixe mais mélangé */
  for (let k = 0; k < N; k++) {
    const place = ordre[k], malade = k < n.m, positif = malade ? k < n.vp : k - n.m < n.f, rang = malade ? k : n.vp + k - n.m;
    const x = ox + (place % col + .5) * pas, y = oy + (Math.floor(place / col) + .5) * pas, X = positif ? px + (rang % cp + .5) * pp : x, Y = positif ? py + (Math.floor(rang / cp) + .5) * pp : y;
    c.globalAlpha = positif ? 1 : 1 - e; if (c.globalAlpha < .01) continue;
    c.fillStyle = couleur(malade ? positif ? "--accent" : "--encre" : positif ? "--trace" : "--trait");
    c.beginPath(); c.arc(x + (X - x) * e, y + (Y - y) * e, (pas + (positif ? (pp - pas) * e : 0)) * .37, 0, 7); c.fill();
  }
}
reglages(v => {
  v0 = { ...v }; dessiner(); const p = v.prev / 100, a = p * v.sens / 100, b = (1 - p) * v.fp / 100, n = compter(v);
  $("r").innerHTML = a + b ? `If your test is positive, the chance that you are sick is <strong>${nombre(100 * a / (a + b), 1)}%</strong>.` : "With these settings, nobody tests positive.";
  $("detail").textContent = `Out of 1,000 people: ${n.m} sick, ${n.vp} detected, and ${n.f} false alarms.`;
});
$("trier").onclick = () => { seuls = !seuls; $("trier").textContent = seuls ? "Show everyone" : "Keep only the positives"; cancelAnimationFrame(anim); const t0 = performance.now(), de = phase, but = seuls ? 1 : 0, vite = matchMedia("(prefers-reduced-motion:reduce)").matches ? 1 : 900;
  (function pas(t) { const u = Math.min(1, Math.max(0, t - t0) / vite); phase = de + (but - de) * u; dessiner(); if (u < 1) anim = requestAnimationFrame(pas); })(t0); };
