// Structure de l'examen civique : 5 parties officielles → éléments → questions officielles.
// Lu par le site (variable globale PARTIES) ET par outils/generer_examen.py (via node).
//
// - `officiel` : fiches du site du ministère (formation-civique.interieur.gouv.fr), servent
//   de sources à Gemini Notebook pour les audios et de liens « fiche officielle ».
// - `questions` : identifiants de la liste officielle des questions de connaissance
//   « naturalisation » (donnees/questions-naturalisation.js). Chaque id est rangé dans
//   un seul élément (vérifié par outils/verifier_examen.js).
// - `vues` : visuels déjà présents dans le site, réutilisés dans la page de l'élément.
"use strict";

const FC = "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/";
const plage = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

const PARTIES = [
  {
    id: "valeurs", nav: "Valeurs", titre: "Principes et valeurs de la République", court: "Valeurs", emoji: "📜", couleur: "#d62839",
    resume: "Devise, symboles, laïcité, langue française et engagement à respecter les principes de la République.",
    officiel: FC + "principes-et-valeurs-de-la-republique/",
    examen: { questions: 11, situations: 6, notions: [
      { titre: "Devise et symboles de la République", n: 3, elements: ["devise", "symboles"] },
      { titre: "Laïcité", n: 2, elements: ["laicite"] },
      { titre: "Mises en situation", n: 6, elements: [] } ] },
    elements: [
      { id: "devise", titre: "La devise : Liberté, Égalité, Fraternité", court: "Devise", emoji: "✊",
        officiel: [FC + "principes-et-valeurs-de-la-republique/devise-et-symboles-de-la-republique/"],
        questions: [9, 15, 17, 18, 21, 23], vues: ["symboles"] },
      { id: "symboles", titre: "Les symboles de la République", court: "Symboles", emoji: "🇫🇷",
        officiel: [FC + "principes-et-valeurs-de-la-republique/les-symboles-de-la-republique/"],
        questions: [1, 7, 8, 10, 11, 13, 14, 16, 22], vues: ["symboles"] },
      { id: "laicite", titre: "La laïcité", court: "Laïcité", emoji: "🕊️",
        officiel: [FC + "principes-et-valeurs-de-la-republique/laicite/"],
        questions: [24, 25, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39], vues: [] },
      { id: "libertes", titre: "Libertés, langue et engagement républicain", court: "Libertés", emoji: "🗣️",
        officiel: [FC + "principes-et-valeurs-de-la-republique/la-langue-de-la-republique/",
          FC + "principes-et-valeurs-de-la-republique/le-contrat-dengagement-%C3%A0-respecter-les-principes-de-la-republique/"],
        questions: [2, 3, 4, 5, 6, 12, 19, 20, 26, 33], vues: [] },
    ],
  },
  {
    id: "institutions", nav: "État", titre: "Système institutionnel et politique", court: "Institutions", emoji: "🏛️", couleur: "#1d63c9",
    resume: "État de droit, séparation des pouvoirs, élections, organisation de la République et Union européenne.",
    officiel: FC + "systeme-institutionnel-et-politique/",
    examen: { questions: 6, situations: 0, notions: [
      { titre: "Démocratie et droit de vote", n: 3, elements: ["vote"] },
      { titre: "Organisation de la République française", n: 2, elements: ["organisation"] },
      { titre: "Institutions européennes", n: 1, elements: ["europe"] } ] },
    elements: [
      { id: "etat-de-droit", titre: "État de droit et séparation des pouvoirs", court: "État de droit", emoji: "⚖️",
        officiel: [FC + "systeme-institutionnel-et-politique/etat-de-droit-et-separation-des-pouvoirs/"],
        questions: [52, 54, 55, 56, 64, 69, 71, 78], vues: ["institutions"] },
      { id: "vote", titre: "Démocratie et droit de vote", court: "Vote", emoji: "🗳️",
        officiel: [FC + "systeme-institutionnel-et-politique/democratie-et-droit-de-vote/"],
        questions: [41, 42, 43, 44, 45, 46, 47, 49, 50, 51, 53, 58, 63, 72], vues: [] },
      { id: "organisation", titre: "Organisation de la République", court: "Organisation", emoji: "🏢",
        officiel: [FC + "systeme-institutionnel-et-politique/organisation-de-la-republique-fran%C3%A7aise/"],
        questions: [40, 48, 57, 59, 60, 61, 62, 65, 66, 67, 68, 70, 73, 74, 75, 76, 77], vues: ["institutions"] },
      { id: "europe", titre: "Les institutions européennes", court: "Europe", emoji: "🇪🇺",
        officiel: [FC + "systeme-institutionnel-et-politique/institutions-europeennes/"],
        questions: plage(79, 94), vues: ["europe-ue"] },
    ],
  },
  {
    id: "droits", nav: "Droits", titre: "Droits et devoirs", court: "Droits", emoji: "⚖️", couleur: "#2a8f4f",
    resume: "Droits fondamentaux (DDHC, libertés) et obligations de toute personne qui vit en France.",
    officiel: FC + "droits-et-devoirs/",
    examen: { questions: 11, situations: 6, notions: [
      { titre: "Droits fondamentaux", n: 2, elements: ["droits-fondamentaux"] },
      { titre: "Obligations et devoirs des personnes résidant en France", n: 3, elements: ["devoirs"] },
      { titre: "Mises en situation", n: 6, elements: [] } ] },
    elements: [
      { id: "droits-fondamentaux", titre: "Les droits fondamentaux", court: "Droits", emoji: "📃",
        officiel: [FC + "droits-et-devoirs/droits-fondamentaux/"],
        questions: plage(95, 110), vues: [] },
      { id: "devoirs", titre: "Obligations et devoirs", court: "Devoirs", emoji: "🤝",
        officiel: [FC + "droits-et-devoirs/obligations-et-devoirs-des-personnes-residant-en-france/"],
        questions: plage(111, 131), vues: [] },
    ],
  },
  {
    id: "histoire", nav: "Histoire", titre: "Histoire, géographie et culture", court: "Histoire", emoji: "🗺️", couleur: "#6d4aa8",
    resume: "Régimes depuis 1789, Ve République, guerres mondiales, construction européenne, géographie et culture.",
    officiel: FC + "histoire-geographie-et-culture/",
    examen: { questions: 8, situations: 0, notions: [
      { titre: "Principales périodes et personnages historiques", n: 3, elements: ["regimes", "ve-republique", "guerres"] },
      { titre: "Territoires et géographie", n: 3, elements: ["geographie", "europe-monde"] },
      { titre: "Patrimoine français", n: 2, elements: ["culture"] } ] },
    elements: [
      { id: "regimes", titre: "De la monarchie à la République", court: "Régimes", emoji: "👑",
        officiel: [FC + "histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/"],
        questions: [132, 134, 140, 141, 142, 143, 144, 147, 148, 158, 159, 160, 161, 165, 166], vues: ["frise", "constitutions"] },
      { id: "ve-republique", titre: "La Ve République", court: "Ve Rép.", emoji: "🏛️",
        officiel: [FC + "histoire-geographie-et-culture/la-cinquieme-republique/"],
        questions: [133, 136, 138, 149, 153], vues: ["dates"] },
      { id: "guerres", titre: "Guerres mondiales et mémoire", court: "Guerres", emoji: "🕯️",
        officiel: [FC + "histoire-geographie-et-culture/les-conflits-mondiaux-et-le-nouvel-ordre-mondial/",
          FC + "histoire-geographie-et-culture/zoom-sur/"],
        questions: [135, 139, 145, 146, 151, 152, 154, 156, 157, 162, 164, 177], vues: ["occupation"] },
      { id: "europe-monde", titre: "La France en Europe et dans le monde", court: "Monde", emoji: "🌍",
        officiel: [FC + "histoire-geographie-et-culture/la-france-dans-leurope-et-dans-le-monde/"],
        questions: [137, 150, 155, 163], vues: ["europe-ue", "outremer"] },
      { id: "geographie", titre: "Géographie : territoire et régions", court: "Géo", emoji: "⛰️",
        officiel: [FC + "histoire-geographie-et-culture/atlas-de-la-france/", FC + "histoire-geographie-et-culture/les-regions-fran%C3%A7aises/"],
        questions: [180, 181, ...plage(193, 214)], vues: ["geophysique", "outremer", "carte"] },
      { id: "culture", titre: "La culture française", court: "Culture", emoji: "🎨",
        officiel: [FC + "histoire-geographie-et-culture/culture/"],
        questions: [...plage(167, 176), 178, 179, ...plage(182, 192)], vues: ["patrimoine"] },
    ],
  },
  {
    id: "societe", nav: "Société", titre: "Vivre dans la société française", court: "Société", emoji: "👥", couleur: "#c9780a",
    resume: "Démarches, urgences, santé, travail, école et vie de famille au quotidien.",
    officiel: FC + "vivre-dans-la-societe-fran%C3%A7aise/",
    examen: { questions: 4, situations: 0, notions: [
      { titre: "S'installer et résider en France", n: 1, elements: ["demarches"] },
      { titre: "L'accès aux soins", n: 1, elements: ["sante"] },
      { titre: "Travailler en France", n: 1, elements: ["emploi"] },
      { titre: "Autorité parentale et système éducatif", n: 1, elements: ["parentalite"] } ] },
    elements: [
      { id: "demarches", titre: "Démarches et vie quotidienne", court: "Démarches", emoji: "📋",
        officiel: [FC + "vivre-dans-la-societe-fran%C3%A7aise/demarches-administratives/"],
        questions: [215, 216, 217, 218, 219, 220, 221, 222, 223, 226, 227], vues: [] },
      { id: "sante", titre: "La santé", court: "Santé", emoji: "🩺",
        officiel: [FC + "vivre-dans-la-societe-fran%C3%A7aise/sante/"],
        questions: plage(228, 235), vues: [] },
      { id: "emploi", titre: "L'emploi", court: "Emploi", emoji: "💼",
        officiel: [FC + "vivre-dans-la-societe-fran%C3%A7aise/emploi/"],
        questions: [...plage(236, 246), 257], vues: [] },
      { id: "parentalite", titre: "École et parentalité", court: "Famille", emoji: "👨‍👩‍👧",
        officiel: [FC + "vivre-dans-la-societe-fran%C3%A7aise/parentalite/"],
        questions: [224, 225, ...plage(247, 256), 258], vues: [] },
    ],
  },
];

// Répartition des 40 questions : arrêté du 10 octobre 2025, article 3 (« un nombre équivalent de
// questions par thématique et notion »), champ `examen` de chaque partie ; identique pour CSP, CR et naturalisation.
// Format officiel (formation-civique.interieur.gouv.fr, « Informations générales sur l'examen civique »).
const FORMAT_EXAMEN = {
  questions: 40, connaissance: 28, situation: 12, duree: "45 min", reussite: 32,
  source: "https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/",
  arrete: "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000052381641",
};

if (typeof module !== "undefined") module.exports = { PARTIES, FORMAT_EXAMEN };
