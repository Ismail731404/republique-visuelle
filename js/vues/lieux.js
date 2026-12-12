// Cartes de lieux (principe n° 1 : l'image avant le texte).
// 1. Patrimoine : un site emblématique et un plat par région (fiches officielles « Patrimoine français : sites
//    emblématiques et gastronomie de … »). 2. La France occupée (1940-1944) et les lieux des deux guerres mondiales
//    (fiches « Les conflits mondiaux »). Textes repris des fiches officielles, sans ajout.
// Fonds : contours des régions (geo-data.js, IGN) et pays voisins (Natural Earth, domaine public).
"use strict";

const FC_CULTURE = "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/culture/";
const PATRIMOINE = [
  { region: "Île-de-France", site: "La Tour Eiffel", ico: "🗼", ville: "Paris", pos: [2.29, 48.86],
    texte: "Construite en 2 ans par l'ingénieur Gustave Eiffel pour l'Exposition universelle de 1889, qui fêtait les 100 ans de la Révolution française. Haute de 312 mètres (330 avec les antennes).",
    plat: "Le brie de Meaux", platIco: "🧀", platTexte: "Le « Roi des Fromages », fromage à pâte molle fabriqué en Île-de-France depuis le Moyen-Âge." },
  { region: "Normandie", site: "Le Mont Saint-Michel", ico: "⛪", pos: [-1.51, 48.64], decal: [30, -34],
    texte: "Une île rocheuse sur la côte normande, célèbre pour son abbaye construite au sommet des rochers, au Moyen Âge.",
    plat: "Le camembert", platIco: "🧀", platTexte: "Fromage à pâte molle, fabriqué en Normandie depuis le 18e siècle." },
  { region: "Bretagne", site: "Le Fort National de Saint-Malo", ico: "🏰", ville: "Saint-Malo", pos: [-2.03, 48.65], decal: [-30, -26],
    texte: "Construit au 17e siècle pour protéger la ville, sur un îlot rocheux.",
    plat: "Les crêpes et les galettes", platIco: "🥞", platTexte: "Spécialités bretonnes : les crêpes (sucrées) à base de lait, d'œuf et de farine." },
  { region: "Pays de la Loire", site: "Le château des ducs de Bretagne", ico: "🏰", ville: "Nantes", pos: [-1.55, 47.22],
    texte: "Monument historique à Nantes, construit à la fin du 15e siècle. En 1532, le territoire est rattaché au royaume de France.",
    plat: "La brioche vendéenne", platIco: "🍞", platTexte: "Pâtisserie traditionnelle de Vendée, souvent parfumée à la fleur d'oranger." },
  { region: "Centre-Val de Loire", site: "Le château de Chambord", ico: "🏰", pos: [1.52, 47.62],
    texte: "Construit au bord de la Loire, près de Blois, sur ordre de François 1er, vers 1500. Style Renaissance, célèbre escalier en spirale.",
    plat: "La tarte Tatin", platIco: "🥧", platTexte: "Tarte aux pommes caramélisées cuite à l'envers, inventée par accident dans la région." },
  { region: "Hauts-de-France", site: "Le beffroi de Lille", ico: "🔔", ville: "Lille", pos: [3.07, 50.63],
    texte: "Grande tour de l'hôtel de ville de Lille, inaugurée en 1932 : le plus haut beffroi civil d'Europe.",
    plat: "Le maroilles", platIco: "🧀", platTexte: "Fromage à pâte molle des Hauts-de-France (tarte ou flamiche au maroilles)." },
  { region: "Grand Est", site: "La place Stanislas", ico: "🏛️", ville: "Nancy", pos: [6.18, 48.69],
    texte: "Grande place au cœur de Nancy, construite au milieu du 18e siècle, classée au patrimoine mondial de l'UNESCO depuis 1983.",
    plat: "La choucroute alsacienne", platIco: "🥬", platTexte: "Chou fermenté, avec saucisses, lard ou jambon." },
  { region: "Bourgogne-Franche-Comté", site: "L'abbaye de Fontenay", ico: "⛪", pos: [4.39, 47.64],
    texte: "Au nord de la Bourgogne, fondée par Saint Bernard de Clairvaux en 1118 : l'un des plus anciens monastères de France encore existant.",
    plat: "Le bœuf bourguignon", platIco: "🍲", platTexte: "Morceaux de bœuf mijotés longuement dans un vin rouge de Bourgogne." },
  { region: "Auvergne-Rhône-Alpes", site: "La basilique de Fourvière", ico: "⛪", ville: "Lyon", pos: [4.82, 45.76],
    texte: "Sur la colline de Fourvière, la plus haute de Lyon. Œuvre de l'architecte Pierre Bossan, construite entre 1872 et 1884.",
    plat: "La fondue savoyarde", platIco: "🫕", platTexte: "Plat de montagne des Alpes : fromage fondu (comté, beaufort, emmental) dans lequel on trempe du pain." },
  { region: "Nouvelle-Aquitaine", site: "La dune du Pilat", ico: "🏜️", pos: [-1.21, 44.59],
    texte: "Au bord du bassin d'Arcachon : la plus haute dune d'Europe, plus de 100 mètres de haut et 3 kilomètres de long.",
    plat: "Le foie gras du Périgord", platIco: "🦆", platTexte: "Spécialité de la Nouvelle-Aquitaine, produite à partir de canards ou d'oies." },
  { region: "Occitanie", site: "Le pont du Gard", ico: "🌉", pos: [4.54, 43.95],
    texte: "Un aqueduc construit au 1er siècle par les Romains pour transporter de l'eau sur 50 kilomètres jusqu'à Nîmes.",
    plat: "Le cassoulet", platIco: "🫘", platTexte: "Plat du Languedoc : haricots blancs mijotés avec différentes viandes, dans une « cassole »." },
  { region: "Provence-Alpes-Côte d'Azur", site: "La promenade des Anglais", ico: "🌴", ville: "Nice", pos: [7.26, 43.69],
    texte: "Grande avenue de bord de mer à Nice, inaugurée en 1834.",
    plat: "La bouillabaisse", platIco: "🐟", platTexte: "Spécialité de Marseille : poissons mijotés dans un bouillon parfumé (fenouil, safran)." },
  { region: "Corse", site: "La citadelle de Bonifacio", ico: "🏰", pos: [9.16, 41.39],
    texte: "Construite au sommet de falaises au-dessus de la mer Méditerranée, au sud de la Corse. Au Moyen Âge, elle protégeait la ville.",
    plat: "Le brocciu", platIco: "🧀", platTexte: "Fromage frais de Corse, au lait de brebis ou de chèvre." },
];
const PATRIMOINE_OUTREMER = [
  { region: "Guadeloupe", site: "Le Fort Delgrès (Basse-Terre)", ico: "🏰", plat: "Le colombo de poulet", platIco: "🍛" },
  { region: "Martinique", site: "Le Fort Saint-Louis (Fort-de-France)", ico: "🏰", plat: "Les accras de morue", platIco: "🐟" },
  { region: "Guyane", site: "Le centre spatial de Kourou (inauguré en 1968)", ico: "🚀", plat: "Le bouillon d'awara", platIco: "🍲" },
  { region: "La Réunion", site: "Le Piton de la Fournaise, volcan actif", ico: "🌋", plat: "Le cari de poisson", platIco: "🐟" },
  { region: "Mayotte", site: "Le lac Dziani (Petite-Terre)", ico: "🏞️", plat: "Le mataba (feuilles de manioc)", platIco: "🥬" },
];

