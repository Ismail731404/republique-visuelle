// Carte des régions (d3 + GeoJSON, chargés à la demande). Détail dans le panneau.
"use strict";

const COULEURS_REGIONS = {
  "Île-de-France": "#5b6478", "Centre-Val de Loire": "#8a7a2a", "Bourgogne-Franche-Comté": "#8a5a00", "Normandie": "#2a8f8f",
  "Hauts-de-France": "#2f6fb5", "Grand Est": "#b0301f", "Pays de la Loire": "#4a7bd0", "Bretagne": "#3b5d8f",
  "Nouvelle-Aquitaine": "#2a8f4f", "Occitanie": "#c9780a", "Auvergne-Rhône-Alpes": "#6d4aa8", "Provence-Alpes-Côte d'Azur": "#d6527a", "Corse": "#7a6a5a",
};
// code ancienne région -> nom de la région actuelle
const ANCIEN_VERS_NOUVEAU = {
  11: "Île-de-France", 21: "Grand Est", 41: "Grand Est", 42: "Grand Est", 72: "Nouvelle-Aquitaine", 74: "Nouvelle-Aquitaine", 54: "Nouvelle-Aquitaine",
  82: "Auvergne-Rhône-Alpes", 83: "Auvergne-Rhône-Alpes", 26: "Bourgogne-Franche-Comté", 43: "Bourgogne-Franche-Comté",
  31: "Hauts-de-France", 22: "Hauts-de-France", 91: "Occitanie", 73: "Occitanie", 23: "Normandie", 25: "Normandie",
  24: "Centre-Val de Loire", 52: "Pays de la Loire", 53: "Bretagne", 93: "Provence-Alpes-Côte d'Azur", 94: "Corse",
};

VUES.carte = {
  init() {
    const om = $("#outremer");
    OUTRE_MER.forEach((o) => om.append(el("li", "", `<b>${esc(o.nom)}</b> — ${esc(o.chef)}`)));
    Promise.all([charger("vendor/d3.min.js"), charger("geo-data.js")])
      .then(creerCarte)
      .catch((e) => { $("#carte-svg").innerHTML = `<p class="chargement">${esc(e.message)}</p>`; });
  },
};

