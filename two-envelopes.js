const env = [...$("env").children]; let montants, choix, fini, n = 0, garde = 0, change = 0, suite = [];
const paire = () => { const x = 10 * (1 + Math.floor(Math.random() * 20)); return Math.random() < .5 ? [x, 2 * x] : [2 * x, x]; };
function nouvelle() { montants = paire(); choix = null; env.forEach((b, i) => { b.className = ""; b.disabled = false; b.textContent = "?"; }); $("dit").textContent = "One envelope holds twice as much as the other. Pick one."; $("decision").hidden = true; $("encore").hidden = true; }
env.forEach((b, i) => b.onclick = () => { choix = i; env.forEach(e => e.disabled = true); b.classList.add("choisie"); b.textContent = montants[i] + " DH"; $("dit").textContent = `You see ${montants[i]} DH. The other one holds ${montants[i] / 2} or ${montants[i] * 2} DH. Switch?`; $("decision").hidden = false; });
function fin(ch) { const autre = 1 - choix; if (ch) { env[choix].classList.remove("choisie"); env[autre].classList.add("choisie"); } env[autre].textContent = montants[autre] + " DH"; const g = montants[ch ? autre : choix], p = montants[ch ? choix : autre]; $("dit").textContent = g > p ? `You leave with ${g} DH, the bigger one.` : `You leave with ${g} DH, the smaller one.`; $("decision").hidden = true; $("encore").hidden = false; }
$("changer").onclick = () => fin(true); $("garder").onclick = () => fin(false); $("encore").onclick = nouvelle;
const maj = reglages(() => {
  const g = graphe($("g"), { x: [0, Math.max(100, n)], y: [0, 300], nomX: "Number of games", nomY: "Average won (DH)" });
  g.ligne([[0, 157.5], [Math.max(100, n), 157.5]], "--doux", 1.5, [5, 5]);
  g.ligne(suite.map(([k, a]) => [k, a / k]), "--accent", 3); g.ligne(suite.map(([k, , b]) => [k, b / k]), "--trace", 3);
  $("r").innerHTML = n ? `After ${nombre(n, 0)} games: <strong>${nombre(garde / n, 1)} DH</strong> on average by keeping, <strong>${nombre(change / n, 1)} DH</strong> by switching.` : "Run some games: do the two curves separate?";
});
const lancer = k => { for (let i = 0; i < k; i++) { const p = paire(); n++; garde += p[0]; change += p[1]; suite.push([n, garde, change]); } maj(); };
$("cent").onclick = () => lancer(100); $("mille").onclick = () => lancer(1000); $("zero").onclick = () => { n = garde = change = 0; suite = []; maj(); };
nouvelle();
