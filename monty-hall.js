const $ = i => document.getElementById(i), hasard = n => Math.floor(Math.random() * n), portes = [...$("portes").children];
let prix, choix, ouverte, n = 0, change = 0, suite = [];
function nouvelle() {
  prix = hasard(3); choix = ouverte = null;
  portes.forEach((p, i) => { p.className = ""; p.textContent = i + 1; p.disabled = false; });
  $("dit").textContent = "Choisis une porte."; $("decision").hidden = true; $("encore").hidden = true;
}
portes.forEach((p, i) => p.onclick = () => {
  choix = i; const libres = [0, 1, 2].filter(k => k !== choix && k !== prix); ouverte = libres[hasard(libres.length)];
  portes.forEach(q => q.disabled = true); p.classList.add("choisie");
  portes[ouverte].classList.add("ouverte"); portes[ouverte].textContent = "Chèvre";
  $("dit").textContent = `L'animateur ouvre la porte ${ouverte + 1}. Tu changes ?`; $("decision").hidden = false;
});
function fin(changer) {
  if (changer) { portes[choix].classList.remove("choisie"); choix = 3 - choix - ouverte; portes[choix].classList.add("choisie"); }
  portes.forEach((p, i) => { p.classList.add("ouverte"); p.textContent = i === prix ? "Voiture" : "Chèvre"; });
  $("dit").textContent = choix === prix ? "Gagné !" : "Perdu."; $("decision").hidden = true; $("encore").hidden = false;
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
