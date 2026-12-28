const $ = i => document.getElementById(i), hasard = n => Math.floor(Math.random() * n), portes = [...$("portes").children];
/* Les trois portes en 3D : on peut les toucher, ou utiliser les boutons en dessous */
const hote = $("scene"), s3 = typeof THREE === "undefined" ? null : scene3D(hote, { oeil: [0, 1.2, 10.2], cible: [0, -.05, 0], cadre: 1.5, azimut: .5, polaire: [1.05, 1.55] });
const decor = s3 && (() => {
  const mat = (nom, o = {}) => new THREE.MeshStandardMaterial({ color: teinte(nom), roughness: .45, ...o }), bloc = (g, m, x, y, z, parent) => { const b = new THREE.Mesh(g, m); b.position.set(x, y, z); parent.add(b); return b; }, boite = (a, b, c) => new THREE.BoxGeometry(a, b, c);
  bloc(boite(8.6, .1, 3.6), mat("--trait"), 0, -1.75, -.3, s3.scene);
  const voiture = () => {
    const g = new THREE.Group(), rouge = mat("--trace", { metalness: .3, roughness: .3 }), noir = mat("--fond");
    bloc(boite(1.15, .34, 1.5), rouge, 0, .38, 0, g); bloc(boite(.95, .32, .8), rouge, 0, .7, -.12, g); bloc(boite(.82, .22, .82), mat("--accent", { roughness: .1 }), 0, .7, -.1, g);
    for (const x of [-.55, .55]) for (const z of [-.48, .48]) bloc(new THREE.CylinderGeometry(.22, .22, .16, 24), noir, x, .22, z, g).rotation.z = Math.PI / 2;
    for (const x of [-.38, .38]) bloc(new THREE.SphereGeometry(.09, 16, 12), new THREE.MeshBasicMaterial({ color: teinte("--encre") }), x, .42, .75, g);
    return g;
  };
  const chevre = () => {
    const g = new THREE.Group(), poil = mat("--encre"), corne = mat("--doux");
    bloc(new THREE.CapsuleGeometry(.3, .55, 8, 20), poil, 0, .75, -.15, g).rotation.x = Math.PI / 2;
    for (const x of [-.17, .17]) for (const z of [-.45, .15]) bloc(new THREE.CylinderGeometry(.06, .05, .5, 12), poil, x, .25, z, g);
    bloc(new THREE.CylinderGeometry(.13, .17, .45, 16), poil, 0, 1.05, .28, g).rotation.x = .5;
    const tete = bloc(new THREE.CapsuleGeometry(.16, .22, 8, 16), poil, 0, 1.32, .48, g); tete.rotation.x = 1.15;
    for (const c of [-1, 1]) {
      bloc(new THREE.ConeGeometry(.05, .38, 12), corne, c * .1, 1.6, .3, g).rotation.set(-.6, 0, -c * .25);
      bloc(new THREE.ConeGeometry(.07, .26, 12), poil, c * .26, 1.36, .36, g).rotation.z = -c * 1.9;
      bloc(new THREE.SphereGeometry(.035, 10, 8), new THREE.MeshBasicMaterial({ color: teinte("--fond") }), c * .12, 1.4, .56, g);
    }
    bloc(new THREE.ConeGeometry(.07, .24, 12), corne, 0, 1.08, .6, g).rotation.x = Math.PI; return g;
  };
  return [0, 1, 2].map(i => {
    const g = new THREE.Group(); g.position.x = (i - 1) * 2.75; s3.scene.add(g);
    const cadre = mat("--accent", { emissive: teinte("--accent"), emissiveIntensity: .25 }), mur = mat("--carte", { side: THREE.DoubleSide });
    for (const x of [-1.03, 1.03]) bloc(boite(.14, 3.5, .22), cadre, x, 0, 0, g); bloc(boite(2.2, .14, .22), cadre, 0, 1.75, 0, g);
    bloc(boite(2, 3.4, .05), mur, 0, 0, -2, g); bloc(boite(2.1, .05, 2), mur, 0, 1.72, -1.05, g); for (const x of [-1.03, 1.03]) bloc(boite(.05, 3.4, 2), mur, x, 0, -1.05, g);
    const lampe = new THREE.PointLight(0xffffff, 9, 6); lampe.position.set(0, 1.2, -.5); lampe.visible = false; g.add(lampe);
    const gond = new THREE.Group(); gond.position.set(-.96, 0, .02); g.add(gond);
    const panneau = bloc(boite(1.92, 3.38, .1), mat("--maille", { roughness: .5 }), .96, 0, 0, gond); panneau.userData.porte = i;
    bloc(new THREE.SphereGeometry(.09, 20, 14), mat("--trace", { metalness: .5, roughness: .2 }), 1.7, -.1, .12, gond);
    const toile = document.createElement("canvas"); toile.width = toile.height = 256; const tex = new THREE.CanvasTexture(toile); tex.colorSpace = THREE.SRGBColorSpace;
    bloc(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true }), .96, .55, .06, gond);
    const ecrire = () => { const c = toile.getContext("2d"); c.clearRect(0, 0, 256, 256); c.font = "600 190px Oxanium, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = couleur("--encre"); c.fillText(i + 1, 128, 138); tex.needsUpdate = true; s3.rendre(); };
    ecrire(); document.fonts?.load("600 190px Oxanium").then(ecrire);
    const lots = [voiture(), chevre()]; lots.forEach(l => { l.position.set(0, -1.68, -1); l.rotation.y = -.45; l.visible = false; g.add(l); });
    return { gond, cadre, lampe, lots, panneau, angle: 0 };
  });
})();
/* Remet la scène dans l'état du jeu : portes ouvertes, choix du joueur, voiture qui avance si elle est montrée */
let arret;
function montrer(ouvertes = []) {
  if (!s3) return;
  decor.forEach((d, i) => { d.but = ouvertes.includes(i) ? -1.65 : 0; if (d.but) { d.lots[0].visible = i === prix; d.lots[1].visible = i !== prix; d.lampe.visible = true; } const c = teinte(i === choix ? "--trace" : "--accent"); d.cadre.color.copy(c); d.cadre.emissive.copy(c); d.cadre.emissiveIntensity = i === choix ? .7 : .25; });
  arret?.();
  arret = s3.animer(dt => {
    let bouge = false;
    for (const d of decor) {
      const ecart = d.but - d.angle; d.angle += calme ? ecart : ecart * Math.min(1, dt * 6); if (Math.abs(ecart) > .004) bouge = true; else d.angle = d.but;
      d.gond.rotation.y = d.angle; d.lots[0].position.z = -1 + Math.abs(d.angle) / 1.65 * .9;
      if (!d.angle && !d.but) { d.lots.forEach(l => l.visible = false); d.lampe.visible = false; }
    }
    return bouge;
  });
}
if (s3) {
  $("portes").classList.add("compact");
  const rayon = new THREE.Raycaster(), souris = new THREE.Vector2(); let debut;
  const visee = ev => { const b = s3.toile.getBoundingClientRect(); souris.set((ev.clientX - b.left) / b.width * 2 - 1, 1 - (ev.clientY - b.top) / b.height * 2); rayon.setFromCamera(souris, s3.camera); return rayon.intersectObjects(decor.map(d => d.panneau))[0]?.object.userData.porte; };
  s3.toile.addEventListener("pointerdown", ev => debut = [ev.clientX, ev.clientY]);
  s3.toile.addEventListener("pointerup", ev => { if (!debut || Math.hypot(ev.clientX - debut[0], ev.clientY - debut[1]) > 8) return; const i = visee(ev); if (i !== undefined && !portes[i].disabled) portes[i].click(); });
  s3.toile.addEventListener("pointermove", ev => { if (!ev.buttons) { const i = visee(ev); s3.toile.style.cursor = i !== undefined && !portes[i].disabled ? "pointer" : ""; } });
} else hote.remove();