function creerCarte() {
  const info = $("#carte-info");
  const W = 600, H = 600;
  $("#carte-svg").innerHTML = "";
  const svg = d3.select("#carte-svg").append("svg").attr("viewBox", `0 0 ${W} ${H}`).attr("role", "img").attr("aria-label", "Carte des régions de France métropolitaine");
  const proj = d3.geoConicConformal().parallels([44, 49]).rotate([-3, 0]).fitExtent([[8, 8], [W - 8, H - 8]], GEO_2016);
  const path = d3.geoPath(proj);
  const g = svg.append("g");
  const labels = svg.append("g");

  function afficher(geo, avant) {
    g.selectAll("path").remove();
    labels.selectAll("text").remove();
    g.selectAll("path").data(geo.features).join("path")
      .attr("d", path)
      .attr("tabindex", 0)
      .attr("aria-label", (f) => f.properties.nom)
      .attr("fill", (f) => COULEURS_REGIONS[avant ? ANCIEN_VERS_NOUVEAU[f.properties.code] : f.properties.nom] || "#888")
      .on("click keydown", function (e, f) {
        if (e.type === "keydown" && e.key !== "Enter") return;
        if (jeu) return repondre(this, f);
        g.selectAll("path").classed("selection", false);
        d3.select(this).classed("selection", true).raise();
        detail(f, avant);
      });
    labels.selectAll("text").data(geo.features).join("text")
      .attr("transform", (f) => `translate(${path.centroid(f)})`)
      .text((f) => f.properties.nom.length > 16 ? "" : f.properties.nom);
    info.innerHTML = avant
      ? "<p><b>Avant 2016 : 22 régions.</b> Même couleur = elles ont fusionné. Touche une région.</p>"
      : "<p><b>Depuis le 1er janvier 2016 : 13 régions métropolitaines.</b> Touche une région.</p>";
  }
  function detail(f, avant) {
    const nomNouveau = avant ? ANCIEN_VERS_NOUVEAU[f.properties.code] : f.properties.nom;
    const r = REGIONS.find((x) => x.nom === nomNouveau);
    let html = `<p class="surtitre">${avant ? "Région d'avant 2016" : "Région depuis 2016"}</p><h3>${esc(f.properties.nom)}</h3>`;
    if (avant) html += `<p>Devient : <b>${esc(nomNouveau)}</b>${r.anciennes.length > 1 ? "" : " (inchangée sauf nom)"}</p>`;
    html += `<p>Chef-lieu actuel : <b>${esc(r.chef)}</b></p>`;
    html += r.anciennes.length > 1
      ? `<p>Fusion du 1er janvier 2016 :</p><p class="fusion">${r.anciennes.map((x) => `<span>${esc(x)}</span>`).join("<i>+</i>")}<i>→</i><b>${esc(r.nom)}</b></p>`
      : r.anciennes.length === 1 ? `<p>${esc(r.anciennes[0])}</p>` : `<p>Région <b>inchangée</b> par la réforme de 2016.</p>`;
    Panneau.ouvrir(html, { couleur: COULEURS_REGIONS[nomNouveau], surFermeture: () => g.selectAll("path").classed("selection", false) });
  }
  // Jeu « Trouve la région » : 10 questions, par nom de région ou par chef-lieu.
  let jeu = null;
  function nouveauJeu() {
    const tirage = [...REGIONS].sort(() => Math.random() - 0.5).slice(0, 10)
      .map((r) => ({ r, parChef: Math.random() < 0.5 }));
    jeu = { tirage, idx: 0, score: 0, attente: false };
    afficher(GEO_2016, false);
    labels.selectAll("text").attr("display", "none");
    questionJeu();
  }
  function questionJeu() {
    g.selectAll("path").classed("bon mauvais selection", false);
    if (jeu.idx >= jeu.tirage.length) {
      info.innerHTML = `<p><b>Score : ${jeu.score} / ${jeu.tirage.length}</b> ${jeu.score >= 8 ? "🎉" : ""}</p><button class="gros" id="jeu-rejouer">Rejouer</button>`;
      $("#jeu-rejouer").addEventListener("click", nouveauJeu);
      labels.selectAll("text").attr("display", null);
      return;
    }
    const { r, parChef } = jeu.tirage[jeu.idx];
    info.innerHTML = `<p class="quiz-tete"><span>Question ${jeu.idx + 1} / ${jeu.tirage.length}</span><span>Score ${jeu.score}</span></p>
      <p class="jeu-consigne">${parChef ? `Touche la région dont le chef-lieu est <b>${esc(r.chef)}</b>` : `Touche la région <b>${esc(r.nom)}</b>`}</p>`;
  }
  function repondre(el, f) {
    if (jeu.attente || jeu.idx >= jeu.tirage.length) return;
    const { r } = jeu.tirage[jeu.idx];
    const ok = f.properties.nom === r.nom;
    if (ok) jeu.score++;
    d3.select(el).classed(ok ? "bon" : "mauvais", true).raise();
    if (!ok) g.selectAll("path").filter((x) => x.properties.nom === r.nom).classed("bon", true).raise();
    info.insertAdjacentHTML("beforeend", `<p class="verdict">${ok ? "✅ Oui !" : `❌ C'était ${esc(r.nom)} (${esc(r.chef)})`}</p>`);
    jeu.attente = true;
    setTimeout(() => { jeu.attente = false; jeu.idx++; questionJeu(); }, ok ? 900 : 1800);
  }

  const bA = $("#btn-avant"), bB = $("#btn-apres"), bJ = $("#btn-jeu");
  const activer = (b) => [bA, bB, bJ].forEach((x) => x.classList.toggle("actif", x === b));
  bA.addEventListener("click", () => { activer(bA); jeu = null; afficher(GEO_AVANT, true); });
  bB.addEventListener("click", () => { activer(bB); jeu = null; afficher(GEO_2016, false); });
  bJ.addEventListener("click", () => { activer(bJ); nouveauJeu(); });
  afficher(GEO_2016, false);
}
