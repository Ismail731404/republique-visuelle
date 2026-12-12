// Panneau de détail : feuille qui monte du bas sur téléphone, colonne à droite sur grand écran.
// Usage : Panneau.ouvrir(html, { couleur: "var(--executif)", surFermeture: fn })
"use strict";

const Panneau = (() => {
  const racine = $("#panneau");
  const boite = $(".panneau-boite", racine);
  const contenu = $(".panneau-contenu", racine);
  let surFermeture = null;
  let dernierFocus = null;

  function ouvrir(html, opts = {}) {
    dernierFocus = document.activeElement;
    contenu.innerHTML = html;
    const titre = $("h3, h2", contenu);
    if (titre) titre.id = "panneau-titre";
    boite.style.setProperty("--c", opts.couleur || "var(--bleu)");
    surFermeture = opts.surFermeture || null;
    racine.hidden = false;
    boite.style.transform = "";
    contenu.scrollTop = 0;
    document.body.classList.add("panneau-ouvert");
    requestAnimationFrame(() => racine.classList.add("visible"));
    $(".panneau-fermer", racine).focus({ preventScroll: true });
  }

  function fermer() {
    if (racine.hidden) return;
    racine.classList.remove("visible");
    document.body.classList.remove("panneau-ouvert");
    setTimeout(() => { racine.hidden = true; }, 220);
    if (surFermeture) surFermeture();
    if (dernierFocus && dernierFocus.focus) dernierFocus.focus({ preventScroll: true });
  }

  $$("[data-fermer]", racine).forEach((b) => b.addEventListener("click", fermer));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fermer(); });

  // Glisser vers le bas sur la poignée ou le haut du panneau pour fermer (téléphone).
  let y0 = null;
  boite.addEventListener("touchstart", (e) => {
    if (ecranLarge() || contenu.scrollTop > 0) return;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  boite.addEventListener("touchmove", (e) => {
    if (y0 === null) return;
    const dy = Math.max(0, e.touches[0].clientY - y0);
    boite.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  boite.addEventListener("touchend", (e) => {
    if (y0 === null) return;
    const dy = e.changedTouches[0].clientY - y0;
    y0 = null;
    boite.style.transform = "";
    if (dy > 90) fermer();
  });

  return { ouvrir, fermer, estOuvert: () => !racine.hidden };
})();