let prix, choix, ouverte, n = 0, change = 0, suite = [];
function nouvelle() {
  prix = hasard(3); choix = ouverte = null;
  portes.forEach((p, i) => { p.className = ""; p.textContent = i + 1; p.disabled = false; });
  $("dit").textContent = "Choisis une porte."; $("decision").hidden = true; $("encore").hidden = true; montrer();
}
portes.forEach((p, i) => p.onclick = () => {
  choix = i; const libres = [0, 1, 2].filter(k => k !== choix && k !== prix); ouverte = libres[hasard(libres.length)];
  portes.forEach(q => q.disabled = true); p.classList.add("choisie");
  portes[ouverte].classList.add("ouverte"); portes[ouverte].textContent = "Chèvre";
  $("dit").textContent = `L'animateur ouvre la porte ${ouverte + 1}. Tu changes ?`; $("decision").hidden = false; montrer([ouverte]);
});
function fin(changer) {
  if (changer) { portes[choix].classList.remove("choisie"); choix = 3 - choix - ouverte; portes[choix].classList.add("choisie"); }
  portes.forEach((p, i) => { p.classList.add("ouverte"); p.textContent = i === prix ? "Voiture" : "Chèvre"; });
  $("dit").textContent = choix === prix ? "Gagné !" : "Perdu."; $("decision").hidden = true; $("encore").hidden = false; montrer([0, 1, 2]);
}
$("changer").onclick = () => fin(true); $("garder").onclick = () => fin(false); $("encore").onclick = nouvelle;

function dessine() {
  const g = graphe($("g"), { x: [0, Math.max(100, n)], y: [0, 100], nomX: "Nombre de parties", nomY: "Parties gagnées (%)" });
  const max = Math.max(100, n);
  g.ligne([[0, 200 / 3], [max, 200 / 3]], "--doux", 1.5, [5, 5]); g.ligne([[0, 100 / 3], [max, 100 / 3]], "--doux", 1.5, [5, 5]);
  g.ligne(suite.map(([k, c]) => [k, 100 * c / k]), "--accent", 3); g.ligne(suite.map(([k, c]) => [k, 100 - 100 * c / k]), "--trace", 3);
  $("r").innerHTML = n ? `Sur ${nombre(n, 0)} parties : <strong>${nombre(100 * change / n, 1)} %</strong> gagnées en changeant, ${nombre(100 - 100 * change / n, 1)} % en gardant.` : "Lance des parties pour voir les fréquences se stabiliser.";
}
function lancer(k) {   // changer gagne exactement quand le premier choix était mauvais
  for (let i = 0; i < k; i++) { n++; if (hasard(3) !== hasard(3)) change++; suite.push([n, change]); }
  dessine();
}
$("cent").onclick = () => lancer(100); $("mille").onclick = () => lancer(1000);
$("zero").onclick = () => { n = change = 0; suite = []; dessine(); };
addEventListener("resize", dessine); document.fonts?.ready.then(dessine); nouvelle(); dessine();
