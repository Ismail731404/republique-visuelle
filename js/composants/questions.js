// Questions officielles (liste « naturalisation ») en QCM, comme à l'examen : 4 propositions (la bonne réponse
// suggérée + 3 fausses de donnees/distracteurs.js). La réponse choisie est corrigée et enregistre la progression
// (bonne → sue, mauvaise → à revoir), gardée dans le navigateur. Sans propositions : « je savais / à revoir ».
"use strict";

const mentionReponses = () =>
  `<p class="mention">Questions : liste officielle du ministère de l'Intérieur (naturalisation). Réponses : propositions de <a href="${esc(QUESTIONS_SOURCE.site)}" target="_blank" rel="noopener">${esc(QUESTIONS_SOURCE.auteur)}</a>, non officielles (<a href="${esc(QUESTIONS_SOURCE.jeu)}" target="_blank" rel="noopener">${esc(QUESTIONS_SOURCE.licence)}</a>). Mauvaises propositions des QCM rédigées pour ce site.</p>`;

const htmlReponses = (q, id) => `<ul class="reponses">${q.r.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>${typeof PRECISIONS !== "undefined" && PRECISIONS[id] ? `<p class="precision">🔎 <b>Précision vérifiée :</b> ${esc(PRECISIONS[id])}</p>` : ""}`;

const aUnQcm = (id) => typeof DISTRACTEURS !== "undefined" && !!DISTRACTEURS[id];

// QCM d'une question officielle dans `zone`. suivant() : bouton « Question suivante » (facultatif) ;
// surRepondu(ok) : appelé après la réponse.
function qcmOfficiel(zone, id, suivant, surRepondu) {
  const qcm = qcmQuestion(id);
  zone.innerHTML = `<p class="qcm-q">${esc(qcm.q)}</p><div class="choix"></div><div class="retour" aria-live="polite"></div>`;
  const choix = $(".choix", zone);
  qcm.choix.forEach((c, i) => {
    const b = el("button", "choix-btn", `<b class="lettre">${"ABCD"[i]}</b> ${esc(c.t)}`);
    b.addEventListener("click", () => {
      $$("button", choix).forEach((x, j) => { x.disabled = true; if (qcm.choix[j].ok) x.classList.add("bon"); });
      if (!c.ok) b.classList.add("mauvais");
      Progression.set(+id, c.ok ? "su" : "revoir");
      const plusieurs = QUESTIONS[id].r.length > 1;
      $(".retour", zone).innerHTML = `<p class="verdict">${c.ok ? "✅ Bonne réponse !" : "❌ Ce n'est pas ça : la question passe dans « À revoir »."}</p>
        ${plusieurs ? `<p class="meta">Toutes les réponses acceptées :</p>${htmlReponses(QUESTIONS[id], id)}` : htmlReponses({ r: [] }, id)}
        ${suivant ? `<button class="gros pleine">Question suivante →</button>` : ""}`;
      if (surRepondu) surRepondu(c.ok);
      const suite = $(".retour button", zone);
      if (suite) { suite.addEventListener("click", suivant); suite.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    });
    choix.append(b);
  });
}

// Liste filtrable des questions `ids` dans `zone`. surChangement() est appelé après chaque réponse.
function questionsOfficielles(zone, ids, surChangement) {
  let filtre = "toutes";
  const tete = () => { const s = Progression.stats(ids); return `<b>${s.su} / ${s.total}</b> sues${s.revoir ? ` · <span class="txt-revoir">${s.revoir} à revoir</span>` : ""}`; };
  const icone = (e) => (e === "su" ? "✅" : e === "revoir" ? "🔁" : "›");
  function rendre() {
    const s = Progression.stats(ids);
    const garde = ids.filter((id) => filtre === "toutes" || (filtre === "revoir" ? Progression.get(id) === "revoir" : !Progression.get(id)));
    zone.innerHTML = `
      <p class="meta">Touche une question : choisis la bonne réponse parmi 4, comme à l'examen.</p>
      <div class="q-tete">${tete()}</div>
      ${barreProgres(s)}
      <div class="puces q-filtres">
        <button data-f="toutes" class="${filtre === "toutes" ? "actif" : ""}">Toutes (${s.total})</button>
        <button data-f="pasvues" class="${filtre === "pasvues" ? "actif" : ""}">Pas vues (${s.pasVues})</button>
        <button data-f="revoir" class="${filtre === "revoir" ? "actif" : ""}">À revoir (${s.revoir})</button>
      </div>
      <ol class="q-liste">${garde.map((id) => {
        const q = QUESTIONS[id], e = Progression.get(id);
        return `<li class="q ${e || ""}" data-id="${id}">
          <button class="q-texte" aria-expanded="false"><span>${esc(q.q)}</span><span class="q-etat" aria-hidden="true">${icone(e)}</span></button>
          <div class="q-corps" hidden>${aUnQcm(id) ? `<div class="q-qcm"></div>` : `${htmlReponses(q, id)}
            <div class="segmente q-noter"><button data-n="su">✅ Je savais</button><button data-n="revoir">🔁 À revoir</button></div>`}</div></li>`;
      }).join("") || `<li class="q-vide">Rien ici : ${filtre === "revoir" ? "aucune question à revoir 🎉" : "tu as vu toutes les questions 🎉"}</li>`}</ol>
      ${mentionReponses()}`;
    $$(".q-filtres button", zone).forEach((b) => b.addEventListener("click", () => { filtre = b.dataset.f; rendre(); }));
    $$(".q", zone).forEach((li) => {
      const bouton = $(".q-texte", li), corps = $(".q-corps", li), zq = $(".q-qcm", li);
      bouton.addEventListener("click", () => {
        // Chaque ouverture tire un nouveau QCM (ordre des propositions mélangé).
        if (zq && corps.hidden) qcmOfficiel(zq, li.dataset.id, null, () => {
          const e = Progression.get(+li.dataset.id);
          li.className = `q ouverte ${e || ""}`;
          $(".q-etat", li).textContent = icone(e);
          $(".q-tete", zone).innerHTML = tete();
          if (surChangement) surChangement();
        });
        corps.hidden = !corps.hidden;
        bouton.setAttribute("aria-expanded", String(!corps.hidden));
        li.classList.toggle("ouverte", !corps.hidden);
      });
      $$(".q-noter button", li).forEach((b) => b.addEventListener("click", () => {
        Progression.set(+li.dataset.id, b.dataset.n);
        if (surChangement) surChangement();
        rendre();
      }));
    });
  }
  rendre();
}
