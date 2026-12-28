const P = n => { let q = 1; for (let i = 0; i < n; i++) q *= (365 - i) / 365; return 1 - q; };
const cv = document.getElementById("g"), test = document.getElementById("test"), dit = document.getElementById("dit"), nouveau = document.getElementById("nouveau"); let groupe = 0;
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], LONG = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const jours = LONG.flatMap((n, m) => Array.from({ length: n }, (_, j) => ({ m, j, nom: `${j + 1 === 1 ? "1er" : j + 1} ${MOIS[m]}` })));
const place = d => [(jours[d].j - 15) * .3, (jours[d].m - 5.5) * .52];
let dates; const nouvelles = () => dates = Array.from({ length: 80 }, () => Math.floor(Math.random() * 365)); nouvelles();
const vues = deuxVues(cv, { oeil: [-2.2, 7.6, 9.8], cadre: 1.5, azimut: 1.1, cible: [-.3, -.2, 0], polaire: [.2, 1.35] }, s => {
  const cases = new THREE.InstancedMesh(new THREE.BoxGeometry(.25, .06, .44), new THREE.MeshStandardMaterial({ roughness: .6 }), 365), M = new THREE.Matrix4();
  jours.forEach((_, d) => { const [x, z] = place(d); cases.setMatrixAt(d, M.makeTranslation(x, 0, z)); cases.setColorAt(d, teinte("--trait")); });
  const gens = new THREE.InstancedMesh(new THREE.BoxGeometry(.2, .3, .3), new THREE.MeshStandardMaterial({ roughness: .35 }), 80); gens.frustumCulled = false; s.scene.add(cases, gens);
  for (let i = 0; i < 80; i++) gens.setColorAt(i, teinte("--accent"));
  ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."].forEach((n, m) => s.texte(n, [-5.1, 0, (m - 5.5) * .52], m % 3 ? "large" : ""));
  for (const j of [1, 10, 20, 31]) s.texte(j, [(j - 16) * .3, 0, 3.3]);
  return { cases, gens, y: new Float32Array(80).fill(9) };
}, ["Calendrier 3D", "Courbe"]);
/* Chaque personne tombe sur son jour ; les dates communes s'empilent et changent de couleur */
let arret;
function poser() {
  const { cases, gens, y } = vues.objets, pile = {}, rang = [], M = new THREE.Matrix4(), libre = teinte("--trait"), seul = teinte("--accent"), commun = teinte("--trace");
  for (let i = 0; i < groupe; i++) { const d = dates[i]; rang[i] = pile[d] = (pile[d] || 0) + 1; }
  jours.forEach((_, d) => cases.setColorAt(d, pile[d] > 1 ? commun : libre)); cases.instanceColor.needsUpdate = true;
  for (let i = 0; i < groupe; i++) gens.setColorAt(i, pile[dates[i]] > 1 ? commun : seul);
  gens.instanceColor.needsUpdate = true; gens.count = groupe; for (let i = groupe; i < 80; i++) y[i] = 5 + (i - groupe) * .12;
  const placer = () => { for (let i = 0; i < groupe; i++) { const [x, z] = place(dates[i]); gens.setMatrixAt(i, M.makeTranslation(x, y[i], z)); } gens.instanceMatrix.needsUpdate = true; vues.s.rendre(); };
  arret?.();
  arret = vues.s.animer(dt => { let bouge = false; for (let i = 0; i < groupe; i++) { const but = .19 + (rang[i] - 1) * .33; y[i] = calme ? but : Math.max(but, y[i] - dt * 7); if (y[i] > but) bouge = true; } placer(); return bouge; });
  const communs = Object.keys(pile).filter(d => pile[d] > 1);
  dit.textContent = communs.length ? `Dans ce groupe : ${communs.slice(0, 2).map(d => `${pile[d]} personnes le ${jours[d].nom}`).join(", ")}${communs.length > 2 ? ` et ${communs.length - 2} autre${communs.length > 3 ? "s" : ""} date${communs.length > 3 ? "s" : ""} commune${communs.length > 3 ? "s" : ""}` : ""}.` : "Dans ce groupe, toutes les dates sont différentes.";
}
vues.auChangement = reglages(({ n }) => {
  const change = n !== groupe; if (change) test.textContent = ""; groupe = n; dit.hidden = nouveau.hidden = !vues.en3D;
  if (vues.en3D) poser();
  else {
    const g = graphe(cv, { x: [0, 80], y: [0, 100], nomX: "Nombre de personnes", nomY: "Probabilité (%)" });
    g.ligne([[0, 50], [80, 50]], "--doux", 1.5, [5, 5]); g.ligne(Array.from({ length: 80 }, (_, i) => [i + 1, 100 * P(i + 1)]), "--trace", 3);
    g.ligne([[n, 0], [n, 100 * P(n)]], "--accent", 2); g.point(n, 100 * P(n), "--accent", 7);
  }
  document.getElementById("r").innerHTML = `Avec ${n} personnes : <strong>${nombre(100 * P(n), 1)} %</strong> de chances d'avoir au moins un anniversaire commun.`;
});
nouveau.onclick = () => { nouvelles(); vues.objets.y.forEach((_, i, y) => y[i] = 3 + i * .12); poser(); };
document.getElementById("tirer").onclick = () => {
  let ok = 0;
  for (let k = 0; k < 1000; k++) { const vus = new Set(); for (let i = 0; i < groupe; i++) vus.add(Math.floor(Math.random() * 365)); if (vus.size < groupe) ok++; }
  test.textContent = `Sur 1 000 groupes tirés au hasard, ${nombre(ok, 0)} ont une date commune (${nombre(ok / 10, 1)} %).`;
};
