// Page « Fiabilité des données » : d'où vient chaque contenu, comment il est vérifié, résultat de l'audit.
"use strict";

const DEPOT = "https://github.com/Ismail731404/republique-visuelle";
const lienSignaler = (contexte) => `${DEPOT}/issues/new?title=${encodeURIComponent("Erreur : " + contexte)}&body=${encodeURIComponent("Où : " + location.href + "\n\nCe qui est faux :\n\nSource officielle (lien) :\n")}`;

PAGES.fiabilite = (page) => {
  const nbFiches = Object.values(FICHES_OFFICIELLES).reduce((a, l) => a + l.length, 0);
  const a = typeof AUDIT !== "undefined" ? AUDIT : null;
  page.innerHTML = `
    <h1 class="titre-page">🔎 Fiabilité des données</h1>
    <p class="intro">Ce site sert à apprendre des choses <b>vraies</b>. La source de référence est le site officiel du ministère de l'Intérieur :
      <a href="https://formation-civique.interieur.gouv.fr/" target="_blank" rel="noopener">formation-civique.interieur.gouv.fr</a>.</p>
    <h2 class="titre-bloc">D'où vient chaque contenu ?</h2>
    <div class="fiab-liste">
      <div class="fiab ok"><b>✅ Officiel</b><span>Les 258 questions (liste officielle « naturalisation »), les 5 thèmes et leurs fiches, la répartition des 40 questions (arrêté du 10 octobre 2025, art. 3).</span></div>
      <div class="fiab verifie"><b>📝 Rédigé d'après les fiches officielles, vérifié</b><span>Schémas, mises en situation, anciennes données du site : chaque nombre et nom propre est recherché automatiquement dans le texte des ${nbFiches} sous-fiches officielles.</span></div>
      <div class="fiab tiers"><b>🔎 Réponses proposées (non officielles)</b><span>Les réponses aux questions viennent de leqcmcivique.fr (Licence Ouverte). Relues une par une ; ${Object.keys(PRECISIONS).length} précisions ajoutées là où une nuance s'imposait.</span></div>
      <div class="fiab ia"><b>🤖 Généré par IA (Gemini Notebook)</b><span>Audios, quiz et fiches de révision : produits à partir des seules sources officielles, mais une IA peut se tromper. En cas de doute, la fiche officielle fait foi.</span></div>
    </div>
    ${a ? `<h2 class="titre-bloc">Dernier audit automatique : ${new Date(a.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</h2>
      <div class="chiffres-mini"><div><b>${a.verifiees}</b><span>affirmations vérifiées</span></div><div><b>${a.verifiees - a.horsFiches.length}</b><span>retrouvées dans les fiches officielles</span></div><div><b>${a.horsFiches.length}</b><span>contrôlées ailleurs</span></div></div>
      <details class="transfert"><summary>Voir les ${a.horsFiches.length} éléments absents des fiches officielles</summary>
        <p class="meta">Ces nombres ou noms n'apparaissent pas dans les fiches officielles. Chacun a été contrôlé : faits historiques ou culturels établis, ou confirmés sur une autre source officielle. Aucun n'est contredit par les fiches.</p>
        <ul class="fiab-hors">${a.horsFiches.map((x) => `<li><b>${esc(x.manquants.join(", "))}</b> — ${esc(x.ou)} : <i>${esc(x.phrase.slice(0, 140))}</i>${x.ailleurs ? ` · ✅ <a href="${esc(x.ailleurs[1])}" target="_blank" rel="noopener">${esc(x.ailleurs[0])}</a>` : ""}</li>`).join("")}</ul></details>` : ""}
    <h2 class="titre-bloc">Corrections après vérification</h2>
    <ul class="liste-simple">
      <li>Sénat : 348 sénateurs <b>depuis 2011</b> (et non 2023).</li>
      <li>« Mon soutien psy » : <b>12 séances par an</b> depuis juin 2024 (la fiche officielle indique encore 8).</li>
      <li>« Mon bilan prévention » : aux âges <b>18-25, 45-50, 60-65 et 70-75 ans</b>.</li>
      <li>Contravention : amende jusqu'à <b>1 500 €</b> (3 000 € en récidive) ; crime : <b>10 à 30 ans ou perpétuité</b> (Code pénal).</li>
      <li>Charles de Gaulle président de <b>1959</b> à 1969 (elysee.fr).</li>
      <li>Maroc et Tunisie : <b>protectorats</b> ; 1962 : référendum, <b>première élection directe en 1965</b>.</li>
    </ul>
    <h2 class="titre-bloc">Vérification régulière</h2>
    <p>Chaque semaine, une vérification automatique relit les fiches de formation-civique.interieur.gouv.fr et la liste officielle des questions. Si le ministère modifie un texte, un ticket est ouvert pour mettre le site à jour.</p>
    <p><a class="btn-ecouter lien-cartes" href="${lienSignaler("page Fiabilité")}" target="_blank" rel="noopener">⚠️ Signaler une erreur</a></p>
    <p class="mention">Les textes peuvent évoluer : avant l'examen, vérifie toujours sur <a href="https://formation-civique.interieur.gouv.fr/" target="_blank" rel="noopener">formation-civique.interieur.gouv.fr</a>.</p>`;
};
