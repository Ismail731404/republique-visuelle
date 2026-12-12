// Rendu des schémas de révision (donnees/schemas.js). Chaque type de bloc a sa forme visuelle.
"use strict";

const md1 = (s) => md(s).replace(/<br>/g, " "); // sur une ligne

// Petites images dans le texte (donnees/vignettes.js, outils/generer_vignettes_ia.py) : clé élément|type|libellé,
// le libellé étant calculé comme dans le script (numéro, « gros|label » pour cartes et frise, sinon titre ou label).
let elementCourant = "";
const libelleVignette = (type, i) => (type === "numeros" ? i.num : type === "cartes" || type === "frise" ? `${i.gros || ""}|${i.label || ""}` : i.titre || i.label || i.gros || "");
function vig(type, i) {
  const src = typeof VIGNETTES !== "undefined" && VIGNETTES[`${elementCourant}|${type}|${libelleVignette(type, i)}`];
  return src ? `<img class="vig vig-${type}" src="${esc(src)}" alt="" loading="lazy" title="Image créée par IA">` : "";
}

const RENDUS_SCHEMA = {
  "carte-mentale": (b) => {
    const [titre, ...sous] = b.centre.split("\n");
    return `<div class="cm-centre"><b>${md1(titre)}</b>${sous.map((s) => `<small>${md1(s)}</small>`).join("")}</div>
      <div class="cm-branches">${b.branches.map((br) => `<div class="cm-branche"><h4>${vig("carte-mentale", br)}${md1(br.titre)}</h4>
        <ul>${br.items.map((i) => `<li>${md1(i)}</li>`).join("")}</ul></div>`).join("")}</div>`;
  },
  frise: (b) => `<ol class="sf-frise">${b.items.map((i) => `<li><span class="sf-gros">${esc(i.gros)}</span>
      <div>${vig("frise", i)}<b>${md1(i.label)}</b>${i.texte ? `<p>${md1(i.texte)}</p>` : ""}</div></li>`).join("")}</ol>`,
  echelle: (b) => `<div class="sf-echelle">${b.items.map((i, n) => `<div class="sf-niveau" style="--niv:${n / Math.max(1, b.items.length - 1)}">
      <div class="sf-niveau-tete">${vig("echelle", i)}<b>${esc(i.gros)}</b><small>${md1(i.label)}</small></div>
      <ul>${i.lignes.map((l) => `<li>${md1(l)}</li>`).join("")}</ul></div>`).join(`<div class="sf-fleche" aria-hidden="true">▼ plus grave</div>`)}</div>`,
  parcours: (b) => `<ol class="sf-parcours">${b.etapes.map((e, n) => `<li><span class="sf-num">${n + 1}</span>
      <div>${vig("parcours", e)}<b>${md1(e.titre)}</b><p>${md1(e.texte)}</p></div></li>`).join("")}</ol>`,
  cartes: (b) => `<div class="sf-cartes">${b.items.map((i) => `<div class="sf-carte">${vig("cartes", i)}<span class="sf-gros">${esc(i.gros)}</span>
      <b>${md1(i.label)}</b>${i.texte ? `<small>${md1(i.texte)}</small>` : ""}</div>`).join("")}</div>`,
  comparaison: (b) => `<div class="sf-comparaison">${b.colonnes.map((c) => `<div class="sf-colonne"><h4>${vig("comparaison", c)}${md1(c.titre)}</h4>
      <ul>${c.items.map((i) => `<li>${md1(i)}</li>`).join("")}</ul></div>`).join(`<div class="sf-vs" aria-hidden="true">et</div>`)}</div>`,
  // Hémicycles : un point par siège (577 députés, 348 sénateurs) pour voir la taille des assemblées.
  hemicycle: (b) => `<div class="sf-hemicycles">${b.items.map((i) => `<figure class="sf-hemi" style="--hc:${i.couleur}">
      ${svgHemicycle(i.n)}<figcaption><span class="sf-gros">${esc(String(i.n))}</span><b>${md1(i.label)}</b>${i.texte ? `<small>${md1(i.texte)}</small>` : ""}</figcaption></figure>`).join("")}</div>`,
  // Barres : longueur proportionnelle à la valeur (ex. durée des mandats en années).
  barres: (b) => { const max = Math.max(...b.items.map((i) => i.valeur));
    return `<div class="sf-barres">${b.items.map((i) => `<div class="sf-barre-ligne"><b>${md1(i.label)}</b>
      <div class="sf-barre" style="--w:${(100 * i.valeur) / max}%;--bc:${i.couleur || "var(--c, var(--accent))"}"><span>${esc(String(i.valeur))} ${esc(b.unite)}</span>${(max > 20 ? [0] : Array.from({ length: i.valeur })).map(() => "<i></i>").join("")}</div>
      ${i.texte ? `<small>${md1(i.texte)}</small>` : ""}</div>`).join("")}</div>`; },
  // Numéros d'urgence en touches de téléphone, colorées par famille (urgence, police, aide).
  numeros: (b) => `<div class="sf-numeros">${b.items.map((i) => `<div class="sf-tel" style="--nc:${i.couleur}">
      ${vig("numeros", i) || `<span class="sf-tel-ico" aria-hidden="true">${i.ico}</span>`}<span class="sf-tel-n${i.num.length > 4 ? " long" : ""}">${esc(i.num)}</span><b>${md1(i.label)}</b>${i.texte ? `<small>${md1(i.texte)}</small>` : ""}</div>`).join("")}</div>
    ${b.legende ? `<p class="sf-legende">${b.legende.map(([c, t]) => `<span><i style="background:${c}"></i>${esc(t)}</span>`).join("")}</p>` : ""}`,
  // Axe des âges : chaque étape est un segment proportionnel à sa durée ; une accolade montre une période (ex. obligation 3-16 ans).
  ages: (b) => { const pct = (a) => ((a - b.de) / (b.a - b.de)) * 100;
    return `<div class="sf-ages"><div class="sf-ages-bande">${b.items.map((i) => `<div class="sf-age" style="left:${pct(i.de)}%;width:${pct(i.a) - pct(i.de)}%;--ac:${i.couleur}">
        <b>${md1(i.label)}</b><small>${i.de}-${i.a} ans</small></div>`).join("")}</div>
      ${b.periode ? `<div class="sf-ages-periode" style="left:${pct(b.periode.de)}%;width:${pct(b.periode.a) - pct(b.periode.de)}%"><span>${md1(b.periode.label)}</span></div>` : ""}
      <div class="sf-ages-axe">${b.graduations.map((g) => `<span style="left:${pct(g)}%">${g}</span>`).join("")}</div></div>
      <ul class="sf-ages-detail">${b.items.map((i) => `<li>${vig("ages", i)}<i style="background:${i.couleur}"></i><b>${md1(i.label)}</b> : ${md1(i.texte)}</li>`).join("")}</ul>`; },
  // Pyramide : le premier niveau est le sommet (le plus étroit).
  pyramide: (b) => `<div class="sf-pyramide">${b.niveaux.map((n, k) => `<div class="sf-pyr-niveau" style="--k:${k};--nb:${b.niveaux.length}">
      ${vig("pyramide", n)}<b>${md1(n.titre)}</b>${n.texte ? `<small>${md1(n.texte)}</small>` : ""}</div>`).join("")}</div>${b.note ? `<p class="sf-legende">${md1(b.note)}</p>` : ""}`,
  // Dates à mémoriser par association d'images (donnees/dates-images.js) : l'image, la date en gros, ce qu'on y voit.
  "images-dates": (b) => `<p class="sf-id-intro">Regarde l'image, puis la date : l'image rappellera la date.</p>
      <div class="sf-id-grille">${b.ids.map((id) => DATES_IMAGES.find((d) => d.id === id)).map((d) => `<figure class="sf-id">
        <div class="sf-id-img"><img src="${esc(d.img)}" alt="${esc(d.titre)}" loading="lazy"><span class="sf-id-date">${esc(d.date)}</span></div>
        <figcaption><b>${esc(d.titre)}</b><span class="sf-id-indice">👁️ ${esc(d.indice)}</span><small>${esc(d.fait)}</small>
        ${creditImage(d)}</figcaption></figure>`).join("")}</div>
      ${boutonJeuImages("dates", b.ids)}`,
  // Personnages célèbres (donnees/personnages.js) : portrait ou œuvre la plus connue, le nom en gros, ce qu'on y voit.
  personnages: (b) => `<p class="sf-id-intro">Regarde le visage ou l'œuvre, puis le nom : l'image rappellera la personne.</p>
      <div class="sf-id-grille">${b.ids.map((id) => PERSONNAGES.find((d) => d.id === id)).map((d) => `<figure class="sf-id">
        <div class="sf-id-img"><img src="${esc(d.img)}" alt="${esc(d.oeuvreMontree || d.nom)}" loading="lazy"><span class="sf-id-date">${esc(d.nom)}</span></div>
        <figcaption>${d.oeuvreMontree ? `<span class="sf-id-oeuvre">🖼️ Œuvre : <i>${esc(d.oeuvreMontree)}</i></span>` : ""}<b>${esc(d.role)} <span class="sf-id-vie">(${esc(d.vie)})</span></b>
        <span class="sf-id-indice">👁️ ${esc(d.indice)}</span><small>${esc(d.fait)}</small>
        ${d.oeuvres.length ? `<small class="sf-id-oeuvres">📚 ${d.oeuvres.map(esc).join(" · ")}</small>` : ""}
        ${creditImage(d)}</figcaption></figure>`).join("")}</div>
      ${boutonJeuImages("personnages", b.ids)}`,
  // Calendrier : une case par unité (ex. 52 semaines), les cases « marquées » colorées (ex. 5 semaines de congés).
  calendrier: (b) => `<div class="sf-calendrier" role="img" aria-label="${esc(`${b.marque} sur ${b.total} ${b.unite}`)}">${Array.from({ length: b.total }, (_, i) =>
      `<i class="${i >= b.total - b.marque ? "on" : ""}"></i>`).join("")}</div>
      <p class="sf-legende"><span><i style="background:var(--cal-on)"></i>${md1(b.legendeOn)}</span><span><i style="background:var(--cal-off)"></i>${md1(b.legendeOff)}</span></p>`,
  // Image-souvenir créée par IA (donnees/images-ia.js, outils/generer_images_ia.py) : toujours signalée comme telle.
  "image-ia": (b) => { const d = IMAGES_IA.find((x) => x.id === b.id);
    return d ? `<figure class="sf-photo sf-ia"><img src="${esc(d.img)}" alt="${esc(d.legende.replace(/\*/g, ""))}" loading="lazy">
      <figcaption><span>${md1(d.legende)}</span><span class="sf-id-credit">🎨 Image créée par IA (OpenAI, ${esc(d.modele)}), relue pour ce site : elle illustre l'idée, le texte fait foi.</span></figcaption></figure>` : ""; },
  // Photo d'un lieu ou d'un objet réel, avec son crédit (Wikimedia Commons).
  photo: (b) => `<figure class="sf-photo"><img src="${esc(b.img)}" alt="${esc(b.legende.replace(/\*/g, ""))}" loading="lazy"><figcaption><span>${md1(b.legende)}</span>${creditImage(b)}</figcaption></figure>`,
  retenir: (b) => `<ul class="sf-retenir">${b.items.map((i) => `<li>${md1(i)}</li>`).join("")}</ul>`,
};


