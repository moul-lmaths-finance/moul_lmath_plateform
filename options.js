/* Prix : Black-Scholes (européenne), arbre binomial (américaine), Monte-Carlo sur 52 dates (asiatique, barrière) */
const NMC = 4000, DATES = 52, Zs = Float32Array.from({ length: NMC * DATES }, gauss), STYLES = ["European", "American", "Asian", "Barrier"]; let ligne; const tirer = () => ligne = Array.from({ length: DATES }, gauss); tirer();
function binomial(q, S, K, r, s, T, n = 200) { const dt = T / n, u = Math.exp(s * Math.sqrt(dt)), a = Math.exp(-r * dt), p = (Math.exp(r * dt) - 1 / u) / (u - 1 / u), v = []; for (let j = 0; j <= n; j++) v[j] = Math.max(q * (S * u ** (2 * j - n) - K), 0); for (let i = n - 1; i >= 0; i--) for (let j = 0; j <= i; j++) v[j] = Math.max(a * (p * v[j + 1] + (1 - p) * v[j]), q * (S * u ** (2 * j - i) - K)); return v[0]; }
function monte(q, S, K, r, s, T, B) {
  const dt = T / DATES, m = (r - s * s / 2) * dt, e = s * Math.sqrt(dt), a = Math.exp(-r * T); let as = 0, ba = 0, eu = 0;
  for (let i = 0; i < NMC; i++) for (const sg of [1, -1]) { let x = 0, som = 0, vivant = true, P = S; for (let j = 0; j < DATES; j++) { x += m + sg * e * Zs[i * DATES + j]; P = S * Math.exp(x); som += P; if (q > 0 ? P >= B : P <= B) vivant = false; } as += Math.max(q * (som / DATES - K), 0); const f = Math.max(q * (P - K), 0); eu += f; if (vivant) ba += f; }
  return { asiatique: a * as / NMC / 2, barriere: a * ba / NMC / 2, europeenne: a * eu / NMC / 2 };
}
const sens = segments("sens", ["Call (right to buy)", "Put (right to sell)"], () => maj()), style = segments("style", STYLES, () => maj());
const maj = reglages(({ S, K, sigma, T, taux }) => {
  const q = sens.i ? -1 : 1, r = taux / 100, s = sigma / 100, a = T / 12, B = q > 0 ? 1.3 * Math.max(S, K) : .7 * Math.min(S, K), mc = monte(q, S, K, r, s, a, B), eu = bs(q, S, K, r, s, a).prix, prix = [eu, Math.max(eu, binomial(q, S, K, r, s, a)), mc.asiatique, mc.barriere];
  let x = 0; const dt = a / DATES, c = [[0, S], ...ligne.map((z, i) => { x += (r - s * s / 2) * dt + s * Math.sqrt(dt) * z; return [(i + 1) * T / DATES, S * Math.exp(x)]; })], fin = c[DATES][1], k = style.i, v = c.map(p => p[1]), moy = v.slice(1).reduce((a, b) => a + b) / DATES, touche = v.findIndex((p, i) => i && (q > 0 ? p >= B : p <= B));
  const g = graphe($("g"), { x: [0, T], y: [Math.max(0, Math.min(...v, K, k === 3 ? B : K) - 12), Math.max(...v, K, k === 3 ? B : K) + 12], nomX: "Months", nomY: "Stock price (DH)" });
  g.ligne([[0, K], [T, K]], "--encre", 1.6, [6, 5]); g.texte(0, K, "strike K"); g.ligne(c, "--trace", 2.2); const gain = p => Math.max(q * (p - K), 0); let dire;
  if (k === 0) { g.point(T, fin, "--accent", 7); dire = `Only the last day counts. Here it pays <strong>${nombre(gain(fin))} DH</strong>.`; }
  if (k === 1) { const i = v.reduce((b, p, i) => gain(p) > gain(v[b]) ? i : b, 0); g.point(c[i][0], v[i], "--accent", 7); dire = `You can exercise on any day. The best day here, only known afterwards, would pay <strong>${nombre(gain(v[i]))} DH</strong>.`; }
  if (k === 2) { g.ligne([[0, moy], [T, moy]], "--accent", 3); g.texte(T, moy, "average", "--accent", "right"); dire = `The average price counts, not the last one. Here it pays <strong>${nombre(gain(moy))} DH</strong>.`; }
  if (k === 3) { g.ligne([[0, B], [T, B]], "--perte", 2.5); g.texte(T, B, "barrier", "--perte", "right"); if (touche > 0) g.point(c[touche][0], v[touche], "--perte", 7); else g.point(T, fin, "--accent", 7); dire = touche > 0 ? "The price touched the barrier: the option is cancelled and pays <strong>0 DH</strong>." : `The barrier was never touched. It pays <strong>${nombre(gain(fin))} DH</strong>, like a European option.`; }
  $("r").innerHTML = dire;
  $("prix").replaceChildren(...STYLES.map((n, i) => { const d = document.createElement("div"); d.className = "barre-prix" + (i === k ? " actif" : ""); const b = document.createElement("i"), t = document.createElement("span"), p = document.createElement("b"); t.textContent = n; p.textContent = nombre(prix[i]) + " DH"; b.style.width = 100 * prix[i] / Math.max(...prix, .01) + "%"; d.append(t, b, p); return d; }));
});
$("tirer").onclick = () => { tirer(); maj(); };
