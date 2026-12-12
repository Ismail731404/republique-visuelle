// Supports Gemini Notebook (resumes/resumes.js) : quiz et fiches. L'audio passe par js/lecteur.js.
"use strict";

function quizNotebook(zone, questions) {
  let idx = 0, score = 0;
  function question() {
    if (idx >= questions.length) {
      zone.innerHTML = finDeQuiz(score, questions.length);
      $("button", zone).addEventListener("click", () => { idx = 0; score = 0; question(); });
      return;
    }
    const q = questions[idx];
    zone.innerHTML = enteteQuestion(idx, questions.length, score) + `<h3>${md(q.q)}</h3>
      ${q.indice ? `<details class="indice"><summary>💡 Indice</summary>${md(q.indice)}</details>` : ""}
      <div class="choix"></div><div class="retour"></div>`;
    const boite = $(".choix", zone);
    const suivant = (msg) => {
      $(".retour", zone).innerHTML = `<p class="verdict">${msg}</p>${q.pourquoi ? `<p class="expl">${md(q.pourquoi)}</p>` : ""}<button class="gros">Suivant →</button>`;
      const b = $(".retour button", zone);
      b.addEventListener("click", () => { idx++; question(); });
      b.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    if (q.reponse) { // texte à compléter
      const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^(le|la|les|l')\s*/, "").trim();
      boite.innerHTML = `<form class="trou"><input placeholder="Ta réponse" autocomplete="off" aria-label="Ta réponse"><button class="gros">Valider</button></form>`;
      $("form", boite).addEventListener("submit", (e) => {
        e.preventDefault();
        const ok = q.acceptees.some((r) => norm(r) === norm($("input", boite).value));
        if (ok) score++;
        $$("input, button", boite).forEach((x) => (x.disabled = true));
        suivant(ok ? "✅ Correct" : `❌ Réponse attendue : <b>${md(q.reponse)}</b>`);
      });
      return;
    }
    if (!q.choix) { // réponse libre : on compare soi-même avec le corrigé
      boite.innerHTML = `<textarea rows="3" placeholder="Réponds dans ta tête ou ici, puis affiche le corrigé" aria-label="Ta réponse"></textarea><button class="gros">Voir le corrigé</button>`;
      $("button", boite).addEventListener("click", () => {
        boite.innerHTML = `<p class="corrige"><b>Corrigé :</b> ${md(q.modele)}</p><div class="segmente"><button data-ok="1">✅ J'avais bon</button><button>❌ À revoir</button></div>`;
        $$("button", boite).forEach((b) => b.addEventListener("click", () => {
          if (b.dataset.ok) score++;
          $$("button", boite).forEach((x) => (x.disabled = true));
          suivant(b.dataset.ok ? "Bien joué." : "Note-le pour la prochaine révision.");
        }));
      });
      return;
    }
    q.choix.forEach((c) => {
      const b = el("button", "choix-btn", md(c.t));
      b.addEventListener("click", () => {
        if (c.ok) score++;
        $$("button", boite).forEach((x, i) => {
          x.disabled = true;
          const o = q.choix[i];
          if (o.ok) x.classList.add("bon");
          if (o.pourquoi) x.insertAdjacentHTML("beforeend", `<span class="pourquoi">${md(o.pourquoi)}</span>`);
        });
        if (!c.ok) b.classList.add("mauvais");
        suivant(c.ok ? "✅ Correct" : "❌ Raté : la bonne réponse est en vert.");
      });
      boite.append(b);
    });
  }
  question();
}

function fichesNotebook(zone, fiches) {
  const ordre = fiches.map((_, i) => i);
  let idx = 0, retournee = false;
  function afficher() {
    const f = fiches[ordre[idx]];
    zone.innerHTML = `<div class="quiz-tete"><span>Fiche ${idx + 1} / ${fiches.length}</span><span>Touche la carte pour la retourner</span></div>
      <button class="fiche ${retournee ? "verso" : ""}" aria-live="polite"><small>${retournee ? "Réponse" : "Question"}</small><span>${md(retournee ? f.verso : f.recto)}</span></button>
      <div class="fiche-nav"><button data-a="prec" aria-label="Fiche précédente">←</button><button data-a="melanger">🔀 Mélanger</button><button data-a="suiv" aria-label="Fiche suivante">→</button></div>`;
    $(".fiche", zone).addEventListener("click", () => { retournee = !retournee; afficher(); });
    $$(".fiche-nav button", zone).forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.a === "prec") idx = (idx - 1 + fiches.length) % fiches.length;
      if (b.dataset.a === "suiv") idx = (idx + 1) % fiches.length;
      if (b.dataset.a === "melanger") { ordre.sort(() => Math.random() - 0.5); idx = 0; }
      retournee = false;
      afficher();
    }));
    // Balayer à gauche / à droite pour changer de fiche.
    const carte = $(".fiche", zone);
    let x0 = null;
    carte.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    carte.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) < 60) return;
      e.preventDefault();
      idx = (idx + (dx < 0 ? 1 : -1) + fiches.length) % fiches.length;
      retournee = false;
      afficher();
    });
  }
  afficher();
}
