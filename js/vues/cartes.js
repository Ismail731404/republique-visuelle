// Cartes pour mémoriser en voyant (principe n° 1 du projet) : France physique, outre-mer, Union européenne.
// Fonds : Natural Earth (domaine public, vendor/geo-monde.js) et contours des régions (geo-data.js).
// Textes : fiches officielles de formation-civique.interieur.gouv.fr (« Les fleuves français »,
// « Les frontières de la France », « Le territoire de la France », « Les étapes clés de la construction européenne »).
"use strict";

const FC_GEO = "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/";
const SOURCE_FLEUVES = FC_GEO + "atlas-de-la-france/les-fleuves-fran%C3%A7ais/";
const SOURCE_FRONTIERES = FC_GEO + "atlas-de-la-france/les-frontieres-de-la-france/";

const PHYSIQUE = {
  fleuves: {
    Seine: { source: "en Bourgogne, près de Dijon", fin: "la Manche", longueur: "776 km", affluents: "l'Aube, la Marne, l'Yonne et l'Oise", villes: "Troyes, Paris, Rouen et Le Havre" },
    Loire: { source: "à 1 400 m d'altitude dans le Massif central", fin: "l'océan Atlantique", longueur: "1 020 km : le plus long fleuve de France", affluents: "la Nièvre, l'Allier et le Cher", villes: "Nevers, Orléans, Blois et Nantes" },
    Garonne: { source: "dans le Val d'Aran, en Espagne (plus de 1 900 m)", fin: "l'océan Atlantique", longueur: "650 km : le plus court des 5", affluents: "le Tarn, l'Ariège et l'Aveyron", villes: "Toulouse, Agen et Bordeaux" },
    "Rhône": { source: "en Suisse, dans les Alpes (1 850 m)", fin: "la mer Méditerranée", longueur: "812 km, dont 522 km en France", affluents: "l'Ain, la Saône, le Gard et la Durance", villes: "Lyon, Valence, Avignon et Arles" },
    Rhin: { source: "dans l'est de la Suisse", fin: "la mer du Nord (après l'Allemagne et les Pays-Bas)", longueur: "1 320 km, dont 180 km en France", affluents: "la Moselle et l'Ill", villes: "Strasbourg", note: "Il sépare la France et l'Allemagne sur une partie de la frontière." },
  },
  montagnes: [
    { nom: "Alpes", pos: [6.45, 45.15], texte: "Au sud-est : limite entre la France et l'Italie et, en partie, la Suisse. Plus haut sommet : le mont Blanc." },
    { nom: "Pyrénées", pos: [-0.3, 42.85], haut: true, texte: "Au sud : barrière montagneuse entre la France et l'Espagne." },
    { nom: "Massif central", pos: [2.85, 45.25], haut: true, texte: "Au centre du pays ; la Loire y prend sa source." },
    { nom: "Jura", pos: [5.85, 46.65], texte: "À l'est : frontière naturelle avec la Suisse." },
    { nom: "Vosges", pos: [6.95, 48.25], texte: "À l'est : frontière naturelle avec l'Allemagne." },
    { nom: "Mont Blanc", pos: [6.86, 45.83], sommet: true, texte: "La plus haute montagne de France, dans les Alpes (question officielle 197)." },
  ],
  mers: [
    { nom: "Manche", pos: [-2.4, 49.95], texte: "Au nord-ouest, entre la France et l'Angleterre." },
    { nom: "Mer du Nord", pos: [2.25, 51.45], texte: "Au nord-ouest." },
    { nom: "Océan Atlantique", pos: [-3.3, 45.6], texte: "À l'ouest. La Loire et la Garonne s'y jettent." },
    { nom: "Mer Méditerranée", pos: [5.2, 42.35], texte: "Au sud. Le Rhône s'y jette." },
  ],
  voisins: [
    { nom: "Belgique", pos: [4.9, 50.95] }, { nom: "Luxembourg", pos: [6.1, 49.75] }, { nom: "Allemagne", pos: [8.3, 50.25] },
    { nom: "Suisse", pos: [7.65, 46.85] }, { nom: "Italie", pos: [8.4, 44.75] }, { nom: "Espagne", pos: [-2.3, 41.95] },
    { nom: "Andorre", pos: [1.75, 42.4] }, { nom: "Monaco", pos: [7.42, 43.74] },
  ],
  villes: [
    { nom: "Paris", pos: [2.35, 48.86], capitale: true }, { nom: "Lyon", pos: [4.83, 45.76] }, { nom: "Marseille", pos: [5.37, 43.3] },
    { nom: "Toulouse", pos: [1.44, 43.6] }, { nom: "Bordeaux", pos: [-0.58, 44.84] }, { nom: "Nantes", pos: [-1.55, 47.22] },
    { nom: "Strasbourg", pos: [7.75, 48.58] }, { nom: "Lille", pos: [3.06, 50.63] }, { nom: "Orléans", pos: [1.91, 47.9] },
  ],
};