// Fond commun : France (régions) et voisins, projection conique comme les autres cartes.
function fondFrance(zone, W, H, etendue, label) {
  zone.innerHTML = "";
  const svg = d3.select(zone).append("svg").attr("viewBox", `0 0 ${W} ${H}`).attr("role", "img").attr("aria-label", label);
  const proj = d3.geoConicConformal().parallels([44, 49]).rotate([-3, 0]).fitExtent([[20, 20], [W - 20, H - 20]], etendue || GEO_2016);
  const path = d3.geoPath(proj);
  svg.append("rect").attr("width", W).attr("height", H).attr("class", "geo-mer");
  svg.append("g").selectAll("path").data(GEO_EUROPE.features.filter((f) => f.properties.nom !== "France")).join("path").attr("d", path).attr("class", "geo-pays");
  return { svg, proj, path };
}

/* ---------------- 1. Patrimoine : un site et un plat par région ---------------- */
VUES.patrimoine = {
  init() {
    const zone = $("#pat-svg");
    chargerCartes().then(() => cartePatrimoine(zone)).catch(erreurCarte(zone));
  },
};

function cartePatrimoine(zone) {
  const W = 600, H = 620, info = $("#pat-info");
  const { svg, proj, path } = fondFrance(zone, W, H, null, "Carte du patrimoine : un site emblématique et un plat par région");
  const parRegion = Object.fromEntries(PATRIMOINE.map((p) => [p.region, p]));
  svg.append("g").selectAll("path").data(GEO_2016.features).join("path").attr("d", path)
    .attr("class", "pat-region").attr("data-nom", (f) => f.properties.nom).style("--rc", (f) => COULEURS_REGIONS[f.properties.nom] || "#888");
  const reel = svg.append("g").selectAll("g").data(PATRIMOINE.filter((d) => d.decal)).join("g").attr("class", "occ-reel");
  reel.append("line").attr("x1", (d) => proj(d.pos)[0]).attr("y1", (d) => proj(d.pos)[1]).attr("x2", (d) => proj(d.pos)[0] + d.decal[0]).attr("y2", (d) => proj(d.pos)[1] + d.decal[1]);
  reel.append("circle").attr("cx", (d) => proj(d.pos)[0]).attr("cy", (d) => proj(d.pos)[1]).attr("r", 3.5);
  const sites = svg.append("g").selectAll("g").data(PATRIMOINE).join("g").attr("class", "pat-site").attr("data-nom", (d) => d.region)
    .attr("transform", (d) => { const [x, y] = proj(d.pos), [dx, dy] = d.decal || [0, 0]; return `translate(${x + dx},${y + dy})`; });
  sites.append("circle").attr("r", 17);
  sites.append("text").attr("class", "pat-ico").attr("dy", 6).text((d) => d.ico);
  const plats = svg.append("g").attr("class", "pat-plats").selectAll("text").data(PATRIMOINE).join("text").attr("class", "pat-plat")
    .attr("transform", (d) => { const c = proj(d3.geoCentroid(GEO_2016.features.find((f) => f.properties.nom === d.region))); return `translate(${c[0] + (d.region === "Île-de-France" ? 30 : 0)},${c[1] + (d.region === "Corse" ? -30 : 26)})`; })
    .text((d) => d.platIco);

  const surligner = (nom, faux) => svg.selectAll("[data-nom]")
    .classed("vu", function () { return this.dataset.nom === nom; }).classed("faux", function () { return faux && this.dataset.nom === faux; });
  const fiche = (p) => `<p class="surtitre">${esc(p.region)}</p><h3>${p.ico} ${esc(p.site)}</h3><p>${esc(p.texte)}</p>
    <h3>${p.platIco} ${esc(p.plat)}</h3><p>${esc(p.platTexte)}</p>
    <p class="meta"><a href="${FC_CULTURE}" target="_blank" rel="noopener">Fiches officielles « Patrimoine français »</a></p>`;
  let jouer = null;
  svg.on("click", (e) => {
    const c = e.target.closest("[data-nom]");
    if (!c) return;
    if (jouer) { jouer(c.dataset.nom); return; }
    const p = parRegion[c.dataset.nom];
    if (!p) return;
    surligner(p.region);
    Panneau.ouvrir(fiche(p), { couleur: COULEURS_REGIONS[p.region], surFermeture: () => surligner(null) });
  });
  const cibles = [...PATRIMOINE.map((p) => ({ nom: p.region, consigne: `la région de : <b>${p.ico} ${esc(p.site)}</b>` })),
    ...PATRIMOINE.map((p) => ({ nom: p.region, consigne: `la région du plat : <b>${p.platIco} ${esc(p.plat)}</b>` }))];
  const boutons = $("#pat-boutons");
  boutons.innerHTML = `<button class="actif" data-c="plats">🍽️ Plats</button><button data-jeu="1">🎯 Jeu</button>`;
  $("[data-c]", boutons).addEventListener("click", (e) => { e.currentTarget.classList.toggle("actif"); plats.attr("display", e.currentTarget.classList.contains("actif") ? null : "none"); });
  const accueil = () => { info.innerHTML = "<p><b>Touche</b> une région ou un monument pour voir son site emblématique et son plat. Le bouton 🎯 Jeu te demande de les retrouver sur la carte.</p>"; };
  $("[data-jeu]", boutons).addEventListener("click", (e) => {
    const b = e.currentTarget;
    b.classList.toggle("actif");
    if (b.classList.contains("actif")) { jouer = jeuCarte(info, cibles, surligner); } else { jouer = null; surligner(null); accueil(); }
  });
  accueil();
  $("#pat-outremer").innerHTML = PATRIMOINE_OUTREMER.map((p) => `<div class="sf-carte"><span class="sf-gros">${p.ico} ${p.platIco}</span><b>${esc(p.region)}</b><small>${esc(p.site)} · ${esc(p.plat)}</small></div>`).join("");
}

