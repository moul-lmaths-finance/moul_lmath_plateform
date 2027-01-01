const E1 = Math.exp(-1);
/* bornes, signes et valeurs décrivent le tableau de variations ; « | » marque une valeur interdite */
const etudes = [
  { nom: "x³ − 3x", f: x => x ** 3 - 3 * x, d: x => 3 * x * x - 3, x: [-3, 3], y: [-5, 5], bornes: ["−∞", "−1", "1", "+∞"], signes: ["+", "−", "+"], valeurs: ["−∞", "2", "−2", "+∞"], ext: [[-1, 2], [1, -2]], droites: [],
    t: ["f is defined on ℝ. f(−x) = −f(x): the function is odd, so the origin is a centre of symmetry.", "Limits: −∞ on the left and +∞ on the right. No horizontal or vertical asymptote.", "f′(x) = 3x² − 3 = 3(x − 1)(x + 1): positive outside [−1, 1], negative inside.", "Maximum 2 at x = −1, minimum −2 at x = 1.", "f″(x) = 6x changes sign at 0: the origin is an inflection point."] },
  { nom: "x + 1/x", f: x => x + 1 / x, d: x => 1 - 1 / x ** 2, x: [-5, 5], y: [-7, 7], trou: 0, bornes: ["−∞", "−1", "0", "1", "+∞"], signes: ["+", "−", "−", "+"], valeurs: ["−∞", "−2", "−∞|+∞", "2", "+∞"], ext: [[-1, -2], [1, 2]], droites: [[[0, -7], [0, 7]], [[-5, -5], [5, 5]]],
    t: ["f is defined on ℝ* (x cannot be 0). The function is odd.", "Near 0, f goes to ±∞: x = 0 is a vertical asymptote. At ±∞, f(x) − x = 1/x goes to 0: y = x is an oblique asymptote.", "f′(x) = 1 − 1/x² = (x² − 1)/x²: same sign as x² − 1.", "Local maximum −2 at x = −1, local minimum 2 at x = 1.", "For x > 0 the curve is above y = x, for x < 0 it is below."] },
  { nom: "x e⁻ˣ", f: x => x * Math.exp(-x), d: x => (1 - x) * Math.exp(-x), x: [-1.2, 6], y: [-1.5, .9], bornes: ["−∞", "1", "+∞"], signes: ["+", "−"], valeurs: ["−∞", "1/e", "0"], ext: [[1, E1]], droites: [[[0, 0], [6, 0]]],
    t: ["f is defined on ℝ. It has the same sign as x.", "At −∞, f goes to −∞. At +∞, the exponential wins: f goes to 0, so y = 0 is a horizontal asymptote.", "f′(x) = (1 − x)e⁻ˣ: same sign as 1 − x.", "Maximum 1/e ≈ 0.37 at x = 1.", "f″(x) = (x − 2)e⁻ˣ: inflection point at x = 2."] },
  { nom: "ln x / x", f: x => Math.log(x) / x, d: x => (1 - Math.log(x)) / x ** 2, x: [-.6, 9], y: [-1.5, .9], min: 0, bornes: ["0", "e", "+∞"], signes: ["+", "−"], valeurs: ["|−∞", "1/e", "0"], ext: [[Math.E, E1]], droites: [[[0, -1.5], [0, .9]], [[0, 0], [9, 0]]],
    t: ["f is defined on ]0, +∞[, because of the logarithm.", "Near 0, f goes to −∞: x = 0 is a vertical asymptote. At +∞, x wins: f goes to 0, so y = 0 is a horizontal asymptote.", "f′(x) = (1 − ln x)/x²: same sign as 1 − ln x, which is zero at x = e.", "Maximum 1/e ≈ 0.37 at x = e.", "The curve cuts the x-axis at x = 1, since ln 1 = 0."] }];