function creditImage(d) {
  const c = d.credit;
  return `<span class="sf-id-credit">Image : ${esc(c.auteur)} · ${c.licenceUrl ? `<a href="${esc(c.licenceUrl)}" target="_blank" rel="noopener">${esc(c.licence)}</a>` : esc(c.licence)} · <a href="${esc(c.source)}" target="_blank" rel="noopener">Wikimedia Commons</a></span>`;
}

// Jeux « image → réponse » : on montre l'image seule, 4 réponses au choix (les autres prises dans toute la liste).
const JEUX_IMAGES = {
  dates: { liste: () => DATES_IMAGES, reponse: (d) => d.date, question: "Quelle date pour cette image ?", bouton: "🎯 Jeu : quelle date pour cette image ?",
    rappel: (d) => d.titre },
  personnages: { liste: () => PERSONNAGES, reponse: (d) => d.nom, question: "Qui est-ce ? (ou : de qui est cette œuvre ?)", bouton: "🎯 Jeu : qui est-ce ?",
    rappel: (d) => (d.oeuvreMontree ? `œuvre : ${d.oeuvreMontree}` : d.role) },
};
const boutonJeuImages = (jeu, ids) => `<div class="sf-id-jeu" data-jeu="${jeu}" data-ids="${esc(ids.join(","))}"><button class="btn-ecouter">${JEUX_IMAGES[jeu].bouton}</button></div>`;

