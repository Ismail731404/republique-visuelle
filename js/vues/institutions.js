// Institutions : schéma en étages (qui élit, qui nomme, qui contrôle) + cartes par pouvoir.
// Le détail s'ouvre dans le panneau, là où on a touché.
"use strict";

VUES.institutions = {
  init() {
    const root = $("#inst-grille");
    Object.keys(POUVOIRS).forEach((p) => {
      const col = el("div", `colonne ${p}`);
      col.append(el("h3", "", `${esc(POUVOIRS[p].titre)}<small>${esc(POUVOIRS[p].sous)}</small>`));
      INSTITUTIONS.filter((i) => i.pouvoir === p).forEach((i) => {
        const b = el("button", "carte-inst", `<span class="ico" aria-hidden="true">${i.emoji}</span><span>${esc(i.nom)}</span><span class="chevron" aria-hidden="true">›</span>`);
        b.addEventListener("click", () => ouvrirInstitution(i.id));
        col.append(b);
      });
      root.append(col);
    });
    const d = $("#disparues");
    DISPARUES.forEach((x) => d.append(el("li", "", `<b>${esc(x.nom)}</b> <em>${esc(x.periode)}</em> — ${esc(x.note)}`)));

    $("#orga").innerHTML = schemaInstitutions();
    $$("#orga [data-id]").forEach((b) => b.addEventListener("click", () => ouvrirInstitution(b.dataset.id)));
  },
};

function ouvrirInstitution(id) {
  const i = INSTITUTIONS.find((x) => x.id === id);
  $$(".carte-inst").forEach((b) => b.classList.remove("selection"));
  Panneau.ouvrir(`
    <p class="surtitre">${esc(POUVOIRS[i.pouvoir].titre)}</p>
    <h3>${i.emoji} ${esc(i.nom)}</h3>
    ${i.astuce ? `<p class="astuce">💡 ${esc(i.astuce)}</p>` : ""}
    <dl>
      <dt>Rôle</dt><dd>${esc(i.role)}</dd>
      ${i.compo ? `<dt>Composition</dt><dd>${esc(i.compo)}</dd>` : ""}
      ${i.nomination ? `<dt>Nomination / élection</dt><dd>${esc(i.nomination)}</dd>` : ""}
      ${i.lieu ? `<dt>Où ?</dt><dd>📍 ${esc(i.lieu)}</dd>` : ""}
      ${i.relations && i.relations.length ? `<dt>Relations</dt><dd><ul>${i.relations.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></dd>` : ""}
    </dl>`, { couleur: `var(--${i.pouvoir})` });
}

// Schéma en étages, lisible sur téléphone : chaque case ouvre la fiche de l'institution.
function schemaInstitutions() {
  const n = (id, titre, detail, cls) => `<button class="noeud ${cls}" data-id="${id}"><b>${titre}</b>${detail ? `<small>${detail}</small>` : ""}</button>`;
  const fleche = (txt) => `<div class="fleche-v"><span>${txt}</span></div>`;
  return `
    <div class="peuple"><b>👥 Le peuple</b><small>les citoyens français de 18 ans et plus</small></div>
    <div class="deux">
      ${fleche("élit · 5 ans")}
      ${fleche("élit · 5 ans (députés) · élit les élus locaux, grands électeurs du Sénat")}
    </div>
    <div class="deux">
      <div class="colonne-pouvoir executif"><p class="pouvoir-nom">Exécutif · applique la loi</p>
        ${n("president", "Président de la République", "Élysée · chef de l'État et des armées", "executif")}
        ${fleche("nomme")}
        ${n("pm", "Premier ministre", "Matignon · dirige le Gouvernement", "executif")}
        ${fleche("propose les ministres")}
        ${n("gouvernement", "Gouvernement", "Premier ministre + ministres", "executif")}
      </div>
      <div class="colonne-pouvoir legislatif"><p class="pouvoir-nom">Législatif · vote la loi</p>
        ${n("an", "Assemblée nationale", "577 députés · 5 ans · le dernier mot", "legislatif")}
        ${fleche("navette ⇅")}
        ${n("senat", "Sénat", "348 sénateurs · 6 ans", "legislatif")}
        <p class="parlement-note">Les deux forment le <button class="lien-noeud" data-id="parlement">Parlement</button></p>
      </div>
    </div>
    <div class="croises">
      <p>⟷ Le Président peut <b>dissoudre</b> l'Assemblée nationale.</p>
      <p>⟷ Le Gouvernement est <b>responsable devant l'Assemblée</b> : elle peut le renverser (motion de censure).</p>
    </div>
    ${n("cc", "Conseil constitutionnel", "9 membres, 9 ans · 3 nommés par le Président, 3 par le président de l'Assemblée, 3 par le président du Sénat · vérifie que les lois respectent la Constitution", "controle large")}
    <p class="pouvoir-nom judiciaire-nom">Judiciaire · juge, indépendant</p>
    <div class="deux">
      ${n("cassation", "Cour de cassation", "sommet de la justice judiciaire", "judiciaire")}
      ${n("ce", "Conseil d'État", "sommet de la justice administrative ; conseille le Gouvernement", "judiciaire")}
    </div>
    <div class="trois">
      ${n("csm", "CSM", "nomination des magistrats", "controle")}
      ${n("comptes", "Cour des comptes", "contrôle l'argent public", "controle")}
      ${n("defenseur", "Défenseur des droits", "discriminations, droits", "controle")}
    </div>
    <p class="pouvoir-nom territoire-nom">Collectivités · élues pour 6 ans</p>
    <div class="trois">
      ${n("regions", "18 régions", "lycées, transports", "territoire")}
      ${n("departements", "101 départements", "collèges, action sociale", "territoire")}
      ${n("communes", "≈ 35 000 communes", "écoles, état civil", "territoire")}
    </div>`;
}
