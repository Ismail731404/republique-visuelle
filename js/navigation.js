// Navigation au format de l'examen : une barre avec « Examen » + les 5 parties officielles,
// puis, en haut, les éléments de la partie affichée.
// Adresses : #examen, #revision, #revision/<partie>, #examen-blanc, #<partie>, #<partie>/<élément>.
"use strict";

// Anciennes adresses (avant la refonte) → nouvelles pages.
const ALIAS = {
  "": "examen", accueil: "examen", resumes: "examen", quiz: "examen-blanc",
  frise: "histoire/regimes", constitutions: "histoire/regimes", dates: "histoire/ve-republique",
  symboles: "valeurs/symboles", carte: "histoire/geographie",
};
const PAGES_EXAMEN = [["examen", "Accueil"], ["derniere-minute", "⚡ Dernière minute"],["revision", "Questions officielles", "TOUTES"], ["situations", "Mises en situation", "SITUATIONS"], ["examen-blanc", "Examen blanc"], ["recherche", "🔍 Rechercher"], ["fiabilite", "🔎 Fiabilité"], ["apres", "🔜 Et après ?"]];

$(".nav-principale").innerHTML =
  `<a href="#examen" data-groupe="examen"><span class="ico" aria-hidden="true">🎯</span><span>Examen</span></a>` +
  PARTIES.map((p) => {
    const n = p.examen.questions; // questions de cette partie dans l'examen (sur 40)
    return `<a href="#${p.id}" data-groupe="${p.id}" style="--c:${p.couleur}" aria-label="${esc(p.titre)} : ${n} questions sur 40 à l'examen (${pctExamen(n)})" title="${n} questions sur 40 à l'examen (${pctExamen(n)})">
      <span class="ico-pastille"><span class="ico" aria-hidden="true">${p.emoji}</span><span class="nb-q" aria-hidden="true">${n}<span class="nb-q-pct"> · ${pctExamen(n)}</span></span></span><span>${esc(p.nav)}</span></a>`;
  }).join("");

const dernierePage = {}; // groupe → dernière adresse ouverte, pour y revenir depuis la barre

function afficherPage(adresse) {
  // Une partie de l'examen passe avant les anciennes adresses (« institutions » est les deux).
  if (!partieDe(adresse)) adresse = ALIAS[adresse] ?? adresse;
  const [a, b, c] = adresse.split("/");
  const partie = partieDe(a);
  const element = partie && b ? partie.elements.find((e) => e.id === b) : null;
  const groupe = partie ? partie.id : "examen";
  if (!partie && !PAGES[a]) return afficherPage("examen");
  if (partie && b && !element) return afficherPage(partie.id);
  dernierePage[groupe] = adresse;
  if (partie) { try { localStorage.setItem("rv-derniere-page", adresse); } catch { /* navigation privée */ } }
  Panneau.fermer();
  document.body.classList.remove("mode-examen"); // l'examen blanc remet ce mode s'il est rouvert

  // Rendre les visuels empruntés par la page précédente, puis vider la page.
  const page = $("#page");
  $$(".visuel", page).forEach((v) => $("#visuels").append(v));
  page.innerHTML = "";
  page.removeAttribute("style");
  page.className = "page-" + (element ? "element" : partie ? "partie" : a);

  // Barre principale
  $$(".nav-principale a").forEach((x) => {
    const actif = x.dataset.groupe === groupe;
    x.classList.toggle("actif", actif);
    if (actif) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current");
  });

  // Sous-navigation : éléments de la partie, ou pages de l'examen
  const sous = $(".sous-nav");
  const liens = partie
    ? [[partie.id, "Vue d'ensemble", `${partie.examen.questions}/40`], ...partie.elements.map((e) => {
        const no = notionDe(partie, e.id);
        return [`${partie.id}/${e.id}`, `${e.emoji} ${e.court}`, no ? (no.elements.length > 1 ? `${no.n}*` : `${no.n}`) : "0", no && no.elements.length > 1 ? `${no.n} questions à l'examen pour « ${no.titre} », partagées avec ${no.elements.length - 1} autre(s) élément(s)` : ""];
      })]
    : PAGES_EXAMEN;
  const courant = partie ? adresse : a;
  liens.forEach((l) => { if (l[2] === "TOUTES") l[2] = TOUTES_QUESTIONS.length; if (l[2] === "SITUATIONS") l[2] = situationsPour(null).length; });
  sous.hidden = false;
  sous.innerHTML = liens.map(([h, t, n, aide]) => `<a href="#${h}" class="${h === courant ? "actif" : ""}" ${h === courant ? 'aria-current="page"' : ""}>${esc(t)}${n !== undefined && n !== "" ? `<span class="nb-q-chip ${n === "0" ? "zero" : ""}" title="${esc(aide || (partie ? `${n} questions à l'examen` : `${n}`))}">${n}</span>` : ""}</a>`).join("");
  const actif = $("a.actif", sous);
  if (actif) actif.scrollIntoView({ block: "nearest", inline: "center" });

  // Page
  try {
    if (element) PAGES.element(page, partie, element);
    else if (partie) PAGES.partie(page, partie);
    else PAGES[a](page, b, c);
  } catch (e) {
    console.error(e);
    page.innerHTML = `<p class="encart">Erreur d'affichage : ${esc(e.message)}</p>`;
  }
  const titre = element ? element.titre : partie ? partie.titre : (PAGES_EXAMEN.find(([h]) => h === a) || [, "Examen"])[1];
  document.title = `${titre} — La République en images`;
  window.scrollTo({ top: 0 });
}

// Un clic sur une entrée de la barre rouvre la dernière page de ce groupe.
$$(".nav-principale a").forEach((x) => x.addEventListener("click", (e) => {
  const d = dernierePage[x.dataset.groupe];
  if (d && d !== location.hash.slice(1)) { e.preventDefault(); location.hash = d; }
}));

window.addEventListener("hashchange", () => afficherPage(decodeURIComponent(location.hash.slice(1))));
afficherPage(decodeURIComponent(location.hash.slice(1)));

// Hors ligne : service worker (seulement en http/https, pas en ouvrant le fichier directement).
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch((e) => console.warn("Hors ligne indisponible :", e)));
}
