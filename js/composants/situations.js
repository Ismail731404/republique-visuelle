// Mises en situation : une scène de la vie courante, une question, 4 réponses, une explication.
// Sources : donnees/situations.js (rédigées d'après les fiches officielles) et, quand ils existent,
// les quiz « mises en situation » Gemini Notebook de chaque partie (resumes/<partie>/situations.json).
"use strict";

const melanger = (t) => t.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

// Situations d'une partie (et éventuellement d'un élément), au format commun.
function situationsPour(pid, eid) {
  const propres = SITUATIONS.filter((s) => (!pid || s.partie === pid) && (!eid || s.element === eid)).map((s) => ({
    cle: "s" + s.id, partie: s.partie, element: s.element, situation: s.situation, question: s.question,
    choix: s.choix.map((t, i) => ({ t, ok: i === 0 })), pourquoi: s.explication, source: "site",
  }));
  if (eid) return propres;
  const gemini = PARTIES.filter((p) => !pid || p.id === pid).flatMap((p) => {
    const r = resumePartie(p.id);
    return ((r && r.situations) || []).filter((q) => q.choix && q.choix.filter((c) => c.ok).length === 1)
      .map((q, i) => ({ cle: `g-${p.id}-${i}`, partie: p.id, situation: "", question: q.q, choix: q.choix, pourquoi: q.pourquoi || "", source: "gemini" }));
  });
  return [...propres, ...gemini];
}

// Image de la scène (créée par IA, outils/images_ia.json) : elle montre la situation, jamais la réponse.
function imageSituation(cle) {
  const id = /^s\d+$/.test(cle || "") ? +cle.slice(1) : null;
  const d = id !== null && typeof IMAGES_IA !== "undefined" ? IMAGES_IA.find((x) => x.situation === id) : null;
  return d ? `<figure class="scene-img"><img src="${esc(d.img)}" alt="" loading="lazy"><figcaption>🎨 Image créée par IA</figcaption></figure>` : "";
}

function htmlSituation(s) {
  return `${imageSituation(s.cle)}${s.situation ? `<div class="scene"><span class="scene-tag">🎭 Mise en situation</span><p>${md(s.situation)}</p></div>` : `<span class="scene-tag seul">🎭 Mise en situation</span>`}
    <h3>${md(s.question)}</h3>`;
}

// Entraînement : une situation à la fois, correction immédiate, score à la fin.
function quizSituations(zone, liste) {
  let paquet, idx, score;
  const depart = () => { paquet = melanger(liste); idx = 0; score = 0; suivante(); };
  function suivante() {
    if (!paquet.length) { zone.innerHTML = `<p class="intro">Pas encore de mise en situation ici.</p>`; return; }
    if (idx >= paquet.length) {
      zone.innerHTML = finDeQuiz(score, paquet.length);
      $("button", zone).addEventListener("click", depart);
      return;
    }
    const s = paquet[idx];
    const choix = s.source === "site" ? melanger(s.choix) : s.choix;
    zone.innerHTML = enteteQuestion(idx, paquet.length, score) + htmlSituation(s) + `<div class="choix"></div><div class="retour"></div>`;
    const boite = $(".choix", zone);
    choix.forEach((c) => {
      const b = el("button", "choix-btn", md(c.t));
      b.addEventListener("click", () => {
        if (c.ok) score++;
        if (s.source === "site") Progression.set(s.cle, c.ok ? "su" : "revoir");
        $$("button", boite).forEach((x, i) => { x.disabled = true; if (choix[i].ok) x.classList.add("bon"); });
        if (!c.ok) b.classList.add("mauvais");
        const p = partieDe(s.partie), e = p && s.element && p.elements.find((x) => x.id === s.element);
        $(".retour", zone).innerHTML = `<p class="verdict">${c.ok ? "✅ Bonne réponse" : "❌ Ce n'est pas ça"}</p>
          ${s.pourquoi ? `<p class="expl">${md(s.pourquoi)}</p>` : ""}
          ${e ? `<p class="meta">Revoir : <a href="#${p.id}/${e.id}">${e.emoji} ${esc(e.titre)}</a></p>` : ""}
          <button class="gros">Suivante →</button>`;
        const suite = $(".retour .gros", zone);
        suite.addEventListener("click", () => { idx++; suivante(); });
        suite.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      boite.append(b);
    });
  }
  depart();
}
