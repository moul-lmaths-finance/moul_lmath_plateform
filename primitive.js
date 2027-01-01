/* L'aire sous la courbe, puis le lien entre f et sa primitive F */
const carre = x => x * x;
reglages(({ n, b }) => {
  const g = graphe($("aire"), { x: [0, 3], y: [0, 9.5], nomX: "x", nomY: "f(x) = x²" }), l = b / n; let s = 0;
  for (let i = 0; i < n; i++) { s += carre(i * l) * l; g.barre(i * l, (i + 1) * l, carre(i * l), "--trace", .5); }
  g.courbe(carre, "--accent", 3); g.ligne([[b, 0], [b, carre(b)]], "--encre", 1.5, [5, 5]);
  $("ra").innerHTML = `${n} rectangle${n > 1 ? "s" : ""}: <strong>${nombre(s, 3)}</strong>. Exact area: b³/3 = ${nombre(b ** 3 / 3, 3)}.`;
}, $("aire").closest(".panneau"));
const couples = [
  { nom: "f(x) = 3 − x", f: x => 3 - x, F: x => 3 * x - x * x / 2, fin: 6, y: [-4, 4], Y: [-1, 6], F_: "3x − x²/2" },
  { nom: "f(x) = cos x", f: Math.cos, F: Math.sin, fin: 2 * Math.PI, y: [-1.3, 1.3], Y: [-1.5, 1.5], F_: "sin x" },
  { nom: "f(x) = x²", f: carre, F: x => x ** 3 / 3, fin: 3, y: [-1, 10], Y: [-1, 10], F_: "x³/3" }];
let lier = () => { }; const couple = segments("choix", couples.map(c => c.nom), () => lier());
lier = reglages(({ t }) => {
  const c = couples[couple.i], x = c.fin * t / 100, pts = (f, a, b) => Array.from({ length: 121 }, (_, i) => { const u = a + (b - a) * i / 120; return [u, f(u)]; }), m = c.f(x);
  const h = graphe($("grandF"), { x: [0, c.fin], y: c.Y, nomY: "F(x) = " + c.F_, formatY: v => nombre(v, c.Y[1] < 2 ? 1 : 0) });
  h.axes(); h.ligne(pts(c.F, 0, c.fin), "--trait", 2); h.ligne(pts(c.F, 0, x), "--accent", 3);
  const d = c.fin / 7; h.ligne([[x - d, c.F(x) - m * d], [x + d, c.F(x) + m * d]], "--encre", 2); h.point(x, c.F(x), "--accent");
  const g = graphe($("petitf"), { x: [0, c.fin], y: c.y, nomX: "x", nomY: c.nom, formatY: v => nombre(v, c.y[1] < 2 ? 1 : 0) }), p = pts(c.f, 0, x);
  g.aire(p.map(([u, v]) => [u, Math.max(v, 0)]), p.map(([u]) => [u, 0]), "--trace", .55); g.aire(p.map(([u, v]) => [u, Math.min(v, 0)]), p.map(([u]) => [u, 0]), "--perte", .55);
  g.axes(); g.courbe(c.f, "--trace", 3); g.ligne([[x, 0], [x, m]], "--encre", 2.4); g.point(x, m, "--encre", 5);
  $("rl").innerHTML = `At x = ${nombre(x)}: area so far = F(x) = <strong>${nombre(c.F(x))}</strong>, and slope of F = f(x) = <strong>${nombre(m)}</strong>.`;
}, $("grandF").closest(".panneau"));
lecture($("lire"), $("t"), 7);
