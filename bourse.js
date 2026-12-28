const S0 = 100, PAS = 250, N = 40, cv = document.getElementById("g"); let Z;
const normale = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
const tirer = () => Z = Array.from({ length: N }, () => Array.from({ length: PAS }, normale));
tirer();
const maj = reglages(({ mu, sigma }) => {
  const m = mu / 100, s = sigma / 100, dt = 1 / PAS;
  const chemins = Z.map(z => { let x = 0; return [[0, S0], ...z.map((e, i) => { x += (m - s * s / 2) * dt + s * Math.sqrt(dt) * e; return [(i + 1) / PAS * 12, S0 * Math.exp(x)]; })]; });
  const haut = Math.max(160, ...chemins.map(c => Math.max(...c.map(p => p[1])))) * 1.03;
  const g = graphe(cv, { x: [0, 12], y: [0, haut], nomX: "Mois", nomY: "Cours (DH)" });
  chemins.forEach(c => g.ligne(c, "--trace", 1.3, [], .5));
  g.courbe(t => S0 * Math.exp(m * t / 12), "--accent", 3.5);
  const finaux = chemins.map(c => c[PAS][1]), bas = finaux.filter(v => v < S0).length;
  document.getElementById("r").innerHTML = `Moyenne théorique dans un an : <strong>${nombre(S0 * Math.exp(m))} DH</strong>. Ici, ${bas} trajectoires sur ${N} finissent sous 100 DH.`;
});
document.getElementById("tirer").onclick = () => { tirer(); maj(); };
