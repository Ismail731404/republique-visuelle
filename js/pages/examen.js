// Page d'accueil « Examen » : format officiel, progression par partie, accès à la révision.
"use strict";

PAGES.examen = (page) => {
  const f = FORMAT_EXAMEN;
  const g = Progression.stats(TOUTES_QUESTIONS);
  page.innerHTML = `
    <div class="hero">
      <p class="surtitre-hero">Examen civique · naturalisation</p>
      <h1>Tout ce qui peut tomber, <span>partie par partie</span></h1>
      <p>${f.questions} QCM en ${f.duree} : ${f.connaissance} questions de connaissance tirées de la liste officielle, ${f.situation} mises en situation. Il faut ${f.reussite}/${f.questions}.</p>
    </div>
    <div class="actions">
      <a class="action" href="#examen-blanc"><span class="ico" aria-hidden="true">⏱️</span><b>Examen blanc</b><small>40 questions · 45 min</small></a>
      <a class="action" href="#revision"><span class="ico" aria-hidden="true">🃏</span><b>Questions officielles</b><small>${g.su} / ${g.total} sues</small></a>
      <a class="action action-dm" href="#derniere-minute"><span class="ico" aria-hidden="true">⚡</span><b>Dernière minute</b><small>Toutes les dates sur une frise · je me teste</small></a>
      <a class="action action-situations" href="#situations"><span class="ico" aria-hidden="true">🎭</span><b>Mises en situation</b><small>${situationsPour(null).length} scènes de la vie courante · 12 questions à l'examen</small></a>
    </div>
    <details class="guide"><summary>🧭 Comment réviser avec ce site ?</summary><ol>
      <li><b>Écoute</b> l'introduction de la partie, puis l'audio de chaque élément (🎧 Plan d'écoute) : un audio par sujet.</li>
      <li><b>Regarde les schémas</b> de l'élément : dates, chiffres, qui fait quoi, et l'encadré ⚠️ des pièges.</li>
      <li><b>Révise les questions officielles en cartes</b>, les plus probables d'abord. Reviens chaque jour : la répétition espacée te repose les questions au bon moment.</li>
      <li><b>Entraîne-toi aux mises en situation</b>, surtout en Valeurs et en Droits (12 questions de l'examen).</li>
      <li><b>Fais un examen blanc</b> chaque semaine : objectif 32/40 (80 %). Ton historique montre la partie à retravailler.</li>
      <li>Commence par <b>Valeurs et Droits</b> : 22 questions sur 40.</li></ol></details>
    <div id="bloc-date"></div>
    ${ficheResume("essentiel")}
    ${carteMentale("essentiel")}
    ${blocPriorites()}
    ${blocReprendre()}
    <h2 class="titre-bloc">Les 5 parties de l'examen</h2>
    <div class="parties">${PARTIES.map((p) => {
      const s = Progression.stats(idsPartie(p));
      const r = resumePartie(p.id);
      return `<a class="partie-carte" href="#${p.id}" style="--c:${p.couleur}">
        <span class="ico" aria-hidden="true">${p.emoji}</span>
        <span class="partie-txt"><b>${esc(p.titre)}</b>
          <small>${p.elements.length} éléments · ${s.total} questions officielles${r ? ` · 🎧 ${pistesPartie(p).length}` : ""}</small>
          ${barreProgres(s)}</span>
        <span class="chevron" aria-hidden="true">›</span></a>`;
    }).join("")}</div>
    <h2 class="titre-bloc">Révision rapide</h2>
    <div class="carte-quiz" id="quiz-rapide"><p class="intro">20 questions tirées du contenu du site (frise, institutions, régions, symboles).</p><button class="gros">Lancer le quiz rapide</button></div>
    <p class="encart">📲 <b>Astuce :</b> ajoute ce site à l'écran d'accueil de ton téléphone (menu ⋮ → « Installer l'application », ou sur iPhone : Partager → « Sur l'écran d'accueil »). Il fonctionne ensuite <b>hors ligne</b>, sauf les audios (utilise « Télécharger »).</p>
    <p class="note">Format : <a href="${esc(f.source)}" target="_blank" rel="noopener">site officiel de la formation civique</a>. Le nombre de questions par partie n'est pas publié : les parties sont présentées dans l'ordre officiel.</p>`;
  $("#quiz-rapide .gros", page).addEventListener("click", () => quizSite($("#quiz-rapide", page)));
  blocDate($("#bloc-date", page));
};

