const NB = 12, MAX = 1024; let pieces; const lancer = () => pieces = Array.from({ length: NB }, () => Array.from({ length: MAX }, () => Math.random() < .5 ? 1 : -1)); lancer();
const DIRE = [
  n => `Each step is a coin flip: up or down by 1/√n = <strong>${nombre(1 / Math.sqrt(n), 3)}</strong>. With more and more steps, the walk becomes a Brownian motion W, and about 95% of paths stay inside ±2√t.`,
  (n, min) => `Now the price is S = 100 × (1 + μt + σW). Problem: moves do not depend on the price level${min < 0 ? ", and here a path goes <strong>below zero</strong>" : ". Raise σ: a path can even go below zero"}.`,
  () => `GBM applies μ and σ to <strong>percentage</strong> moves: S = 100 × exp((μ − σ²/2)t + σW). The price always stays above zero.`];
const vue = segments("vue", ["1. Coin flips", "2. Drift and volatility", "3. GBM"], () => maj());
const maj = reglages(({ p, mu, sigma }) => {
  const n = 2 ** p, T = 3, k = vue.i, m = mu / 100, s = sigma / 100, pas = T * n, f = [(t, w) => w, (t, w) => 100 * (1 + m * t + s * w), (t, w) => 100 * Math.exp((m - s * s / 2) * t + s * w)][k];
  $("p").parentNode.querySelector("output").textContent = n; for (const id of ["mu", "sigma"]) $(id).parentNode.hidden = !k;
  const long = Math.min(pas, MAX), saut = pas / long; // au plus 1 024 segments
  const chemins = pieces.map(z => { let w = 0; const c = [[0, f(0, 0)]]; for (let i = 0; i < long; i++) { w += z[i] * Math.sqrt(T / long); c.push([(i + 1) * T / long, f((i + 1) * T / long, w)]); } return c; });
  const tout = chemins.flat().map(q => q[1]), min = Math.min(...tout), y = k ? [Math.min(0, min * 1.05), Math.max(200, ...tout) * 1.03] : [-4.5, 4.5];
  const g = graphe($("g"), { x: [0, T], y, nomX: "Years", nomY: k ? "Price (DH)" : "Position" }), t = Array.from({ length: 80 }, (_, i) => i * T / 79);
  if (!k) g.aire(t.map(x => [x, 2 * Math.sqrt(x)]), t.map(x => [x, -2 * Math.sqrt(x)]), "--maille", .16);
  if (y[0] < 0 || !k) g.ligne([[0, 0], [T, 0]], "--encre", 1.2, [5, 5]);
  chemins.forEach((c, i) => g.ligne(c, i ? "--trace" : "--accent", i ? 1.3 : 2.4, [], i ? .75 : 1)); if (k) g.courbe(x => k === 1 ? 100 * (1 + m * x) : 100 * Math.exp(m * x), "--encre", 2, [8, 6]);
  $("r").innerHTML = DIRE[k](n, min);
});
$("tirer").onclick = () => { lancer(); maj(); };
