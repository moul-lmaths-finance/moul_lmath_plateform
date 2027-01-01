const f = x => x * x, cv = document.getElementById("g"), D = 1.7;       // D : demi-profondeur de la nappe
const px = x => (x - 1.5) * 1.7, py = y => (y - 5) * .5;                 // repère mathématique → scène
const vues = deuxVues(cv, { oeil: [-6, 5, 15.2], cible: [0, -.35, 0], cadre: 1.12, azimut: 1.1 }, s => {
  s.nappe((u, v) => { const x = -1 + 4.464 * u; return [px(x), py(f(x)), D - 2 * D * v]; }, y => (y + 3) / 7, { nu: 60, nv: 12, pas: 3, haut: "--trace", bas: "--trace" });
  s.ligne(Array.from({ length: 90 }, (_, i) => { const x = -1 + 4.464 * i / 89; return [px(x), py(f(x)), D]; }), "--trace", 4.5);
  s.ligne([[px(-1), py(-2), D], [px(4), py(-2), D], [px(4), py(-2), -D], [px(-1), py(-2), -D], [px(-1), py(-2), D]], "--trait", 1.5);
  s.ligne([[px(-1), py(-2), D], [px(-1), py(12), D]], "--trait", 1.5);
  for (let x = -1; x <= 4; x++) s.texte(x, [px(x), py(-2.8), D]);
  for (const y of [0, 5, 10]) s.texte(y, [px(-1) - .4, py(y), D]);
  s.texte("x", [px(4) + .4, py(-2), D]); s.texte("f(x)", [px(-1), py(12.9), D]);
  let droite = { x0: 0, x1: 1, m: 1, b: 0 };
  const plan = s.nappe((u, v) => { const x = droite.x0 + (droite.x1 - droite.x0) * u; return [px(x), py(droite.m * x + droite.b), D * 1.15 * (1 - 2 * v)]; }, () => 1, { nu: 12, nv: 6, pas: 6, alpha: .42 });
  return { plan, poser: d => droite = d, bord: s.ligne([[0, 0, 0], [1, 0, 0]], "--accent", 4), h: s.ligne([[0, 0, 0], [1, 0, 0]], "--encre", 2, { tirets: .12 }),
    contacts: [0, 1].map(() => s.ligne([[0, 0, 0], [1, 0, 0]], "--encre", 2.5)), points: [s.boule("--encre"), s.boule("--encre")], th: s.texte("h", null, "fort"), td: s.texte("f(a+h) − f(a)", null, "fort") };
});
vues.auChangement = reglages(({ a, h }) => {
  const m = (f(a + h) - f(a)) / h, b = f(a) - m * a;
  if (vues.en3D) {
    const o = vues.objets, x0 = m > .01 ? Math.max(-1, (-2 - b) / m) : -1, x1 = m > .01 ? Math.min(4, (12 - b) / m) : 4, Z = D * 1.15;
    o.poser({ x0, x1, m, b }); o.plan.maj(); o.bord.maj([[px(x0), py(m * x0 + b), Z], [px(x1), py(m * x1 + b), Z]]);
    [a, a + h].forEach((x, i) => { o.contacts[i].maj([[px(x), py(f(x)) + .02, D], [px(x), py(f(x)) + .02, -D]]); o.points[i].position.set(px(x), py(f(x)), D); });
    o.h.maj([[px(a), py(f(a)), D], [px(a + h), py(f(a)), D], [px(a + h), py(f(a + h)), D]]);
    o.th.pos = h > .35 ? [px(a + h / 2), py(f(a)) - .35, D] : null; o.td.pos = h > .35 ? [px(a + h) + 1.25, py((f(a) + f(a + h)) / 2) - .1, D] : null; vues.s.rendre();
  } else {
    const g = graphe(cv, { x: [-1, 4], y: [-2, 12], nomX: "x", nomY: "f(x)" });
    g.courbe(f, "--trace", 3); g.courbe(x => m * x + b, "--accent", 2.5); g.point(a, f(a), "--encre"); g.point(a + h, f(a + h), "--encre");
  }
  document.getElementById("r").innerHTML = `Slope of the secant: <strong>${nombre(m)}</strong>. Derivative f'(a) = 2a = ${nombre(2 * a)}.`;
}, cv.closest(".panneau"));
