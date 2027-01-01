/* Petits outils communs aux simulations 2D */
const $ = id => document.getElementById(id);
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
/* Fonction de répartition de la loi normale (Abramowitz et Stegun 26.2.17) */
const Phi = x => { const t = 1 / (1 + .2316419 * Math.abs(x)), q = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x > 0 ? 1 - q : q; };
/* Black-Scholes : signe = 1 pour un call, -1 pour un put. Renvoie le prix et le delta */
function bs(signe, S, K, r, s, T) {
  if (T <= 1e-9) return { prix: Math.max(signe * (S - K), 0), delta: signe * (S - K) > 0 ? signe : 0 };
  const d1 = (Math.log(S / K) + (r + s * s / 2) * T) / (s * Math.sqrt(T)), d2 = d1 - s * Math.sqrt(T);
  return { prix: signe * (S * Phi(signe * d1) - K * Math.exp(-r * T) * Phi(signe * d2)), delta: signe * Phi(signe * d1) };
}
/* Boutons à choix unique dans l'élément id ; .i est le choix courant */
function segments(id, noms, auChoix, i = 0) {
  const o = { i }, boite = $(id); boite.classList.add("filtres");
  const marquer = () => [...boite.children].forEach((b, k) => b.setAttribute("aria-pressed", k === o.i));
  noms.forEach((n, k) => { const b = document.createElement("button"); b.type = "button"; b.textContent = n; b.onclick = () => { o.i = k; marquer(); auChoix(); }; boite.append(b); });
  marquer(); return o;
}
/* Compte les valeurs par tranche entre a et b */
const histo = (v, a, b, n) => { const h = new Array(n).fill(0); for (const x of v) { const k = Math.floor((x - a) / (b - a) * n); if (k >= 0 && k < n) h[k]++; } return h; };
const quantile = (v, p) => { const t = [...v].sort((a, b) => a - b); return t[Math.min(t.length - 1, Math.floor(p * t.length))]; };
/* Fenêtre de hauteur h centrée en (cx, cy) avec la même échelle sur les deux axes */
const orthonorme = (cv, cx, cy, h) => { const l = h * (cv.clientWidth - 66) / (cv.clientHeight - 70); return { x: [cx - l / 2, cx + l / 2], y: [cy - h / 2, cy + h / 2] }; };
/* Nombre lisible, avec une puissance de 10 s'il est très grand ou très petit */
const lisible = (v, d = 4) => { const a = Math.abs(v); if (a === 0 || (a >= 10 ** -d && a < 1e6)) return nombre(v, a >= 1000 ? 0 : a >= 100 ? 1 : d); const e = Math.floor(Math.log10(a)); return `${nombre(v / 10 ** e, 2)} × 10<sup>${String(e).replace("-", "−")}</sup>`; };
/* Fait avancer un curseur du début à la fin en d secondes ; un deuxième appel arrête */
function lecture(bouton, curseur, d) {
  let id = 0; const nom = bouton.textContent, fin = () => { cancelAnimationFrame(id); id = 0; bouton.textContent = nom; };
  bouton.onclick = () => { if (id) return fin(); const t0 = performance.now(), a = +curseur.min, b = +curseur.max; bouton.textContent = "Stop"; const pas = t => { const p = Math.min(1, Math.max(0, t - t0) / d / 1000); curseur.value = a + (b - a) * p; curseur.dispatchEvent(new Event("input")); if (p < 1) id = requestAnimationFrame(pas); else fin(); }; id = requestAnimationFrame(pas); };
}
