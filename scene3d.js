/* Boîte à outils 3D (three.js). Sans WebGL, scene3D renvoie null et la page garde sa version 2D. */
const calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
const teinte = nom => new THREE.Color(couleur(nom) || couleur("--trait"));
const melange = (a, b, t) => teinte(a).lerp(teinte(b), t);

function scene3D(hote, { cible = [0, 0, 0], oeil = [0, 5, 12], cadre = 1.6, azimut = Infinity, polaire = [.35, 1.5] } = {}) {
  let rendu;
  try { rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return null; }
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, .1, 200), centre = new THREE.Vector3(...cible);
  rendu.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); hote.prepend(rendu.domElement);
  const depart = new THREE.Vector3(...oeil), recul = depart.length(), az = Math.atan2(depart.x, depart.z);
  camera.position.copy(centre).add(depart);
  const controle = new THREE.OrbitControls(camera, rendu.domElement);
  controle.target.copy(centre); controle.enableZoom = controle.enablePan = false; controle.enableDamping = !calme;
  controle.minAzimuthAngle = az - azimut; controle.maxAzimuthAngle = az + azimut; [controle.minPolarAngle, controle.maxPolarAngle] = polaire;
  rendu.domElement.style.touchAction = "pan-y";                         // le doigt peut toujours faire défiler la page
  scene.add(new THREE.HemisphereLight(0xffffff, teinte("--fond"), 1.5));
  const soleil = new THREE.DirectionalLight(0xffffff, 2); soleil.position.set(4, 9, 7); scene.add(soleil);

  const etiquettes = [], taches = new Set(), v = new THREE.Vector3(); let besoin = true, visible = true, avant = 0;
  const s = {
    scene, camera, controle, hote, toile: rendu.domElement, rendre() { besoin = true; },
    /* tache(dt) est appelée à chaque image, tant qu'elle ne renvoie pas false */
    animer(tache) { taches.add(tache); return () => taches.delete(tache); },
    texte(contenu, pos, classe = "") { const e = document.createElement("span"); e.className = "et " + classe; e.textContent = contenu; hote.append(e); const t = { e, pos }; etiquettes.push(t); return t; },
    /* Ligne épaisse, en pixels ; maj(points) la redessine */
    ligne(pts, nom, ep = 3, { tirets = 0, alpha = 1 } = {}) {
      const m = new THREE.LineMaterial({ color: teinte(nom), linewidth: ep, dashed: !!tirets, dashSize: tirets, gapSize: tirets, transparent: alpha < 1, opacity: alpha }), l = new THREE.Line2(new THREE.LineGeometry(), m);
      l.maj = p => { l.geometry.dispose(); l.geometry = new THREE.LineGeometry(); l.geometry.setPositions(p.flat()); l.computeLineDistances(); besoin = true; };
      l.maj(pts); scene.add(l); return l;
    },
    boule(nom, r = .13) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshStandardMaterial({ color: teinte(nom), emissive: teinte(nom), emissiveIntensity: .45, roughness: .4 })); scene.add(b); return b; },
    /* Nappe quadrillée : f(u, v) donne [x, y, z] pour u et v entre 0 et 1, ton(y) choisit la couleur entre 0 et 1 */
    nappe(f, ton, { nu = 48, nv = 24, pas = 2, bas = "--maille", haut = "--accent", alpha = 1, fond = "--carte" } = {}) {
      const n = (nu + 1) * (nv + 1), pos = new Float32Array(n * 3), cl = new Float32Array(n * 3), cm = new Float32Array(n * 3), faces = [], fils = [], k = (i, j) => i * (nv + 1) + j;
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
        if (i < nu && j < nv) faces.push(k(i, j), k(i, j + 1), k(i + 1, j), k(i + 1, j), k(i, j + 1), k(i + 1, j + 1));
        if (i < nu && j % pas === 0) fils.push(k(i, j), k(i + 1, j));
        if (j < nv && i % pas === 0) fils.push(k(i, j), k(i, j + 1));
      }
      const P = new THREE.BufferAttribute(pos, 3), L = new THREE.BufferAttribute(cl, 3), M = new THREE.BufferAttribute(cm, 3), gm = new THREE.BufferGeometry(), gl = new THREE.BufferGeometry();
      gm.setAttribute("position", P); gm.setAttribute("color", M); gm.setIndex(faces); gl.setAttribute("position", P); gl.setAttribute("color", L); gl.setIndex(fils);
      const corps = new THREE.Mesh(gm, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .38, metalness: .15, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2, transparent: alpha < 1, opacity: alpha, depthWrite: alpha === 1 }));
      const grille = new THREE.LineSegments(gl, new THREE.LineBasicMaterial({ vertexColors: true, transparent: alpha < 1, opacity: Math.min(1, alpha + .3) }));
      corps.frustumCulled = grille.frustumCulled = false; scene.add(corps, grille);
      const A = teinte(bas), B = teinte(haut), F = teinte(fond), c = new THREE.Color();
      const nappe = { corps, grille, maj() {
        for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
          const q = 3 * k(i, j), p = f(i / nu, j / nv); pos[q] = p[0]; pos[q + 1] = p[1]; pos[q + 2] = p[2];
          c.copy(A).lerp(B, Math.max(0, Math.min(1, ton(p[1])))); cl[q] = c.r; cl[q + 1] = c.g; cl[q + 2] = c.b;
          c.lerp(F, .62); cm[q] = c.r; cm[q + 1] = c.g; cm[q + 2] = c.b;
        }
        P.needsUpdate = L.needsUpdate = M.needsUpdate = true; gm.computeVertexNormals(); besoin = true;
      } };
      nappe.maj(); return nappe;
    }
  };
  const tailler = () => {
    const W = hote.clientWidth, H = hote.clientHeight; if (!W || !H) return;
    rendu.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    camera.position.sub(centre).setLength(recul * Math.max(1, cadre / camera.aspect)).add(centre); besoin = true;
  };
  new ResizeObserver(tailler).observe(hote); tailler();
  new IntersectionObserver(([x]) => { visible = x.isIntersecting; besoin = true; }).observe(hote);
  controle.addEventListener("change", () => besoin = true);
  (function boucle(t) {
    requestAnimationFrame(boucle);
    const dt = Math.min(.05, (t - avant) / 1000) || 0; avant = t;
    if (!visible || !hote.clientWidth) return;
    for (const f of taches) { if (f(dt) === false) taches.delete(f); besoin = true; }
    controle.update();
    if (!besoin) return; besoin = false;
    rendu.render(scene, camera);
    const W = hote.clientWidth, H = hote.clientHeight;
    for (const { e, pos } of etiquettes) { if (!pos) { e.style.visibility = "hidden"; continue; } v.set(...pos).project(camera); e.style.visibility = ""; e.style.transform = `translate(${(v.x + 1) / 2 * W}px,${(1 - v.y) / 2 * H}px) translate(-50%,-50%)`; }
  })(0);
  return s;
}

/* Place une scène 3D au-dessus du graphique 2D, avec deux onglets pour passer de l'une à l'autre */
function deuxVues(plat, options, construire, noms = ["Vue 3D", "Vue 2D"]) {
  const hote = document.createElement("div"); hote.className = "scene"; hote.setAttribute("role", "img"); hote.setAttribute("aria-label", plat.getAttribute("aria-label") + ", en 3D");
  plat.before(hote);
  const s = typeof THREE === "undefined" ? null : scene3D(hote, options);
  if (!s) { hote.remove(); return { en3D: false }; }
  const vues = { en3D: true, s, objets: construire(s), auChangement() {} }, barre = document.createElement("div"); barre.className = "filtres vues";
  const choisir = b => { vues.en3D = b; hote.hidden = !b; plat.hidden = b; [...barre.querySelectorAll("button")].forEach((x, i) => x.setAttribute("aria-pressed", (i === 0) === b)); aide.hidden = !b; vues.auChangement(); };
  noms.forEach((n, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = n; b.onclick = () => choisir(i === 0); barre.append(b); });
  const aide = document.createElement("span"); aide.className = "aide"; aide.textContent = "Fais glisser pour tourner"; barre.append(aide);
  hote.before(barre); choisir(true); return vues;
}
