const S0 = 100, PAS = 50; let bruit = [];                                                // chaque scénario = 50 tirages gaussiens
const ajouter = k => { for (let i = 0; i < k; i++) bruit.push(Array.from({ length: PAS }, gauss)); maj(); };
bruit = Array.from({ length: 10 }, () => Array.from({ length: PAS }, gauss));
const maj = reglages(({ mu, sigma, T }) => {
  const m = mu / 100, s = sigma / 100, dt = T / PAS, n = bruit.length, exact = S0 * Math.exp(m * T), et = exact * Math.sqrt(Math.exp(s * s * T) - 1);
  const finaux = bruit.map(z => S0 * Math.exp((m - s * s / 2) * T + s * Math.sqrt(dt) * z.reduce((a, b) => a + b, 0)));
  const chemins = bruit.slice(-60).map(z => { let x = 0; return [[0, S0], ...z.map((e, i) => { x += (m - s * s / 2) * dt + s * Math.sqrt(dt) * e; return [(i + 1) * dt, S0 * Math.exp(x)]; })]; });
  const haut = Math.max(180, exact * 1.2, ...chemins.map(c => Math.max(...c.map(p => p[1])))) * 1.03, g = graphe($("g"), { x: [0, T], y: [0, haut], nomX: "Years", nomY: "Price (DH)" });
  chemins.forEach(c => g.ligne(c, c[PAS][1] < S0 ? "--perte" : "--trace", 1.2, [], .55)); g.courbe(t => S0 * Math.exp(m * t), "--accent", 3.2);
  const M = Math.max(100, n), e = Math.max(et / Math.sqrt(10) * 2.2, exact * .05), h = graphe($("h"), { x: [0, M], y: [Math.max(0, exact - e), exact + e], nomX: "Number of scenarios", nomY: "Average final price (DH)", formatY: v => nombre(v, e < 8 ? 1 : 0) });
  const x = Array.from({ length: 160 }, (_, i) => 2 + (M - 2) * (i / 159) ** 2); h.aire(x.map(k => [k, exact + 1.96 * et / Math.sqrt(k)]), x.map(k => [k, exact - 1.96 * et / Math.sqrt(k)]), "--maille", .2);
  let a = 0; const moy = finaux.map((f, i) => [i + 1, (a += f) / (i + 1)]); h.ligne([[0, exact], [M, exact]], "--accent", 2, [7, 6]); h.ligne(moy, "--encre", 2.4);
  $("r").innerHTML = `After ${nombre(n, 0)} scenarios, the average is <strong>${nombre(a / n)} DH</strong>. The exact value is ${nombre(exact)} DH.`;
  $("detail").textContent = `${nombre(100 * finaux.filter(f => f < S0).length / n, 0)}% of the scenarios lose money. 9 out of 10 end between ${nombre(quantile(finaux, .05), 0)} and ${nombre(quantile(finaux, .95), 0)} DH.`;
});
$("dix").onclick = () => ajouter(10); $("cent").onclick = () => ajouter(100); $("mille").onclick = () => ajouter(1000); $("zero").onclick = () => { bruit = []; ajouter(10); };
