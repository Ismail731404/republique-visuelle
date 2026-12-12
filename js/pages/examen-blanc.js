// Examen blanc : 40 QCM en 45 minutes, sans correction pendant l'épreuve (comme le vrai),
// résultat par partie à la fin. Questions : quiz Gemini Notebook de chaque partie, complétés
// par le quiz du site si une partie n'en a pas encore.
"use strict";

// Historique des examens blancs (gardé dans le navigateur).
const Historique = (() => {
  const CLE = "rv-examens-blancs";
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE) || "[]") || []; } catch { return []; } };
  return {
    lire,
    ajouter(r) { const l = lire(); l.push(r); try { localStorage.setItem(CLE, JSON.stringify(l.slice(-30))); } catch { /* */ } },
  };
})();

function blocHistorique() {
  const l = Historique.lire();
  if (!l.length) return "";
  const pct = (x) => Math.round((x.score / x.total) * 100);
  const derniers = l.slice(-10);
  const parties = PARTIES.map((p) => {
    const b = l.reduce((a, x) => a + ((x.parties || {})[p.id] || [0, 0])[0], 0), n = l.reduce((a, x) => a + ((x.parties || {})[p.id] || [0, 0])[1], 0);
    return { p, b, n, t: n ? b / n : null };
  }).filter((x) => x.n);
  const faible = [...parties].sort((a, b) => a.t - b.t)[0];
  return `<h2 class="titre-bloc">Tes examens blancs (${l.length})</h2>
    <div class="histo" role="img" aria-label="Scores des derniers examens blancs">${derniers.map((x) => `<div class="histo-col ${pct(x) >= 80 ? "ok" : ""}" title="${new Date(x.date).toLocaleDateString("fr-FR")} : ${x.score}/${x.total}">
      <span class="histo-val" style="bottom:${pct(x)}%">${pct(x)}%</span><i style="height:${pct(x)}%"></i><small>${new Date(x.date).toLocaleDateString("fr-FR", { day: "numeric", month: "numeric" })}</small></div>`).join("")}
      <span class="histo-seuil" title="80 % : seuil de réussite"></span></div>
    <p class="meta">Meilleur : <b>${Math.max(...l.map(pct))} %</b> · dernier : <b>${pct(l[l.length - 1])} %</b> · ligne rouge = 80 %, le seuil de réussite.</p>
    ${faible ? `<p class="encart">À travailler en priorité : <a href="#${faible.p.id}">${faible.p.emoji} ${esc(faible.p.titre)}</a> (${Math.round(faible.t * 100)} % de bonnes réponses sur tes examens blancs).</p>` : ""}`;
}

