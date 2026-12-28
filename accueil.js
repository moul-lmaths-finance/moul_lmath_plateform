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
