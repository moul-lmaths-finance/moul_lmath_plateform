/* Décor de l'accueil : des lignes fines qui ondulent toutes seules et changent de forme quand on descend.
   Une forme par écran : 0 onde, 1 tore, 2 cloches de Gauss, 3 trajectoires, 4 surface du Call, 5 sphère, 6 double hélice, 7 selle.
   Le texte de la page n'en dépend pas. */
{
const toile = document.getElementById("recit"), calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
let rendu; if (typeof THREE !== "undefined") try { rendu = new THREE.WebGLRenderer({ canvas: toile, antialias: true, alpha: true }); } catch {}
if (!rendu) toile.remove();
else {
  document.documentElement.classList.add("anime");
  const C = n => new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(n).trim()), sombre = getComputedStyle(document.documentElement).colorScheme.includes("dark");
  const lu = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), L = (n, repli) => lu("--l" + n) ? C("--l" + n).convertLinearToSRGB() : C(repli);   // couleurs des lignes : --l1 à --l4 si la palette les donne
  const fonds = lu("--fonds").split(/\s+/).filter(Boolean).map(c => new THREE.Color(c)), teinteFond = new THREE.Color(); let dernierFond = "";   // un fond par écran, en fondu
  const LIGNES = 110, POINTS = 260, FORMES = 8, pos = new Float32Array(LIGNES * POINTS * 3), idx = [];
  for (let k = 0; k < LIGNES; k++) for (let i = 0; i < POINTS; i++) { pos.set([i / (POINTS - 1), k / (LIGNES - 1), (k * .61803) % 1], (k * POINTS + i) * 3); if (i) idx.push(k * POINTS + i - 1, k * POINTS + i); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx);
  const u = { T: { value: 0 }, S: { value: 0 }, large: { value: 1 }, voile: { value: 1 }, loin: { value: 12 }, titre: { value: 0 }, gain: { value: 1 }, cA: { value: L(1, "--accent") }, cB: { value: L(2, "--maille") }, cC: { value: L(3, "--perte") }, cD: { value: L(4, "--trace") } };
  const mat = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: sombre ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: `
uniform float T, S, large, loin, titre, gain; uniform vec3 cA, cB, cC, cD; varying vec3 teinte; varying float opa;
const float PI = 3.14159265;
float doux(float x) { x = clamp(x, 0., 1.); return x * x * x * (x * (6. * x - 15.) + 10.); }
float Phi(float x) { float t = 1. / (1. + .2316419 * abs(x)), q = .3989423 * exp(-x * x / 2.) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x > 0. ? 1. - q : q; }
float bruit(float a, float g) { float y = 0.; for (int j = 1; j < 8; j++) { float w = float(j) * 1.9; y += (sin(w * a * 3.1 + g * 57. * float(j) + T * (.12 + .05 * float(j))) - sin(g * 57. * float(j) + T * (.12 + .05 * float(j)))) / pow(w, 1.05); } return y; }
vec3 forme(int n, float a, float v, float g) {
  float x = (a - .5) * 11. * large, z = (.5 - v) * 7.;
  if (n == 0) { float r = length(vec2(x / large, z)); return vec3(x, .55 * sin(x / large * .9 + z * .5 - T * .55) + .32 * sin(z * 1.1 + T * .4 + x / large * .35) + .7 * exp(-r * r * .12) * cos(r * 2.1 - T * .9), z); }
  if (n == 1) { float p = 2. * PI * a, q = 2. * PI * v + T * .1, R = 2.75 * mix(large, 1., .35), r = 1.25 * mix(large, 1., .35), e = r + .1 * sin(3. * q + 2. * p - T * .8); p += q * 1. + T * .22; return vec3((R + e * cos(p)) * cos(q), e * sin(p), (R + e * cos(p)) * sin(q)); }
  if (n == 2) { float s = .5 + 1.5 * v + .12 * sin(T * .6 + v * 5.), m = .5 * sin(T * .35 + v * 2.6), c = (x / large - m) / s; return vec3(x, 1.95 / s * exp(-c * c / 2.) - 1.4, z); }
  if (n == 3) return vec3(x, bruit(a, g) * 1.75 * sqrt(a + .02) + (g - .5) * 3.4 * a * sqrt(a) - .1, z * .45 * smoothstep(0., .5, a));
  if (n == 5) { float q = PI * v + T * .12, p = 2. * PI * a + T * .18, R = 2.7 * mix(large, 1., .35) * (1. + .05 * sin(4. * p + 3. * q - T * .7)); return vec3(R * cos(p) * cos(q), R * sin(p), R * cos(p) * sin(q)); }
  if (n == 6) { float q = x / large * 1.05 + T * .4 + (v < .5 ? 0. : PI), l = (v < .5 ? v : v - .5) * 1.1, R = 1.7 - .55 * l; return vec3(x, R * sin(q + l), R * cos(q + l)); }
  if (n == 7) { float q = x / large; return vec3(x, .085 * (q * q * .55 - z * z * 1.5) + .16 * sin(q * 1.2 - T * .6 + z * .5), z); }
  float K = 100., s0 = 40. + 120. * a, t = .01 + 2. * v, w = (.3 + .07 * sin(T * .5)) * sqrt(t), d = (log(s0 / K) + (.03 + .045) * t) / w;
  return vec3(x, (s0 * Phi(d) - K * exp(-.03 * t) * Phi(d - w)) / 80. * 4.1 - 1.9 + .05 * sin(x * 1.3 + z - T * .9), z);
}
void main() {
  float a = position.x, v = position.y, g = position.z, b = min(floor(S), ${FORMES - 2}.), e = S - b;
  float m = doux((e - .16 * v - .1 * a) / .74);
  vec3 A = forme(int(b), a, v, g), B = forme(int(b) + 1, a, v, g), P = mix(A, B, m);
  P.y += sin(m * PI) * .35 * sin(a * 5. + v * 7. + T * .3);
  vec4 M = modelViewMatrix * vec4(P, 1.); gl_Position = projectionMatrix * M;
  float h = clamp(P.y * .3 + .5, 0., 1.);
  teinte = mix(mix(cC, cB, smoothstep(0., .4, h)), cA, smoothstep(.35, .95, h));
  float or = step(.93, fract(g * 7.)); teinte = mix(teinte, cD, or * .9);
  float bord = abs(b + m - 1.) < .5 || abs(b + m - 5.) < .5 ? 1. : smoothstep(0., .07, a) * smoothstep(1., .93, a);
  opa = mix(1., bord, .9) * (.34 + .4 * or) * clamp(1.05 + (M.z + loin) * .09, .4, 1.5) * gain * mix(1., smoothstep(-.38, .12, gl_Position.x / gl_Position.w), titre) * (.75 + .5 * pow(.5 + .5 * sin(a * 9. - T * .8 + g * 6.28), 6.));
}`,
    fragmentShader: `uniform float voile; varying vec3 teinte; varying float opa; void main() { gl_FragColor = vec4(teinte, opa * voile); }` });
  const lignes = new THREE.LineSegments(geo, mat); lignes.frustumCulled = false;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .1, 200); scene.add(lignes);

  const plans = [[-2, 3.6, 12], [0, 6.4, 10.4], [3.6, 3, 12], [-3.4, 1.8, 12.4], [-6.6, 5, 11], [2.5, 3, 12], [-3, 2.4, 12.2], [6, 5, 11]], borne = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const ecrans = [...document.querySelectorAll(".ecran")];
  let W = 0, H = 0, etroit = false, recul = 1, s = 0, s1 = 0, t0 = 0, temps = 20, mx = 0, my = 0, cx = 0, cy = 0;
  function tailler() {
    W = innerWidth; H = toile.clientHeight; etroit = W < 760; rendu.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); rendu.setSize(W, H, false);
    u.large.value = etroit ? .62 : 1; u.gain.value = (etroit ? 1.25 : 1) * (rendu.getPixelRatio() > 1 ? 1.45 : 1) * (sombre ? 1 : 1.25); cam.aspect = W / H; recul = etroit ? Math.max(1, .92 / cam.aspect) : Math.max(1, 1.6 / cam.aspect);
  }
  addEventListener("resize", tailler); tailler();
  if (!calme) addEventListener("pointermove", e => { if (e.pointerType === "mouse") { mx = e.clientX / W - .5; my = e.clientY / H - .5; } });
  /* position dans la page, en écrans : 0 = accueil centré, 1 = deuxième écran centré… Le défilement reste celui du navigateur. */
  let reperes = [];
  const mesurer = () => { const fin = document.documentElement.scrollHeight - innerHeight; reperes = ecrans.map(e => borne(e.offsetTop + e.offsetHeight / 2 - innerHeight / 2, 0, fin)); };
  const lire = () => { const y = scrollY; let i = 0; while (i < reperes.length - 2 && y > reperes[i + 1]) i++; return i + borne((y - reperes[i]) / Math.max(1, reperes[i + 1] - reperes[i])); };
  new ResizeObserver(mesurer).observe(document.body); mesurer();
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  s = s1 = lire();
  function image() {
    const f = borne(s, 0, FORMES - 1), i = Math.min(FORMES - 2, Math.floor(f)), t = f - i, P = j => plans[borne(j, 0, FORMES - 1)], p = [0, 1, 2].map(c => { const a = P(i - 1)[c], b = P(i)[c], d = P(i + 1)[c], e = P(i + 2)[c], m = (d - a) / 2, n = (e - b) / 2, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b + (t3 - 2 * t2 + t) * m + (3 * t2 - 2 * t3) * d + (t3 - t2) * n; });
    const r = .1 * Math.sin(temps * .13) + cx * .22, c = Math.cos(r), z = Math.sin(r);
    cam.position.set((p[0] * c + p[2] * z) * recul, (p[1] + cy * 1.2) * recul, (p[2] * c - p[0] * z) * recul); cam.lookAt(0, 0, 0); u.loin.value = cam.position.length();
    cam.setViewOffset(W, H, etroit ? 0 : -W * .22, etroit ? H * .26 : 0, W, H);
    u.titre.value = etroit ? 0 : 1; u.S.value = f;
    if (fonds.length) { const g = Math.min(fonds.length - 1, s), n = Math.floor(g), c = "#" + teinteFond.copy(fonds[n]).lerp(fonds[Math.min(fonds.length - 1, n + 1)], g - n).getHexString(); if (c !== dernierFond) document.documentElement.style.setProperty("--fond", dernierFond = c); } u.T.value = temps; rendu.render(scene, cam);
  }
  (function boucle(t) {
    requestAnimationFrame(boucle); const dt = Math.min(.05, (t - t0) / 1000) || 0, k = 1 - Math.exp(-dt * 9), but = lire(); t0 = t;
    const bouge = Math.abs(but - s) > 1e-5; s1 = calme ? but : mix(s1, but, k); s = calme ? but : mix(s, s1, k); cx = mix(cx, mx, k * .5); cy = mix(cy, my, k * .5);
    if (!calme) temps += dt; if (!calme || bouge || t < 1500) image();
  })(0);
}
}
