const D = 10000, N0 = 10;                                                               // chacun dépose 10 000 DH, 10 personnes au départ
function pyramide(r, g, max) {
  let caisse = 0, total = 0, verse = 0; const mois = [], entrees = [];
  for (let t = 0; t <= 240; t++) { const nouveaux = Math.min(Math.round(N0 * (1 + g) ** t), max - total); entrees.push(nouveaux); const du = r * D * total; caisse += nouveaux * D - du; total += nouveaux; mois.push({ t, caisse, dette: total * D, nouveaux, total }); if (caisse < 0) return { mois, chute: t, entrees }; verse += du; }
  return { mois, chute: null, entrees };
}
reglages(({ promesse: r, croissance: g, pop }) => {
  const max = 10 ** pop, p = pyramide(r / 100, g / 100, max), der = p.mois[p.mois.length - 1], fin = Math.max(12, der.t * 1.08), M = 1e6; $("pop").parentNode.querySelector("output").textContent = nombre(max, 0);
  const haut = Math.max(...p.mois.map(m => m.dette)) / M * 1.1, c = graphe($("g"), { x: [0, fin], y: [0, haut], nomX: "Months", nomY: "Million DH", formatY: v => nombre(v, haut < 5 ? 1 : 0) });
  c.ligne(p.mois.map(m => [m.t, m.dette / M]), "--trace", 3); c.aire(p.mois.map(m => [m.t, Math.max(0, m.caisse) / M]), p.mois.map(m => [m.t, 0]), "--accent", .25); c.ligne(p.mois.map(m => [m.t, Math.max(0, m.caisse) / M]), "--accent", 3);
  if (p.chute !== null) { c.ligne([[p.chute, 0], [p.chute, haut]], "--encre", 2, [6, 5]); c.texte(p.chute, haut * .9, "collapse", "--encre", "right"); }
  const ent = Math.max(...p.entrees), h = graphe($("h"), { x: [0, fin], y: [0, ent * 1.12], nomX: "Months", nomY: "New recruits each month" }); p.entrees.forEach((e, i) => h.barre(i, i + 1, e, "--maille"));
  if (p.chute === null) { $("r").innerHTML = "Still standing after 20 years, but only because the promised return is tiny next to the money collected. It owes everyone, and it has earned nothing."; $("detail").textContent = ""; return; }
  const perdants = p.entrees.reduce((s, e, i) => s + ((p.chute - 1 - i) * r / 100 < 1 ? e : 0), 0);
  $("r").innerHTML = `Collapse in month <strong>${p.chute}</strong>: ${nombre(der.total, 0)} people are owed ${nombre(der.dette / M, 1)} million DH, and the cash is gone.`;
  $("detail").textContent = `${nombre(100 * perdants / der.total, 0)}% of them never got their deposit back. The return was only ever other people's money.`;
});