function jeuImages(zone, jeu, ids) {
  const J = JEUX_IMAGES[jeu], toutes = J.liste();
  const tour = melanger(ids.map((id) => toutes.find((d) => d.id === id)));
  let k = 0, bons = 0;
  const question = () => {
    if (k === tour.length) {
      zone.innerHTML = `<p class="sf-id-score">Score : <b>${bons} / ${tour.length}</b></p><button class="btn-ecouter">🔁 Rejouer</button>`;
      zone.querySelector("button").addEventListener("click", () => jeuImages(zone, jeu, ids));
      return;
    }
    const d = tour[k], bonne = J.reponse(d);
    const autres = melanger([...new Set(toutes.map(J.reponse).filter((r) => r !== bonne))]).slice(0, 3);
    const choix = melanger([bonne, ...autres]);
    zone.innerHTML = `<p class="sf-id-q">${k + 1} / ${tour.length} · ${J.question}</p>
      <div class="sf-id-img sf-id-img-jeu"><img src="${esc(d.img)}" alt="Image à reconnaître"></div>
      <div class="sf-id-choix">${choix.map((c) => `<button class="choix-btn">${esc(c)}</button>`).join("")}</div><div class="sf-id-verdict"></div>`;
    const boutons = [...zone.querySelectorAll(".choix-btn")];
    boutons.forEach((btn) => btn.addEventListener("click", () => {
      const ok = btn.textContent === bonne;
      if (ok) bons++;
      boutons.forEach((x) => { x.disabled = true; if (x.textContent === bonne) x.classList.add("bon"); });
      if (!ok) btn.classList.add("mauvais");
      const v = zone.querySelector(".sf-id-verdict");
      v.innerHTML = `<p>${ok ? "✅ Oui" : "❌ Non"} : <b>${esc(bonne)}</b>, ${esc(J.rappel(d))}.<br><small>👁️ ${esc(d.indice)}</small></p>
        <button class="btn-ecouter">${k + 1 < tour.length ? "Suivante ›" : "Voir le score"}</button>`;
      v.querySelector("button").addEventListener("click", () => { k++; question(); });
    }));
  };
  question();
}
document.addEventListener("click", (ev) => {
  const b = ev.target.closest(".sf-id-jeu > button");
  if (b && b.parentElement.dataset.ids) { const z = b.parentElement; jeuImages(z, z.dataset.jeu, z.dataset.ids.split(",")); delete z.dataset.ids; }
});

