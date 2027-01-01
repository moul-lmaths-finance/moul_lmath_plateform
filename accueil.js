/* Construit la page d'accueil à partir de contenu.js */
const el = (balise, classe, texte) => { const e = document.createElement(balise); if (classe) e.className = classe; if (texte) e.textContent = texte; return e; };

/* Grand titre en Darija (écrit de droite à gauche) */
const darija = (balise, classe, texte) => { const e = el(balise, "darija " + classe, texte); e.dir = "rtl"; e.lang = "ary"; return e; };
const titreTheme = (balise, theme) => SITE.themes[theme] ? darija(balise, "", SITE.themes[theme]) : el(balise, "", theme);

document.title = SITE.nom + ": notes and simulations";
document.querySelectorAll("[data-nom]").forEach(e => e.textContent = SITE.nom);
document.getElementById("texte-apropos").textContent = SITE.apropos;
document.getElementById("insta").href = SITE.instagram;

/* Petit dessin en haut de chaque carte. Une simulation sans dessin ici s'affiche simplement sans image. */
const apercus = {
  "limits.html"(cv) {
    const g = graphe(cv, { x: [-14, 14], y: [-.45, 1.3], nu: true }); g.ligne([[-14, 1], [14, 1]], "--accent", 1.6, [5, 5]); g.courbe(x => Math.abs(x) < 1e-6 ? 1 : Math.sin(x) / x, "--trace", 2.6); g.point(0, 1, "--accent", 5);
  },
  "ivt.html"(cv) {
    const g = graphe(cv, { x: [-2.3, 2.3], y: [-4, 5], nu: true }); g.ligne([[-2.3, .6], [2.3, .6]], "--accent", 1.8, [6, 5]); g.courbe(x => .6 * x ** 3 - .3 * x + .2, "--trace", 2.8); g.point(1.03, .6, "--accent", 5);
  },
  "function-study.html"(cv) {
    const g = graphe(cv, { x: [-2.3, 2.3], y: [-3.4, 3.4], nu: true }), f = x => x ** 3 - 3 * x; g.ligne([[-1.7, 2], [-.3, 2]], "--encre", 1.6); g.ligne([[.3, -2], [1.7, -2]], "--encre", 1.6); g.courbe(f, "--trace", 2.8); g.point(-1, 2, "--accent", 4.5); g.point(1, -2, "--accent", 4.5);
  },
  "ln-exp.html"(cv) {
    const g = graphe(cv, { x: [-3, 4], y: [-3, 4], nu: true }); g.ligne([[-3, -3], [4, 4]], "--maille", 1.4, [5, 5]); g.courbe(Math.exp, "--trace", 2.6); g.ligne(Array.from({ length: 90 }, (_, i) => [Math.exp(-3.2 + i * .053), -3.2 + i * .053]), "--accent", 2.6);
  },
  "differential-equations.html"(cv) {
    const g = graphe(cv, { x: [0, 5], y: [-3.4, 3.4], nu: true }); for (const c of [-3, -1.5, 1.5, 3]) g.courbe(x => c * Math.exp(-.8 * x), c === 3 ? "--trace" : "--maille", c === 3 ? 2.8 : 1.5); g.ligne([[0, 0], [5, 0]], "--accent", 1.8, [6, 5]);
  },
  "complex-numbers.html"(cv) {
    const r = cv.clientWidth / cv.clientHeight, g = graphe(cv, { x: [-1.3 * r, 1.3 * r], y: [-1.3, 1.3], nu: true }); g.ligne(Array.from({ length: 73 }, (_, i) => [Math.cos(i * 5 * Math.PI / 180), Math.sin(i * 5 * Math.PI / 180)]), "--maille", 1.5); for (const [t, c] of [[25, "--trace"], [115, "--accent"]]) { const z = [Math.cos(t * Math.PI / 180), Math.sin(t * Math.PI / 180)]; g.ligne([[0, 0], z], c, 2.6); g.point(...z, c, 4.5); }
  },
  "medical-test.html"(cv) {
    const g = graphe(cv, { x: [0, 12], y: [0, 8], nu: true }); for (let i = 0; i < 96; i++) g.point(i % 12 + .5, Math.floor(i / 12) + .5, [17, 70].includes(i) ? "--accent" : [5, 31, 44, 58, 83, 90].includes(i) ? "--trace" : "--trait", 2.4);
  },
  "two-envelopes.html"(cv) {
    const g = graphe(cv, { x: [0, 10], y: [0, 6], nu: true }); [[.6, "--trace"], [5.4, "--accent"]].forEach(([x, c]) => { g.ligne([[x, 1.2], [x, 4.8], [x + 4, 4.8], [x + 4, 1.2], [x, 1.2]], c, 2.4); g.ligne([[x, 4.8], [x + 2, 2.9], [x + 4, 4.8]], c, 2.4); });
  },
  "coupon-collector.html"(cv) {
    const g = graphe(cv, { x: [0, 6], y: [0, 4], nu: true }); for (let i = 0; i < 24; i++) { const x = i % 6, y = Math.floor(i / 6), v = ![3, 10, 17, 20].includes(i); g.aire([[x + .1, y + .9], [x + .88, y + .9]], [[x + .1, y + .12], [x + .88, y + .12]], v ? i % 5 ? "--accent" : "--trace" : "--trait", v ? .9 : .4); }
  },
  "stop-at-a-girl.html"(cv) {
    const g = graphe(cv, { x: [0, 5], y: [0, 4], nu: true }); [2, 0, 1, 3].forEach((b, i) => { for (let k = 0; k <= b; k++) if (k === b) g.point(k + .6, 3.5 - i, "--trace", 5); else g.aire([[k + .38, 3.78 - i], [k + .82, 3.78 - i]], [[k + .38, 3.22 - i], [k + .82, 3.22 - i]], "--maille", 1); });
  },
  "random-walk-gbm.html"(cv) {
    const g = graphe(cv, { x: [0, 30], y: [-5.5, 7.5], nu: true }), p = "111001101011110100011101101110"; let y = 0; g.ligne([[0, 0], ...[...p].map((c, i) => [i + 1, y += c === "1" ? 1 : -1])].map(([a, b]) => [a, b * .8]), "--accent", 2.5); y = 0; g.ligne([[0, 0], ...[...p].reverse().map((c, i) => [i + 1, y += (i * 7) % 3 ? -.9 : 1.3])], "--trace", 1.5);
  },
  "monte-carlo.html"(cv) {
    const g = graphe(cv, { x: [0, 60], y: [-1.6, 1.6], nu: true }), x = Array.from({ length: 60 }, (_, i) => i + 1); g.aire(x.map(k => [k, 1.9 / Math.sqrt(k)]), x.map(k => [k, -1.9 / Math.sqrt(k)]), "--maille", .3); g.ligne([[0, 0], [60, 0]], "--accent", 2, [6, 5]); g.ligne(x.map(k => [k, 1.5 * Math.sin(k * 1.7) / Math.sqrt(k) * Math.cos(k * .23)]), "--trace", 2.5);
  },
  "long-term-clt.html"(cv) {
    const g = graphe(cv, { x: [-3.2, 3.2], y: [0, 1.1], nu: true }), f = x => Math.exp(-x * x / 2); for (let i = -7; i <= 7; i++) g.barre(i * .42 - .21, i * .42 + .21, f(i * .42), i < -2 ? "--perte" : "--trace", .85); g.courbe(f, "--accent", 2.6);
  },
  "plus-minus-ten.html"(cv) {
    const g = graphe(cv, { x: [0, 40], y: [0, 125], nu: true }); let s = 100; g.ligne([[0, 100], [40, 100]], "--trait", 1.5, [5, 5]); g.ligne([[0, 100], ...Array.from({ length: 40 }, (_, i) => [i + 1, s *= i % 2 ? .82 : 1.18])], "--trace", 2);
  },
  "ponzi.html"(cv) {
    const g = graphe(cv, { x: [0, 10], y: [0, 7], nu: true }); for (let l = 0; l < 4; l++) for (let k = 0; k <= l * 2; k++) g.point(5 + (k - l) * 1.25, 6.2 - l * 1.7, l ? l === 3 ? "--trait" : "--trace" : "--accent", l ? 4 : 5.5);
  },
  "options.html"(cv) {
    const g = graphe(cv, { x: [0, 10], y: [-.6, 5], nu: true }); g.ligne([[0, 4.4], [5, 0], [10, 0]], "--trace", 3); g.ligne([[0, .12], [5, .12], [10, 4.5]], "--accent", 3);
  },
  "hedging.html"(cv) {
    const g = graphe(cv, { x: [0, 10], y: [-1.6, 2], nu: true }), f = x => Math.sin(x * .9) * .8 + .25 * Math.sin(x * 3.1) + .1 * x - .5; g.courbe(f, "--trace", 6); g.ligne(Array.from({ length: 14 }, (_, i) => [i * 10 / 13, f(i * 10 / 13)]), "--accent", 2);
  },
  "derivee.html"(cv) {
    const g = graphe(cv, { x: [-.4, 3.3], y: [-1, 8], nu: true }), f = x => .7 * x * x + .4, p = Array.from({ length: 30 }, (_, i) => 2 * i / 29); g.aire(p.map(x => [x, f(x)]), p.map(x => [x, 0]), "--trace", .4); g.courbe(x => f(2) + 2.8 * (x - 2), "--accent", 2); g.courbe(f, "--trace", 2.8); g.point(2, f(2), "--encre", 4.5);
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
    t.append(darija("h3", "", s.darija), el("p", "", s.titre)); a.append(t); liste.append(a);
  }
  devant.append(titreTheme("h2", theme), el("p", "intro", theme + (liste.children.length > 1 ? ": simulations to play with yourself." : ": a simulation to play with yourself.")), liste); ecran.append(devant); zoneSims.append(ecran);
}
/* Les fiches, regroupées par thème : le titre ouvre le PDF, le bouton le télécharge */
const zoneFiches = document.getElementById("liste-fiches");
for (const theme of new Set(SITE.fiches.map(f => f.theme))) {
  const bloc = el("div", "groupe"); bloc.append(titreTheme("h3", theme));
  for (const f of SITE.fiches.filter(f => f.theme === theme)) {
    const d = el("div", "fiche"), lire = el("a", "titre-fiche"), prendre = el("a", "telecharger", "Download"); lire.href = prendre.href = f.fichier; prendre.download = f.fichier; prendre.setAttribute("aria-label", "Download " + f.titre); lire.append(darija("span", "", f.darija), el("small", "", f.titre)); d.append(prendre, lire); bloc.append(d);
  }
  zoneFiches.append(bloc);
}
if (!SITE.fiches.length) zoneFiches.append(el("p", "vide", "Coming soon."));
dessinerApercus();
