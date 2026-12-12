// Vidéos résumé Gemini Notebook (d'après les fiches officielles), regardées et vérifiées (images et narration)
// avant publication ; fichiers dans videos/<clé>.mp4 (+ affiche .jpg). Clé = élément ou partie.
"use strict";

const VIDEOS = {
  symboles: { titre: "Les symboles de la République en 3 minutes", duree: "2 min 49", notebook: "41e8b6d5-dd91-4db0-9fd7-0e2d5a71acb6", artefact: "16f74555-9d92-454b-83b1-db9f3d7ad868" },
  devise: { titre: "Liberté, Égalité, Fraternité en 3 minutes", duree: "2 min 39", notebook: "41e8b6d5-dd91-4db0-9fd7-0e2d5a71acb6",
    precision: "La vidéo dit « 26, le nombre exact » de critères de discrimination : la fiche officielle dit « **plus de 26** critères »." },
  laicite: { titre: "La laïcité en 2 minutes", duree: "2 min 02", notebook: "41e8b6d5-dd91-4db0-9fd7-0e2d5a71acb6" },
  libertes: { titre: "La langue française et le contrat d'engagement républicain", duree: "1 min 53", notebook: "41e8b6d5-dd91-4db0-9fd7-0e2d5a71acb6" },
  "etat-de-droit": { titre: "L'État de droit et les trois pouvoirs", duree: "2 min 20", notebook: "112509dc-bd4c-4d10-93bf-29139790aa73", artefact: "700e7817-077c-494b-8e88-dcd15a533b07",
    precision: "Au début, la voix dit « la Constitution de 1789 » : en 1789, c'est la **Déclaration des droits de l'homme et du citoyen** ; la Constitution actuelle date de **1958**." },
  "vote": { titre: "La démocratie, le vote et la fabrication de la loi", duree: "2 min 10", notebook: "112509dc-bd4c-4d10-93bf-29139790aa73", artefact: "f24e51a0-2e4d-464f-bf0f-ef37bf29bbbc" },
  "organisation": { titre: "Régions, départements, communes et préfet", duree: "2 min 11", notebook: "112509dc-bd4c-4d10-93bf-29139790aa73", artefact: "8dc82db7-dae5-4027-8ba2-fabbf0ad7a02" },
  "europe": { titre: "L'Union européenne : dates, institutions, symboles", duree: "2 min 32", notebook: "112509dc-bd4c-4d10-93bf-29139790aa73", artefact: "f9e2c2a7-7a3b-48c5-9e55-8f9f40ef1daa" },
  "droits-fondamentaux": { titre: "Les droits fondamentaux", duree: "2 min 34", notebook: "026bf378-eaeb-4f82-94d7-b678dbfb6521", artefact: "e94088d3-9361-45ea-b1b1-515870a4eb52" },
  "devoirs": { titre: "Les devoirs, les interdits et les numéros d'urgence", duree: "2 min 05", notebook: "026bf378-eaeb-4f82-94d7-b678dbfb6521", artefact: "a85c749f-3e69-4ddb-a01d-ac3683d4617d" },
  "regimes": { titre: "De la monarchie à la Ve République", duree: "2 min 25", notebook: "d6bd9a17-3802-4df2-a3b9-9eaf4e00d03b", artefact: "190011e4-1910-4fcb-99dd-f23c8c7f758e", precision: "La vidéo dit que la Sécurité sociale naît en 1946 : elle est créée en **1945**." },
  "ve-republique": { titre: "La Ve République : présidents, IVG, peine de mort, mariage pour tous", duree: "2 min 14", notebook: "d6bd9a17-3802-4df2-a3b9-9eaf4e00d03b", artefact: "1f2f47d9-66c5-4b1a-b0a2-6cbc48f548ad" },
  "guerres": { titre: "Les deux guerres mondiales et les jours de mémoire", duree: "2 min 10", notebook: "d6bd9a17-3802-4df2-a3b9-9eaf4e00d03b", artefact: "1809ec9c-ccba-4074-87cd-cfe50e17b10a" },
  "europe-monde": { titre: "La France en Europe et dans le monde en chiffres", duree: "2 min 10", notebook: "d6bd9a17-3802-4df2-a3b9-9eaf4e00d03b", artefact: "8d41aa31-b39f-4321-920d-7a1a945df24c" },
  "geographie": { titre: "Le territoire, les fleuves, les régions et l'outre-mer", duree: "2 min 13", notebook: "d6bd9a17-3802-4df2-a3b9-9eaf4e00d03b", artefact: "9d43e4c1-9cb4-4ce5-b48e-5211ff709681",
    precision: "La vidéo dit que « 55 % de la population peut travailler » : la fiche officielle dit que **55 % de la population a entre 20 et 64 ans**. Les 68,6 millions d'habitants sont une estimation **au 1er janvier 2025**." },
  "culture": { titre: "La langue, le patrimoine et les artistes français", duree: "2 min 58", notebook: "d6bd9a17-3802-4df2-a3b9-9eaf4e00d03b", artefact: "be219698-ce23-4ce4-84e1-7bfdf37376d4" },
  "demarches": { titre: "Logement, banque, impôts, titre de séjour, naissance, urgences", duree: "2 min 28", notebook: "b595bf02-cabd-4371-94bd-522b680fd1f5", artefact: "9593a156-973c-4c64-9796-3da36dcc8542",
    precision: "La vidéo dit « exactement 5 années de résidence » pour la naturalisation par décret : la fiche officielle dit **au moins 5 ans** de résidence en France." },
  "sante": { titre: "La santé : Assurance maladie, médecin traitant, urgences", duree: "2 min 15", notebook: "b595bf02-cabd-4371-94bd-522b680fd1f5", artefact: "3d2f9ac6-e3ae-4953-9d2e-c54bf1dce379" },
  "emploi": { titre: "L'emploi : France Travail, contrats, 35 heures, SMIC", duree: "2 min 29", notebook: "b595bf02-cabd-4371-94bd-522b680fd1f5", artefact: "1bf1f776-e008-4337-9dea-966b08efb5fb",
    precision: "La vidéo dit qu'il faut aller en préfecture « exactement 120 jours » avant la fin du titre de séjour : la fiche officielle dit **à partir de 120 jours** avant. Elle dit aussi que France Travail est « obligatoire » : la fiche dit que s'inscrire à France Travail est la **première démarche pour chercher un emploi** (inscription automatique pour les bénéficiaires du RSA ou inscrits en Mission locale)." },
  "parentalite": { titre: "Les droits de l'enfant, l'autorité parentale et l'école", duree: "2 min 11", notebook: "b595bf02-cabd-4371-94bd-522b680fd1f5", artefact: "d45d4a7d-80e7-48aa-8287-178b84b6a3bc",
    precision: "Pour le harcèlement, la vidéo donne le **30 20** (numéro écrit dans la fiche « parentalité ») ; la fiche officielle « devoirs » et ce site donnent le **3018** (harcèlement scolaire). Enfant en danger : **119**." },
};
