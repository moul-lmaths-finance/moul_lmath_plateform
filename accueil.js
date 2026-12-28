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

/* Un écran par thème de simulation, dans l'ordre de contenu.js */
const zoneSims = document.getElementById("simulations");
for (const theme of new Set(SITE.simulations.map(s => s.theme))) {
  const ecran = el("section", "ecran"), devant = el("div", "devant"), liste = el("div", "rangees");
  for (const s of SITE.simulations.filter(s => s.theme === theme)) {
    const a = el("a", "carte rangee"), t = el("div"); a.href = s.fichier + location.search;
    if (apercus[s.fichier]) { const c = el("canvas"); c.setAttribute("aria-hidden", "true"); c.dataset.apercu = s.fichier; a.append(c); }
    t.append(el("h3", "", s.titre), el("p", "", s.texte)); a.append(t); liste.append(a);
  }
  devant.append(el("h2", "", theme), el("p", "intro", liste.children.length > 1 ? "Des simulations à manipuler toi-même." : "Une simulation à manipuler toi-même."), liste); ecran.append(devant); zoneSims.append(ecran);
}
/* Les fiches */
const zoneFiches = document.getElementById("liste-fiches");
for (const f of SITE.fiches) {
  const d = el("div", "fiche"), t = el("div"), b = el("div", "boutons"), lire = el("a", "bouton leger", "Lire"), prendre = el("a", "bouton", "Télécharger");
  t.append(el("h3", "", f.titre), el("p", "", f.texte)); lire.href = prendre.href = f.fichier; prendre.download = f.fichier;
  lire.setAttribute("aria-label", "Lire " + f.titre); prendre.setAttribute("aria-label", "Télécharger " + f.titre); b.append(lire, prendre); d.append(t, b); zoneFiches.append(d);
}
if (!SITE.fiches.length) zoneFiches.append(el("p", "vide", "Bientôt en ligne."));
dessinerApercus();

/* Un cran de molette, un glissement du doigt ou une touche = un écran.
   Un écran plus long que la fenêtre défile d'abord normalement jusqu'à son bord. */
const ecrans = [...document.querySelectorAll(".ecran")], actif = () => innerHeight >= 520 && document.documentElement.classList.contains("anime");
const courant = () => { const m = innerHeight / 2, i = ecrans.findIndex(e => { const b = e.getBoundingClientRect(); return b.top <= m && b.bottom > m; }); return i < 0 ? 0 : i; };
const reste = (i, sens) => { const b = ecrans[i].getBoundingClientRect(); return b.height > innerHeight + 4 && (sens > 0 ? b.bottom > innerHeight + 4 : b.top < -4); };
const viser = (i, sens = 1) => { const e = ecrans[i]; scrollTo({ top: sens > 0 ? e.offsetTop : e.offsetTop + Math.max(0, e.offsetHeight - innerHeight) }); };
let libre = 0, dernier = 0, doigt = null;
addEventListener("wheel", ev => {
  if (!actif() || ev.ctrlKey || Math.abs(ev.deltaY) < Math.abs(ev.deltaX)) return;
  const i = courant(), sens = Math.sign(ev.deltaY); if (!ecrans[i + sens] || reste(i, sens)) return; ev.preventDefault();
  const t = performance.now(), elan = t - dernier < 90 && Math.abs(ev.deltaY) < 60; dernier = t;
  if (t < libre || elan && libre || Math.abs(ev.deltaY) < 4) return;
  libre = t + 700; viser(i + sens, sens);
}, { passive: false });
addEventListener("touchstart", ev => { doigt = actif() && ev.touches.length === 1 ? { x: ev.touches[0].clientX, y: ev.touches[0].clientY, i: courant(), de: scrollY, d: 0, pris: null } : null; }, { passive: true });
addEventListener("touchmove", ev => {
  if (!doigt || ev.touches.length > 1) { doigt = null; return; }
  const d = doigt.y - ev.touches[0].clientY; doigt.d = d;
  if (doigt.pris === null) { if (Math.abs(d) < 3) return; const s = Math.sign(d); doigt.pris = Math.abs(d) >= Math.abs(doigt.x - ev.touches[0].clientX) && !!ecrans[doigt.i + s] && !reste(doigt.i, s); }
  if (!doigt.pris || !ev.cancelable) return; ev.preventDefault(); scrollTo({ top: doigt.de + d, behavior: "instant" });
}, { passive: false });
const lacher = () => { if (doigt?.pris) { const s = Math.sign(doigt.d), loin = Math.abs(doigt.d) > 36 && ecrans[doigt.i + s]; if (loin) viser(doigt.i + s, s); else scrollTo({ top: doigt.de }); } doigt = null; };
addEventListener("touchend", lacher); addEventListener("touchcancel", lacher);
addEventListener("keydown", ev => {
  const s = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[ev.key]; if (!s || !actif() || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const i = courant(); if (!ecrans[i + s] || reste(i, s)) return; ev.preventDefault(); if (performance.now() < libre) return; libre = performance.now() + 500; viser(i + s, s);
});
/* Si on s'arrête entre deux écrans (barre de défilement, élan), on se cale sur le plus proche */
addEventListener("scrollend", () => { if (!actif() || doigt) return; const i = courant(), b = ecrans[i].getBoundingClientRect(); if (b.top > 3) viser(i); else if (b.bottom < innerHeight - 3 && b.top < -3) viser(i, -1); });
