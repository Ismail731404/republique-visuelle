// Recherche dans tout le site : questions officielles, schémas, mises en situation, éléments.
"use strict";

const sansAccents = (t) => String(t).toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[̀-ͯ]/g, "");
let _index = null;
function indexRecherche() {
  if (_index) return _index;
  const plat = (b) => [b.centre, ...(b.branches || []).flatMap((x) => [x.titre, ...x.items]), ...(b.items || []).flatMap((x) => typeof x === "string" ? [x] : [x.gros, x.label, x.texte, ...(x.lignes || [])]),
    ...(b.etapes || []).flatMap((x) => [x.titre, x.texte]), ...(b.colonnes || []).flatMap((x) => [x.titre, ...x.items])].filter(Boolean).join(" · ").replace(/\*\*/g, "");
  _index = [];
  PARTIES.forEach((p) => p.elements.forEach((e) => {
    const href = `#${p.id}/${e.id}`, ou = `${e.emoji} ${e.titre}`;
    _index.push({ type: "Élément", titre: e.titre, texte: p.titre, href, ou });
    e.questions.forEach((id) => _index.push({ type: "Question officielle", titre: QUESTIONS[id].q, texte: QUESTIONS[id].r.join(" · "), href, ou }));
    (SCHEMAS[e.id] || []).forEach((b) => _index.push({ type: "Schéma", titre: b.titre, texte: plat(b), href, ou }));
  }));
  SITUATIONS.forEach((s) => {
    const p = partieDe(s.partie), e = p.elements.find((x) => x.id === s.element);
    _index.push({ type: "Mise en situation", titre: s.question, texte: `${s.situation} → ${s.choix[0]}`, href: `#${p.id}/${e.id}`, ou: `${e.emoji} ${e.titre}` });
  });
  _index.forEach((x) => { x.cle = sansAccents(`${x.titre} ${x.texte}`); });
  return _index;
}

// Extrait autour du premier mot trouvé, mots surlignés.
function extrait(texte, mots) {
  const t = String(texte), n = sansAccents(t);
  const trouves = mots.map((m) => n.indexOf(m)).filter((i) => i >= 0);
  const pos = trouves.length ? Math.max(0, Math.min(...trouves) - 60) : 0;
  let bout = (pos > 0 ? "…" : "") + t.slice(pos, pos + 220) + (t.length > pos + 220 ? "…" : "");
  let html = esc(bout);
  mots.forEach((m) => {
    const nb = sansAccents(html); let res = "", i = 0, j;
    while ((j = nb.indexOf(m, i)) >= 0) { res += html.slice(i, j) + "<mark>" + html.slice(j, j + m.length) + "</mark>"; i = j + m.length; }
    html = res + html.slice(i);
  });
  return html;
}

PAGES.recherche = (page) => {
  page.innerHTML = `<h1 class="titre-page">🔍 Rechercher</h1>
    <input type="search" class="champ-recherche" placeholder="Ex. : Schœlcher, préfet, 1905, carte Vitale…" aria-label="Rechercher" autocomplete="off">
    <p class="meta" id="rech-nb"></p><ol class="resultats" id="rech-res"></ol>`;
  const champ = $(".champ-recherche", page), liste = $("#rech-res", page);
  const chercher = () => {
    const mots = sansAccents(champ.value).split(/\s+/).filter((m) => m.length > 1);
    if (!mots.length) { liste.innerHTML = ""; $("#rech-nb", page).textContent = `${indexRecherche().length} contenus : questions officielles, schémas, mises en situation.`; return; }
    const res = indexRecherche().filter((x) => mots.every((m) => x.cle.includes(m)));
    $("#rech-nb", page).textContent = `${res.length} résultat${res.length > 1 ? "s" : ""}${res.length > 60 ? " (60 premiers)" : ""}`;
    liste.innerHTML = res.slice(0, 60).map((x) => `<li><a href="${x.href}"><small>${esc(x.type)} · ${esc(x.ou)}</small>
      <b>${extrait(x.titre, mots)}</b><span>${extrait(x.texte, mots)}</span></a></li>`).join("");
  };
  champ.addEventListener("input", chercher);
  chercher();
  setTimeout(() => champ.focus(), 50);
};
