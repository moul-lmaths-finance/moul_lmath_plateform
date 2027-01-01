reglages(({ a, b, y0 }) => {
  const sol = c => a === 0 ? x => c + b * x : x => (c + b / a) * Math.exp(a * x) - b / a, H = 5, g = graphe($("g"), { x: [0, 5], y: [-H, H], nomX: "x", nomY: "y" }); g.axes();
  const ex = g.X(1) - g.X(0), ey = g.Y(0) - g.Y(1);
  const px = ex < 70 ? .5 : .25, py = ey < 32 ? 1 : .5;
  for (let x = 0; x <= 5; x += px) for (let y = -4.5; y <= 4.5; y += py) { const m = a * y + b, n = 8 / Math.hypot(ex, m * ey); g.ligne([[x - n, y - m * n], [x + n, y + m * n]], "--maille", 1.3); }
  for (const c of [-4, -2, 0, 2, 4]) g.courbe(sol(c), "--trait", 1.5);
  if (a !== 0) g.ligne([[0, -b / a], [5, -b / a]], "--encre", 1.8, [7, 5]);
  g.courbe(sol(y0), "--trace", 3.2); g.point(0, y0, "--accent");
  const s = v => nombre(v).replace("-", "−"), k = y0 + (a ? b / a : 0);
  $("r").innerHTML = a === 0 ? `y(x) = <strong>${s(b)}x + ${s(y0)}</strong>: a straight line.` : `y(x) = <strong>${s(k)} e<sup>${s(a)}x</sup> ${-b / a < 0 ? "−" : "+"} ${nombre(Math.abs(b / a))}</strong>`;
  $("detail").textContent = a < 0 ? `a is negative: every solution goes to −b/a = ${s(-b / a)}, whatever the start.` : a > 0 ? `a is positive: solutions move away from −b/a = ${s(-b / a)}.` : "With a = 0, the slope is b everywhere.";
}, $("g").closest(".panneau"));
let T = 0, etat = {};
const onde = reglages(v => { if (v) etat = { ...v }; const { w, p0, v0 } = etat, y = t => p0 * Math.cos(w * t) + v0 / w * Math.sin(w * t), A = Math.hypot(p0, v0 / w);
  const g = graphe($("h"), { x: [-2.6, 10], y: [-4.5, 4.5], nomX: "t", nomY: "y(t)" }), m = y(T);
  g.ligne([[0, -4.5], [0, 4.5]], "--maille", 1.3); g.ligne([[0, 0], [10, 0]], "--maille", 1.3);
  const pts = (a, b) => Array.from({ length: 241 }, (_, i) => { const t = a + (b - a) * i / 240; return [t, y(t)]; });
  g.ligne([[0, A], [10, A]], "--accent", 1.3, [6, 5]); g.ligne([[0, -A], [10, -A]], "--accent", 1.3, [6, 5]); g.ligne(pts(0, 10), "--trait", 2); if (T > 0) g.ligne(pts(0, T), "--trace", 3);
  g.ligne([[-2.3, 4.4], [-.7, 4.4]], "--encre", 3); g.ligne(Array.from({ length: 23 }, (_, i) => [-1.5 + (i === 0 || i === 22 ? 0 : i % 2 ? .35 : -.35), 4.4 + (m + .45 - 4.4) * i / 22]), "--encre", 1.6);
  g.aire([[-1.95, m + .45], [-1.05, m + .45]], [[-1.95, m - .45], [-1.05, m - .45]], "--accent", 1); g.ligne([[-1.05, m], [T, m]], "--maille", 1.2, [3, 4]); g.point(T, m, "--trace");
  $("rh").innerHTML = `Amplitude: <strong>${nombre(A)}</strong>. Period: 2π/ω = <strong>${nombre(2 * Math.PI / w)}</strong>.`;
}, $("h").closest(".panneau"));
{ let id = 0; const b = $("jouer"), stop = () => { cancelAnimationFrame(id); id = 0; b.textContent = "Release the mass"; };
  b.onclick = () => { if (id) return stop(); const t0 = performance.now(); b.textContent = "Stop"; const pas = t => { T = Math.min(10, Math.max(0, t - t0) / 1000); onde(); if (T < 10) id = requestAnimationFrame(pas); else stop(); }; id = requestAnimationFrame(pas); }; }
