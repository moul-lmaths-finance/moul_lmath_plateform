/* Construit la page d'accueil à partir de contenu.js */
const el = (balise, classe, texte) => { const e = document.createElement(balise); if (classe) e.className = classe; if (texte) e.textContent = texte; return e; };

document.title = SITE.nom + " : fiches et simulations";
document.querySelectorAll("[data-nom]").forEach(e => e.textContent = SITE.nom);
document.getElementById("texte-apropos").textContent = SITE.apropos;
document.getElementById("insta").href = SITE.instagram;

const creer = {
  simulations(s) {
    const a = el("a", "carte"); a.href = s.fichier + location.search;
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
    barre.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.textContent === theme));
  };
  for (const t of ["Tout", ...new Set(SITE[sorte].map(x => x.theme))]) {
    const b = el("button", "", t); b.type = "button"; b.onclick = () => afficher(t); barre.append(b);
  }
  afficher("Tout");
}

/* Tangente qui glisse le long de f(x) = sin(x) + x/3 */
const f = x => Math.sin(x) + x / 3, df = x => Math.cos(x) + 1 / 3, cv = document.getElementById("courbe");
const dessiner = a => {
  const g = graphe(cv, { x: [-3.6, 6.6], y: [-2.6, 3.6], nu: true });
  g.courbe(f, "--trace", 3.5);
  const L = 1.9 / Math.hypot(1, df(a));
  g.ligne([[a - L, f(a) - L * df(a)], [a + L, f(a) + L * df(a)]], "--accent", 3);
  g.point(a, f(a), "--encre", 6);
};
if (matchMedia("(prefers-reduced-motion:reduce)").matches) { dessiner(0.6); addEventListener("resize", () => dessiner(0.6)); }
else (function boucle(t) { dessiner(1.5 - 4 * Math.cos(t / 3500)); requestAnimationFrame(boucle); })(0);
