// Page « Mises en situation » : s'entraîner sur toutes les parties ou une seule.
"use strict";

PAGES.situations = (page, pid) => {
  let partie = partieDe(pid) ? pid : "toutes";
  function rendre() {
    const liste = situationsPour(partie === "toutes" ? null : partie);
    const gem = liste.filter((s) => s.source === "gemini").length;
    page.innerHTML = `
      <h1 class="titre-page">🎭 Mises en situation</h1>
      <p class="intro">À l'examen, <b>12 questions sur 40</b> sont des mises en situation : <b>6 en Valeurs et 6 en Droits et devoirs</b> (arrêté du 10 octobre 2025). Elles ne sont pas publiées :
        celles-ci sont rédigées d'après les fiches officielles${gem ? `, complétées par ${gem} questions Gemini Notebook` : ""}.</p>
      <div class="puces defile" id="sit-parties">
        <button data-p="toutes">Toutes (${situationsPour(null).length})</button>${PARTIES.map((x) => `<button data-p="${x.id}">${x.emoji} ${esc(x.nav)} (${situationsPour(x.id).length})${x.examen.situations ? " 🎯" : ""}</button>`).join("")}
      </div>
      <p class="mention">🎯 = partie où tombent les mises en situation à l'examen ; les autres sont un entraînement en plus.</p>
      <div class="carte-quiz" id="sit-zone"></div>`;
    $$("#sit-parties button", page).forEach((b) => {
      b.classList.toggle("actif", b.dataset.p === partie);
      b.addEventListener("click", () => { partie = b.dataset.p; rendre(); });
    });
    quizSituations($("#sit-zone", page), liste);
  }
  rendre();
};
