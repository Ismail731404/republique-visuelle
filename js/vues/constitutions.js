// Constitutions : une carte par texte, couleur selon le statut.
"use strict";

VUES.constitutions = {
  init() {
    const root = $("#const-liste");
    CONSTITUTIONS.forEach((c) => root.append(el("article", `const ${c.statut}`, `
      <div class="const-an">${c.annee}</div>
      <div class="const-corps">
        <h3>${esc(c.nom)}</h3>
        <span class="badge ${c.statut}">${esc(STATUT_LABELS[c.statut])}</span>
        <p class="meta">${esc(c.regime)} · ${esc(c.date)}</p>
        <p>${esc(c.note)}</p>
      </div>`)));
  },
};
