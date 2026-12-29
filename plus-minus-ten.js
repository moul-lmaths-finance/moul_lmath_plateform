const NB = 40; let des; const lancer = () => des = Array.from({ length: 2000 }, () => Array.from({ length: 250 }, () => Math.random() < .5)); lancer();
const vue = segments("vue", ["Up, down, up, down", "Coin flip every day"], () => maj());
const maj = reglages(({ u, d, n }) => {
  const U = 1 + u / 100, B = 1 - d / 100, alterne = [[0, 100]]; let s = 100; for (let i = 1; i <= n; i++) alterne.push([i, s *= i % 2 ? U : B]);
  $("tirer").hidden = !vue.i; const g = graphe($("g"), { x: [0, n], y: [0, vue.i ? 250 : Math.max(125, ...alterne.map(p => p[1])) * 1.04], nomX: "Days", nomY: "Value (DH)" }); g.ligne([[0, 100], [n, 100]], "--doux", 1.5, [5, 5]);
  const milieu = t => 100 * (U * B) ** (t / 2);
  if (!vue.i) {
    g.ligne(alterne, "--trace", 1.8); g.courbe(milieu, "--accent", 3);
    $("r").innerHTML = `After ${n} days, 100 DH becomes <strong>${nombre(s)} DH</strong>. One up and one down multiply your money by ${nombre(U, 2)} × ${nombre(B, 2)} = ${nombre(U * B, 4)}.`; $("detail").textContent = `The average of +${u}% and −${d}% is ${nombre((u - d) / 2, 1)}%, but you live on the product, not on the average.`;
  } else {
    const fin = des.map(z => { let v = 100; for (let i = 0; i < n; i++) v *= z[i] ? U : B; return v; }), moyenne = 100 * ((U + B) / 2) ** n;
    des.slice(0, NB).forEach(z => { let v = 100; const c = [[0, 100]]; for (let i = 0; i < n; i++) c.push([i + 1, v *= z[i] ? U : B]); g.ligne(c, v < 100 ? "--perte" : "--trace", 1.2, [], .55); });
    g.courbe(t => 100 * ((U + B) / 2) ** t, "--encre", 2, [8, 6]); g.courbe(milieu, "--accent", 3.2);
    $("r").innerHTML = `Over 2,000 investors, <strong>${nombre(100 * fin.filter(v => v < 100).length / fin.length, 0)}%</strong> end below 100 DH. The typical one has ${nombre(quantile(fin, .5))} DH.`; $("detail").textContent = `The theoretical average is still ${nombre(moyenne)} DH, because a few lucky paths pull it up.`;
  }
});
$("tirer").onclick = () => { lancer(); maj(); };