/* ---------------- 2. La France occupée et les lieux des guerres mondiales ---------------- */
const FC_GUERRES = "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-conflits-mondiaux-et-le-nouvel-ordre-mondial/";
// Ligne de démarcation de 1940, tracé simplifié (de la frontière suisse près de Genève à la frontière espagnole).
const LIGNE_DEMARCATION = [[5.95, 46.2], [5.75, 46.6], [5.5, 47.05], [4.85, 46.78], [4.1, 46.5], [3.33, 46.55], [2.6, 46.95], [2.07, 47.22],
  [1.4, 47.27], [0.95, 47.05], [0.75, 46.75], [0.6, 46.35], [0.55, 45.95], [0.25, 45.55], [-0.1, 45.2], [-0.25, 44.85], [-0.3, 44.4], [-0.45, 44.0],
  [-0.7, 43.6], [-1.1, 43.3], [-1.3, 43.1]];
const LIEUX_GUERRES = [
  { nom: "La Marne", guerre: 1, ico: "⚔️", pos: [3.6, 48.95], decal: [52, -6], titre: "1914 : bataille de la Marne",
    texte: "D'août à novembre 1914, la guerre de mouvement permet de stopper l'avancée allemande lors de la bataille de la Marne." },
  { nom: "Versailles", guerre: 1, ico: "✍️", pos: [2.12, 48.8], decal: [-46, 34], titre: "28 juin 1919 : traité de Versailles",
    texte: "Après l'Armistice du 11 novembre 1918, Clemenceau signe le traité de Versailles. L'Allemagne est jugée responsable du conflit ; le traité fonde la Société des Nations." },
  { nom: "Londres", guerre: 2, ico: "📻", pos: [-0.13, 51.5], titre: "18 juin 1940 : l'appel du général de Gaulle",
    texte: "Depuis Londres, le général de Gaulle lance à la radio son appel à continuer le combat : c'est le début de la Résistance." },
  { nom: "Vichy", guerre: 2, ico: "🏛️", pos: [3.43, 46.13], titre: "1940-1944 : le régime de Vichy",
    texte: "Dans la « zone libre », le régime de Vichy du maréchal Pétain : autoritaire, antisémite, il collabore avec l'Allemagne nazie (déportation des Juifs, STO, répression des résistants)." },
  { nom: "Alsace-Moselle", guerre: 2, ico: "⛓️", pos: [7.2, 48.65], titre: "1940 : l'Alsace-Moselle annexée",
    texte: "Après l'armistice de juin 1940, l'Alsace-Moselle est annexée par l'Allemagne (ville notable : Strasbourg)." },
  { nom: "Normandie", guerre: 2, ico: "🚢", pos: [-0.6, 49.35], titre: "6 juin 1944 : débarquement en Normandie",
    texte: "Le débarquement des Alliés en Normandie marque le début de la Libération de la France et de l'Europe." },
  { nom: "Provence", guerre: 2, ico: "🚢", pos: [6.6, 43.25], titre: "15 août 1944 : débarquement en Provence",
    texte: "Les Alliés débarquent sur les plages de Provence." },
  { nom: "Paris", guerre: 2, ico: "🎉", pos: [2.35, 48.86], decal: [0, -44], titre: "Août 1944 : libération de Paris",
    texte: "Paris est libéré en août 1944. À la Libération, de Gaulle devient chef du Gouvernement provisoire. L'Allemagne capitule le 8 mai 1945." },
];

