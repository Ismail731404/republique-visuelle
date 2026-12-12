// Page d'une partie : audio détaillé, éléments, quiz et fiches, questions officielles.
"use strict";

PAGES.partie = (page, p) => {
  const ids = idsPartie(p);
  const r = resumePartie(p.id);
  const s = Progression.stats(ids);
  page.style.setProperty("--c", p.couleur);
  page.innerHTML = `
    <header class="tete-partie">
      <span class="ico" aria-hidden="true">${p.emoji}</span>
      <div><p class="surtitre">Partie de l'examen</p><h1>${esc(p.titre)}</h1><p>${esc(p.resume)}</p>
      <p class="meta">${p.elements.length} éléments · ${ids.length} questions officielles · ${s.pct}&nbsp;% sues</p></div>
    </header>
    <div class="repartition"><p class="repartition-tete">À l'examen : <b>${p.examen.questions} questions sur 40</b> (${pctExamen(p.examen.questions)})</p>
      <ul>${p.examen.notions.map((n) => `<li><span class="rep-n">${n.n}</span><span>${esc(n.titre)}${n.elements.length ? ` — ${n.elements.map((id) => { const e = p.elements.find((x) => x.id === id); return `<a href="#${p.id}/${id}">${e.emoji} ${esc(e.court)}</a>`; }).join(", ")}` : ` — <a href="#situations/${p.id}">🎭 s'entraîner</a>`}</span></li>`).join("")}</ul>
      ${p.elements.filter((e) => !notionDe(p, e.id)).length ? `<p class="mention">Pas de question de connaissance prévue à l'examen sur : ${p.elements.filter((e) => !notionDe(p, e.id)).map((e) => esc(e.court)).join(", ")}${p.examen.situations ? " (peut servir dans les mises en situation)" : ""}.</p>` : ""}</div>
    ${ficheResume(p.id)}
    ${diaporama(p.id)}
    ${carteMentale(p.id)}
    <h2 class="titre-bloc">🎧 Plan d'écoute</h2>
    <div class="plan-ecoute" id="plan-ecoute"></div>
    <h2 class="titre-bloc">Les éléments</h2>
    <div class="elements">${p.elements.map((e) => {
      const se = Progression.stats(e.questions);
      const audio = r && r.elements && r.elements[e.id];
      return `<a class="element-carte" href="#${p.id}/${e.id}">
        <span class="ico" aria-hidden="true">${e.emoji}</span>
        <span class="partie-txt"><b>${esc(e.titre)}</b><small>${e.questions.length} questions${audio ? " · 🎧 " + minutes(audio.duree) : ""}${SCHEMAS[e.id] || e.vues.length ? " · schémas" : ""}</small>${barreProgres(se)}</span>
        <span class="chevron" aria-hidden="true">›</span></a>`;
    }).join("")}</div>
    <h2 class="titre-bloc">S'entraîner sur la partie</h2>
    <div class="segmente" id="partie-onglets"></div>
    <div id="partie-corps"></div>
    <p class="note">Fiches officielles : <a href="${esc(p.officiel)}" target="_blank" rel="noopener">${esc(p.titre)} (formation-civique.interieur.gouv.fr)</a></p>`;

  rendrePlanEcoute($("#plan-ecoute", page), p);

  const onglets = $("#partie-onglets", page), corps = $("#partie-corps", page);
  const vues = [["❓ Questions officielles", () => { corps.className = ""; questionsOfficielles(corps, ids); }]];
  if (situationsPour(p.id).length) vues.push(["🎭 Situations", () => { corps.className = "carte-quiz"; quizSituations(corps, situationsPour(p.id)); }]);
  if (r && r.quiz && r.quiz.length) vues.push(["📝 Quiz", () => { corps.className = "carte-quiz"; quizNotebook(corps, r.quiz); }]);
  if (r && r.fiches && r.fiches.length) vues.push(["🗂️ Fiches", () => { corps.className = "carte-quiz"; fichesNotebook(corps, r.fiches); }]);
  vues.forEach(([nom, f], i) => {
    const b = el("button", i === 0 ? "actif" : "", nom);
    b.addEventListener("click", () => { $$("button", onglets).forEach((x) => x.classList.toggle("actif", x === b)); f(); });
    onglets.append(b);
  });
  vues[0][1]();
};

// Pistes audio d'une partie, dans l'ordre : introduction, puis un audio par élément.
// Chaque audio ne traite que son sujet (pas de doublon entre l'intro et les éléments).
function pistesPartie(p) {
  const r = resumePartie(p.id);
  const pistes = [];
  if (r && r.audio) {
    pistes.push({ src: r.audio, duree: r.duree, href: `#${p.id}`, contexte: p.titre, cle: "intro",
      titre: r.audio_plan >= 2 ? `Introduction : ${p.court}` : `${p.court} : vue d'ensemble` });
  }
  p.elements.forEach((e) => {
    const a = r && r.elements && r.elements[e.id];
    if (a) pistes.push({ src: a.audio, duree: a.duree, href: `#${p.id}/${e.id}`, contexte: p.titre, cle: e.id, titre: e.titre });
  });
  return pistes;
}

function rendrePlanEcoute(zone, p) {
  const r = resumePartie(p.id);
  const pistes = pistesPartie(p);
  const intro = r && r.audio && r.audio_plan < 2 ? "Vue d'ensemble (version longue provisoire)" : "Introduction à la partie";
  const lignes = [{ cle: "intro", titre: intro, emoji: "🧭" }, ...p.elements.map((e) => ({ cle: e.id, titre: e.titre, emoji: e.emoji, href: `#${p.id}/${e.id}` }))];
  zone.innerHTML = `
    <p class="intro">Un audio par sujet, sans répétition : l'introduction donne le plan, puis chaque élément est détaillé dans le sien.
      <small class="mention">🤖 Audios générés par IA (Gemini Notebook) à partir des seules fiches officielles : en cas de doute, la fiche officielle fait foi.</small></p>
    ${pistes.length ? `<div class="plan-tout"></div>` : ""}
    <ol class="plan-liste">${lignes.map((l) => {
      const piste = pistes.find((x) => x.cle === l.cle);
      return `<li class="${piste ? "" : "absent"}" data-cle="${l.cle}"><span class="ico" aria-hidden="true">${l.emoji}</span>
        <span class="plan-txt">${l.href ? `<a href="${l.href}">${esc(l.titre)}</a>` : `<b>${esc(l.titre)}</b>`}
        <small>${piste ? minutes(piste.duree) : "en préparation"}</small></span><span class="plan-btn"></span></li>`;
    }).join("")}</ol>
    ${r && r.audio && r.audio_plan < 2 ? `<p class="mention">L'audio de vue d'ensemble actuel est une version longue provisoire : il sera remplacé par une introduction courte.</p>` : ""}`;
  pistes.forEach((piste) => $(`[data-cle="${piste.cle}"] .plan-btn`, zone).append(boutonEcouter(piste, pistes, "Écouter")));
  if (pistes.length) $(".plan-tout", zone).append(boutonEcouter(pistes[0], pistes, `Tout écouter dans l'ordre (${pistes.length} audio${pistes.length > 1 ? "s" : ""})`));
}
