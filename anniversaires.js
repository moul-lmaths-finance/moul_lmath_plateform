const P = n => { let q = 1; for (let i = 0; i < n; i++) q *= (365 - i) / 365; return 1 - q; };
const cv = document.getElementById("g"), test = document.getElementById("test"); let groupe = 0;
reglages(({ n }) => {
  const g = graphe(cv, { x: [0, 80], y: [0, 100], nomX: "Nombre de personnes", nomY: "Probabilité (%)" });
  g.ligne([[0, 50], [80, 50]], "--doux", 1.5, [5, 5]);
  g.ligne(Array.from({ length: 80 }, (_, i) => [i + 1, 100 * P(i + 1)]), "--trace", 3);
  g.ligne([[n, 0], [n, 100 * P(n)]], "--accent", 2); g.point(n, 100 * P(n), "--accent", 7);
  document.getElementById("r").innerHTML = `Avec ${n} personnes : <strong>${nombre(100 * P(n), 1)} %</strong> de chances d'avoir au moins un anniversaire commun.`;
  if (n !== groupe) test.textContent = ""; groupe = n;
});
document.getElementById("tirer").onclick = () => {
  let ok = 0;
  for (let k = 0; k < 1000; k++) { const vus = new Set(); for (let i = 0; i < groupe; i++) vus.add(Math.floor(Math.random() * 365)); if (vus.size < groupe) ok++; }
  test.textContent = `Sur 1 000 groupes tirés au hasard, ${nombre(ok, 0)} ont une date commune (${nombre(ok / 10, 1)} %).`;
};
