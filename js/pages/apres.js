// Page « Et après ? » : l'entretien de naturalisation en préfecture. Simple aperçu, à développer
// une fois l'objectif de l'examen civique atteint (voir CLAUDE.md, « Suite prévue »).
"use strict";

PAGES.apres = (page) => {
  const sp = "https://www.service-public.gouv.fr/particuliers/vosdroits/F2213";
  page.innerHTML = `
    <h1 class="titre-page">🔜 Et après l'examen ?</h1>
    <p class="intro">Ce site prépare l'<b>examen civique</b>. Pour la naturalisation, il y a ensuite un <b>entretien en préfecture</b>.
      Cette rubrique n'en donne qu'un aperçu : elle sera complétée <b>plus tard</b>, une fois l'examen réussi.</p>
    <p class="encart">🚧 Rubrique en préparation. La priorité reste l'examen civique : 40 questions, 5 thèmes.</p>

    <h2 class="titre-bloc">Les étapes, d'après service-public.gouv.fr</h2>
    <ol class="liste-simple">
      <li>Dépôt du dossier. L'administration a <b>18 mois</b> au maximum pour répondre, <b>12 mois</b> si tu résides en France depuis au moins 10 ans.</li>
      <li>L'assimilation est vérifiée par <b>la réussite à l'examen civique</b> et par <b>un entretien en préfecture</b>.</li>
      <li>L'entretien sert à vérifier « votre adhésion aux principes et aux valeurs essentiels de la République ». Pour le préparer, il y a le <b>livret du citoyen</b>.</li>
      <li>À la fin de l'entretien, tu signes la <b>charte des droits et devoirs du citoyen français</b>.</li>
      <li>Si la réponse est favorable, un <b>décret de naturalisation</b> est publié au Journal officiel, et tu es prévenu par mail.</li>
    </ol>

    <h2 class="titre-bloc">Les thèmes souvent abordés à l'entretien</h2>
    <ul class="liste-simple">
      <li><b>Ton parcours et ta motivation</b> : pourquoi devenir français, tes liens en France, ta vie associative, les villes que tu connais.</li>
      <li><b>Les valeurs et les symboles</b> : la devise, la laïcité, la démocratie, les droits et devoirs. Tout cela est déjà dans ce site.</li>
      <li><b>L'histoire et la géographie</b> : la Révolution, les guerres mondiales, la Ve République, les fleuves, les montagnes. Déjà dans ce site.</li>
      <li><b>La vie politique actuelle</b> : président, Premier ministre, présidents des assemblées, prochaines élections.</li>
      <li><b>La culture</b> : personnages célèbres, monuments, fêtes, plats, grands événements sportifs.</li>
    </ul>
    <p class="mention">⚠️ Des listes de questions d'entretien circulent sur Internet, mais beaucoup de leurs réponses sont <b>périmées</b> : anciens ministres, élections passées, chiffres de population anciens.
      Vérifie toujours le nom des personnes en poste au jour de ton entretien.</p>

    <p class="mention">Source : <a href="${sp}" target="_blank" rel="noopener">service-public.gouv.fr, Naturalisation par décret</a>.</p>`;
};
