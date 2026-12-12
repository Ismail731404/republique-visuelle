// Page d'un élément : audio court, schéma (visuels du site), questions officielles, fiche officielle.
"use strict";

const TITRES_VISUELS = { frise: "Frise des régimes", constitutions: "Les constitutions", dates: "Dates clés",
  institutions: "Schéma des institutions", symboles: "Les symboles", carte: "Carte des régions",
  geophysique: "🗺️ Carte : fleuves, montagnes, mers, voisins", outremer: "🌍 Carte : l'outre-mer dans le monde", "europe-ue": "🇪🇺 Carte : les 27 pays de l'UE",
  patrimoine: "🏰 Carte : un site et un plat par région", occupation: "🕯️ Carte : la France occupée et les lieux des guerres" };
const VISUELS_CARTES = ["geophysique", "outremer", "europe-ue", "carte", "patrimoine", "occupation"];

PAGES.element = (page, p, e) => {
  const i = p.elements.indexOf(e);
  const prec = p.elements[i - 1], suiv = p.elements[i + 1];
  page.style.setProperty("--c", p.couleur);
  const vues = e.vues.filter((v) => TITRES_VISUELS[v] && document.getElementById("vue-" + v)); // visuels existants seulement
  const cartes = vues.filter((v) => VISUELS_CARTES.includes(v)), autres = vues.filter((v) => !VISUELS_CARTES.includes(v));
  page.innerHTML = `
    <nav class="fil" aria-label="Fil d'Ariane"><a href="#${p.id}">${p.emoji} ${esc(p.titre)}</a></nav>
    <header class="tete-element"><span class="ico" aria-hidden="true">${e.emoji}</span><h1>${esc(e.titre)}</h1></header>
    ${(() => { const no = notionDe(p, e.id); const autres = no ? no.elements.filter((x) => x !== e.id).map((x) => p.elements.find((y) => y.id === x).court) : [];
      return `<p class="poids ${no ? "" : "faible"}">🎯 À l'examen : ${no ? `<b>${no.n} question${no.n > 1 ? "s" : ""}</b> sur « ${esc(no.titre)} »${autres.length ? ` (avec ${esc(autres.join(", "))})` : ""}. Chaque question officielle ci-dessous a <b>${texteChance(probaQuestion(e.questions[0]))}</b> de tomber (estimation)` : "<b>aucune question de connaissance prévue</b> : priorité plus faible"}${p.examen.situations ? ` · et ${p.examen.situations} mises en situation dans la partie` : ""}.</p>`; })()}
    <div class="carte-audio-element" id="audio-element"></div>
    ${cartes.length ? `<h2 class="titre-bloc">🗺️ Sur la carte</h2>${cartes.map((v, i) => `<details class="bloc-visuel carte-bloc" ${i === 0 ? "open" : ""} data-visuel="${v}"><summary>${esc(TITRES_VISUELS[v])}</summary><div class="visuel-place"></div></details>`).join("")}` : ""}
    ${ficheResume(e.id)}
    ${videoResume(e.id)}
    ${diaporama(e.id)}
    ${carteMentale(e.id)}
    ${SCHEMAS[e.id] ? `<h2 class="titre-bloc">Schémas</h2><div class="schemas">${rendreSchemas(SCHEMAS[e.id], e.id)}</div>
      <p class="mention">Schémas rédigés d'après les fiches officielles (formation-civique.interieur.gouv.fr). Les petites images à côté du texte sont créées par IA (OpenAI) et relues : elles aident à se souvenir, le texte fait foi.</p>` : ""}
    ${autres.length ? `<h2 class="titre-bloc">${SCHEMAS[e.id] ? "Pour aller plus loin" : "Schéma"}</h2>${autres.map((v) => `<details class="bloc-visuel" ${autres.length === 1 && !SCHEMAS[e.id] ? "open" : ""} data-visuel="${v}"><summary>${esc(TITRES_VISUELS[v])}</summary><div class="visuel-place"></div></details>`).join("")}` : ""}
    ${situationsPour(p.id, e.id).length ? `<h2 class="titre-bloc">🎭 Mises en situation (${situationsPour(p.id, e.id).length})</h2>
      <div class="carte-quiz" id="element-situations"><p class="intro">Des scènes de la vie courante sur « ${esc(e.titre)} », comme à l'examen.</p><button class="gros">S'entraîner</button></div>` : ""}
    <h2 class="titre-bloc">Questions officielles (${e.questions.length})</h2>
    <p><a class="btn-ecouter lien-cartes" href="#revision/${p.id}/${e.id}">🎯 S'entraîner en QCM sur ces ${e.questions.length} questions</a></p>
    <div id="element-questions"></div>
    <details class="sources-officielles"><summary>📎 Sources officielles : ${(FICHES_OFFICIELLES[e.id] || []).length} sous-fiches de formation-civique.interieur.gouv.fr</summary>
      <ul>${(FICHES_OFFICIELLES[e.id] || []).map((f) => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.titre)}</a></li>`).join("")}</ul>
      <p class="meta">Tout le contenu de cette page est vérifié par rapport à ces fiches. <a href="#fiabilite">Comment ?</a> · <a href="${lienSignaler(e.titre)}" target="_blank" rel="noopener">⚠️ Signaler une erreur</a></p></details>
    <p class="imprimer"><button class="lien" onclick="window.print()">🖨️ Imprimer la fiche de cet élément</button></p>
    <div class="suite-prec">
      ${prec ? `<a href="#${p.id}/${prec.id}">‹ ${esc(prec.court)}</a>` : `<a href="#${p.id}">‹ ${esc(p.court)}</a>`}
      ${suiv ? `<a href="#${p.id}/${suiv.id}">${esc(suiv.court)} ›</a>` : `<a href="#${p.id}">${esc(p.court)} ›</a>`}
    </div>`;

  // Visuels : la section existante est déplacée dans la page, initialisée à la première ouverture.
  $$(".bloc-visuel", page).forEach((d) => {
    const montrer = () => {
      if (!d.open || $(".visuel", d)) return;
      const v = d.dataset.visuel;
      $(".visuel-place", d).append($("#vue-" + v));
      afficherVisuel(v);
    };
    d.addEventListener("toggle", montrer);
    montrer();
  });
  // Audio de l'élément : ne traite que cet élément ; la suite enchaîne sur l'élément suivant.
  const zoneAudio = $("#audio-element", page);
  const pistes = pistesPartie(p);
  const piste = pistes.find((x) => x.cle === e.id);
  if (piste) {
    const suivante = pistes[pistes.indexOf(piste) + 1];
    zoneAudio.innerHTML = `<span class="ico" aria-hidden="true">🎧</span><span class="plan-txt"><b>Audio de cet élément</b>
      <small>${minutes(piste.duree)} · uniquement « ${esc(e.titre)} »${suivante ? ` · ensuite : ${esc(suivante.titre)}` : ""}</small>
      <a class="lecteur-dl" href="${esc(piste.src)}" download>⬇ Télécharger</a></span><span class="plan-btn"></span>`;
    $(".plan-btn", zoneAudio).append(boutonEcouter(piste, pistes));
  } else {
    zoneAudio.innerHTML = `<span class="ico" aria-hidden="true">🎧</span><span class="plan-txt"><b>Audio de cet élément</b><small>En préparation : audio court (2 à 3 min) qui reprend seulement les schémas de cette page.</small></span>`;
  }
  if ($("#element-situations", page)) $("#element-situations .gros", page).addEventListener("click", () => quizSituations($("#element-situations", page), situationsPour(p.id, e.id)));
  questionsOfficielles($("#element-questions", page), e.questions);
};

const visuelsInitialises = new Set();
function afficherVisuel(v) {
  const vue = VUES[v];
  if (!vue) return;
  if (!visuelsInitialises.has(v)) {
    visuelsInitialises.add(v);
    try { vue.init && vue.init(); } catch (err) { console.error(err); }
  }
  if (vue.afficher) vue.afficher();
}
