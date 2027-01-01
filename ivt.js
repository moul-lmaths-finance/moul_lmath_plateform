const cas = [
  { nom: "x³ + x − 1", f: x => x ** 3 + x - 1, a: 0, b: 1.5 },
  { nom: "x³ − 3x + 1", f: x => x ** 3 - 3 * x + 1, a: -2, b: 2.2 },
  { nom: "With a jump", f: x => x < 1 ? x / 2 : x / 2 + 1, a: 0, b: 2, saut: 1 }];
let u, v, coupes, cle = "", maj = () => { };
const choix = segments("choix", cas.map(c => c.nom), () => maj());
const niveau = () => { const c = cas[choix.i]; return c.f(c.a) + (c.f(c.b) - c.f(c.a)) * $("p").value / 100; };
maj = reglages(({ p }) => {
  const c = cas[choix.i], k = niveau(), { f, a, b } = c; if (cle !== choix.i + "/" + p) { cle = choix.i + "/" + p; u = a; v = b; coupes = 0; }
  const ys = Array.from({ length: 200 }, (_, i) => f(a + (b - a) * i / 199)), bas = Math.min(...ys), haut = Math.max(...ys), e = (haut - bas) * .14, l = (b - a) * .08;
  const g = graphe($("g"), { x: [a - l, b + l], y: [bas - e, haut + e], nomX: "x", nomY: "f(x)", formatY: z => nombre(z, haut - bas < 4 ? 1 : 0) });
  g.aire([[u, haut + e], [v, haut + e]], [[u, bas - e], [v, bas - e]], "--maille", .28); g.axes();
  const trace = (s, t) => g.ligne(Array.from({ length: 161 }, (_, i) => { const x = s + (t - s) * i / 160; return [x, f(x)]; }), "--trace", 3);
  if (c.saut) { trace(a, c.saut - 1e-9); trace(c.saut, b); } else trace(a, b);
  g.ligne([[a - l, k], [b + l, k]], "--accent", 2, [7, 5]); g.point(a, f(a), "--encre", 5); g.point(b, f(b), "--encre", 5);
  const sol = []; for (let i = 0; i < 2000; i++) { let s = a + (b - a) * i / 2000, t = a + (b - a) * (i + 1) / 2000; if (c.saut && s < c.saut && t >= c.saut) continue; if ((f(s) - k) * (f(t) - k) <= 0 && f(t) !== k) { for (let j = 0; j < 40; j++) { const q = (s + t) / 2; (f(s) - k) * (f(q) - k) <= 0 ? t = q : s = q; } sol.push(s); } }
  sol.forEach(s => g.point(s, k, "--accent")); g.texte(b + l, k, "k", "--accent", "right");
  $("r").innerHTML = `k = ${nombre(k)} is between f(a) = ${nombre(f(a))} and f(b) = ${nombre(f(b))}: <strong>${sol.length === 0 ? "no solution" : sol.length === 1 ? "one solution" : sol.length + " solutions"}</strong>.`;
  $("detail").innerHTML = (sol.length === 0 ? "The curve jumps over the level k: f is not continuous, so the theorem does not apply. " : c.saut ? "There is a solution here, but nothing guaranteed it: f is not continuous. " : sol.length === 1 && choix.i === 0 ? "f is continuous and strictly increasing, so the solution is unique. " : "f is continuous, so there is at least one solution. ") +
    (coupes ? `After ${coupes} cut${coupes > 1 ? "s" : ""}: ${nombre(u, 4)} ≤ ${sol.length ? "α" : "the jump"} ≤ ${nombre(v, 4)}, width ${lisible(v - u, 5)}.` : "");
});
$("couper").onclick = () => { if (coupes >= 16) return; const m = (u + v) / 2; cas[choix.i].f(m) < niveau() ? u = m : v = m; coupes++; maj(); };
$("zero").onclick = () => { cle = ""; maj(); };
