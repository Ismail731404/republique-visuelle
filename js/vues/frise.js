// Frise : liste des régimes (toujours) + frise horizontale vis-timeline (grand écran seulement,
// chargée à la demande : illisible sur téléphone).
"use strict";

// Dates exactes (début, fin) alignées sur l'ordre de REGIMES. fin null = aujourd'hui.
const REGIMES_ISO = [
  ["1700-01-01", "1789-07-14"], ["1789-07-14", "1792-09-21"], ["1792-09-21", "1795-10-26"], ["1795-10-26", "1799-11-09"],
  ["1799-11-09", "1804-05-18"], ["1804-05-18", "1814-04-06"], ["1814-04-06", "1815-03-20"], ["1815-03-20", "1815-07-08"],
  ["1815-07-08", "1830-07-29"], ["1830-07-29", "1848-02-24"], ["1848-02-24", "1852-12-02"], ["1852-12-02", "1870-09-04"],
  ["1870-09-04", "1940-07-10"], ["1940-07-10", "1944-06-03"], ["1944-06-03", "1946-10-27"], ["1946-10-27", "1958-10-04"], ["1958-10-04", null],
];
const CONST_ISO = {
  1791: "1791-09-03", 1793: "1793-06-24", 1795: "1795-08-22", 1799: "1799-12-13", 1802: "1802-08-04", 1804: "1804-05-18", 1814: "1814-06-04",
  1815: "1815-04-22", 1830: "1830-08-14", 1848: "1848-11-04", 1852: "1852-01-14", 1875: "1875-02-25", 1946: "1946-10-13", 1958: "1958-10-04",
};

const htmlRegime = (r) => `<h3>${esc(r.nom)}</h3><p class="meta">${r.debut < 1789 ? "avant 1789" : r.debut} → ${r.fin ?? "aujourd'hui"} · ${esc(TYPE_LABELS[r.type])} · ${esc(r.etat)}</p><p>${esc(r.resume)}</p><p class="texte-const">📜 ${esc(r.textes)}</p>`;
const htmlConstitution = (c) => `<h3>${esc(c.nom)}</h3><span class="badge ${c.statut}">${esc(STATUT_LABELS[c.statut])}</span><p class="meta">${esc(c.regime)} · ${esc(c.date)}</p><p>${esc(c.note)}</p>`;
const couleurRegime = (t) => `var(--${t})`;

let frise = null;

VUES.frise = {
  init() {
    const root = $("#frise-liste");
    const total = ANNEE_COURANTE - 1789;
    REGIMES.forEach((r) => {
      const fin = r.fin ?? ANNEE_COURANTE;
      const duree = fin - r.debut;
      const pct = Math.max(2, Math.min(100, (duree / total) * 100 * (r.debut < 1789 ? 0.15 : 1)));
      root.append(el("article", `regime ${r.type}`, `
        <div class="regime-dates"><span>${r.debut < 1789 ? "avant 1789" : r.debut}</span><span class="fleche" aria-hidden="true">↓</span><span>${r.fin ? r.fin : "auj."}</span></div>
        <div class="regime-corps">
          <h3>${esc(r.nom)} <small class="etat ${r.etat === "En vigueur" ? "vivant" : ""}">${esc(r.etat)}</small></h3>
          <div class="barre"><i style="width:${pct}%"></i><b>${r.debut < 1789 ? "≈ 200 ans" : duree === 0 ? "quelques mois" : duree + " ans"}</b></div>
          <p>${esc(r.resume)}</p>
          <p class="texte-const">📜 ${esc(r.textes)}</p>
        </div>`));
    });
  },
  afficher() {
    if (frise) { frise.redraw(); return; }
    if (!ecranLarge()) return;
    Promise.all([charger("vendor/vis-timeline.min.css"), charger("vendor/vis-timeline.min.js")])
      .then(creerFrise)
      .catch((e) => { $("#timeline").innerHTML = `<p class="chargement">${esc(e.message)}</p>`; });
  },
};

function creerFrise() {
  const items = [];
  REGIMES.forEach((r, i) => {
    const [s, e] = REGIMES_ISO[i];
    const court = r.nom.replace(/ \(.*\)/, "").replace("Gouvernement provisoire de la République française", "GPRF");
    items.push({ id: "r" + i, group: "regimes", start: s, end: e || new Date(), className: r.type, content: esc(court), title: esc(r.nom) });
  });
  CONSTITUTIONS.forEach((c, i) => {
    items.push({ id: "c" + i, group: "const", start: CONST_ISO[c.annee], type: "box", className: c.statut, content: String(c.annee), title: esc(c.nom + " — " + STATUT_LABELS[c.statut]) });
  });
  DATES.forEach((d, i) => {
    items.push({ id: "d" + i, group: "reperes", start: d.an + "-07-01", type: "box", className: "repere", content: String(d.an), title: esc(d.jour + " " + d.an) });
  });
  const groups = [{ id: "regimes", content: "Régimes" }, { id: "const", content: "Constitutions" }, { id: "reperes", content: "Repères" }];
  $("#timeline").innerHTML = "";
  frise = new vis.Timeline($("#timeline"), new vis.DataSet(items), new vis.DataSet(groups), {
    start: "1780-01-01", end: "2030-01-01", min: "1700-01-01", max: "2035-01-01",
    zoomKey: "ctrlKey", zoomMin: 1000 * 60 * 60 * 24 * 365 * 5, stack: true, groupHeightMode: "auto", margin: { item: 6 }, locale: "fr",
  });
  frise.on("select", (p) => {
    const id = p.items[0];
    if (!id) return;
    const n = +id.slice(1);
    const fermer = { surFermeture: () => frise.setSelection([]) };
    if (id[0] === "r") Panneau.ouvrir(htmlRegime(REGIMES[n]), { ...fermer, couleur: couleurRegime(REGIMES[n].type) });
    else if (id[0] === "c") Panneau.ouvrir(htmlConstitution(CONSTITUTIONS[n]), fermer);
    else Panneau.ouvrir(`<h3>${DATES[n].an} — ${esc(DATES[n].jour)}</h3><p>${esc(DATES[n].txt)}</p>`, { ...fermer, couleur: "var(--rouge)" });
  });
  $$("#vue-frise .puces button[data-w]").forEach((b) => b.addEventListener("click", () => {
    const [s, e] = b.dataset.w.split(",");
    frise.setWindow(s + "-01-01", e + "-01-01");
    $$("#vue-frise .puces button").forEach((x) => x.classList.toggle("actif", x === b));
  }));
}