// n points répartis en rangées concentriques (demi-cercle), comme les sièges d'un hémicycle.
function svgHemicycle(n) {
  const rangs = Math.max(4, Math.round(Math.sqrt(n) / 2)), r0 = 0.42, rayons = Array.from({ length: rangs }, (_, k) => r0 + ((1 - r0) * k) / (rangs - 1));
  const total = rayons.reduce((a, r) => a + r, 0);
  let reste = n;
  const parRang = rayons.map((r, k) => { const s = k === rangs - 1 ? reste : Math.round((n * r) / total); reste -= s; return s; });
  const pts = [];
  rayons.forEach((r, k) => { for (let j = 0; j < parRang[k]; j++) { const a = Math.PI - (Math.PI * (j + 0.5)) / parRang[k]; pts.push([a, r]); } });
  pts.sort((p, q) => q[0] - p[0]);
  const t = (((1 - r0) / (rangs - 1)) * 0.42) * 100;
  return `<svg viewBox="-104 -104 208 108" role="img" aria-label="${n} sièges">${pts.map(([a, r]) => `<circle cx="${(100 * r * Math.cos(a)).toFixed(1)}" cy="${(-100 * r * Math.sin(a)).toFixed(1)}" r="${t.toFixed(2)}"/>`).join("")}</svg>`;
}

function rendreSchemas(blocs, eid) {
  elementCourant = eid || "";
  return blocs.map((b) => `<section class="schema schema-${b.type}"><h3>${esc(b.titre)}</h3>${RENDUS_SCHEMA[b.type](b)}</section>`).join("");
}

// Fiche résumé en image (infographie Gemini Notebook, donnees/infographies.js) : accueil, haut de partie, élément.
function ficheResume(cle) {
  const d = typeof INFOGRAPHIES !== "undefined" && INFOGRAPHIES[cle];
  if (!d) return "";
  return `<h2 class="titre-bloc">🖼️ ${esc(d.titre)}</h2>
    <figure class="infographie"><a href="${esc(d.img)}" target="_blank" rel="noopener"><img src="${esc(d.img)}" loading="lazy" alt="${esc(d.titre)} (infographie)"></a>
      <figcaption>🔍 Touche l'image pour l'ouvrir en grand et zoomer. Créée avec Gemini Notebook d'après les fiches officielles, relue pour ce site.
      ${d.corrections.length ? `<span class="infographie-corr">✏️ Corrigé dans l'image : ${d.corrections.map(md1).join(" ; ")}.</span>` : ""}</figcaption></figure>`;
}

