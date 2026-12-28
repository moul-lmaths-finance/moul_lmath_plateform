const S0 = 100, PAS = 250, N = 40, cv = document.getElementById("g"); let Z;
const normale = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
const tirer = () => Z = Array.from({ length: N }, () => Array.from({ length: PAS }, normale));
tirer();
const X = mois => (mois - 6) * .72, Zc = k => 2.7 - 5.4 * k / (N - 1);  // une trajectoire par rangée, la plus basse devant
const vues = deuxVues(cv, { oeil: [-6.8, 4.6, 13.6], cible: [-.1, -.6, 0], cadre: 1.22, azimut: 1.2 }, s => {
  const fils = new THREE.LineSegments2(new THREE.LineSegmentsGeometry(), new THREE.LineMaterial({ vertexColors: true, linewidth: 1.8 })); fils.frustumCulled = false;
  const bouts = new THREE.InstancedMesh(new THREE.SphereGeometry(.085, 14, 10), new THREE.MeshBasicMaterial(), N); bouts.frustumCulled = false; s.scene.add(fils, bouts);
  s.ligne([[X(0), -2.3, 2.9], [X(12), -2.3, 2.9], [X(12), -2.3, -2.9], [X(0), -2.3, -2.9], [X(0), -2.3, 2.9]], "--trait", 1.5);
  for (const m of [0, 3, 6, 9, 12]) s.texte(m, [X(m), -2.65, 3.1]);
  s.texte("Mois", [X(6), -3.15, 3.3]); s.texte("Cours (DH)", [X(0), 2.75, 2.9]);
  let m = 0, haut = 160; const Y = p => p / haut * 4.7 - 2.3;
  const o = { fils, bouts, Y, regler: (a, b) => { m = a; haut = b; }, part: 1, reperes: [0, 1, 2, 3].map(() => s.texte("", null)),
    moyenne: s.nappe((u, v) => [X(12 * u), Y(S0 * Math.exp(m * u)), 2.9 - 5.8 * v], () => 1, { nu: 24, nv: 8, pas: 8, alpha: .22 }), bord: s.ligne([[0, 0, 0], [1, 0, 0]], "--accent", 4), cent: s.ligne([[0, 0, 0], [1, 0, 0]], "--doux", 1.5, { tirets: .12 }) };
  return o;
});
const montrer = part => { const o = vues.objets; o.part = part; o.fils.geometry.instanceCount = Math.floor(part * PAS / 2) * N; o.bouts.visible = part >= 1; vues.s.rendre(); };
function dessiner3D(chemins, m, haut) {
  const o = vues.objets, tries = [...chemins].sort((a, b) => a[PAS][1] - b[PAS][1]), pos = [], col = [], dessus = teinte("--trace"), dessous = teinte("--perte"), M = new THREE.Matrix4();
  o.regler(m, haut);
  for (let i = 0; i < PAS; i += 2) tries.forEach((c, k) => { const t = c[PAS][1] < S0 ? dessous : dessus; for (const [x, y] of [c[i], c[i + 2]]) { pos.push(X(x), o.Y(y), Zc(k)); col.push(t.r, t.g, t.b); } });
  o.fils.geometry.dispose(); o.fils.geometry = new THREE.LineSegmentsGeometry(); o.fils.geometry.setPositions(pos); o.fils.geometry.setColors(col);
  tries.forEach((c, k) => { o.bouts.setMatrixAt(k, M.makeTranslation(X(12), o.Y(c[PAS][1]), Zc(k))); o.bouts.setColorAt(k, c[PAS][1] < S0 ? dessous : dessus); });
  o.bouts.instanceMatrix.needsUpdate = o.bouts.instanceColor.needsUpdate = true;
  o.moyenne.maj(); o.bord.maj(Array.from({ length: 25 }, (_, i) => [X(i / 2), o.Y(S0 * Math.exp(m * i / 24)), 2.9]));
  o.cent.maj([[X(0), o.Y(S0), 2.9], [X(12), o.Y(S0), 2.9], [X(12), o.Y(S0), -2.9]]);
  const pas = [50, 100, 200, 400, 800].find(p => haut / p < 5);
  o.reperes.forEach((r, i) => { const v = (i + 1) * pas; r.e.textContent = v; r.pos = v <= haut ? [X(0) - .4, o.Y(v), 2.9] : null; });
  montrer(o.part);
}
const maj = vues.auChangement = reglages(({ mu, sigma }) => {
  const m = mu / 100, s = sigma / 100, dt = 1 / PAS;
  const chemins = Z.map(z => { let x = 0; return [[0, S0], ...z.map((e, i) => { x += (m - s * s / 2) * dt + s * Math.sqrt(dt) * e; return [(i + 1) / PAS * 12, S0 * Math.exp(x)]; })]; });
  const haut = Math.max(160, ...chemins.map(c => Math.max(...c.map(p => p[1])))) * 1.03;
  if (vues.en3D) dessiner3D(chemins, m, haut);
  else {
    const g = graphe(cv, { x: [0, 12], y: [0, haut], nomX: "Mois", nomY: "Cours (DH)" });
    chemins.forEach(c => g.ligne(c, c[PAS][1] < S0 ? "--perte" : "--trace", 1.3, [], .6)); g.courbe(t => S0 * Math.exp(m * t / 12), "--accent", 3.5);
  }
  const finaux = chemins.map(c => c[PAS][1]), bas = finaux.filter(v => v < S0).length;
  document.getElementById("r").innerHTML = `Moyenne théorique dans un an : <strong>${nombre(S0 * Math.exp(m))} DH</strong>. Ici, ${bas} trajectoires sur ${N} finissent sous 100 DH.`;
});
let arret;
function derouler() { if (!vues.en3D || calme) return; arret?.(); let t = 0; montrer(0); arret = vues.s.animer(dt => { t += dt / 2.2; montrer(Math.min(1, t)); return t < 1; }); }
document.getElementById("tirer").onclick = () => { tirer(); maj(); derouler(); };
derouler();
