// Dates civiques : frise verticale simple.
"use strict";

VUES.dates = {
  init() {
    const root = $("#dates-liste");
    DATES.forEach((d) => root.append(el("li", "", `<span class="an">${d.an}</span><div><b>${esc(d.jour)}</b><p>${esc(d.txt)}</p></div>`)));
  },
};
