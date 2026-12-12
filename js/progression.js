// Progression de révision, gardée dans le navigateur, avec RÉPÉTITION ESPACÉE (méthode Leitner) :
// une question sue revient après 1, 3, 7, 14 puis 30 jours ; une erreur la fait revenir tout de suite.
// Valeur stockée : { e: "su" | "revoir", b: boîte 1-5, d: date de prochaine révision (ms) }.
// (Ancien format accepté : simple chaîne "su" ou "revoir".)
"use strict";

const Progression = (() => {
  const CLE = "rv-progres-v1";
  const JOURS = [0, 1, 3, 7, 14, 30]; // délai par boîte
  const JOUR = 86400000;
  let etats = {};
  try { etats = JSON.parse(localStorage.getItem(CLE) || "{}") || {}; } catch { etats = {}; }
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etats)); } catch { /* navigation privée */ } };
  const lire = (id) => { const v = etats[id]; return !v ? null : typeof v === "string" ? { e: v, b: v === "su" ? 1 : 0, d: 0 } : v; };
  const aReviser = (v) => v && (v.e === "revoir" || (v.e === "su" && v.d <= Date.now()));
  return {
    get: (id) => (lire(id) ? lire(id).e : null),
    // Vrai si la question est à travailler maintenant : jamais vue, ratée, ou sue mais arrivée à échéance.
    aFaire: (id) => !lire(id) || aReviser(lire(id)),
    echeance: (id) => (lire(id) && lire(id).e === "su" ? lire(id).d : null),
    set(id, etat) {
      if (!etat) delete etats[id];
      else if (etat === "su") {
        const ancien = lire(id), b = Math.min(5, (ancien && ancien.e === "su" ? ancien.b : 0) + 1);
        etats[id] = { e: "su", b, d: Date.now() + JOURS[b] * JOUR };
      } else etats[id] = { e: "revoir", b: 0, d: 0 };
      sauver();
    },
    stats(ids) {
      const s = { su: 0, revoir: 0, total: ids.length, aReviser: 0 };
      ids.forEach((id) => {
        const v = lire(id);
        if (v && v.e === "su") { s.su++; if (aReviser(v)) s.aReviser++; } else if (v && v.e === "revoir") s.revoir++;
      });
      s.pasVues = s.total - s.su - s.revoir;
      s.pct = s.total ? Math.round((s.su / s.total) * 100) : 0;
      return s;
    },
    // Export / import (pour passer du téléphone à l'ordinateur).
    exporter: () => btoa(unescape(encodeURIComponent(JSON.stringify(etats)))),
    importer(code) {
      const donnees = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      if (!donnees || typeof donnees !== "object") throw new Error("code invalide");
      Object.entries(donnees).forEach(([id, v]) => {   // fusion : on garde la révision la plus avancée
        const a = lire(id), n = typeof v === "string" ? { e: v, b: v === "su" ? 1 : 0, d: 0 } : v;
        if (!a || (n.e === "su" && (a.e !== "su" || n.b > a.b))) etats[id] = n;
      });
      sauver();
      return Object.keys(donnees).length;
    },
    effacer() { etats = {}; sauver(); },
  };
})();

// Raccourcis sur la structure de l'examen.
const idsPartie = (p) => p.elements.flatMap((e) => e.questions);
const TOUTES_QUESTIONS = PARTIES.flatMap(idsPartie);
const partieDe = (id) => PARTIES.find((p) => p.id === id);
const resumePartie = (pid) => (typeof RESUMES !== "undefined" ? RESUMES : []).find((r) => r.partie === pid);
const barreProgres = (s) => `<div class="progres" title="${s.su} sur ${s.total} sues"><i class="su" style="width:${(s.su / s.total) * 100}%"></i><i class="revoir" style="width:${(s.revoir / s.total) * 100}%"></i></div>`;

// Répartition officielle à l'examen (arrêté du 10 octobre 2025, art. 3).
const pctExamen = (n) => `${String(Math.round((n / FORMAT_EXAMEN.questions) * 1000) / 10).replace(".", ",")} %`;
const notionDe = (p, eid) => p.examen.notions.find((n) => n.elements.includes(eid)) || null;

// Chance estimée qu'une question officielle tombe : questions prévues pour sa notion (arrêté, art. 3)
// ÷ questions officielles de cette notion. Estimation : la liste officielle ne classe les questions
// que par partie ; le rattachement aux notions est celui de donnees/examen.js.
const _proba = {};
PARTIES.forEach((p) => p.elements.forEach((e) => {
  const no = notionDe(p, e.id);
  const total = no ? no.elements.reduce((a, id) => a + p.elements.find((x) => x.id === id).questions.length, 0) : 0;
  e.questions.forEach((id) => { _proba[id] = no && total ? no.n / total : 0; });
}));
const probaQuestion = (id) => _proba[id] || 0;
const texteChance = (pr) => (pr ? `≈ 1 chance sur ${Math.round(1 / pr)}` : "rarement en connaissance");