// Vidéo résumé Gemini Notebook (donnees/videos.js) : chargée seulement quand on appuie sur lecture.
function videoResume(cle) {
  const d = typeof VIDEOS !== "undefined" && VIDEOS[cle];
  if (!d) return "";
  return `<h2 class="titre-bloc">🎬 Vidéo : ${esc(d.titre)}</h2>
    <figure class="video-resume"><video controls preload="none" playsinline poster="videos/${cle}.jpg" src="videos/${cle}.mp4"></video>
      <figcaption>⏱️ ${esc(d.duree)} · Créée avec Gemini Notebook d'après les fiches officielles ; images et narration vérifiées pour ce site.
      ${d.precision ? `<span class="infographie-corr">✏️ ${md1(d.precision)}</span>` : ""}</figcaption></figure>`;
}

// Diaporama Gemini Notebook (donnees/diaporamas.js) : on fait glisser les diapositives du doigt, ou ‹ ›.
function diaporama(cle) {
  const d = typeof DIAPORAMAS !== "undefined" && DIAPORAMAS[cle];
  if (!d) return "";
  const src = (i) => `images/diaporamas/${cle}/${i}.jpg`;
  return `<h2 class="titre-bloc">📽️ Diaporama : ${esc(d.titre)}</h2>
    <div class="dia" data-n="${d.n}">
      <div class="dia-piste">${Array.from({ length: d.n }, (_, i) => `<a class="dia-diapo" href="${src(i + 1)}" target="_blank" rel="noopener">
        <img src="${src(i + 1)}" ${i ? 'loading="lazy"' : ""} alt="Diapositive ${i + 1} sur ${d.n}"></a>`).join("")}</div>
      <div class="dia-barre"><button class="dia-prec" aria-label="Diapositive précédente">‹</button>
        <span class="dia-num">1 / ${d.n}</span><button class="dia-suiv" aria-label="Diapositive suivante">›</button></div>
      <p class="mention">👉 Fais glisser du doigt. Créé avec Gemini Notebook d'après les fiches officielles, relu pour ce site.
      ${d.corrections ? `<span class="infographie-corr">✏️ ${md1(d.corrections)}</span>` : ""}</p></div>`;
}
document.addEventListener("click", (ev) => {
  const b = ev.target.closest(".dia-prec, .dia-suiv");
  if (!b) return;
  const p = $(".dia-piste", b.closest(".dia"));
  p.scrollBy({ left: (b.classList.contains("dia-suiv") ? 1 : -1) * p.clientWidth, behavior: "smooth" });
});
document.addEventListener("scroll", (ev) => {
  const p = ev.target;
  if (!(p instanceof Element) || !p.classList.contains("dia-piste")) return;
  const dia = p.closest(".dia");
  $(".dia-num", dia).textContent = `${Math.round(p.scrollLeft / p.clientWidth) + 1} / ${dia.dataset.n}`;
}, true);

// Carte mentale Gemini Notebook (donnees/cartes-mentales.js) : le centre, puis une carte colorée par branche ;
// chaque branche s'ouvre et se ferme d'un appui. Clé = partie, élément ou « essentiel ».
const COULEURS_CARTE = ["#2f5bd3", "#d6336c", "#2b8a3e", "#e8590c", "#7048e8", "#0b7285", "#a61e4d", "#5c940d"];
function carteMentale(cle) {
  const d = typeof CARTES_MENTALES !== "undefined" && CARTES_MENTALES[cle];
  if (!d) return "";
  // Une vraie carte : le sujet au centre, les branches tout autour (à gauche et à droite sur grand écran,
  // en arbre sous le centre sur téléphone), tout est visible d'un coup d'œil, rien à déplier.
  const sous = (n, prof) => (n.children && n.children.length ? `<ul class="mm-n${prof}">${n.children.map((c) =>
    `<li><span>${esc(c.name)}</span>${sous(c, prof + 1)}</li>`).join("")}</ul>` : "");
  const branches = d.arbre.children || [];
  const moitie = Math.ceil(branches.length / 2);
  const branche = (b, i) => `<div class="mm-branche ${i < moitie ? "mm-g" : "mm-d"}" style="--mc:${COULEURS_CARTE[i % COULEURS_CARTE.length]}">
      <div class="mm-tete"><span class="mm-num">${i + 1}</span>${esc(b.name)}</div>${sous(b, 1)}</div>`;
  return `<h2 class="titre-bloc">🧠 Carte mentale</h2>
    <div class="mm">
      <div class="mm-col mm-col-g">${branches.slice(0, moitie).map((b, i) => branche(b, i)).join("")}</div>
      <div class="mm-centre"><span>🧠</span>${esc(d.arbre.name)}</div>
      <div class="mm-col mm-col-d">${branches.slice(moitie).map((b, i) => branche(b, i + moitie)).join("")}</div>
    </div>
    <p class="mention">Carte créée avec Gemini Notebook d'après les fiches officielles, relue pour ce site.</p>`;
}