let maj = () => { };
const fn = segments("choix", etudes.map(e => e.nom), () => maj()), etape = segments("etapes", ["1. Domain", "2. Limits", "3. Sign of f′", "4. Variations", "5. Curve"], () => maj());
function tableau(e, n) {
  const W = $("tab").clientWidth, L = 46, H = [40, 42, 92], tot = 174, k = e.bornes.length, X = i => L + 26 + (W - L - 52) * i / (k - 1), T = (x, y, t, c = "--encre", a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" fill="var(${c})">${t}</text>`, li = (a, b, c, d, co = "--maille", w = 1.2) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="var(${co})" stroke-width="${w}"/>`;
  let s = li(0, 40, W, 40) + li(0, 82, W, 82) + li(L, 0, L, tot) + T(L / 2, 26, "x") + T(L / 2, 66, "f′") + T(L / 2, 133, "f"); const haut = 102, bas = 162, niv = [];
  e.bornes.forEach((b, i) => { s += T(X(i), 26, b); const v = e.valeurs[i], ga = e.signes[i - 1], dr = e.signes[i]; niv[i] = [ga ? (ga === "+" ? haut : bas) : 0, dr ? (dr === "+" ? bas : haut) : 0];
    if (v.includes("|")) { s += li(X(i) - 2, 40, X(i) - 2, tot, "--encre", 1) + li(X(i) + 2, 40, X(i) + 2, tot, "--encre", 1); const [g, d] = v.split("|"); if (n > 0) s += (g ? T(X(i) - 6, niv[i][0] + 2, g, "--encre", "end") : "") + (d ? T(X(i) + 6, niv[i][1] + 2, d, "--encre", "start") : ""); }
    else { if (i && i < k - 1 && n > 1) s += T(X(i), 66, "0"); if (n > 2 || (n > 0 && (i === 0 || i === k - 1))) s += T(X(i), (niv[i][0] || niv[i][1]) + 2, v, i && i < k - 1 ? "--accent" : "--encre"); } });
  e.signes.forEach((g, i) => { const m = (X(i) + X(i + 1)) / 2, l = Math.min((X(i + 1) - X(i)) / 2 - 24, 60); if (n > 1) s += T(m, 66, g, g === "+" ? "--trace" : "--perte");
    if (n > 2) { const q = Math.max(l, 7), a = [m - q, g === "+" ? 150 : 106], b = [m + q, g === "+" ? 106 : 150], t = Math.atan2(b[1] - a[1], b[0] - a[0]), c = g === "+" ? "--trace" : "--perte"; s += li(...a, ...b, c, 2.2); for (const r of [.5, -.5]) s += li(b[0], b[1], b[0] - 9 * Math.cos(t + r), b[1] - 9 * Math.sin(t + r), c, 2.2); } });
  $("tab").innerHTML = `<svg width="${W}" height="${tot}" role="img" aria-label="Variation table" style="display:block;font:600 15px Figtree,sans-serif">${s}</svg>`;
}
maj = reglages(() => {
  const e = etudes[fn.i], n = etape.i, g = graphe($("g"), { x: e.x, y: e.y, nomX: "x", nomY: "f(x)", formatY: v => nombre(v, e.y[1] < 2 ? 1 : 0) });
  if (e.min !== undefined) g.aire([[e.x[0], e.y[1]], [e.min, e.y[1]]], [[e.x[0], e.y[0]], [e.min, e.y[0]]], "--trait", .5);
  g.axes(); if (e.trou !== undefined) g.ligne([[e.trou, e.y[0]], [e.trou, e.y[1]]], "--trait", 7);
  const debut = e.min ?? e.x[0], morceaux = e.trou !== undefined ? [[e.x[0], e.trou - 1e-3], [e.trou + 1e-3, e.x[1]]] : [[debut + (e.min !== undefined ? 1e-2 : 0), e.x[1]]];
  const tracer = (c, ep, al, sel = () => true) => { for (const [a, b] of morceaux) { let l = []; for (let i = 0; i <= 500; i++) { const x = a + (b - a) * i / 500; if (sel(x)) l.push([x, e.f(x)]); else { if (l.length > 1) g.ligne(l, c, ep, [], al); l = []; } } if (l.length > 1) g.ligne(l, c, ep, [], al); } };
  if (n > 0) e.droites.forEach(d => g.ligne(d, "--accent", 2, [7, 5]));
  if (n === 1) { const q = (e.x[1] - e.x[0]) * .14, z = e.trou ?? e.min; tracer("--trace", 3, 1, x => x > e.x[1] - q || (e.min === undefined && x < e.x[0] + q) || (z !== undefined && Math.abs(x - z) < q)); }
  if (n === 2 || n === 3) for (const [s, c] of [[1, "--trace"], [-1, "--perte"]]) tracer(c, n === 2 ? 2 : 3, n === 2 ? .45 : 1, x => e.d(x) * s >= 0);
  if (n === 4) tracer("--trace", 3.4, 1);
  if (n > 2) for (const [x, y] of e.ext) { const l = (e.x[1] - e.x[0]) * .09; g.ligne([[x - l, y], [x + l, y]], "--encre", 2); g.point(x, y, "--accent"); }
  tableau(e, n); $("r").innerHTML = e.t[n]; $("suite").disabled = n === 4;
});
$("suite").onclick = () => $("etapes").children[Math.min(4, etape.i + 1)].click();