// « Reprendre » : la dernière page ouverte, et la partie la moins bien sue.
function blocReprendre() {
  let derniere = null;
  try { derniere = localStorage.getItem("rv-derniere-page"); } catch { /* navigation privée */ }
  const [pid, eid] = (derniere || "").split("/");
  const p = partieDe(pid);
  const e = p && eid ? p.elements.find((x) => x.id === eid) : null;
  const vues = Progression.stats(TOUTES_QUESTIONS);
  const faible = vues.su + vues.revoir > 0
    ? PARTIES.map((x) => ({ x, s: Progression.stats(idsPartie(x)) })).sort((a, b) => a.s.pct - b.s.pct)[0] : null;
  const liens = [];
  if (vues.aReviser + vues.revoir) liens.push(`<a class="partie-carte" href="#revision" style="--c:#f0a020"><span class="ico" aria-hidden="true">🔁</span>
    <span class="partie-txt"><small>Répétition espacée</small><b>${vues.aReviser + vues.revoir} question${vues.aReviser + vues.revoir > 1 ? "s" : ""} à réviser aujourd'hui</b></span><span class="chevron" aria-hidden="true">›</span></a>`);
  if (p) liens.push(`<a class="partie-carte" href="#${esc(derniere)}" style="--c:${p.couleur}"><span class="ico" aria-hidden="true">↩️</span>
    <span class="partie-txt"><small>Reprendre</small><b>${esc(e ? e.titre : p.titre)}</b></span><span class="chevron" aria-hidden="true">›</span></a>`);
  if (faible) liens.push(`<a class="partie-carte" href="#revision/${faible.x.id}" style="--c:${faible.x.couleur}"><span class="ico" aria-hidden="true">🎯</span>
    <span class="partie-txt"><small>Ta partie la plus faible : ${faible.s.pct} % sues</small><b>${esc(faible.x.titre)}</b></span><span class="chevron" aria-hidden="true">›</span></a>`);
  return liens.length ? `<h2 class="titre-bloc">Continuer</h2><div class="parties">${liens.join("")}</div>` : "";
}

// Où mettre ses efforts : poids officiel de chaque partie à l'examen (arrêté du 10 octobre 2025, art. 3).
function blocPriorites() {
  const tri = [...PARTIES].sort((a, b) => b.examen.questions - a.examen.questions);
  return `<h2 class="titre-bloc">Où mettre tes efforts ?</h2>
    <div class="priorites">${tri.map((p) => `<a class="priorite" href="#${p.id}" style="--c:${p.couleur}">
      <span class="prio-nom">${p.emoji} ${esc(p.nav)}</span>
      <span class="prio-barre"><i style="width:${(p.examen.questions / 11) * 100}%"></i></span>
      <span class="prio-n"><b>${p.examen.questions}</b>/40 · ${pctExamen(p.examen.questions)}</span>
      <small>${p.examen.situations ? `dont ${p.examen.situations} mises en situation · ` : ""}${idsPartie(p).length} questions officielles à connaître</small></a>`).join("")}</div>
    <p class="mention">Répartition fixée par l'<a href="${esc(FORMAT_EXAMEN.arrete)}" target="_blank" rel="noopener">arrêté du 10 octobre 2025 (article 3)</a>, la même pour CSP, CR et naturalisation. Les 12 mises en situation sont en Valeurs (6) et en Droits (6).</p>`;
}

// Date de l'examen : compte à rebours et objectif quotidien (questions officielles pas encore sues).
function blocDate(zone) {
  let date = null;
  try { date = localStorage.getItem("rv-date-examen"); } catch { /* navigation privée */ }
  const g = Progression.stats(TOUTES_QUESTIONS);
  const restantes = g.total - g.su;
  if (!date) {
    zone.innerHTML = `<div class="encart date-examen"><label>📅 Quand passes-tu l'examen ? <input type="date" id="date-ex"></label></div>`;
  } else {
    const jours = Math.ceil((new Date(date + "T09:00") - new Date()) / 86400000);
    const parJour = jours > 0 ? Math.ceil(restantes / jours) : restantes;
    zone.innerHTML = `<div class="encart date-examen compte">
      <div class="compte-j"><b>${jours > 0 ? "J-" + jours : jours === 0 ? "Aujourd'hui" : "Passé"}</b><small>${new Date(date + "T09:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</small></div>
      <div class="compte-txt">${restantes ? `<b>${parJour} question${parJour > 1 ? "s" : ""} par jour</b> pour connaître les ${restantes} questions officielles restantes. <a href="#revision">Réviser maintenant ›</a>` : "<b>Toutes les questions officielles sont sues</b> 🎉 Fais un examen blanc."}</div>
      <button class="lien" id="date-modif">Modifier</button></div>`;
  }
  const champ = $("#date-ex", zone);
  if (champ) champ.addEventListener("change", () => { try { localStorage.setItem("rv-date-examen", champ.value); } catch { /* */ } blocDate(zone); });
  const modif = $("#date-modif", zone);
  if (modif) modif.addEventListener("click", () => { try { localStorage.removeItem("rv-date-examen"); } catch { /* */ } blocDate(zone); });
}
