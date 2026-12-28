/* Construit la page d'accueil à partir de contenu.js */
const el = (balise, classe, texte) => { const e = document.createElement(balise); if (classe) e.className = classe; if (texte) e.textContent = texte; return e; };

document.title = SITE.nom + " : fiches et simulations";
document.querySelectorAll("[data-nom]").forEach(e => e.textContent = SITE.nom);
document.getElementById("texte-apropos").textContent = SITE.apropos;
document.getElementById("insta").href = SITE.instagram;

/* Petit dessin en haut de chaque carte. Une simulation sans dessin ici s'affiche simplement sans image. */
const apercus = {
  "derivee.html"(cv) {
    const g = graphe(cv, { x: [-2.6, 4], y: [-1.6, 7], nu: true }), f = x => x * x;
    for (const h of [1.5, 1, .5]) g.courbe(x => 1 + (2 + h) * (x - 1), "--trait", 1.5);
    g.courbe(f, "--trace", 3); g.courbe(x => 2 * x - 1, "--accent", 2.5); g.point(1, 1, "--encre", 5);
  },
  "monty-hall.html"(cv) {
    const g = graphe(cv, { x: [0, 10], y: [0, 5], nu: true });
    [[1.4, "--trait"], [4, "--trait"], [6.6, "--accent"]].forEach(([x, c]) => { g.ligne([[x, .4], [x, 4.5], [x + 2, 4.5], [x + 2, .4], [x, .4]], c, 2.5); g.point(x + 1.6, 2.4, c, 3.5); });
  },
  "anniversaires.html"(cv) {
    const g = graphe(cv, { x: [0, 70], y: [-.08, 1.12], nu: true }), pts = []; let q = 1;
    for (let n = 1; n <= 70; n++) { q *= (366 - n) / 365; pts.push([n, 1 - q]); }
    g.ligne([[0, .5], [70, .5]], "--trait", 1.5, [5, 6]); g.ligne([[23, -.08], [23, .507]], "--accent", 2);
    g.ligne(pts, "--trace", 3); g.point(23, .507, "--accent", 5);
  },
  "bourse.html"(cv) {
    const g = graphe(cv, { x: [0, 90], y: [-3.4, 3.8], nu: true }); let a = 7;
    const alea = () => (a = a * 16807 % 2147483647) / 2147483647 - .5;
    for (let k = 0; k < 14; k++) { let y = 0; g.ligne(Array.from({ length: 91 }, (_, i) => [i, i ? y += alea() * .8 : 0]), "--trace", 1.2, [], .55); }
    g.courbe(x => x / 75, "--accent", 3);
  },
  "call.html"(cv) {
    const g = graphe(cv, { x: [-3.4, 3], y: [-.4, 3], nu: true });
    g.ligne([[-3.4, 0], [0, 0], [3, 3]], "--trace", 2, [7, 6]); g.courbe(x => .55 * Math.log(1 + Math.exp(x / .55)), "--accent", 3);
  }
};
const dessinerApercus = () => document.querySelectorAll("[data-apercu]").forEach(c => apercus[c.dataset.apercu](c));
addEventListener("resize", dessinerApercus);

const creer = {
  simulations(s) {
    const a = el("a", "carte"); a.href = s.fichier + location.search;
    if (apercus[s.fichier]) { const c = el("canvas"); c.setAttribute("aria-hidden", "true"); c.dataset.apercu = s.fichier; a.append(c); }
    a.append(el("span", "theme", s.theme), el("h3", "", s.titre), el("p", "", s.texte), el("span", "lien", "Ouvrir la simulation"));
    return a;
  },
  fiches(f) {
    const d = el("div", "fiche"), t = el("div"), b = el("div", "boutons");
    t.append(el("span", "theme", f.theme), el("h3", "", f.titre), el("p", "", f.texte));
    const lire = el("a", "bouton leger", "Lire"), prendre = el("a", "bouton", "Télécharger");
    lire.href = prendre.href = f.fichier; prendre.download = f.fichier;
    lire.setAttribute("aria-label", "Lire " + f.titre); prendre.setAttribute("aria-label", "Télécharger " + f.titre);
    b.append(lire, prendre); d.append(t, b); return d;
  }
};
for (const sorte of ["simulations", "fiches"]) {
  const zone = document.getElementById("liste-" + sorte), barre = document.querySelector(`[data-pour=${sorte}]`);
  const afficher = theme => {
    zone.replaceChildren(...SITE[sorte].filter(x => theme === "Tout" || x.theme === theme).map(creer[sorte]));
    if (!SITE[sorte].length) zone.append(el("p", "vide", "Bientôt en ligne."));
    dessinerApercus();
    barre.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.textContent === theme));
  };
  for (const t of ["Tout", ...new Set(SITE[sorte].map(x => x.theme))]) {
    const b = el("button", "", t); b.type = "button"; b.onclick = () => afficher(t); barre.append(b);
  }
  afficher("Tout");
}

