/* Petite boîte à outils pour dessiner des graphiques (couleurs de la palette choisie) */
const couleur = nom => getComputedStyle(document.documentElement).getPropertyValue(nom).trim();
const nombre = (n, d = 2) => (Math.abs(n) < 1e-9 ? 0 : n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

function graphe(cv, { x: [x0, x1], y: [y0, y1], nomX = "", nomY = "", formatY = v => nombre(v, 0), nu = false }) {
  const d = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
  const c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
  const m = nu ? [0, 0, 0, 0] : [26, 20, 44, 46];                       // haut, droite, bas, gauche
  const X = v => m[3] + (v - x0) / (x1 - x0) * (W - m[3] - m[1]), Y = v => H - m[2] - (v - y0) / (y1 - y0) * (H - m[0] - m[2]);
  const pas = (a, b, n) => { const r = (b - a) / n, p = 10 ** Math.floor(Math.log10(r)); return p * [1, 2, 5, 10].find(k => k * p >= r * .999); };
  if (!nu) {
    c.font = "13px Figtree, sans-serif"; c.fillStyle = couleur("--doux"); c.strokeStyle = couleur("--trait"); c.lineWidth = 1;
    const px = pas(x0, x1, W < 500 ? 5 : 8), py = pas(y0, y1, 5);
    c.textAlign = "right"; c.textBaseline = "middle";
    for (let v = Math.ceil(y0 / py - 1e-9) * py; v <= y1 + 1e-9; v += py) { c.beginPath(); c.moveTo(m[3], Y(v)); c.lineTo(W - m[1], Y(v)); c.stroke(); c.fillText(formatY(v), m[3] - 7, Y(v)); }
    c.textAlign = "center"; c.textBaseline = "top";
    for (let v = Math.ceil(x0 / px - 1e-9) * px; v <= x1 + 1e-9; v += px) c.fillText(nombre(v, px < 1 ? 1 : 0), X(v), H - m[2] + 7);
    c.textAlign = "right"; c.fillText(nomX, W - m[1], H - 16);
    c.textAlign = "left"; c.fillText(nomY, 0, 2);
  }
  const dedans = faire => { c.save(); c.beginPath(); c.rect(m[3], m[0] - 1, W - m[3] - m[1] + 1, H - m[0] - m[2] + 2); c.clip(); faire(); c.restore(); };
  const g = {
    X, Y, vers: (a, b) => [x0 + (a - m[3]) / (W - m[3] - m[1]) * (x1 - x0), y0 + (H - m[2] - b) / (H - m[0] - m[2]) * (y1 - y0)],
    axes() { if (x0 < 0 && x1 > 0) g.ligne([[0, y0], [0, y1]], "--maille", 1.3); if (y0 < 0 && y1 > 0) g.ligne([[x0, 0], [x1, 0]], "--maille", 1.3); },
    ligne(pts, coul, ep = 2, tirets = [], alpha = 1) { dedans(() => { c.globalAlpha = alpha; c.strokeStyle = couleur(coul); c.lineWidth = ep; c.lineJoin = c.lineCap = "round"; c.setLineDash(tirets); c.beginPath(); for (const p of pts) c.lineTo(X(p[0]), Y(p[1])); if (ep >= 2.5) { c.globalAlpha = alpha * .16; c.lineWidth = ep * 4; c.stroke(); c.globalAlpha = alpha; c.lineWidth = ep; } c.stroke(); }); },
    courbe(f, coul, ep, tirets) { g.ligne(Array.from({ length: 241 }, (_, i) => { const v = x0 + (x1 - x0) * i / 240; return [v, f(v)]; }), coul, ep, tirets); },
    barre(a, b, y, coul, alpha = 1) { dedans(() => { c.globalAlpha = alpha; c.fillStyle = couleur(coul); c.fillRect(X(a), Y(y), Math.max(1, X(b) - X(a) - 1), Y(Math.max(0, y0)) - Y(y)); }); },
    aire(haut, bas, coul, alpha = .2) { dedans(() => { c.globalAlpha = alpha; c.fillStyle = couleur(coul); c.beginPath(); for (const p of haut) c.lineTo(X(p[0]), Y(p[1])); for (const p of [...bas].reverse()) c.lineTo(X(p[0]), Y(p[1])); c.fill(); }); },
    texte(a, b, t, coul = "--encre", cote = "left") { c.save(); c.font = "600 13px Figtree, sans-serif"; c.fillStyle = couleur(coul); c.textAlign = cote; c.textBaseline = "bottom"; c.fillText(t, X(a) + (cote === "left" ? 6 : cote === "right" ? -6 : 0), Y(b) - 4); c.restore(); },
    point(a, b, coul, r = 6) { c.fillStyle = couleur(coul); c.globalAlpha = .2; c.beginPath(); c.arc(X(a), Y(b), r * 2.2, 0, 7); c.fill(); c.globalAlpha = 1; c.beginPath(); c.arc(X(a), Y(b), r, 0, 7); c.fill(); }
  };
  return g;
}

/* Relie les curseurs à la fonction de dessin : v.nom contient la valeur de l'input id="nom" */
function reglages(dessiner, boite = document) {
  const v = {}, champs = [...boite.querySelectorAll(".reglages input")];
  const maj = () => { for (const i of champs) { v[i.id] = +i.value; i.parentNode.querySelector("output").textContent = nombre(+i.value, +(i.dataset.d || 0)) + (i.dataset.u || ""); } dessiner(v); };
  champs.forEach(i => i.addEventListener("input", maj)); addEventListener("resize", maj);
  document.fonts?.ready.then(maj); maj(); return maj;
}
document.querySelectorAll("a[data-retour]").forEach(a => a.href = "index.html" + location.search + "#simulations");
document.querySelectorAll("a[data-accueil]").forEach(a => a.href = "index.html" + location.search);