const chargerCartes = () => Promise.all([charger("vendor/d3.min.js"), charger("geo-data.js"), charger("vendor/geo-monde.js")]);
const erreurCarte = (zone) => (e) => { zone.innerHTML = `<p class="chargement">${esc(e.message)}</p>`; };

// Jeu commun : « Touche … » ; `cibles` = [{ nom, type, verifier(cliqué) }].
function jeuCarte(infoZone, cibles, surleurrer) {
  const tirage = [...cibles].sort(() => Math.random() - 0.5).slice(0, 10);
  let idx = 0, score = 0, attente = false;
  const question = () => {
    surleurrer(null);
    if (idx >= tirage.length) {
      infoZone.innerHTML = `<p><b>Score : ${score} / ${tirage.length}</b> ${score >= 8 ? "🎉" : ""}</p><button class="gros">Rejouer</button>`;
      $("button", infoZone).addEventListener("click", () => jeuCarte(infoZone, cibles, surleurrer));
      return null;
    }
    const c = tirage[idx];
    infoZone.innerHTML = `<p class="quiz-tete"><span>Question ${idx + 1} / ${tirage.length}</span><span>Score ${score}</span></p><p class="jeu-consigne">Touche ${c.consigne}</p>`;
    return c;
  };
  let courante = question();
  return (nom) => {
    if (!courante || attente) return false;
    const ok = nom === courante.nom;
    if (ok) score++;
    surleurrer(courante.nom, ok ? null : nom);
    infoZone.insertAdjacentHTML("beforeend", `<p class="verdict">${ok ? "✅ Oui !" : `❌ C'était en vert : ${esc(courante.nom)}`}</p>`);
    attente = true;
    setTimeout(() => { attente = false; idx++; courante = question(); }, ok ? 900 : 1800);
    return true;
  };
}

/* ---------------- 1. La France physique ---------------- */
VUES.geophysique = {
  init() {
    const zone = $("#geo-svg");
    chargerCartes().then(() => carteGeophysique(zone)).catch(erreurCarte(zone));
  },
};

function carteGeophysique(zone) {
  const W = 600, H = 640, info = $("#geo-info");
  zone.innerHTML = "";
  const svg = d3.select(zone).append("svg").attr("viewBox", `0 0 ${W} ${H}`).attr("role", "img")
    .attr("aria-label", "Carte physique de la France : fleuves, montagnes, mers et pays voisins");
  const proj = d3.geoConicConformal().parallels([44, 49]).rotate([-3, 0]).fitExtent([[40, 40], [W - 40, H - 30]], GEO_2016);
  const path = d3.geoPath(proj);
  svg.append("rect").attr("width", W).attr("height", H).attr("class", "geo-mer");
  const calques = {};
  const calque = (nom) => (calques[nom] = svg.append("g").attr("class", "calque-" + nom));
  // Pays voisins puis France (régions)
  calque("pays").selectAll("path").data(GEO_EUROPE.features.filter((f) => f.properties.nom !== "France")).join("path")
    .attr("d", path).attr("class", "geo-pays").attr("data-nom", (f) => f.properties.nom);
  calque("france").selectAll("path").data(GEO_2016.features).join("path").attr("d", path).attr("class", "geo-france");
  // Fleuves (trait visible + zone de toucher large)
  const fl = calque("fleuves").selectAll("g").data(GEO_FLEUVES.features).join("g").attr("class", "geo-fleuve").attr("data-nom", (f) => f.properties.nom);
  fl.append("path").attr("d", path).attr("class", "trait");
  fl.append("path").attr("d", path).attr("class", "toucher");
  const etiquettesFleuves = { Seine: [1.55, 49.25], Loire: [0.2, 47.6], Garonne: [0.75, 44.2], "Rhône": [5.25, 44.25], Rhin: [8.55, 49.05] };
  calque("fleuves-noms").selectAll("text").data(Object.entries(etiquettesFleuves)).join("text")
    .attr("transform", ([, p]) => `translate(${proj(p)})`).attr("class", "geo-nom-fleuve").attr("data-nom", ([n]) => n).text(([n]) => n);
  // Montagnes
  const mt = calque("relief").selectAll("g").data(PHYSIQUE.montagnes).join("g").attr("class", (d) => "geo-mont" + (d.sommet ? " sommet" : ""))
    .attr("data-nom", (d) => d.nom).attr("transform", (d) => `translate(${proj(d.pos)})`);
  mt.append("path").attr("d", (d) => (d.sommet ? d3.symbol(d3.symbolStar, 220)() : "M-16,10 L0,-16 L16,10 Z"));
  mt.append("text").attr("y", (d) => (d.sommet ? -10 : d.haut ? -22 : 30)).attr("x", (d) => (d.sommet ? 10 : 0)).attr("text-anchor", (d) => (d.sommet ? "start" : "middle")).text((d) => d.nom);
  mt.append("circle").attr("r", 20).attr("class", "toucher");
  // Mers, pays voisins, villes
  const mers = calque("mers").selectAll("g").data(PHYSIQUE.mers).join("g").attr("data-nom", (d) => d.nom).attr("class", "geo-mer-zone")
    .attr("transform", (d) => `translate(${proj(d.pos)})`);
  mers.append("circle").attr("r", 42).attr("class", "toucher");
  mers.append("text").attr("class", "geo-nom-mer").text((d) => d.nom);
  calque("voisins").selectAll("text").data(PHYSIQUE.voisins).join("text").attr("class", "geo-nom-pays").attr("data-nom", (d) => d.nom)
    .attr("transform", (d) => `translate(${proj(d.pos)})`).text((d) => d.nom.toUpperCase());
  const vi = calque("villes").selectAll("g").data(PHYSIQUE.villes).join("g").attr("class", "geo-ville").attr("transform", (d) => `translate(${proj(d.pos)})`);
  vi.append("circle").attr("r", (d) => (d.capitale ? 7 : 5));
  vi.append("text").attr("x", 9).attr("y", 6).text((d) => d.nom);

  // Détail d'un élément touché (textes des fiches officielles)
  const fiche = (nom) => {
    const f = PHYSIQUE.fleuves[nom];
    if (f) return { couleur: "#1d63c9", html: `<p class="surtitre">Fleuve</p><h3>🌊 ${esc(nom)}</h3><dl>
      <dt>Source</dt><dd>${esc(f.source)}</dd><dt>Se jette dans</dt><dd>${esc(f.fin)}</dd><dt>Longueur</dt><dd>${esc(f.longueur)}</dd>
      <dt>Affluents</dt><dd>${esc(f.affluents)}</dd><dt>Villes traversées</dt><dd>${esc(f.villes)}</dd>${f.note ? `<dt>À retenir</dt><dd>${esc(f.note)}</dd>` : ""}</dl>
      <p class="meta">La France métropolitaine compte 5 fleuves. <a href="${SOURCE_FLEUVES}" target="_blank" rel="noopener">Fiche officielle</a></p>` };
    const m = PHYSIQUE.montagnes.find((x) => x.nom === nom) || PHYSIQUE.mers.find((x) => x.nom === nom);
    if (m) return { couleur: m.sommet || PHYSIQUE.montagnes.includes(m) ? "#8a5a00" : "#1d63c9", html: `<p class="surtitre">${PHYSIQUE.montagnes.includes(m) ? (m.sommet ? "Sommet" : "Massif") : "Façade maritime"}</p><h3>${PHYSIQUE.montagnes.includes(m) ? "⛰️" : "🌊"} ${esc(nom)}</h3><p>${esc(m.texte)}</p><p class="meta"><a href="${SOURCE_FRONTIERES}" target="_blank" rel="noopener">Fiche officielle « Les frontières de la France »</a></p>` };
    if (PHYSIQUE.voisins.some((x) => x.nom === nom)) return { couleur: "#5b6478", html: `<p class="surtitre">Pays voisin</p><h3>${esc(nom)}</h3><p>La France partage des frontières terrestres avec <b>8 pays</b> en Europe : la Belgique, le Luxembourg, l'Allemagne, la Suisse, l'Italie, l'Espagne, Andorre et Monaco.</p><p class="meta"><a href="${SOURCE_FRONTIERES}" target="_blank" rel="noopener">Fiche officielle</a></p>` };
    return null;
  };
  const surligner = (nom, faux) => {
    svg.selectAll("[data-nom]").classed("vu", function () { return this.dataset.nom === nom; }).classed("faux", function () { return faux && this.dataset.nom === faux; });
  };
  let jouer = null;
  svg.on("click", (e) => {
    const cible = e.target.closest("[data-nom]");
    if (!cible) return;
    const nom = cible.dataset.nom;
    if (jouer) { jouer(nom); return; }
    const f = fiche(nom);
    if (!f) return;
    surligner(nom);
    Panneau.ouvrir(f.html, { couleur: f.couleur, surFermeture: () => surligner(null) });
  });

  // Calques et jeu
  const boutons = $("#geo-calques");
  const listeCalques = [["🌊 Fleuves", ["fleuves", "fleuves-noms"]], ["⛰️ Relief", ["relief"]], ["🌍 Mers et voisins", ["mers", "voisins"]], ["🏙️ Villes", ["villes"]]];
  boutons.innerHTML = listeCalques.map(([t], i) => `<button class="actif" data-i="${i}">${t}</button>`).join("") + `<button data-jeu="1">🎯 Jeu</button>`;
  $$("button[data-i]", boutons).forEach((b) => b.addEventListener("click", () => {
    b.classList.toggle("actif");
    listeCalques[b.dataset.i][1].forEach((c) => calques[c].attr("display", b.classList.contains("actif") ? null : "none"));
  }));
  const cibles = [...Object.keys(PHYSIQUE.fleuves).map((n) => ({ nom: n, consigne: `le fleuve : <b>${esc(n)}</b>` })),
    ...PHYSIQUE.montagnes.filter((m) => !m.sommet).map((m) => ({ nom: m.nom, consigne: `le massif : <b>${esc(m.nom)}</b>` })),
    ...PHYSIQUE.mers.map((m) => ({ nom: m.nom, consigne: `la façade maritime : <b>${esc(m.nom)}</b>` })),
    ...PHYSIQUE.voisins.filter((v) => !["Andorre", "Monaco", "Luxembourg"].includes(v.nom)).map((v) => ({ nom: v.nom, consigne: `le pays voisin : <b>${esc(v.nom)}</b>` }))];
  const accueil = () => { info.innerHTML = "<p><b>Touche</b> un fleuve, un massif, une mer ou un pays pour voir sa fiche. Le bouton 🎯 Jeu lance « trouve-le sur la carte ».</p>"; };
  $("[data-jeu]", boutons).addEventListener("click", (e) => {
    const b = e.currentTarget;
    b.classList.toggle("actif");
    if (b.classList.contains("actif")) {
      svg.selectAll(".geo-nom-fleuve, .geo-mont text, .geo-nom-mer, .geo-nom-pays, .geo-ville text").attr("opacity", 0);
      jouer = jeuCarte(info, cibles, surligner);
    } else { jouer = null; svg.selectAll("text").attr("opacity", null); surligner(null); accueil(); }
  });
  accueil();
}

/* ---------------- 2. La France dans le monde (outre-mer) ---------------- */
const OUTREMER = [
  { nom: "France hexagonale", pos: [2.3, 46.6], type: "metropole", texte: "Le territoire situé en Europe, aussi appelé « la métropole »." },
  { nom: "Guadeloupe", pos: [-61.55, 16.25], type: "drom", texte: "DROM, dans les Antilles (océan Atlantique, mer des Caraïbes)." },
  { nom: "Martinique", pos: [-61.0, 14.65], type: "drom", texte: "DROM, dans les Antilles." },
  { nom: "Guyane", pos: [-53.1, 3.9], type: "drom", texte: "DROM, en Amérique du Sud : frontières avec le Brésil et le Suriname. On y trouve le centre spatial de Kourou." },
  { nom: "La Réunion", pos: [55.5, -21.1], type: "drom", texte: "DROM, dans l'océan Indien, au sud-est de l'Afrique." },
  { nom: "Mayotte", pos: [45.15, -12.8], type: "drom", texte: "DROM, dans l'océan Indien." },
  { nom: "Saint-Pierre-et-Miquelon", pos: [-56.3, 46.9], type: "com", texte: "COM, dans l'océan Atlantique, au large du Canada." },
  { nom: "Saint-Barthélemy", pos: [-62.85, 17.9], type: "com", texte: "COM, dans les Antilles." },
  { nom: "Saint-Martin", pos: [-63.05, 18.07], type: "com", texte: "COM, dans les Antilles." },
  { nom: "Polynésie française", pos: [-149.4, -17.6], type: "com", texte: "COM, dans l'océan Pacifique (Tahiti)." },
  { nom: "Nouvelle-Calédonie", pos: [165.6, -21.3], type: "com", texte: "Collectivité d'outre-mer, dans l'océan Pacifique." },
  { nom: "Wallis-et-Futuna", pos: [-176.2, -13.3], type: "com", texte: "COM, dans l'océan Pacifique." },
  { nom: "Terres australes et antarctiques", pos: [69.5, -49.3], type: "com", texte: "Terres australes et antarctiques françaises (TAAF), au sud de l'océan Indien." },
];
VUES.outremer = {
  init() {
    const zone = $("#om-svg");
    chargerCartes().then(() => carteOutremer(zone)).catch(erreurCarte(zone));
  },
};
function carteOutremer(zone) {
  const W = 640, H = 340, info = $("#om-info");
  zone.innerHTML = "";
  const svg = d3.select(zone).append("svg").attr("viewBox", `0 0 ${W} ${H}`).attr("role", "img").attr("aria-label", "La France d'outre-mer sur la carte du monde");
  const proj = d3.geoEqualEarth().rotate([-20, 0]).fitExtent([[6, 6], [W - 6, H - 6]], { type: "MultiPoint", coordinates: [[-160, -52], [-160, 70], [200, 70], [200, -52]] });
  const path = d3.geoPath(proj);
  svg.append("path").datum({ type: "Sphere" }).attr("d", path).attr("class", "geo-mer");
  svg.append("g").selectAll("path").data(GEO_MONDE.features).join("path").attr("d", path)
    .attr("class", (f) => "geo-pays" + (f.properties.nom === "France" ? " france-monde" : ""));
  [["Océan Atlantique", [-38, 25]], ["Océan Pacifique", [-140, 5]], ["Océan Indien", [78, -12]], ["Océan Pacifique", [170, 8]]]
    .forEach(([n, p]) => svg.append("text").attr("class", "geo-nom-mer petit").attr("transform", `translate(${proj(p)})`).text(n));
  const g = svg.append("g").selectAll("g").data(OUTREMER).join("g").attr("class", (d) => "geo-territoire " + d.type).attr("data-nom", (d) => d.nom)
    .attr("transform", (d) => `translate(${proj(d.pos)})`);
  g.append("circle").attr("r", (d) => (d.type === "metropole" ? 8 : 7));
  g.append("circle").attr("r", 22).attr("class", "toucher");
  const NOMS_OM = { "France hexagonale": [10, -6, "France"], Guadeloupe: [10, -4], Martinique: [10, 12], Guyane: [10, 6], "La Réunion": [10, 10], Mayotte: [10, -4],
    "Saint-Pierre-et-Miquelon": [10, -4, "St-Pierre-et-M."], "Polynésie française": [-6, 22, "Polynésie"], "Nouvelle-Calédonie": [-10, 22, "N.-Calédonie"] };
  g.filter((d) => NOMS_OM[d.nom]).append("text").attr("class", "geo-nom-om").attr("x", (d) => NOMS_OM[d.nom][0]).attr("y", (d) => NOMS_OM[d.nom][1])
    .attr("text-anchor", (d) => (NOMS_OM[d.nom][0] < 0 ? "middle" : "start")).text((d) => NOMS_OM[d.nom][2] || d.nom);
  const surligner = (nom, faux) => g.classed("vu", (d) => d.nom === nom).classed("faux", (d) => d.nom === faux);
  let jouer = null;
  svg.on("click", (e) => {
    const c = e.target.closest("[data-nom]");
    if (!c) return;
    if (jouer) { jouer(c.dataset.nom); return; }
    const d = OUTREMER.find((x) => x.nom === c.dataset.nom);
    surligner(d.nom);
    Panneau.ouvrir(`<p class="surtitre">${d.type === "drom" ? "Département et région d'outre-mer (DROM)" : d.type === "com" ? "Collectivité d'outre-mer" : "Europe"}</p><h3>📍 ${esc(d.nom)}</h3><p>${esc(d.texte)}</p>
      <p class="meta">5 DROM : les lois s'appliquent comme en métropole. COM : plus d'autonomie. <a href="${FC_GEO}atlas-de-la-france/le-territoire-de-la-france/" target="_blank" rel="noopener">Fiche officielle</a></p>`,
      { couleur: d.type === "drom" ? "#d62839" : "#c9780a", surFermeture: () => surligner(null) });
  });
  const boutons = $("#om-boutons");
  boutons.innerHTML = `<button data-jeu="1">🎯 Jeu : trouve le territoire</button>`;
  const accueil = () => { info.innerHTML = `<p><span class="pastille drom"></span> 5 DROM <span class="pastille com"></span> collectivités d'outre-mer. Touche un point pour voir sa fiche.</p>`; };
  $("button", boutons).addEventListener("click", (e) => {
    const b = e.currentTarget; b.classList.toggle("actif");
    if (b.classList.contains("actif")) {
      svg.selectAll(".geo-nom-om").attr("opacity", 0);
      jouer = jeuCarte(info, OUTREMER.filter((d) => d.type !== "metropole").map((d) => ({ nom: d.nom, consigne: `<b>${esc(d.nom)}</b>` })), surligner);
    } else { jouer = null; surligner(null); svg.selectAll(".geo-nom-om").attr("opacity", null); accueil(); }
  });
  accueil();
}

/* ---------------- 3. L'Union européenne ---------------- */
const ADHESIONS = {
  1957: ["Allemagne", "Belgique", "France", "Italie", "Luxembourg", "Pays-Bas"], 1973: ["Danemark", "Irlande"], 1981: ["Grèce"],
  1986: ["Espagne", "Portugal"], 1995: ["Autriche", "Finlande", "Suède"],
  2004: ["Chypre", "Estonie", "Hongrie", "Lettonie", "Lituanie", "Malte", "Pologne", "Tchéquie", "Slovaquie", "Slovénie"],
  2007: ["Bulgarie", "Roumanie"], 2013: ["Croatie"],
};
const ANNEE_UE = Object.fromEntries(Object.entries(ADHESIONS).flatMap(([a, l]) => l.map((p) => [p, +a])));
const COULEURS_UE = { 1957: "#1d3f8f", 1973: "#2f6fb5", 1981: "#2a8f8f", 1986: "#2a8f4f", 1995: "#8a7a2a", 2004: "#c9780a", 2007: "#d6527a", 2013: "#b0301f" };
const SIEGES = [{ nom: "Strasbourg", pos: [7.75, 48.58], role: "Le Parlement européen y est situé." }, { nom: "Bruxelles", pos: [4.35, 50.85], role: "La Commission européenne y est située." }];
VUES["europe-ue"] = {
  init() {
    const zone = $("#ue-svg");
    chargerCartes().then(() => carteUE(zone)).catch(erreurCarte(zone));
  },
};
function carteUE(zone) {
  const W = 600, H = 560, info = $("#ue-info");
  zone.innerHTML = "";
  const svg = d3.select(zone).append("svg").attr("viewBox", `0 0 ${W} ${H}`).attr("role", "img").attr("aria-label", "Carte des 27 pays de l'Union européenne par année d'adhésion");
  const proj = d3.geoConicConformal().parallels([40, 60]).rotate([-12, 0]).fitExtent([[8, 8], [W - 8, H - 8]], { type: "MultiPoint", coordinates: [[-10, 34.5], [35, 34.5], [31, 70], [-10, 60]] });
  const path = d3.geoPath(proj);
  svg.append("rect").attr("width", W).attr("height", H).attr("class", "geo-mer");
  svg.append("g").selectAll("path").data(GEO_EUROPE.features).join("path").attr("d", path).attr("data-nom", (f) => f.properties.nom)
    .attr("class", (f) => "geo-pays" + (ANNEE_UE[f.properties.nom] ? " ue" : "") + (f.properties.nom === "Royaume-Uni" ? " sorti" : ""))
    .attr("style", (f) => (ANNEE_UE[f.properties.nom] ? `fill:${COULEURS_UE[ANNEE_UE[f.properties.nom]]}` : null));
  const s = svg.append("g").selectAll("g").data(SIEGES).join("g").attr("class", "geo-siege").attr("data-siege", (d) => d.nom).attr("transform", (d) => `translate(${proj(d.pos)})`);
  s.append("path").attr("d", d3.symbol(d3.symbolStar, 70)());
  svg.on("click", (e) => {
    const sg = e.target.closest("[data-siege]");
    if (sg) { const d = SIEGES.find((x) => x.nom === sg.dataset.siege); Panneau.ouvrir(`<p class="surtitre">Siège d'institution</p><h3>⭐ ${esc(d.nom)}</h3><p>${esc(d.role)}</p>`, { couleur: "#1d3f8f" }); return; }
    const c = e.target.closest("[data-nom]");
    if (!c) return;
    const nom = c.dataset.nom, an = ANNEE_UE[nom];
    const texte = nom === "Royaume-Uni" ? "Entré en 1973, il a <b>quitté l'Union européenne le 31 janvier 2020</b> (Brexit)."
      : an ? (an === 1957 ? "<b>Pays fondateur</b> : en 1957, la CEE est créée avec 6 pays." : `Membre depuis <b>${an}</b>.`) : "Pas membre de l'Union européenne.";
    Panneau.ouvrir(`<p class="surtitre">Union européenne</p><h3>${esc(nom)}</h3><p>${texte}</p><p class="meta"><a href="https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/systeme-institutionnel-et-politique/institutions-europeennes/les-etapes-cles-de-la-construction-europeenne/" target="_blank" rel="noopener">Fiche officielle</a></p>`,
      { couleur: an ? COULEURS_UE[an] : "#5b6478" });
  });
  info.innerHTML = `<div class="legende-ue">${Object.entries(COULEURS_UE).map(([a, c]) => `<span><i style="background:${c}"></i>${a === "1957" ? "1957 fondateurs" : a}</span>`).join("")}
    <span><i class="hachure"></i>Royaume-Uni (sorti en 2020)</span><span>⭐ sièges des institutions</span></div><p class="meta">27 États membres. Touche un pays ou une étoile.</p>`;
}
