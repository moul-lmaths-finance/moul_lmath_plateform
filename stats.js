/* Statistiques de visite (Google). Rien n'est chargé ni enregistré par Google avant que le visiteur accepte.
   L'identifiant se règle dans contenu.js : "GTM-…" ou "G-…". Vide = aucune statistique et aucun bandeau. */
{
const id = SITE.statistiques || "", cle = "choix-statistiques", duree = 182 * 864e5;   // on redemande au bout de 6 mois
const lire = () => { try { const c = JSON.parse(localStorage.getItem(cle)); return c && Date.now() - c.date < duree ? c.oui : null; } catch { return null; } };
const garder = oui => { try { localStorage.setItem(cle, JSON.stringify({ oui, date: Date.now() })); } catch {} };
let charge = false;
function charger() {
  if (charge) return; charge = true;
  window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
  gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });   // mesure oui, publicité non
  const s = document.createElement("script"); s.async = true;
  if (id.startsWith("GTM-")) { dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" }); s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(id); }
  else { gtag("js", new Date()); gtag("config", id); s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id); }
  document.head.append(s);
}
function effacer() {                                                     // retrait du consentement : on supprime les cookies _ga
  const hote = location.hostname.split(".");
  for (const c of document.cookie.split(";")) { const n = c.split("=")[0].trim(); if (!/^_g(a|id|at)/.test(n)) continue;
    for (const d of ["", ...hote.map((_, i) => "; domain=." + hote.slice(i).join("."))]) document.cookie = n + "=; max-age=0; path=/" + d; }
}
function demander() {
  document.querySelector(".bandeau")?.remove();
  const b = document.createElement("div"); b.className = "bandeau"; b.setAttribute("role", "region"); b.setAttribute("aria-label", "Analytics cookies");
  b.innerHTML = `<p>Google Analytics uses cookies to count visits and see which pages people like. Is that OK with you? <a href="https://policies.google.com/technologies/partner-sites?hl=en" target="_blank" rel="noopener">Learn more</a></p><div class="choix"><button type="button" class="non">Decline</button><button type="button" class="oui">Accept</button></div>`;
  /* Les deux boutons gardent la même taille et la même police : refuser doit rester aussi facile qu'accepter (CNIL). */
  const [non, oui] = b.querySelectorAll("button");
  non.onclick = () => { garder(false); b.remove(); if (charge) { effacer(); location.reload(); } };
  oui.onclick = () => { garder(true); b.remove(); charger(); };
  document.body.append(b);
}
if (/^(GTM|G)-[A-Z0-9]+$/.test(id)) {
  const choix = lire(); if (choix) charger(); else if (choix === null) demander();
  const g = document.createElement("button"); g.type = "button"; g.className = "gerer"; g.textContent = "Manage cookies"; g.onclick = demander;
  (document.querySelector(".mention, .avis") || document.querySelector("main").appendChild(Object.assign(document.createElement("p"), { className: "avis" }))).append(" ", g);
}
}
