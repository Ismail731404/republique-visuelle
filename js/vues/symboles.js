// Symboles et valeurs de la République.
"use strict";

VUES.symboles = {
  init() {
    const root = $("#symboles-grille");
    SYMBOLES.forEach((s) => root.append(el("article", "symbole", `<div class="emoji" aria-hidden="true">${s.emoji}</div><div><h3>${esc(s.nom)}</h3><p>${esc(s.txt)}</p></div>`)));
  },
};
