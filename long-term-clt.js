const GENS = 20000; let tirage; const lancer = () => tirage = Array.from({ length: GENS }, () => { const a = new Uint8Array(31); let k = 0; for (let i = 1; i <= 30; i++) { k += Math.random() < .5; a[i] = k; } return a; }); lancer();
const maj = reglages(({ n, mu, sigma }) => {                                             // chaque année : mu + sigma ou mu - sigma, à pile ou face
  const compte = new Array(n + 1).fill(0); for (const a of tirage) compte[a[n]]++;
  const val = k => mu + sigma * (2 * k - n) / n, large = 2 * sigma / n, et = sigma / Math.sqrt(n), dens = compte.map(c => 100 * c / GENS / large), loi = x => 100 * Math.exp(-(((x - mu) / et) ** 2) / 2) / et / Math.sqrt(2 * Math.PI);
  const haut = Math.max(...dens, loi(mu)) * 1.15, g = graphe($("g"), { x: [-45, 60], y: [0, haut], nomX: "Average yearly return (%)", nomY: "Share of investors", formatY: () => "" });
  dens.forEach((d, k) => g.barre(val(k) - large / 2, val(k) + large / 2, d, val(k) < 0 ? "--perte" : "--trace", .85)); g.courbe(loi, "--accent", 3); g.ligne([[0, 0], [0, haut]], "--encre", 1.5, [5, 5]);
  const perte = 100 * compte.reduce((s, c, k) => s + (val(k) < -1e-9 ? c : 0), 0) / GENS, W = z => 100 * Math.exp(n * mu / 100 + z * sigma / 100 * Math.sqrt(n));
  $("r").innerHTML = `After ${n} year${n > 1 ? "s" : ""}, <strong>${nombre(perte, 1)}%</strong> of investors have lost money.`;
  $("detail").textContent = `The average return gets more predictable (spread σ/√n = ${nombre(et, 1)}%), but the final amount does not: 100 DH typically becomes anything from ${nombre(W(-1.645), 0)} to ${nombre(W(1.645), 0)} DH.`;
});
$("tirer").onclick = () => { lancer(); maj(); };
