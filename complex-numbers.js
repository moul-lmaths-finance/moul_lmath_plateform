const cv = $("g"), rad = Math.PI / 180, polaire = (r, t) => [r * Math.cos(t * rad), r * Math.sin(t * rad)];
let g, pts = [], maj = () => { };
const mode = segments("choix", ["One number", "Add", "Multiply", "Powers zⁿ"], () => maj());
const alg = ([a, b]) => `${nombre(a)} ${b < -.005 ? "−" : "+"} ${nombre(Math.abs(b))}i`, angle = t => { t = ((t % 360) + 360) % 360; return t > 180 ? t - 360 : t; };
maj = reglages(({ r, t, r2, t2, n }) => {
  const m = mode.i, z = polaire(r, t), w = polaire(r2, t2); [...document.querySelectorAll("[data-m]")].forEach(e => e.hidden = !e.dataset.m.includes(m));
  const som = [z[0] + w[0], z[1] + w[1]], pr = polaire(r * r2, t + t2), suite = Array.from({ length: n + 1 }, (_, k) => polaire(r ** k, t * k));
  const loin = Math.max(2.2, ...[z, ...(m === 1 ? [w, som] : m === 2 ? [w, pr] : m === 3 ? suite : [])].map(p => Math.hypot(...p))), h = 2 * Math.min(loin, 9) * 1.18;
  g = graphe(cv, { ...orthonorme(cv, 0, 0, h), nomX: "Real part", nomY: "Imaginary part", formatY: v => nombre(v, h < 5 ? 1 : 0) }); g.axes();
  const arc = (a, b, q, c, ep = 2) => g.ligne(Array.from({ length: 61 }, (_, i) => polaire(q, a + (b - a) * i / 60)), c, ep), vec = (p, c, ep = 2.4, o = [0, 0]) => g.ligne([o, p], c, ep), u = h / 2;
  arc(0, 360, 1, "--trait", 1.4);
  if (m === 0) { arc(0, 360, r, "--maille", 1.2); g.ligne([[z[0], 0], z, [0, z[1]]], "--maille", 1.4, [5, 5]); arc(0, angle(t), u * .16, "--accent"); vec([z[0], -z[1]], "--trait", 2); g.point(z[0], -z[1], "--maille", 5); g.texte(z[0], -z[1], "z̄"); }
  if (m === 1) { g.ligne([z, som, w], "--maille", 1.6, [5, 5]); vec(w, "--perte"); vec(som, "--encre", 3); g.point(...som, "--encre"); g.texte(...som, "z + w"); }
  if (m === 2) { g.aire([[0, 0], [1, 0], z], [[0, 0]], "--trace", .3); g.aire([[0, 0], w, pr], [[0, 0]], "--trace", .3); g.ligne([[1, 0], z], "--trace", 1.5); g.ligne([w, pr], "--trace", 1.5); arc(0, angle(t), u * .14, "--accent"); arc(t2, t2 + angle(t), u * .14, "--accent"); vec(w, "--perte"); vec(pr, "--encre", 3); g.point(1, 0, "--maille", 4); g.point(...pr, "--encre"); g.texte(...pr, "zw"); }
  if (m === 3) { g.ligne(suite, "--encre", 1.8); suite.forEach((p, k) => { if (k !== 1) g.point(...p, k === n ? "--encre" : "--maille", k === n ? 6 : 4); }); g.texte(...suite[n], "zⁿ"); }
  vec(z, "--trace", 3); g.point(...z, "--accent", 7); g.texte(...z, "z", "--accent"); pts = [[z, "r", "t"]];
  if (m === 1 || m === 2) { g.point(...w, "--perte", 7); g.texte(...w, "w", "--perte"); pts.push([w, "r2", "t2"]); }
  $("r").innerHTML = m === 0 ? `z = <strong>${alg(z)}</strong> = ${nombre(r)} e<sup>i${t}°</sup>` : m === 1 ? `z + w = <strong>${alg(som)}</strong>` : m === 2 ? `zw = <strong>${alg(pr)}</strong>` : `z<sup>${n}</sup> = <strong>${alg(suite[n])}</strong>`;
  $("detail").textContent = m === 0 ? `Modulus |z| = ${nombre(r)}, argument ${t}°. The conjugate z̄ is the mirror image across the real axis.` : m === 1 ? "Adding puts the two arrows end to end." : m === 2 ? `Moduli multiply: ${nombre(r)} × ${nombre(r2)} = ${nombre(r * r2)}. Arguments add: ${t}° + ${t2}° = ${t + t2}°.` : `Modulus ${nombre(r)} to the power ${n} = ${nombre(r ** n)}. Argument ${n} × ${t}° = ${n * t}°.`;
});
/* On peut attraper z ou w avec le doigt ou la souris ; ailleurs, la page défile normalement */
let pris = null;
const proche = e => { const b = cv.getBoundingClientRect(); return pts.map(p => [Math.hypot(g.X(p[0][0]) - e.clientX + b.left, g.Y(p[0][1]) - e.clientY + b.top), p]).sort((a, b) => a[0] - b[0]).find(q => q[0] < 30)?.[1]; };
cv.addEventListener("touchstart", e => { if (e.touches.length === 1 && proche(e.touches[0])) e.preventDefault(); }, { passive: false });
cv.addEventListener("pointerdown", e => { const p = proche(e); if (p) { pris = p; cv.setPointerCapture(e.pointerId); } });
cv.addEventListener("pointermove", e => { if (!pris) { cv.style.cursor = proche(e) ? "grab" : ""; return; } const b = cv.getBoundingClientRect(), [x, y] = g.vers(e.clientX - b.left, e.clientY - b.top); $(pris[1]).value = Math.hypot(x, y); $(pris[2]).value = Math.atan2(y, x) / rad; maj(); });
for (const f of ["pointerup", "pointercancel"]) cv.addEventListener(f, () => pris = null);
