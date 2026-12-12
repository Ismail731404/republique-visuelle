// Révision des questions officielles en QCM (comme l'examen) : la réponse choisie est corrigée et enregistre
// la progression (bonne → sue, mauvaise → à revoir). Question sans propositions : carte à retourner.
"use strict";

PAGES.revision = (page, pid, eid) => {
  const pe = partieDe(pid), elem = pe && eid ? pe.elements.find((x) => x.id === eid) : null;
  let partie = pid || "toutes", filtre = "afaire", ordre = "probables", paquet = [], idx = 0, revele = false;

  function composer() {
    const ids = elem && partie === pe.id ? elem.questions : partie === "toutes" ? TOUTES_QUESTIONS : idsPartie(partieDe(partie));
    paquet = ids.filter((id) => filtre === "toutes" || (filtre === "revoir" ? Progression.get(id) === "revoir" : Progression.aFaire(id)));
    for (let i = paquet.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [paquet[i], paquet[j]] = [paquet[j], paquet[i]]; }
    if (ordre === "probables") paquet.sort((a, b) => probaQuestion(b) - probaQuestion(a)); // tri stable : hasard dans chaque niveau
    idx = 0; revele = false;
  }

  function rendre() {
    const ids = elem && partie === pe.id ? elem.questions : partie === "toutes" ? TOUTES_QUESTIONS : idsPartie(partieDe(partie));
    const s = Progression.stats(ids);
    const id = paquet[idx];
    const q = id && QUESTIONS[id];
    const p = id && PARTIES.find((x) => idsPartie(x).includes(id));
    page.innerHTML = `
      <h1 class="titre-page">🃏 Questions officielles</h1>
      <p class="intro">Les ${TOUTES_QUESTIONS.length} questions de la liste officielle (naturalisation) : les 28 questions de connaissance de l'examen en sont tirées. « Chance de tomber » : estimation d'après la répartition officielle par notion.</p>
      ${elem && partie === pe.id ? `<p class="encart">Élément : <b>${elem.emoji} ${esc(elem.titre)}</b> · ${elem.questions.length} questions · <a href="#revision/${pe.id}">toute la partie</a> · <a href="#${pe.id}/${elem.id}">retour à l'élément</a></p>` : ""}
      <div class="puces defile" id="rev-parties">
        <button data-p="toutes">Toutes</button>${PARTIES.map((x) => `<button data-p="${x.id}">${x.emoji} ${esc(x.nav)}</button>`).join("")}
      </div>
      <div class="segmente" id="rev-filtre">
        <button data-f="afaire">À faire · ${s.pasVues + s.revoir + s.aReviser}</button><button data-f="revoir">À revoir · ${s.revoir}</button><button data-f="toutes">Toutes</button>
      </div>
      <div class="segmente" id="rev-ordre"><button data-o="probables">🎯 Les plus probables d'abord</button><button data-o="hasard">🔀 Au hasard</button></div>
      <div class="q-tete"><b>${s.su} / ${s.total}</b> sues${s.aReviser ? ` · <span class="txt-revoir">${s.aReviser} à réviser aujourd'hui</span>` : ""}</div>${barreProgres(s)}
      ${q && aUnQcm(id) ? `<div class="carte-quiz" id="rev-qcm">
        <div class="quiz-tete"><span>Question ${idx + 1} / ${paquet.length}${Progression.get(id) === "su" ? " · 🔁 révision" : ""}</span><span>${p.emoji} ${esc(p.nav)} · ${texteChance(probaQuestion(id))}</span></div>
        <div class="q-qcm"></div></div>` : q ? `<div class="carte-quiz">
        <div class="quiz-tete"><span>Carte ${idx + 1} / ${paquet.length}${Progression.get(id) === "su" ? " · 🔁 révision" : ""}</span><span>${p.emoji} ${esc(p.nav)} · ${texteChance(probaQuestion(id))}</span></div>
        <button class="fiche ${revele ? "verso" : ""}" id="rev-carte"><small>${revele ? "Réponse proposée" : "Question officielle"}</small>
          ${revele ? `<span class="fiche-rappel">${esc(q.q)}</span>` : ""}<span>${revele ? q.r.map(esc).join("<br>") : esc(q.q)}</span>${revele && typeof PRECISIONS !== "undefined" && PRECISIONS[id] ? `<span class="fiche-rappel">🔎 ${esc(PRECISIONS[id])}</span>` : ""}</button>
        ${revele ? `<div class="segmente"><button data-n="revoir">🔁 À revoir</button><button data-n="su">✅ Je savais</button></div>`
          : `<button class="gros pleine" id="rev-voir">Voir la réponse</button>`}
      </div>` : `<div class="carte-quiz quiz-fin"><div class="score reussi">🎉</div><p>Plus rien à travailler ici. Choisis une autre partie ou « Toutes ».</p></div>`}
      ${mentionReponses()}
      <details class="transfert"><summary>📲 Transférer ma progression vers un autre appareil</summary>
        <p class="meta">Ta progression est gardée sur cet appareil. Pour la reprendre ailleurs : copie le code ici, puis colle-le sur l'autre appareil (les deux progressions sont fusionnées).</p>
        <div class="segmente"><button id="tr-exporter">Copier mon code</button><button id="tr-importer">Coller un code</button></div>
        <textarea id="tr-code" rows="3" placeholder="Code de progression" aria-label="Code de progression"></textarea>
        <p class="meta" id="tr-msg" aria-live="polite"></p></details>`;
    $$("#rev-parties button", page).forEach((b) => {
      b.classList.toggle("actif", b.dataset.p === partie);
      b.addEventListener("click", () => { partie = b.dataset.p; composer(); rendre(); });
    });
    $$("#rev-ordre button", page).forEach((b) => {
      b.classList.toggle("actif", b.dataset.o === ordre);
      b.addEventListener("click", () => { ordre = b.dataset.o; composer(); rendre(); });
    });
    $$("#rev-filtre button", page).forEach((b) => {
      b.classList.toggle("actif", b.dataset.f === filtre);
      b.addEventListener("click", () => { filtre = b.dataset.f; composer(); rendre(); });
    });
    $("#tr-exporter", page).addEventListener("click", async () => {
      const code = Progression.exporter();
      $("#tr-code", page).value = code;
      try { await navigator.clipboard.writeText(code); $("#tr-msg", page).textContent = "✅ Code copié : colle-le sur l'autre appareil."; }
      catch { $("#tr-code", page).select(); $("#tr-msg", page).textContent = "Sélectionne le code ci-dessus et copie-le."; }
    });
    $("#tr-importer", page).addEventListener("click", () => {
      try { const n = Progression.importer($("#tr-code", page).value); composer(); rendre(); alertTransfert(page, `✅ ${n} réponses importées et fusionnées.`); }
      catch { $("#tr-msg", page).textContent = "❌ Code invalide : vérifie qu'il est complet."; }
    });
    if ($("#rev-qcm", page)) qcmOfficiel($("#rev-qcm .q-qcm", page), id, () => { idx++; if (idx >= paquet.length) composer(); rendre(); });
    const retourner = () => { revele = true; rendre(); };
    if ($("#rev-carte", page)) $("#rev-carte", page).addEventListener("click", () => { if (!revele) retourner(); });
    if ($("#rev-voir", page)) $("#rev-voir", page).addEventListener("click", retourner);
    $$("[data-n]", page).forEach((b) => b.addEventListener("click", () => {
      Progression.set(id, b.dataset.n);
      idx++; revele = false;
      if (idx >= paquet.length) composer();
      rendre();
    }));
  }
  composer();
  rendre();
};

function alertTransfert(page, msg) {
  const d = $(".transfert", page); if (d) d.open = true;
  const m = $("#tr-msg", page); if (m) m.textContent = msg;
}
