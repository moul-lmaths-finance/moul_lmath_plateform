let familles = [], suite = [], g1 = 0, b1 = 0;
const naitre = () => { let b = 0; while (Math.random() < .5) b++; return b; };          // nombre de garçons avant la première fille
const ajouter = k => { for (let i = 0; i < k; i++) { const b = naitre(); familles.push(b); b1 += b; g1++; suite.push([g1, 100 * g1 / (g1 + b1)]); } maj(); };
function rangees() {
  const cv = $("fam"), d = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; cv.width = W * d; cv.height = H * d; const c = cv.getContext("2d"); c.scale(d, d);
  const t = 20, lig = Math.floor(H / (t + 5)), col = Math.max(1, Math.floor(W / 165)), der = familles.slice(-lig * col);
  if (!der.length) { c.fillStyle = couleur("--doux"); c.font = "16px Figtree, sans-serif"; c.textAlign = "center"; c.fillText("Each row will be one family", W / 2, H / 2); }
  der.forEach((b, i) => { const x = Math.floor(i / lig) * (W / col) + 4, y = (i % lig) * (t + 5) + 3, m = Math.min(b, 6);
    for (let k = 0; k <= m; k++) { c.fillStyle = couleur(k === m ? "--trace" : "--maille"); c.beginPath(); if (k === m) c.arc(x + k * (t + 2) + t / 2, y + t / 2, t / 2 - 1, 0, 7); else c.rect(x + k * (t + 2) + 2, y + 2, t - 4, t - 4); c.fill(); }
    if (b > 6) { c.fillStyle = couleur("--doux"); c.font = "13px Figtree, sans-serif"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(`(${b} boys)`, x + 7 * (t + 2) + 2, y + t / 2); } });
}
const maj = reglages(() => {
  rangees(); const m = Math.max(100, familles.length), g = graphe($("g"), { x: [0, m], y: [0, 100], nomX: "Number of families", nomY: "Girls among all children (%)" });
  g.ligne([[0, 50], [m, 50]], "--doux", 1.5, [5, 5]); g.ligne(suite, "--accent", 3);
  $("r").innerHTML = familles.length ? `${nombre(familles.length, 0)} families: ${nombre(b1, 0)} boys and ${nombre(g1, 0)} girls, so <strong>${nombre(100 * g1 / (g1 + b1), 1)}%</strong> girls.` : "Every family stops at its first girl. More girls or more boys in the end?";
});
$("un").onclick = () => ajouter(1); $("cent").onclick = () => ajouter(100); $("mille").onclick = () => ajouter(1000); $("zero").onclick = () => { familles = []; suite = []; g1 = b1 = 0; maj(); };
