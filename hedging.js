const JOURS = 252, S0 = 100, NB = 400; let Z; const lancer = () => Z = Array.from({ length: NB }, () => Float32Array.from({ length: JOURS }, gauss)); lancer();
const FREQ = [252, 126, 63, 21, 5, 1], NOM = ["never", "every 6 months", "every 3 months", "every month", "every week", "every day"];
/* On vend un call au prix de Black-Scholes puis on détient delta actions, réajusté tous les « pas » jours */
function suivre(z, m, s, r, K, pas, garder) {
  const dt = 1 / JOURS, o = bs(1, S0, K, r, s, 1); let S = S0, delta = o.delta, cash = o.prix - delta * S; const c = garder && [[0, o.prix, o.prix]];
  for (let i = 1; i <= JOURS; i++) { S *= Math.exp((m - s * s / 2) * dt + s * Math.sqrt(dt) * z[i - 1]); cash *= Math.exp(r * dt); const reste = 1 - i * dt; if (garder) c.push([i / 21, delta * S + cash, bs(1, S, K, r, s, reste).prix]); if (i % pas === 0 && i < JOURS) { const d = bs(1, S, K, r, s, reste).delta; cash -= (d - delta) * S; delta = d; } }
  return { ecart: delta * S + cash - Math.max(S - K, 0), c };
}
const maj = reglages(({ f, mu, sigma, K }) => {
  const m = mu / 100, s = sigma / 100, r = .03, pas = FREQ[f], prix = bs(1, S0, K, r, s, 1).prix, un = suivre(Z[0], m, s, r, K, pas, true).c; $("f").parentNode.querySelector("output").textContent = NOM[f];
  const tout = un.flatMap(p => [p[1], p[2]]), g = graphe($("g"), { x: [0, 12], y: [Math.min(0, ...tout) - 1, Math.max(12, ...tout) * 1.08], nomX: "Months", nomY: "Value (DH)" }); g.ligne(un.map(p => [p[0], p[2]]), "--trace", 5, [], .75); g.ligne(un.map(p => [p[0], p[1]]), "--accent", 2);
  const e = Z.map(z => suivre(z, m, s, r, K, pas).ecart), h = histo(e, -20, 20, 41), haut = Math.max(...h) * 100 / NB * 1.12, q = graphe($("h"), { x: [-20, 20], y: [0, haut], nomX: "Final gap: portfolio − option (DH)", nomY: "Scenarios (%)" }); h.forEach((x, i) => q.barre(-20 + i * 40 / 41, -20 + (i + 1) * 40 / 41, 100 * x / NB, "--maille"));
  const mo = e.reduce((a, b) => a + b) / NB, et = Math.sqrt(e.reduce((a, b) => a + (b - mo) ** 2, 0) / NB);
  $("r").innerHTML = `Black-Scholes price: <strong>${nombre(prix)} DH</strong>. Move μ: this price does not change.`; $("detail").textContent = `Rebalancing ${NOM[f]}, the portfolio misses the option by about ${nombre(et)} DH (standard deviation over ${NB} scenarios).`;
});
$("tirer").onclick = () => { lancer(); maj(); };
