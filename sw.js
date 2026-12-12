// Service worker : le site reste utilisable hors ligne.
// Stratégie « réseau d'abord » : on sert toujours la dernière version publiée quand il y a
// du réseau, et la copie en cache sinon. Les audios (.m4a) ne passent pas par le cache
// (trop lourds, lus par morceaux) : le bouton « Télécharger » permet de les garder.
"use strict";

const CACHE = "republique-v16";
const ESSENTIEL = [
  "./", "index.html", "style.css", "manifest.webmanifest", "data.js", "geo-data.js",
  "donnees/examen.js", "donnees/questions-naturalisation.js", "donnees/distracteurs.js", "donnees/dates-images.js", "donnees/personnages.js", "donnees/images-ia.js", "donnees/vignettes.js", "donnees/infographies.js", "donnees/diaporamas.js", "donnees/videos.js", "donnees/cartes-mentales.js", "donnees/schemas.js", "donnees/situations.js", "donnees/precisions.js", "donnees/fiches-officielles.js", "donnees/audit.js", "resumes/resumes.js",
  "js/outils.js", "js/panneau.js", "js/progression.js", "js/lecteur.js", "js/navigation.js",
  "js/composants/quiz.js", "js/composants/notebook.js", "js/composants/questions.js", "js/composants/schemas.js", "js/composants/situations.js",
  "js/vues/frise.js", "js/vues/constitutions.js", "js/vues/dates.js", "js/vues/institutions.js", "js/vues/symboles.js", "js/vues/carte.js", "js/vues/cartes.js", "js/vues/lieux.js",
  "js/pages/examen.js", "js/pages/partie.js", "js/pages/element.js", "js/pages/revision.js", "js/pages/situations.js", "js/pages/derniere-minute.js", "js/pages/recherche.js", "js/pages/fiabilite.js", "js/pages/apres.js", "js/pages/examen-blanc.js",
  "vendor/d3.min.js",
  // Images des dates et des personnages (~1,1 Mo) : disponibles hors ligne dès la première visite.
  "images/histoire/villers-cotterets.jpg", "images/lieux/devise-fronton.jpg", "images/ia/laicite.jpg", "images/ia/navette.jpg", "images/ia/discrimination-embauche.jpg", "images/ia/devise-trois.jpg", "images/ia/quatorze-juillet.jpg", "images/ia/neutralite.jpg", "images/ia/liberte-limite.jpg", "images/ia/trois-pouvoirs.jpg", "images/ia/voter.jpg", "images/ia/collectivites.jpg", "images/ia/libre-circulation.jpg", "images/ia/choix-conjoint.jpg", "images/ia/infractions.jpg", "images/ia/temoin.jpg", "images/ia/etat-civil.jpg", "images/ia/logement.jpg", "images/ia/parcours-soins.jpg", "images/ia/cdi-cdd.jpg", "images/ia/autorite-parentale.jpg", "images/culture/baker.jpg", "images/culture/baudelaire.jpg", "images/culture/beauvoir.jpg", "images/culture/camus.jpg", "images/culture/cezanne.jpg", "images/culture/chagall.jpg", "images/culture/claudel.jpg", "images/culture/curie.jpg", "images/culture/debussy.jpg", "images/culture/delacroix.jpg", "images/culture/hugo.jpg", "images/culture/la-fontaine.jpg", "images/culture/moliere.jpg", "images/culture/monet.jpg", "images/culture/piaf.jpg", "images/culture/renoir.jpg", "images/culture/rodin.jpg", "images/culture/rouget.jpg", "images/culture/sand.jpg", "images/culture/yourcenar.jpg",
  "images/histoire/appel.jpg", "images/histoire/armistice.jpg", "images/histoire/bastille.jpg", "images/histoire/constitution.jpg", "images/histoire/ddhc.jpg", "images/histoire/debarquement.jpg", "images/histoire/eiffel.jpg", "images/histoire/esclavage.jpg", "images/histoire/euro.jpg", "images/histoire/ferry.jpg", "images/histoire/laicite.jpg", "images/histoire/liberation.jpg", "images/histoire/louis16.jpg", "images/histoire/maastricht.jpg", "images/histoire/peine-mort.jpg", "images/histoire/poilus.jpg", "images/histoire/reims.jpg", "images/histoire/sacre.jpg", "images/histoire/veil.jpg", "images/histoire/vote-femmes.jpg", "vendor/geo-monde.js", "icones/icone-192.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) =>
    // Un fichier manquant ne doit pas empêcher l'installation.
    Promise.all(ESSENTIEL.map((u) => c.add(u).catch(() => {})))
  ).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((cles) => Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || /\.(m4a|mp4)$/.test(url.pathname)) return; // audio, vidéo : lecture par morceaux, pas de cache
  e.respondWith(
    fetch(req)
      .then((rep) => {
        if (rep.ok && rep.type === "basic") {
          const copie = rep.clone();
          caches.open(CACHE).then((c) => c.put(req, copie));
        }
        return rep;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then((r) => r || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
