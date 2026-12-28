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

/* Surface z = f(x, y) qui ondule, et son plan tangent en un point qui se promène. On la fait tourner en glissant. */
const zone = document.getElementById("courbe"), s3 = typeof THREE === "undefined" ? null : scene3D(zone, { oeil: [3.4, 6, 12.6], cible: [0, -.1, 0], cadre: 1.25, polaire: [.6, 1.35] });
if (!s3) zone.remove();
else {
  let t = 0; const R = 4.6, phi = [0, 0];
  const f = (x, y) => .78 * Math.sin(x + phi[0]) * Math.cos(.8 * y) + .3 * Math.sin(.6 * x + y + phi[1]);
  const fx = (x, y) => .78 * Math.cos(x + phi[0]) * Math.cos(.8 * y) + .18 * Math.cos(.6 * x + y + phi[1]), fy = (x, y) => -.624 * Math.sin(x + phi[0]) * Math.sin(.8 * y) + .3 * Math.cos(.6 * x + y + phi[1]);
  s3.scene.fog = new THREE.Fog(teinte("--fond"), 11, 21);
  const eclat = new THREE.PointLight(teinte("--accent"), 60, 14); eclat.position.set(-3, 3.4, 2); s3.scene.add(eclat);
  const surface = s3.nappe((u, v) => { const x = R * (2 * u - 1), y = R * (2 * v - 1); return [x, f(x, y), y]; }, h => (h + 1) / 2, { nu: 72, nv: 72, pas: 2, fond: "--fond" });
  let a = 0, b = 0; const L = 1.15, tangent = (h, k) => [a + h, f(a, b) + fx(a, b) * h + fy(a, b) * k + .03, b + k];
  const plan = s3.nappe((u, v) => tangent(L * (2 * u - 1), L * (2 * v - 1)), () => 1, { nu: 2, nv: 2, pas: 2, haut: "--trace", fond: "--trace", alpha: .4 }), bord = s3.ligne([[0, 0, 0], [1, 0, 0]], "--trace", 3), point = s3.boule("--encre", .11);
  const placer = () => {
    phi[0] = t * .22; phi[1] = -t * .3; a = 2.3 * Math.sin(t * .31 + .9); b = 1.9 * Math.cos(t * .23 + .6);
    surface.maj(); plan.maj(); bord.maj([[-L, -L], [L, -L], [L, L], [-L, L], [-L, -L]].map(p => tangent(...p))); point.position.set(...tangent(0, 0));
  };
  placer();
  if (!calme) { s3.controle.autoRotate = true; s3.controle.autoRotateSpeed = .5; s3.animer(dt => { t += dt; placer(); }); }
}