/* Surface z = f(x, y) et son plan tangent en un point qui se promène. On la fait tourner en glissant. */
const surface = document.getElementById("courbe"), f = (x, y) => .75 * Math.sin(x) * Math.cos(.8 * y) + .25 * Math.sin(.6 * x + y);
const fx = (x, y) => .75 * Math.cos(x) * Math.cos(.8 * y) + .15 * Math.cos(.6 * x + y), fy = (x, y) => -.6 * Math.sin(x) * Math.sin(.8 * y) + .25 * Math.cos(.6 * x + y);
const N = 30, R = 3.7, rvb = n => [1, 3, 5].map(i => parseInt((couleur(n) || couleur("--trait")).slice(i, i + 2), 16));
const bas = rvb("--maille"), haut = rvb("--accent"), teintes = Array.from({ length: 24 }, (_, i) => `rgb(${bas.map((b, k) => Math.round(b + (haut[k] - b) * i / 23))})`);
let tour = 0, temps = 0;
function dessinerSurface() {
  const d = Math.min(devicePixelRatio || 1, 2), W = surface.clientWidth, H = surface.clientHeight, c = surface.getContext("2d");
  if (surface.width !== Math.round(W * d) || surface.height !== Math.round(H * d)) { surface.width = Math.round(W * d); surface.height = Math.round(H * d); }
  c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = "round";
  const angle = .65 + tour + temps * .05, ca = Math.cos(angle), sa = Math.sin(angle), e = Math.min(W / 9.4, H / 6.4), ci = Math.cos(.95), si = Math.sin(.95);
  const proj = (x, y, z) => { const u = x * ca - y * sa, v = x * sa + y * ca, p = 13 / (13 + v * si - z * ci); return [W * .52 + u * e * p, H * .5 - (v * ci + z * si * 1.25) * e * p, v]; };
  const pts = [], S = i => -R + 2 * R * i / N;
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const x = S(i), y = S(j), z = f(x, y); pts.push([...proj(x, y, z), z]); }
  const mailles = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const k = i * (N + 1) + j, q = [pts[k], pts[k + 1], pts[k + N + 2], pts[k + N + 1]]; mailles.push([q[0][2] + q[2][2], q]); }
  mailles.sort((a, b) => b[0] - a[0]);
  const trace = q => { c.beginPath(); q.forEach(p => c.lineTo(p[0], p[1])); c.closePath(); };
  c.fillStyle = couleur("--fond"); c.lineWidth = 1.1;
  for (const [v, q] of mailles) {
    const t = Math.max(0, Math.min(1, ((q[0][3] + q[2][3]) / 2 + .95) / 1.9));
    trace(q); c.globalAlpha = 1; c.fill(); c.globalAlpha = Math.max(.25, Math.min(1, .72 - v * .06)); c.strokeStyle = teintes[Math.round(t * 23)]; c.stroke();
  }
  const a = 1.9 * Math.sin(temps * .31 + .9), b = 1.7 * Math.cos(temps * .23 + 2.4), z = f(a, b), p = fx(a, b), r = fy(a, b), L = 1.05;
  const plan = [[-L, -L], [L, -L], [L, L], [-L, L]].map(([h, k]) => proj(a + h, b + k, z + p * h + r * k));
  trace(plan); c.fillStyle = c.strokeStyle = couleur("--trace"); c.globalAlpha = .28; c.fill(); c.globalAlpha = 1; c.lineWidth = 2; c.stroke();
  const o = proj(a, b, z); c.fillStyle = couleur("--encre"); c.beginPath(); c.arc(o[0], o[1], 5, 0, 7); c.fill();
}
let prise = null, visible = true, dernier = 0;
surface.addEventListener("pointerdown", ev => { prise = ev.clientX; surface.setPointerCapture(ev.pointerId); });
surface.addEventListener("pointermove", ev => { if (prise === null) return; tour += (ev.clientX - prise) * .008; prise = ev.clientX; if (calme) dessinerSurface(); });
for (const fin of ["pointerup", "pointercancel"]) surface.addEventListener(fin, () => prise = null);
const calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
new IntersectionObserver(([x]) => visible = x.isIntersecting).observe(surface);
if (calme) { dessinerSurface(); addEventListener("resize", dessinerSurface); }
else (function boucle(t) { if (visible) { temps += Math.min(50, t - dernier) / 1000; dessinerSurface(); } dernier = t; requestAnimationFrame(boucle); })(0);
