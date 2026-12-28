const f = x => x * x, cv = document.getElementById("g");
reglages(({ a, h }) => {
  const m = (f(a + h) - f(a)) / h, g = graphe(cv, { x: [-1, 4], y: [-2, 12], nomX: "x", nomY: "f(x)" });
  g.courbe(f, "--trace", 3);
  g.courbe(x => f(a) + m * (x - a), "--accent", 2.5);
  g.point(a, f(a), "--encre"); g.point(a + h, f(a + h), "--encre");
  document.getElementById("r").innerHTML = `Pente de la sécante : <strong>${nombre(m)}</strong>. Dérivée f'(a) = 2a = ${nombre(2 * a)}.`;
});
