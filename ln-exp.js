reglages(({ a }) => {
  const o = orthonorme($("g"), 1.2, .8, 8.4), g = graphe($("g"), { ...o, nomX: "x" }), b = Math.exp(a), d = 1.3;
  g.axes(); g.ligne([[-9, -9], [9, 9]], "--maille", 1.5, [6, 5]);
  const tg = (x, y, m, c) => { const l = d / Math.hypot(1, m); g.ligne([[x - l, y - m * l], [x + l, y + m * l]], c, 2); };
  g.courbe(Math.exp, "--trace", 3); g.ligne(Array.from({ length: 300 }, (_, i) => { const y = -6 + 9 * i / 299; return [Math.exp(y), y]; }), "--accent", 3);
  g.ligne([[a, b], [b, a]], "--encre", 1.4, [4, 4]); tg(a, b, b, "--encre"); tg(b, a, 1 / b, "--encre"); g.point(a, b, "--trace"); g.point(b, a, "--accent");
  $("r").innerHTML = `e<sup>${nombre(a, 1)}</sup> = <strong>${nombre(b, 3)}</strong>, so ln(${nombre(b, 3)}) = <strong>${nombre(a, 1)}</strong>.`;
  $("detail").textContent = `Slopes: ${nombre(b, 3)} on the exponential and ${nombre(1 / b, 3)} on the logarithm. Their product is always 1.`;
}, $("g").closest(".panneau"));
let course = () => { }; const quoi = segments("choix", ["xⁿ / eˣ", "ln x / xⁿ"], () => course());
course = reglages(({ n, x }) => {
  const e = quoi.i === 0, f = e ? t => Math.exp(n * Math.log(t) - t) : t => Math.log(t) / t ** n, pic = e ? n : Math.exp(1 / n), haut = f(pic);
  const g = graphe($("h"), { x: [0, 60], y: [0, 110], nomX: "x", nomY: "Ratio, in % of its peak", formatY: v => nombre(v, 0) + "%" });
  g.ligne(Array.from({ length: 1200 }, (_, i) => { const t = .02 + i * .05; return [t, Math.max(-5, 100 * f(t) / haut)]; }), "--trace", 3); g.point(x, 100 * f(x) / haut, "--accent");
  const p = `x<sup>${n}</sup>`; $("rc").innerHTML = `At x = ${x}: ${e ? `${p} = ${lisible(x ** n, 2)} and e<sup>x</sup> = ${lisible(Math.exp(x), 2)}` : `ln x = ${nombre(Math.log(x))} and ${p} = ${lisible(x ** n, 2)}`}. Ratio = <strong>${lisible(f(x))}</strong>.`;
}, $("h").closest(".panneau"));
