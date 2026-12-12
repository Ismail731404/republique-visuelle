// Lecteur audio global : une barre au-dessus de la navigation qui continue de jouer quand on
// change de page, indique toujours ce qu'on écoute (et d'où ça vient), enchaîne une liste de
// pistes dans l'ordre, reprend là où on s'était arrêté, et s'affiche sur l'écran verrouillé.
// Piste : { src, titre, contexte, href, duree }.
"use strict";

const Lecteur = (() => {
  const barre = $("#lecteur-global");
  const audio = $("audio", barre);
  let liste = [], idx = 0;
  const CLE = "rv-positions-audio";
  let positions = {};
  try { positions = JSON.parse(localStorage.getItem(CLE) || "{}") || {}; } catch { positions = {}; }
  const sauverPosition = () => {
    const p = liste[idx];
    if (!p) return;
    positions[p.src] = audio.ended ? 0 : Math.floor(audio.currentTime);
    try { localStorage.setItem(CLE, JSON.stringify(positions)); } catch { /* navigation privée */ }
  };
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  function afficher() {
    const p = liste[idx];
    barre.hidden = !p;
    document.body.classList.toggle("lecteur-actif", !!p);
    if (!p) return;
    $(".lg-titre", barre).innerHTML = `<a href="${esc(p.href)}">${esc(p.titre)}</a><small>${esc(p.contexte || "")}${liste.length > 1 ? ` · ${idx + 1}/${liste.length}` : ""}</small>`;
    $(".lg-jouer", barre).textContent = audio.paused ? "▶" : "⏸";
    $(".lg-jouer", barre).setAttribute("aria-label", audio.paused ? "Lecture" : "Pause");
    $(".lg-suiv", barre).hidden = idx >= liste.length - 1;
    document.dispatchEvent(new CustomEvent("lecteur", { detail: { src: p.src, enCours: !audio.paused } }));
  }

  function charger(i, lancer = true) {
    sauverPosition();
    idx = i;
    const p = liste[idx];
    audio.src = p.src;
    audio.currentTime = 0;
    audio.addEventListener("loadedmetadata", function reprise() {
      audio.removeEventListener("loadedmetadata", reprise);
      const pos = positions[p.src] || 0;
      if (pos > 5 && pos < audio.duration - 10) audio.currentTime = pos;
    });
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: p.titre, artist: p.contexte || "Examen civique", album: "La République en images",
        artwork: [{ src: "icones/icone-512.png", sizes: "512x512", type: "image/png" }] });
    }
    if (lancer) audio.play().catch(() => {});
    afficher();
  }

  audio.addEventListener("play", afficher);
  audio.addEventListener("pause", () => { sauverPosition(); afficher(); });
  audio.addEventListener("timeupdate", () => {
    const d = audio.duration || liste[idx]?.duree || 0;
    $(".lg-temps", barre).textContent = `${fmt(audio.currentTime)} / ${d ? fmt(d) : "…"}`;
    $(".lg-progres i", barre).style.width = d ? `${(audio.currentTime / d) * 100}%` : "0";
    if (Math.floor(audio.currentTime) % 15 === 0) sauverPosition();
  });
  audio.addEventListener("ended", () => { sauverPosition(); if (idx < liste.length - 1) charger(idx + 1); else afficher(); });

  $(".lg-jouer", barre).addEventListener("click", () => (audio.paused ? audio.play() : audio.pause()));
  $(".lg-suiv", barre).addEventListener("click", () => charger(idx + 1));
  $(".lg-reculer", barre).addEventListener("click", () => { audio.currentTime = Math.max(0, audio.currentTime - 15); });
  $(".lg-fermer", barre).addEventListener("click", () => { audio.pause(); sauverPosition(); liste = []; afficher(); });
  $(".lg-progres", barre).addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (audio.duration) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  });
  if ("mediaSession" in navigator) {
    navigator.mediaSession.setActionHandler("nexttrack", () => { if (idx < liste.length - 1) charger(idx + 1); });
    navigator.mediaSession.setActionHandler("seekbackward", () => { audio.currentTime = Math.max(0, audio.currentTime - 15); });
  }

  return {
    // Joue `piste`, en gardant `suite` (liste ordonnée qui la contient) pour l'enchaînement.
    jouer(piste, suite) {
      const l = suite && suite.length ? suite : [piste];
      const i = Math.max(0, l.findIndex((x) => x.src === piste.src));
      if (liste[idx] && liste[idx].src === piste.src) { audio.paused ? audio.play() : audio.pause(); return; }
      liste = l;
      charger(i);
    },
    enCours: () => (liste[idx] && !audio.paused ? liste[idx].src : null),
    position: (src) => positions[src] || 0,
  };
})();

// Bouton « Écouter » d'une piste, qui se met à jour selon ce que joue le lecteur.
function boutonEcouter(piste, suite, libelle = "Écouter") {
  const b = el("button", "btn-ecouter", "");
  const maj = () => {
    if (!b.isConnected && b.dataset.monte) { document.removeEventListener("lecteur", maj); return; }
    if (b.isConnected) b.dataset.monte = "1";
    const actif = Lecteur.enCours() === piste.src;
    const pos = Lecteur.position(piste.src);
    b.classList.toggle("actif", actif);
    b.innerHTML = actif ? `⏸ En cours` : `▶ ${esc(libelle)}${pos > 5 ? " (reprendre)" : ""}`;
  };
  b.addEventListener("click", () => { Lecteur.jouer(piste, suite); });
  document.addEventListener("lecteur", maj);
  maj();
  return b;
}
