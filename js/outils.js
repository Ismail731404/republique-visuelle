// Outils partagés par toutes les vues. Scripts classiques (pas de modules ES)
// pour que le site marche aussi en ouvrant index.html directement (file://).
"use strict";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
};
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Mini-Markdown : **gras**, *italique*, retours à la ligne (le texte est échappé d'abord).
const md = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
  .replace(/\*(.+?)\*/g, "<i>$1</i>")
  .replace(/\n/g, "<br>");
const minutes = (sec) => (sec ? `${Math.floor(sec / 60)} min ${String(sec % 60).padStart(2, "0")}` : "");
const ANNEE_COURANTE = new Date().getFullYear();
const ecranLarge = () => window.matchMedia("(min-width: 900px)").matches;

// Charge un script ou une feuille de style une seule fois, à la demande.
const _charges = {};
function charger(src) {
  if (!_charges[src]) {
    _charges[src] = new Promise((ok, ko) => {
      const css = src.endsWith(".css");
      const n = css ? Object.assign(document.createElement("link"), { rel: "stylesheet", href: src })
        : Object.assign(document.createElement("script"), { src });
      n.onload = ok;
      n.onerror = () => ko(new Error("Chargement impossible : " + src));
      document.head.append(n);
    });
  }
  return _charges[src];
}

// Registre des vues : chaque fichier js/vues/*.js ajoute VUES.<id> = { init(), afficher() }.
// init() est appelé une seule fois, à la première ouverture de la vue.
const VUES = {};
// Pages (js/pages/*.js) : PAGES.<nom> = (conteneur, ...paramètres) => { remplit le conteneur }.
const PAGES = {};
