/* Fonction de répartition de la loi normale (Abramowitz et Stegun 26.2.17, erreur < 1e-7) */
const Phi = x => { const t = 1 / (1 + .2316419 * Math.abs(x)), q = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x > 0 ? 1 - q : q; };
const call = (S, K, r, s, T) => { if (S <= 0) return 0; const d1 = (Math.log(S / K) + (r + s * s / 2) * T) / (s * Math.sqrt(T)); return S * Phi(d1) - K * Math.exp(-r * T) * Phi(d1 - s * Math.sqrt(T)); };
const cv = document.getElementById("g");
reglages(({ S, K, sigma, T, taux }) => {
  const prix = x => call(x, K, taux / 100, sigma / 100, T / 12), payoff = x => Math.max(x - K, 0);
  const g = graphe(cv, { x: [40, 160], y: [0, 100], nomX: "Cours de l'action S (DH)", nomY: "Valeur du Call (DH)" });
  g.ligne([[40, 0], [K, 0], [160, 160 - K]], "--trace", 2.5, [7, 6]);
  g.courbe(prix, "--accent", 3.5); g.point(S, prix(S), "--encre", 7);
  document.getElementById("r").innerHTML = `Prix du Call : <strong>${nombre(prix(S))} DH</strong>, dont ${nombre(payoff(S))} DH de valeur intrinsèque.`;
});
