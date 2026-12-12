// Quiz rapide du site (20 questions tirées de data.js par buildQuiz) et morceaux
// communs à tous les quiz.
"use strict";

function quizSite(zone) {
  let qs, idx, score;
  function start() {
    qs = buildQuiz().slice(0, 20);
    idx = 0;
    score = 0;
    question();
  }
  function question() {
    if (idx >= qs.length) {
      zone.innerHTML = finDeQuiz(score, qs.length);
      $("button", zone).addEventListener("click", start);
      return;
    }
    const q = qs[idx];
    zone.innerHTML = enteteQuestion(idx, qs.length, score) + `<h3>${esc(q.q)}</h3><div class="choix"></div><div class="retour"></div>`;
    const choix = $(".choix", zone);
    q.choix.forEach((c) => {
      const b = el("button", "choix-btn", esc(c));
      b.addEventListener("click", () => {
        const ok = c === q.bonne;
        if (ok) score++;
        $$("button", choix).forEach((x) => {
          x.disabled = true;
          if (x.textContent === q.bonne) x.classList.add("bon");
        });
        if (!ok) b.classList.add("mauvais");
        $(".retour", zone).innerHTML = `<p class="verdict">${ok ? "✅ Correct" : "❌ Réponse : <b>" + esc(q.bonne) + "</b>"}</p>${q.expl ? `<p class="expl">${esc(q.expl)}</p>` : ""}<button class="gros">Suivant →</button>`;
        const suite = $(".retour button", zone);
        suite.addEventListener("click", () => { idx++; question(); });
        suite.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      choix.append(b);
    });
  }
  start();
}

// Morceaux communs aux deux quiz (site et Gemini Notebook).
function enteteQuestion(idx, total, score) {
  return `<div class="quiz-tete"><span>Question ${idx + 1} / ${total}</span><span>Score ${score}</span></div>
    <div class="progression" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${idx}"><i style="width:${(idx / total) * 100}%"></i></div>`;
}
function finDeQuiz(score, total) {
  const ok = score >= total * 0.8;
  return `<div class="quiz-fin"><div class="score ${ok ? "reussi" : ""}">${score}<small>/ ${total}</small></div>
    <p>${ok ? "Bravo, au‑dessus de 80 % !" : "Objectif : 80 % (comme l'examen). Recommence !"}</p><button class="gros">Recommencer</button></div>`;
}