PAGES["examen-blanc"] = (page) => {
  const DUREE = 45 * 60;
  let questions = [], reponses = [], idx = 0, fin = 0, minuteur = null, dejaEnregistre = false;

  // Nombre de questions par partie : proportionnel à la taille de la liste officielle.
  // Répartition proportionnelle à la taille de chaque partie (liste officielle).
  function repartir(n) {
    const total = TOUTES_QUESTIONS.length;
    const parts = PARTIES.map((p) => ({ p, n: Math.floor((idsPartie(p).length / total) * n), reste: ((idsPartie(p).length / total) * n) % 1 }));
    const manque = n - parts.reduce((a, x) => a + x.n, 0);
    [...parts].sort((a, b) => b.reste - a.reste).slice(0, manque).forEach((x) => x.n++);
    return parts;
  }

  // Format officiel : 28 questions de connaissance + 12 mises en situation.
  function tirage() {
    const melange = (t) => t.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const qcm = (liste) => (liste || []).filter((q) => q.choix && q.choix.filter((c) => c.ok).length === 1);
    const site = melange(buildQuiz().map((q) => ({ q: q.q, choix: q.choix.map((c) => ({ t: c, ok: c === q.bonne })), pourquoi: q.expl || "", source: q.partie })));
    const essentiel = (typeof RESUMES !== "undefined" ? RESUMES : []).find((r) => r.slug === "essentiel");
    const general = melange(qcm(essentiel && essentiel.quiz));
    const tirees = [];
    // Répartition officielle (arrêté du 10 octobre 2025, art. 3) : par partie, connaissance = total − situations.
    // 1. Connaissance : questions de la liste officielle, tirées notion par notion (comme le vrai examen), en QCM ;
    //    à défaut, quiz Gemini Notebook de la partie, puis quiz du site, puis quiz général.
    PARTIES.forEach((p) => {
      const n = p.examen.questions - p.examen.situations;
      const officielles = [];
      p.examen.notions.filter((no) => no.elements.length).forEach((no) => {
        const ids = [...new Set(no.elements.flatMap((eid) => p.elements.find((e) => e.id === eid).questions))].filter((id) => typeof aUnQcm === "function" && aUnQcm(id));
        melange(ids).slice(0, no.n).forEach((id) => {
          const x = qcmQuestion(id);
          officielles.push({ q: x.q, choix: x.choix, pourquoi: QUESTIONS[id].r.length > 1 ? "Réponses acceptées : " + QUESTIONS[id].r.join(" · ") : "", officielle: id });
        });
      });
      const r = resumePartie(p.id);
      const pool = [...officielles, ...melange(qcm(r && r.quiz)), ...site.filter((q) => q.source === p.id)];
      for (let i = 0; i < n; i++) {
        if (pool[i]) tirees.push({ ...pool[i], partie: p, type: "connaissance" });
        else if (general.length) tirees.push({ ...general.pop(), partie: null, type: "connaissance" });
      }
    });
    // 2. Mises en situation : 6 en Valeurs et 6 en Droits et devoirs.
    PARTIES.filter((p) => p.examen.situations).forEach((p) => {
      melange(situationsPour(p.id)).slice(0, p.examen.situations).forEach((s) => tirees.push({ q: s.question, scene: s.situation, cle: s.cle,
        choix: s.source === "site" ? melange(s.choix) : s.choix, pourquoi: s.pourquoi, partie: p, type: "situation" }));
    });
    return melange(tirees);
  }

  function accueil() {
    clearInterval(minuteur);
    const pret = PARTIES.filter((p) => { const r = resumePartie(p.id); return r && r.quiz; }).length;
    page.innerHTML = `
      <h1 class="titre-page">⏱️ Examen blanc</h1>
      <div class="chiffres-mini"><div><b>40</b><span>questions</span></div><div><b>45 min</b><span>chronométré</span></div><div><b>32</b><span>pour réussir</span></div></div>
      <div class="carte-quiz">
        <p>Comme le jour de l'examen : une seule bonne réponse sur quatre, <b>pas de correction avant la fin</b>, on peut revenir en arrière.</p>
        <p class="meta"><b>Répartition officielle</b> : Valeurs 11 (dont 6 situations), Droits 11 (dont 6 situations), Histoire 8, État 6, Société 4. Les <b>28 questions de connaissance</b> sont tirées de la <b>liste officielle</b>, notion par notion, comme le jour de l'examen (mauvaises propositions rédigées pour ce site). Les 12 mises en situation officielles ne sont pas publiques : elles sont imitées d'après les fiches officielles. Tes réponses mettent à jour ta progression (« sues » / « à revoir »).</p>
        <button class="gros pleine" id="eb-go">Commencer l'examen</button>
      </div>`;
    const enCours = lireEnCours();
    if (enCours) {
      const faites = enCours.reponses.filter((r) => r !== null).length, reste = Math.max(0, Math.round((enCours.fin - Date.now()) / 1000));
      page.querySelector(".chiffres-mini").insertAdjacentHTML("afterend", `<div class="carte-quiz eb-reprendre">
        <p><b>Examen en cours</b> : ${faites} / ${enCours.questions.length} répondues, ${reste ? `${texteTemps(reste)} restantes` : "temps écoulé"}.</p>
        <button class="gros pleine" id="eb-reprendre">${reste ? "▶ Reprendre l'examen" : "Voir le résultat"}</button>
        <button class="lien" id="eb-abandon">Abandonner cet examen</button></div>`);
      $("#eb-go", page).textContent = "Commencer un nouvel examen";
      $("#eb-go", page).classList.remove("pleine");
      $("#eb-reprendre", page).addEventListener("click", () => reprendre(enCours));
      $("#eb-abandon", page).addEventListener("click", () => { effacerEnCours(); accueil(); });
    }
    page.insertAdjacentHTML("beforeend", blocHistorique());
    $("#eb-go", page).addEventListener("click", demarrer);
  }

  // L'examen en cours est gardé dans le navigateur : un mauvais clic, un appel ou Chrome qui recharge l'onglet
  // ne fait plus perdre les réponses.
  const CLE_EN_COURS = "rv-examen-en-cours";
  const texteTemps = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  function sauverEnCours() {
    try { localStorage.setItem(CLE_EN_COURS, JSON.stringify({ questions: questions.map((q) => ({ ...q, partie: q.partie ? q.partie.id : null })), reponses, idx, fin })); } catch { /* navigation privée */ }
  }
  function lireEnCours() {
    try {
      const e = JSON.parse(localStorage.getItem(CLE_EN_COURS) || "null");
      if (!e || !Array.isArray(e.questions) || !e.questions.length) return null;
      if (Date.now() - e.fin > 24 * 3600 * 1000) { effacerEnCours(); return null; } // plus d'un jour : oublié
      return e;
    } catch { return null; }
  }
  function effacerEnCours() { try { localStorage.removeItem(CLE_EN_COURS); } catch { /* */ } }
  function reprendre(e) {
    dejaEnregistre = false;
    questions = e.questions.map((q) => ({ ...q, partie: q.partie ? partieDe(q.partie) : null }));
    reponses = e.reponses; idx = Math.min(e.idx || 0, questions.length - 1); fin = e.fin;
    if (Date.now() >= fin) { resultat(); return; }
    lancerMinuteur();
    question();
  }
  function lancerMinuteur() {
    clearInterval(minuteur);
    minuteur = setInterval(() => {
      if (!document.body.contains(page) || !$("#eb-temps", page)) { clearInterval(minuteur); return; }
      const reste = Math.max(0, Math.round((fin - Date.now()) / 1000));
      $("#eb-temps", page).textContent = texteTemps(reste);
      if (reste === 0) resultat();
    }, 1000);
  }

  function demarrer() {
    dejaEnregistre = false;
    questions = tirage();
    reponses = new Array(questions.length).fill(null);
    idx = 0;
    fin = Date.now() + DUREE * 1000;
    lancerMinuteur();
    question();
  }

  function question() {
    const q = questions[idx];
    const faites = reponses.filter((r) => r !== null).length;
    // Mode examen : barres de navigation cachées (on ne quitte plus l'examen par erreur), boutons ← / Suivante fixés en bas.
    document.body.classList.add("mode-examen");
    sauverEnCours();
    page.innerHTML = `
      <div class="eb-barre"><span>⏱️ <b id="eb-temps">${texteTemps(Math.max(0, Math.round((fin - Date.now()) / 1000)))}</b></span><span class="eb-faites">${faites} / ${questions.length} répondues</span><button class="lien" id="eb-finir">Terminer</button></div>
      <div class="carte-quiz">
        ${enteteQuestion(idx, questions.length, "—").replace("Score —", q.partie ? `${q.partie.emoji} ${esc(q.partie.nav)}` : "Général")}
        ${q.type === "situation" ? htmlSituation({ situation: q.scene, question: q.q, cle: q.cle }) : `<h3>${md(q.q)}</h3>`}
        <div class="choix">${q.choix.map((c, i) => `<button class="choix-btn ${reponses[idx] === i ? "choisi" : ""}" data-i="${i}">${md(c.t)}</button>`).join("")}</div>
        <div class="fiche-nav eb-actions"><button id="eb-prec" ${idx === 0 ? "disabled" : ""} aria-label="Question précédente">←</button>
          <button id="eb-suiv">${idx === questions.length - 1 ? "Voir le résultat" : "Suivante →"}</button><span></span></div>
      </div>`;
    $$(".choix-btn", page).forEach((b) => b.addEventListener("click", () => {
      reponses[idx] = +b.dataset.i;
      $$(".choix-btn", page).forEach((x) => x.classList.toggle("choisi", x === b));
      $(".eb-faites", page).textContent = `${reponses.filter((r) => r !== null).length} / ${questions.length} répondues`;
      sauverEnCours();
    }));
    const changer = (k) => { idx = k; question(); window.scrollTo({ top: 0 }); };
    $("#eb-prec", page).addEventListener("click", () => changer(idx - 1));
    $("#eb-suiv", page).addEventListener("click", () => { if (idx < questions.length - 1) changer(idx + 1); else resultat(); });
    // « Terminer » demande une confirmation (deuxième appui), pour ne pas finir l'examen par erreur.
    const finir = $("#eb-finir", page);
    finir.addEventListener("click", () => {
      if (finir.dataset.sur) { resultat(); return; }
      finir.dataset.sur = "1";
      finir.textContent = "Sûr ? Appuie encore";
      setTimeout(() => { if (finir.isConnected) { delete finir.dataset.sur; finir.textContent = "Terminer"; } }, 3000);
    });
  }

  function resultat() {
    clearInterval(minuteur);
    document.body.classList.remove("mode-examen");
    effacerEnCours();
    const juste = questions.map((q, i) => reponses[i] !== null && q.choix[reponses[i]].ok);
    const score = juste.filter(Boolean).length;
    const ok = score >= Math.ceil(questions.length * FORMAT_EXAMEN.reussite / FORMAT_EXAMEN.questions); // 80 %
    const parPartie = PARTIES.map((p) => {
      const idxs = questions.map((q, i) => (q.partie === p ? i : -1)).filter((i) => i >= 0);
      return { p, n: idxs.length, bon: idxs.filter((i) => juste[i]).length };
    }).filter((x) => x.n);
    if (!dejaEnregistre) {
      dejaEnregistre = true;
      Historique.ajouter({ date: Date.now(), score, total: questions.length,
        parties: Object.fromEntries(parPartie.map(({ p, n, bon }) => [p.id, [bon, n]])) });
      // Questions officielles : la progression suit le résultat (juste → sue, fausse ou sans réponse → à revoir).
      questions.forEach((q, i) => { if (q.officielle) Progression.set(+q.officielle, juste[i] ? "su" : "revoir"); });
    }
    page.innerHTML = `
      <h1 class="titre-page">Résultat</h1>
      <div class="carte-quiz quiz-fin"><div class="score ${ok ? "reussi" : ""}">${score}<small>/ ${questions.length}</small></div>
        <p><b>${ok ? "Réussi ✅" : "Pas encore ❌"}</b> — il faut 80 % (${FORMAT_EXAMEN.reussite}/${FORMAT_EXAMEN.questions} le jour de l'examen).</p>
        ${questions.length < FORMAT_EXAMEN.questions ? `<p class="meta">Examen partiel : ${questions.length} questions, les quiz de certaines parties sont encore en préparation.</p>` : ""}</div>
      <div class="chiffres-mini deux-col">${["connaissance", "situation"].map((t) => { const ix = questions.map((q, i) => (q.type === t ? i : -1)).filter((i) => i >= 0); return `<div><b>${ix.filter((i) => juste[i]).length} / ${ix.length}</b><span>${t === "connaissance" ? "connaissance" : "mises en situation"}</span></div>`; }).join("")}</div>
      <h2 class="titre-bloc">Par partie</h2>
      <div class="parties">${parPartie.map(({ p, n, bon }) => `<a class="partie-carte" href="#${p.id}" style="--c:${p.couleur}"><span class="ico" aria-hidden="true">${p.emoji}</span>
        <span class="partie-txt"><b>${esc(p.nav)} : ${bon} / ${n}</b><div class="progres"><i class="su" style="width:${(bon / n) * 100}%"></i></div></span><span class="chevron" aria-hidden="true">›</span></a>`).join("")}</div>
      <h2 class="titre-bloc">Erreurs à revoir (${questions.length - score})</h2>
      <ol class="q-liste">${questions.map((q, i) => juste[i] ? "" : `<li class="q revoir ouverte"><div class="q-texte"><span>${q.scene ? `<i>🎭 ${md(q.scene)}</i><br>` : ""}${md(q.q)}</span></div><div class="q-corps">
        ${reponses[i] !== null ? `<p class="txt-revoir">Ta réponse : ${md(q.choix[reponses[i]].t)}</p>` : `<p class="txt-revoir">Pas de réponse</p>`}
        <p class="txt-su">Bonne réponse : <b>${md(q.choix.find((c) => c.ok).t)}</b></p>
        ${(q.choix.find((c) => c.ok).pourquoi || q.pourquoi) ? `<p class="expl">${md(q.choix.find((c) => c.ok).pourquoi || q.pourquoi)}</p>` : ""}</div></li>`).join("")}</ol>
      <button class="gros pleine" id="eb-rejouer">Nouvel examen blanc</button>`;
    $("#eb-rejouer", page).addEventListener("click", demarrer);
    window.scrollTo({ top: 0 });
  }

  accueil();
};
