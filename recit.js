{
/* L'histoire de l'accueil : tout dépend de s, la position du défilement (1 = étape « dérivée », 2 = « intégrale »…) */
const toile = document.getElementById("recit"), calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
let rendu; if (typeof THREE !== "undefined") try { rendu = new THREE.WebGLRenderer({ canvas: toile, antialias: true, alpha: true }); } catch {}
if (!rendu) toile.remove();
if (rendu) {
  document.documentElement.classList.add("anime");
  const C = n => new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(n).trim());
  const FOND = C("--fond"), ENCRE = C("--encre"), ACC = C("--accent"), TRACE = C("--trace"), BLEU = C("--maille"), VIOLET = C("--perte");
  const borne = v => Math.max(0, Math.min(1, v)), doux = v => { v = borne(v); return v * v * v * (v * (6 * v - 15) + 10); }, rampe = (s, a, b) => doux((s - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
  const fr = (v, d = 2) => (Math.abs(v) < .005 ? 0 : v).toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .1, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, FOND, 1.5)); const soleil = new THREE.DirectionalLight(0xffffff, 2); soleil.position.set(3, 8, 7); scene.add(soleil);

  /* --- Les trois formes d'une même grille de K lignes et M + 1 points --- */
  const K = 40, M = 160, K0 = 13, BASE = -2.3; let XS = 1;
  const x = i => (-5 + 10 * i / M) * XS, zk = k => 2.8 - 5.6 * k / (K - 1);
  const f = u => { const v = 10 * u - 5; return 1.05 * Math.sin(v * .95 + .3) + .16 * v + .15; };              // la courbe du début
  const df = u => { const v = 10 * u - 5; return .9975 * Math.cos(v * .95 + .3) + .16; };
  let graine = 11; const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;
  const normale = () => Math.sqrt(-2 * Math.log(1 - alea())) * Math.cos(2 * Math.PI * alea());
  const chemins = Array.from({ length: K }, () => { let l = 0; return Array.from({ length: M + 1 }, (_, i) => { if (i) l += .0006 + .038 * normale(); return (Math.exp(l) - 1) * 2.15 - .5; }); }).map(l => l.map((_, i) => { let t = 0, p = 0; for (let j = -3; j <= 3; j++) if (l[i + j] !== undefined) { const w = 4 - Math.abs(j); t += w * l[i + j]; p += w; } return t / p; })).sort((a, b) => a[M] - b[M]);
  const Phi = v => { const t = 1 / (1 + .2316419 * Math.abs(v)), q = Math.exp(-v * v / 2) / Math.sqrt(2 * Math.PI) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return v > 0 ? 1 - q : q; };
  const prix = (S, T) => { if (T < .001) return Math.max(S - 100, 0); const s = .3 * Math.sqrt(T), d = (Math.log(S / 100) + (.03 + .045) * T) / s; return S * Phi(d) - 100 * Math.exp(-.03 * T) * Phi(d - s); };
  const nappe = Array.from({ length: K }, (_, k) => Array.from({ length: M + 1 }, (_, i) => prix(40 + 120 * i / M, 2 * k / (K - 1)) / 80 * 4.4 - 2));

  const traits = (n, ep) => { const g = new THREE.LineSegmentsGeometry(); g.setPositions(new Float32Array(n * 6)); g.setColors(new Float32Array(n * 6)); const l = new THREE.LineSegments2(g, new THREE.LineMaterial({ vertexColors: true, linewidth: ep, transparent: true, depthWrite: false })); l.frustumCulled = false; scene.add(l); return { l, p: g.attributes.instanceStart.data, c: g.attributes.instanceColorStart.data, n }; };
  const PASX = 8, foule = traits(K * M, .8), travers = traits((K - 1) * (M / PASX + 1), .7), heros = traits(M, 1.9), tang = traits(1, 1.4), axe = traits(1, .8);
  heros.l.renderOrder = 3; tang.l.renderOrder = 4;
  const met = (t, i, a, b, ca, cb = ca) => { t.p.array.set(a, i * 6); t.p.array.set(b, i * 6 + 3); t.c.array[i * 6] = ca.r; t.c.array[i * 6 + 1] = ca.g; t.c.array[i * 6 + 2] = ca.b; t.c.array[i * 6 + 3] = cb.r; t.c.array[i * 6 + 4] = cb.g; t.c.array[i * 6 + 5] = cb.b; };
  const pret = t => { t.p.needsUpdate = t.c.needsUpdate = true; };
  const NV = K * (M / 4 + 1), gp = new THREE.BufferAttribute(new Float32Array(NV * 3), 3), gc = new THREE.BufferAttribute(new Float32Array(NV * 3), 3), peau = new THREE.BufferGeometry(), idx = [];
  for (let k = 0; k < K - 1; k++) for (let i = 0; i < M / 4; i++) { const a = k * (M / 4 + 1) + i, b = a + M / 4 + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  peau.setAttribute("position", gp); peau.setAttribute("color", gc); peau.setIndex(idx);
  const corps = new THREE.Mesh(peau, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .4, transparent: true, depthWrite: false })); corps.frustumCulled = false; scene.add(corps);
  const point = new THREE.Mesh(new THREE.SphereGeometry(.075, 32, 24), new THREE.MeshBasicMaterial({ color: ENCRE })), halo = document.createElement("canvas"); halo.width = halo.height = 128;
  { const c = halo.getContext("2d"), g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(120,240,235,.6)"); g.addColorStop(.18, "rgba(77,228,220,.24)"); g.addColorStop(.5, "rgba(77,228,220,.06)"); g.addColorStop(1, "rgba(77,228,220,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
  const aura = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(halo), transparent: true, depthWrite: false, depthTest: false })); scene.add(point, aura); point.renderOrder = 6; aura.renderOrder = 5;
  const barres = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .5, transparent: true }), 64), mat = new THREE.Matrix4(); barres.frustumCulled = false; scene.add(barres);

  /* --- Caméra : une position par étape --- */
  const plans = [[0, [0, .2, 13], [0, 0, 0]], [1.1, [0, .3, 12.5], [0, -.2, 0]], [1.95, [0, .3, 12.5], [0, -.3, 0]], [2.5, [-3, 1.5, 12.2], [0, -.5, 0]], [3.05, [0, .6, 12.6], [0, -.3, 0]], [3.4, [0, .6, 12.6], [0, 0, 0]], [3.9, [-7, 4.2, 11.6], [0, 0, 0]], [4.8, [-7.6, 5.6, 11.6], [0, -.3, 0]], [5.5, [-3, 8.5, 14], [0, .2, 0]]];
  const o = new THREE.Vector3(), cible = new THREE.Vector3(), A = new THREE.Vector3(); let W = 0, H = 0, recul = 1;
  function camera(s) {
    let i = 0; while (i < plans.length - 2 && s > plans[i + 1][0]) i++;
    const p0 = plans[Math.max(0, i - 1)], p1 = plans[i], p2 = plans[i + 1], p3 = plans[Math.min(plans.length - 1, i + 2)], d = p2[0] - p1[0], t = borne((s - p1[0]) / d), t2 = t * t, t3 = t2 * t;
    const val = (c, j) => { const m1 = (p2[c][j] - p0[c][j]) / (p2[0] - p0[0]) * d, m2 = p3 === p2 ? 0 : (p3[c][j] - p1[c][j]) / (p3[0] - p1[0]) * d; return (2 * t3 - 3 * t2 + 1) * p1[c][j] + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * p2[c][j] + (t3 - t2) * m2; };
    o.set(val(1, 0), val(1, 1), val(1, 2)); cible.set(val(2, 0), val(2, 1), val(2, 2)); cam.position.copy(o).multiplyScalar(recul); cam.lookAt(cible);
  }
  function tailler() {
    W = innerWidth; H = toile.clientHeight; const etroit = W < 760; rendu.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); rendu.setSize(W, H, false);
    XS = etroit ? .58 : 1; cam.aspect = W / H; recul = etroit ? Math.max(1, .98 / cam.aspect) : Math.max(1.12, 2.3 / cam.aspect);
    if (etroit) cam.setViewOffset(W, H, 0, H * .17, W, H); else cam.setViewOffset(W, H, -W * .2, 0, W, H);
    cam.updateProjectionMatrix(); vu = -1;
  }

  /* --- Une image pour une position s dans l'histoire --- */
  const c1 = new THREE.Color(), c2 = new THREE.Color(), couleurY = (y, c) => c.copy(BLEU).lerp(ACC, borne((y + 2) / 3.6)), hv = new Float32Array((M + 1) * 3), $ = id => document.getElementById(id);
  const ys = Array.from({ length: K }, () => new Float32Array(M + 1));
  function dessiner(s) {
    const trace = mix(borne((s - 1.08) / .84), rampe(s, 1.08, 1.92), .6), eventail = rampe(s, 3.42, 3.95), lisse = rampe(s, 3.98, 4.5), plein = rampe(s, 4.3, 4.64), vague = i => rampe(s, 3.02 + .22 * i / M, 3.24 + .22 * i / M), recule = 1 - .55 * rampe(s, 5, 5.5);
    /* point et courbe principale */
    const u = trace, depart = rampe(s, .55, 1.08), h = heros;
    for (let i = 0; i <= M; i++) ys[K0][i] = mix(mix(f(i / M), chemins[K0][i], vague(i)), nappe[K0][i], lisse);
    const zh = zk(K0) * Math.max(eventail, lisse), vus = Math.max(1, Math.ceil(u * M));
    c1.copy(TRACE).lerp(ENCRE, plein);
    for (let i = 0; i < M; i++) { const fini = (i + 1) / M > u, e = fini ? u * M - i : 1; met(h, i, [x(i), ys[K0][i], zh], [x(i + e), mix(ys[K0][i], ys[K0][i + 1], e), zh], c1); }
    h.l.geometry.instanceCount = vus; h.l.visible = trace > 0; h.l.material.opacity = recule; pret(h);
    const pu = u * M, pi = Math.min(M - 1, Math.floor(pu)), py = mix(ys[K0][pi], ys[K0][pi + 1], pu - pi);
    point.position.set(mix(0, x(pu), s < 1.1 ? depart : 1), mix(.55, py, s < 1.1 ? depart : 1), zh); point.scale.setScalar(mix(1.5, 1, depart)); aura.position.copy(point.position); aura.quaternion.copy(cam.quaternion); aura.scale.setScalar(mix(3.4, 1.25, depart) * recule);
    /* tangente */
    const ta = rampe(s, 1.1, 1.2) * (1 - rampe(s, 1.94, 2.1)), m = df(u) / XS, L = 1.7 * XS / Math.hypot(1, m) * ta;
    tang.l.visible = ta > .01; tang.l.material.opacity = ta; met(tang, 0, [x(pu) - L, py - L * m, .02], [x(pu) + L, py + L * m, .02], ACC); pret(tang); if (s > 1 && s < 2.1) $("pente").textContent = fr(df(u));
    /* rectangles */
    const ap = rampe(s, 2.02, 2.34) * (1 - rampe(s, 2.86, 3.1)), e = 4 * borne((s - 2.36) / .44), nv = Math.min(3, Math.floor(e)), part = doux((e - nv - .15) / .7), n = 8 * 2 ** nv; let aire = 0;
    barres.visible = ap > .01; barres.count = n; barres.material.opacity = Math.min(1, ap * 1.2) * .62;
    for (let i = 0; i < n; i++) {
      const v = (i + .5) / n, pere = (Math.floor(i / 2) + .5) / (n / 2), haut = mix(f(pere), f(v), part) - BASE, l = 10 * XS / n, jeu = .05 * l * 4 / n * 2, q = haut * rampe(ap, .5 * v, .5 + .5 * v); aire += haut * 10 / n;
      const g = i % 2 ? jeu * part : jeu, dr = i % 2 ? jeu : jeu * part; mat.makeScale(l - g - dr, Math.max(.001, q), .3); mat.setPosition((-5 + 10 * v) * XS + (g - dr) / 2, BASE + q / 2, -.18); barres.setMatrixAt(i, mat); barres.setColorAt(i, c2.copy(BLEU).lerp(ACC, borne((haut - .8) / 3.2)));
    }
    barres.instanceMatrix.needsUpdate = true; if (barres.instanceColor) barres.instanceColor.needsUpdate = true;
    if (s > 2 && s < 3.1) { $("nb").textContent = part > .5 ? n : n / 2; $("somme").textContent = fr(aire); }
    const ax = rampe(s, 1.05, 1.3) * (1 - rampe(s, 3.15, 3.5)); axe.l.visible = ax > .01; axe.l.material.opacity = ax * .8; met(axe, 0, [-5.2 * XS, BASE, 0], [5.2 * XS, BASE, 0], VIOLET); pret(axe);
    /* les 40 trajectoires, puis la surface */
    foule.l.visible = eventail > .01; corps.visible = travers.l.visible = plein > .01;
    if (foule.l.visible) {
      let q = 0;
      for (let k = 0; k < K; k++) {
        const ev = borne(eventail * 1.5 - .5 * Math.abs(k - K0) / (K - 1 - K0)), z = zk(k) * Math.max(ev, lisse), Y = ys[k]; if (k !== K0) for (let i = 0; i <= M; i++) Y[i] = mix(mix(chemins[K0][i], chemins[k][i], ev), nappe[k][i], lisse);
        const base = chemins[k][M] < -.5 ? VIOLET : TRACE;
        for (let i = 0; i < M; i++) { couleurY(Y[i], c1); c2.copy(base).lerp(c1, lisse); met(foule, q++, [x(i), Y[i], z], [x(i + 1), Y[i + 1], z], c2); }
      }
      foule.l.material.opacity = mix(eventail * .85, .6, lisse) * recule; pret(foule);
    }
    if (corps.visible) {
      let q = 0, r = 0;
      for (let k = 0; k < K; k++) for (let i = 0; i <= M; i += 4) { gp.setXYZ(r, x(i), ys[k][i] - .02, zk(k)); couleurY(ys[k][i], c1).lerp(FOND, .55); gc.setXYZ(r++, c1.r, c1.g, c1.b); }
      for (let i = 0; i <= M; i += PASX) for (let k = 0; k < K - 1; k++) { couleurY(ys[k][i], c1); met(travers, q++, [x(i), ys[k][i], zk(k)], [x(i), ys[k + 1][i], zk(k + 1)], c1); }
      gp.needsUpdate = gc.needsUpdate = true; peau.computeVertexNormals(); corps.material.opacity = plein * .7 * recule; travers.l.material.opacity = plein * .5 * recule; pret(travers);
    }
  }

  /* --- Défilement --- */
  const pas = [...document.querySelectorAll(".pas"), document.getElementById("suite")], textes = [...document.querySelectorAll(".texte")];
  const lire = () => { const m = scrollY + innerHeight * .5; let i = pas.length - 1; while (i > 0 && pas[i].offsetTop > m) i--; const h = i === pas.length - 1 ? innerHeight : pas[i].offsetHeight; const debut = i ? 0 : innerHeight * .5; return i + borne((m - pas[i].offsetTop - debut) / (h - debut)); };
  let s = 0, s1 = 0, vu = -1, avant = 0;
  addEventListener("resize", tailler); tailler(); if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  s = s1 = lire();
  (function boucle(t) {
    requestAnimationFrame(boucle); const dt = Math.min(.05, (t - avant) / 1000) || 0; avant = t;
    const but = lire(); const k = 1 - Math.exp(-dt * 5.5); s1 = calme ? but : mix(s1, but, k); s = calme ? but : mix(s, s1, k); if (Math.abs(but - s) < .0002 && Math.abs(but - s1) < .0002) s = s1 = but;
    if (s !== vu || (s < .6 && !calme)) {
      camera(s); dessiner(s); if (s < 1 && !calme) aura.scale.multiplyScalar(1 + .06 * Math.sin(t / 1100));
      textes.forEach((e, i) => { const v = i ? rampe(s, i, i + .2) * (1 - (i === 4 ? rampe(s, 4.66, 4.8) : rampe(s, i + .82, i + 1))) : 1 - rampe(s, .7, .95); e.style.opacity = v; e.style.visibility = v < .02 ? "hidden" : ""; });
      rendu.render(scene, cam); vu = s;
    }
  })(0);
}
}
