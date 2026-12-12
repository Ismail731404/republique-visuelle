// Page « ⚡ Dernière minute » : toutes les dates du site sur une seule frise, dans l'ordre, colorée par époque,
// avec l'image de la date quand elle existe ; puis les présidents et les jours fériés. Mode « je me teste » :
// les dates (ou les événements) sont cachées, un appui les montre. Rien de nouveau : tout vient des frises
// (donnees/schemas.js, déjà vérifiées contre les fiches officielles) et de donnees/dates-images.js.
"use strict";

const EPOQUES_DM = [
  { jusqu: 1788, nom: "Avant la Révolution", c: "#8d6e63" },
  { jusqu: 1799, nom: "La Révolution", c: "#d6336c" },
  { jusqu: 1869, nom: "Empires et IIe République", c: "#e8590c" },
  { jusqu: 1938, nom: "La IIIe République", c: "#2b8a3e" },
  { jusqu: 1945, nom: "La Seconde Guerre mondiale", c: "#495057" },
  { jusqu: 1957, nom: "Après-guerre et débuts de l'Europe", c: "#0b7285" },
  { jusqu: 9999, nom: "La Ve République", c: "#2f5bd3" },
];

// Une ligne par année : ses événements (sans doublon) et une image si une date illustrée tombe cette année-là.
function datesDerniereMinute() {
  const ans = new Map();
  const ajouter = (annee, quand, quoi, detail, element, vignette) => {
    if (!ans.has(annee)) ans.set(annee, { annee, evts: [], vignette: "" });
    const l = ans.get(annee), cle = quoi.toLowerCase().replace(/^(la|le|les|l')\s*/, "").replace(/[^a-zà-ÿ0-9]/g, "");
    if (!l.evts.some((x) => x.cle === cle)) l.evts.push({ cle, quand, quoi, detail, element });
    if (!l.vignette && vignette) l.vignette = vignette;
  };
  for (const [el, blocs] of Object.entries(SCHEMAS)) {
    if (el === "ve-republique") continue; // les présidents ont leur propre bande
    for (const b of blocs) {
      if (b.type !== "frise") continue;
      for (const i of b.items) {
        const m = /\b(1[0-9]{3}|20[0-9]{2})\b/.exec(`${i.gros} ${i.label}`);
        if (!m) continue;
        const enAnnee = /^\d{4}$/.test(i.gros.trim());
        const vig = typeof VIGNETTES !== "undefined" ? VIGNETTES[`${el}|frise|${i.gros || ""}|${i.label || ""}`] : "";
        if (!enAnnee && !/^\d/.test(i.gros) && /^\d/.test(i.label)) {
          // « IIIe Rép. | 1870-1940 | Gravée partout » (devise) : la période, puis le sujet de l'élément
          const e = PARTIES.flatMap((p) => p.elements).find((x) => x.id === el);
          ajouter(+m[1], i.label, e ? e.titre : i.gros, i.texte || "", el, vig);
        } else ajouter(+m[1], enAnnee ? "" : i.gros, enAnnee || /^\d/.test(i.gros) ? i.label : i.gros, i.texte || "", el, vig);
      }
    }
  }
  const images = typeof DATES_IMAGES !== "undefined" ? DATES_IMAGES : [];
  return [...ans.values()].sort((a, b) => a.annee - b.annee).map((l) => ({
    ...l, img: images.find((d) => Math.floor(d.annee) === l.annee),
    epoque: EPOQUES_DM.find((e) => l.annee <= e.jusqu),
  }));
}

PAGES["derniere-minute"] = (page) => {
  const lignes = datesDerniereMinute();
  const presidents = (SCHEMAS["ve-republique"] || []).find((b) => b.type === "frise");
  const feries = Object.values(SCHEMAS).flat().find((b) => b.type === "cartes" && /fériés/i.test(b.titre));
  let epoque = null;
  page.innerHTML = `<div class="dm">
    <h1 class="titre-page">⚡ Dernière minute</h1>
    <p class="intro">Toutes les dates du site sur <b>une seule frise</b>, dans l'ordre, une couleur par époque. Juste avant l'examen :
      lis-la une fois, puis <b>cache les dates</b> et teste-toi (un appui sur une ligne la montre).</p>
    <div class="dm-outils segmente" role="group" aria-label="Mode">
      <button data-mode="" class="actif">👀 Tout voir</button><button data-mode="cache-dates">🙈 Cacher les dates</button><button data-mode="cache-evts">🙈 Cacher les événements</button>
    </div>
    <ol class="dm-frise">${lignes.map((l) => {
      const tete = l.epoque !== epoque ? `<li class="dm-epoque" style="--ec:${l.epoque.c}">${esc(l.epoque.nom)}</li>` : "";
      epoque = l.epoque;
      return `${tete}<li class="dm-ligne" style="--ec:${l.epoque.c}" tabindex="0">
        <span class="dm-annee">${l.annee}</span>
        ${l.img ? `<img class="dm-img" src="${esc(l.img.img)}" alt="" loading="lazy">`
          : l.vignette ? `<img class="dm-img dm-vig" src="${esc(l.vignette)}" alt="" loading="lazy">` : `<span class="dm-img dm-sans"></span>`}
        <ul class="dm-evts">${l.evts.map((e) => `<li>${e.quand ? `<b class="dm-quand">${esc(e.quand)}</b> ` : ""}<b>${md1(e.quoi)}</b>${e.detail ? `<small>${md1(e.detail)}</small>` : ""}</li>`).join("")}</ul></li>`;
    }).join("")}</ol>
    ${presidents ? `<h2 class="titre-bloc">🇫🇷 Les présidents de la Ve République</h2>
      <ol class="dm-presidents">${presidents.items.map((i) => `<li class="dm-ligne" tabindex="0"><span class="dm-annee">${esc(i.gros)}</span><span class="dm-evts"><b>${md1(i.label)}</b>${i.texte ? `<small>${md1(i.texte)}</small>` : ""}</span></li>`).join("")}</ol>` : ""}
    ${feries ? `<h2 class="titre-bloc">📅 ${esc(feries.titre)}</h2>
      <div class="dm-feries">${feries.items.map((i) => `<div class="dm-ligne" tabindex="0"><span class="dm-annee">${esc(i.gros)}</span><span class="dm-evts"><b>${md1(i.label)}</b></span></div>`).join("")}</div>` : ""}
    <h2 class="titre-bloc">🎯 Encore 2 minutes ?</h2>
    <div class="dm-jeu">${boutonJeuImages("dates", (typeof DATES_IMAGES !== "undefined" ? DATES_IMAGES : []).map((d) => d.id))}</div>
    <p class="mention">Dates reprises des frises du site, rédigées d'après les fiches officielles (formation-civique.interieur.gouv.fr) et vérifiées.
      Images : Wikimedia Commons (crédits sur les pages des éléments). Tu peux imprimer cette page ou l'enregistrer en PDF.</p></div>`;
  const dm = $(".dm", page); // classes et écouteurs sur ce bloc, recréé à chaque visite (pas sur #page, réutilisé)

  $$(".dm-outils button", dm).forEach((b) => b.addEventListener("click", () => {
    $$(".dm-outils button", dm).forEach((x) => x.classList.toggle("actif", x === b));
    dm.classList.remove("cache-dates", "cache-evts");
    if (b.dataset.mode) dm.classList.add(b.dataset.mode);
    $$(".dm-ligne.vu", dm).forEach((x) => x.classList.remove("vu"));
  }));
  dm.addEventListener("click", (ev) => {
    const l = ev.target.closest(".dm-ligne");
    if (l && (dm.classList.contains("cache-dates") || dm.classList.contains("cache-evts"))) l.classList.toggle("vu");
  });
};