VUES.occupation = {
  init() {
    const zone = $("#occ-svg");
    chargerCartes().then(() => carteOccupation(zone)).catch(erreurCarte(zone));
  },
};

function carteOccupation(zone) {
  const W = 600, H = 680, info = $("#occ-info");
  const etendue = { type: "MultiPoint", coordinates: [[-5, 42.3], [8.3, 51.7], [-0.6, 51.7], [8.3, 42.3]] };
  const { svg, proj, path } = fondFrance(zone, W, H, etendue, "La France occupée de 1940 à 1944 et les lieux des deux guerres mondiales");
  const defs = svg.append("defs");
  defs.append("clipPath").attr("id", "occ-clip").selectAll("path").data(GEO_2016.features.filter((f) => f.properties.nom !== "Corse")).join("path").attr("d", path);
  svg.append("g").selectAll("path").data(GEO_2016.features).join("path").attr("d", path).attr("class", "geo-france");
  // Zone occupée : tout ce qui est au nord et à l'ouest de la ligne, découpé sur la France.
  const ligne = LIGNE_DEMARCATION.map((p) => proj(p));
  const coin = (p) => proj(p);
  const zoneNord = [...ligne, coin([-6, 42.8]), coin([-8, 52.5]), coin([10, 52.5]), coin([9, 46.6]), coin([6.6, 46.4])];
  const g2 = svg.append("g").attr("class", "occ-g2");
  g2.append("path").attr("clip-path", "url(#occ-clip)").attr("class", "occ-occupee").attr("d", "M" + zoneNord.join("L") + "Z");
  g2.append("path").attr("class", "occ-ligne").attr("d", "M" + ligne.join("L"));
  const lbl = (p, t, c) => g2.append("text").attr("class", "occ-zone-nom " + c).attr("transform", `translate(${proj(p)})`).text(t);
  lbl([-0.75, 46.85], "ZONE OCCUPÉE", "occupee"); lbl([2.6, 44.6], "ZONE LIBRE", "libre"); lbl([-1.6, 45.9], "ligne de démarcation", "petit");

  // Lieux proches (Paris, Versailles, la Marne) : le rond est décalé, un trait le relie au point exact.
  const reel = svg.append("g").selectAll("g").data(LIEUX_GUERRES.filter((d) => d.decal)).join("g").attr("class", "occ-reel");
  reel.append("line").attr("x1", (d) => proj(d.pos)[0]).attr("y1", (d) => proj(d.pos)[1]).attr("x2", (d) => proj(d.pos)[0] + d.decal[0]).attr("y2", (d) => proj(d.pos)[1] + d.decal[1]);
  reel.append("circle").attr("cx", (d) => proj(d.pos)[0]).attr("cy", (d) => proj(d.pos)[1]).attr("r", 4);
  const lieux = svg.append("g").selectAll("g").data(LIEUX_GUERRES).join("g").attr("class", (d) => "occ-lieu g" + d.guerre).attr("data-nom", (d) => d.nom)
    .attr("transform", (d) => { const [x, y] = proj(d.pos), [dx, dy] = d.decal || [0, 0]; return `translate(${x + dx},${y + dy})`; });
  lieux.append("circle").attr("r", 19);
  lieux.append("text").attr("class", "pat-ico").attr("dy", 6).text((d) => d.ico);
  lieux.append("text").attr("class", "occ-nom").attr("y", (d) => (["Versailles", "Provence", "Vichy", "La Marne"].includes(d.nom) ? 40 : -26)).text((d) => d.nom);

  const surligner = (nom, faux) => svg.selectAll("[data-nom]")
    .classed("vu", function () { return this.dataset.nom === nom; }).classed("faux", function () { return faux && this.dataset.nom === faux; });
  let jouer = null, periode = 0;
  svg.on("click", (e) => {
    const c = e.target.closest("[data-nom]");
    if (!c) return;
    if (jouer) { jouer(c.dataset.nom); return; }
    const l = LIEUX_GUERRES.find((x) => x.nom === c.dataset.nom);
    surligner(l.nom);
    Panneau.ouvrir(`<p class="surtitre">${l.guerre === 1 ? "Première Guerre mondiale (1914-1918)" : "Seconde Guerre mondiale (1939-1945)"}</p><h3>${l.ico} ${esc(l.titre)}</h3><p>${esc(l.texte)}</p>
      <p class="meta"><a href="${FC_GUERRES}" target="_blank" rel="noopener">Fiches officielles « Les conflits mondiaux »</a></p>`, { couleur: l.guerre === 1 ? "#8a5a00" : "#b0301f", surFermeture: () => surligner(null) });
  });
  const boutons = $("#occ-boutons");
  boutons.innerHTML = `<button data-p="0" class="actif">Tout</button><button data-p="1">⚔️ 1914-1918</button><button data-p="2">🕯️ 1939-1945</button><button data-jeu="1">🎯 Jeu</button>`;
  const montrer = () => {
    $$("[data-p]", boutons).forEach((b) => b.classList.toggle("actif", +b.dataset.p === periode));
    lieux.attr("display", (d) => (periode && d.guerre !== periode ? "none" : null));
    g2.attr("display", periode === 1 ? "none" : null);
  };
  $$("[data-p]", boutons).forEach((b) => b.addEventListener("click", () => { periode = +b.dataset.p; montrer(); }));
  const accueil = () => { info.innerHTML = "<p>En <b>rose</b>, la zone occupée par l'Allemagne après l'armistice de juin 1940 ; au sud, la zone libre (régime de Vichy). <b>Touche</b> un lieu pour voir ce qui s'y est passé. Ligne de démarcation : tracé simplifié.</p>"; };
  $("[data-jeu]", boutons).addEventListener("click", (e) => {
    const b = e.currentTarget;
    b.classList.toggle("actif");
    if (b.classList.contains("actif")) {
      periode = 0; montrer(); lieux.selectAll(".occ-nom").attr("opacity", 0);
      jouer = jeuCarte(info, LIEUX_GUERRES.map((l) => ({ nom: l.nom, consigne: `le lieu : <b>${esc(l.titre)}</b>` })), surligner);
    } else { jouer = null; lieux.selectAll(".occ-nom").attr("opacity", null); surligner(null); accueil(); }
  });
  montrer();
  accueil();
}
