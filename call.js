/* Fonction de répartition de la loi normale (Abramowitz et Stegun 26.2.17, erreur < 1e-7) */
const Phi = x => { const t = 1 / (1 + .2316419 * Math.abs(x)), q = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x > 0 ? 1 - q : q; };
const call = (S, K, r, s, T) => { if (S <= 0) return 0; const d1 = (Math.log(S / K) + (r + s * s / 2) * T) / (s * Math.sqrt(T)); return S * Phi(d1) - K * Math.exp(-r * T) * Phi(d1 - s * Math.sqrt(T)); };
const cv = document.getElementById("g"), X = S => (S - 100) / 60 * 4.2, Y = p => p / 120 * 4.6 - 2.1, Z = mois => 2.6 - mois / 24 * 5.2;
const vues = deuxVues(cv, { oeil: [-7.7, 6.4, 13], cible: [-.3, -.8, 0], cadre: 1.24, azimut: 1.2 }, s => {
  const e = { K: 100, r: .03, sigma: .2 }, prix = (S, mois) => mois < .02 ? Math.max(S - e.K, 0) : call(S, e.K, e.r, e.sigma, mois / 12);
  const nappe = s.nappe((u, v) => { const S = 40 + 120 * u, m = 24 * v; return [X(S), Y(prix(S, m)), Z(m)]; }, y => (y + 2.1) / 4.2, { nu: 60, nv: 24, pas: 2 });
  s.ligne([[X(40), Y(0), Z(0)], [X(160), Y(0), Z(0)], [X(160), Y(0), Z(24)], [X(40), Y(0), Z(24)], [X(40), Y(0), Z(0)]], "--trait", 1.5);
  s.ligne([[X(40), Y(0), Z(24)], [X(40), Y(120), Z(24)]], "--trait", 1.5);
  for (const S of [40, 80, 120, 160]) s.texte(S, [X(S), Y(0) - .35, Z(0) + .3]);
  for (const m of [6, 12, 18]) s.texte(m, [X(40) - .4, Y(0) - .15, Z(m)]);
  for (const p of [40, 80, 120]) s.texte(p, [X(40) - .4, Y(p), Z(24)]);
  s.texte("Cours S (DH)", [X(125), Y(0) - 1, Z(0) + .6]); s.texte("Échéance T (mois)", [X(40) + .3, Y(0) - 1, Z(0) + .3]); s.texte("Prix (DH)", [X(40), Y(120) + .4, Z(24)]);
  return { e, prix, nappe, payoff: s.ligne([[0, 0, 0], [1, 0, 0]], "--trace", 4.5), coupe: s.ligne([[0, 0, 0], [1, 0, 0]], "--encre", 3.5), chute: s.ligne([[0, 0, 0], [1, 0, 0]], "--encre", 1.5, { tirets: .12 }), point: s.boule("--encre", .16) };
});
vues.auChangement = reglages(({ S, K, sigma, T, taux }) => {
  const prix = x => call(x, K, taux / 100, sigma / 100, T / 12), payoff = x => Math.max(x - K, 0);
  if (vues.en3D) {
    const o = vues.objets; Object.assign(o.e, { K, r: taux / 100, sigma: sigma / 100 }); o.nappe.maj();
    o.payoff.maj([[X(40), Y(0) + .02, Z(0)], [X(K), Y(0) + .02, Z(0)], [X(160), Y(160 - K) + .02, Z(0)]]);
    o.coupe.maj(Array.from({ length: 81 }, (_, i) => { const x = 40 + 1.5 * i; return [X(x), Y(prix(x)) + .03, Z(T)]; }));
    o.point.position.set(X(S), Y(prix(S)) + .03, Z(T)); o.chute.maj([[X(S), Y(prix(S)), Z(T)], [X(S), Y(0), Z(T)]]); vues.s.rendre();
  } else {
    const g = graphe(cv, { x: [40, 160], y: [0, 100], nomX: "Cours de l'action S (DH)", nomY: "Valeur du Call (DH)" });
    g.ligne([[40, 0], [K, 0], [160, 160 - K]], "--trace", 2.5, [7, 6]); g.courbe(prix, "--accent", 3.5); g.point(S, prix(S), "--encre", 7);
  }
  document.getElementById("r").innerHTML = `Prix du Call : <strong>${nombre(prix(S))} DH</strong>, dont ${nombre(payoff(S))} DH de valeur intrinsèque.`;
});
