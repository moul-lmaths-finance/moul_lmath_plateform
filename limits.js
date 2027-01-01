/* cote : 0 pour x → 0, 1 pour x → +∞. u et v : les deux morceaux de la forme. L : la limite */
const R = Math.sqrt, I = Infinity;
const formes = [
  { nom: "0/0", op: "quotient", ex: [
    { nom: "sin x / x", cote: 0, u: ["sin x", Math.sin], v: ["x", x => x], L: 1, y: [0, 2], pair: 1, truc: "It is a derivative in disguise: the slope of sin at 0, so cos 0 = 1." },
    { nom: "(1 − cos x) / x", cote: 0, u: ["1 − cos x", x => 2 * Math.sin(x / 2) ** 2], v: ["x", x => x], L: 0, y: [-1, 1], pair: 1, truc: "The slope of −cos at 0 is sin 0 = 0. The numerator goes to 0 faster." },
    { nom: "(√(1+x) − 1) / x", cote: 0, u: ["√(1+x) − 1", x => x / (R(1 + x) + 1)], v: ["x", x => x], L: .5, y: [-.5, 1.5], truc: "Multiply by the conjugate √(1+x) + 1: we are left with 1 / (√(1+x) + 1)." }] },
  { nom: "∞/∞", op: "quotient", ex: [
    { nom: "(3x² + 1) / (x² + x)", cote: 1, X: 1000, u: ["3x² + 1", x => 3 * x * x + 1], v: ["x² + x", x => x * x + x], L: 3, y: [0, 5], truc: "Factor by the largest power: 3x²/x² = 3." },
    { nom: "eˣ / x²", cote: 1, X: 40, u: ["eˣ", Math.exp], v: ["x²", x => x * x], L: I, truc: "Compared growth: the exponential beats every power." },
    { nom: "ln x / x", cote: 1, X: 10000, u: ["ln x", Math.log], v: ["x", x => x], L: 0, y: [-.5, .6], truc: "Compared growth: every power beats the logarithm." }] },
  { nom: "∞ − ∞", op: "difference", ex: [
    { nom: "√(x² + x) − x", cote: 1, X: 1000, u: ["√(x² + x)", x => R(x * x + x)], v: ["x", x => x], f: x => x / (R(x * x + x) + x), L: .5, y: [-.2, 1.2], truc: "Multiply by the conjugate: x / (√(x² + x) + x), which goes to 1/2." },
    { nom: "x² − x", cote: 1, X: 1000, u: ["x²", x => x * x], v: ["x", x => x], L: I, truc: "Factor: x²(1 − 1/x). The square wins." },
    { nom: "ln x − x", cote: 1, X: 1000, u: ["ln x", Math.log], v: ["x", x => x], L: -I, truc: "Factor by x: x(ln x / x − 1), and ln x / x goes to 0." }] },
  { nom: "0 × ∞", op: "product", ex: [
    { nom: "x ln x", cote: 0, u: ["x", x => x], v: ["ln x", Math.log], L: 0, y: [-1, .6], truc: "Put t = 1/x: it becomes −ln t / t, which goes to 0." },
    { nom: "x sin(1/x)", cote: 1, X: 1000, u: ["x", x => x], v: ["sin(1/x)", x => Math.sin(1 / x)], L: 1, y: [0, 2], truc: "Put t = 1/x: it becomes sin t / t, which goes to 1." },
    { nom: "x² e⁻ˣ", cote: 1, X: 40, u: ["x²", x => x * x], v: ["e⁻ˣ", x => Math.exp(-x)], L: 0, y: [-.4, .8], truc: "Compared growth: x² / eˣ goes to 0." }] }];
let maj = () => { }, ex;
const exemples = () => { $("exemples").replaceChildren(); ex = segments("exemples", formes[forme.i].ex.map(e => e.nom), () => maj()); };
const forme = segments("formes", formes.map(f => f.nom), () => { exemples(); maj(); }); exemples();
maj = reglages(({ t }) => {
  const F = formes[forme.i], e = F.ex[ex.i], f = e.f ?? (x => F.op === "quotient" ? e.u[1](x) / e.v[1](x) : F.op === "product" ? e.u[1](x) * e.v[1](x) : e.u[1](x) - e.v[1](x));
  const x = e.cote ? 2 * (e.X / 2) ** (t / 100) : (e.nom === "x ln x" ? .5 : 1) * 10 ** (-3 * t / 100), fx = f(x), l = e.cote ? 1.25 * x : (e.nom === "x ln x" ? 3 : 5) * x, x0 = e.cote || e.nom === "x ln x" ? 0 : e.nom[1] === "√" ? Math.max(-1, -l) : -l;
  const y = e.y ?? (e.L > 0 ? [0, 1.35 * Math.max(fx, 2)] : [1.35 * Math.min(fx, -2), 0]), g = graphe($("g"), { x: [x0, l], y, nomX: "x", nomY: e.nom, formatY: v => Math.abs(v) >= 1e6 ? v.toExponential(0).replace("e+", "e") : nombre(v, y[1] - y[0] < 4 ? 1 : 0) });
  g.axes(); if (isFinite(e.L)) g.ligne([[x0, e.L], [l, e.L]], "--accent", 2, [7, 5]);
  g.ligne(Array.from({ length: 401 }, (_, i) => x0 + (l - x0) * (i + .37) / 401.5).map(v => [v, f(v)]), "--trace", 3); g.point(x, fx, "--encre");
  const nu = e.cote ? "∞" : "0", lim = e.L === I ? "+∞" : e.L === -I ? "−∞" : e.L === .5 ? "1/2" : e.L;
  $("r").innerHTML = `x = ${lisible(x)}: ${e.u[0]} = ${lisible(e.u[1](x))} and ${e.v[0]} = ${lisible(e.v[1](x))}.<br>The ${F.op} is <strong>${lisible(fx)}</strong>, and its limit is <strong>${lim}</strong>.`;
  $("detail").textContent = e.truc;
});
lecture($("lire"), $("t"), 6);
