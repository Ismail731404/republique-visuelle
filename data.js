// Toutes les données du site. Modifier ici = modifier le site.
// type : monarchie | empire | republique | exception

const REGIMES = [
  { nom: "Ancien Régime (monarchie absolue)", debut: 1589, fin: 1789, type: "monarchie", ouvert: false,
    resume: "Le roi concentre le pouvoir (Louis XIV : 1643-1715). Société en trois ordres : clergé, noblesse, tiers état.",
    textes: "Pas de Constitution écrite (lois fondamentales du royaume)", etat: "Disparu" },
  { nom: "Monarchie constitutionnelle (Révolution)", debut: 1789, fin: 1792, type: "monarchie",
    resume: "17 juin 1789 : Assemblée nationale. 14 juillet : prise de la Bastille. 4 août : abolition des privilèges. 26 août : Déclaration des droits de l'homme et du citoyen. Le roi Louis XVI reste en place jusqu'au 10 août 1792.",
    textes: "Constitution de 1791", etat: "Disparu" },
  { nom: "Convention — Ire République", debut: 1792, fin: 1795, type: "republique",
    resume: "21-22 septembre 1792 : royauté abolie, République proclamée (an I). 21 janvier 1793 : exécution de Louis XVI. Période de la Terreur (1793-1794).",
    textes: "Constitution de 1793 (jamais appliquée)", etat: "Disparu" },
  { nom: "Directoire — Ire République", debut: 1795, fin: 1799, type: "republique",
    resume: "Pouvoir exécutif collégial de 5 directeurs ; Parlement en deux chambres : Conseil des Cinq-Cents et Conseil des Anciens.",
    textes: "Constitution de l'an III (1795)", etat: "Disparu" },
  { nom: "Consulat", debut: 1799, fin: 1804, type: "republique",
    resume: "Coup d'État du 18 brumaire (9 nov. 1799). Bonaparte Premier consul ; consul à vie en 1802. Création du Conseil d'État (1799) et du Code civil (1804).",
    textes: "Constitutions de l'an VIII (1799) et de l'an X (1802)", etat: "Disparu" },
  { nom: "Premier Empire", debut: 1804, fin: 1814, type: "empire",
    resume: "Napoléon Ier empereur des Français (sacre le 2 décembre 1804). Fin avec l'abdication en avril 1814.",
    textes: "Constitution de l'an XII (1804)", etat: "Disparu" },
  { nom: "Première Restauration", debut: 1814, fin: 1815, type: "monarchie",
    resume: "Retour des Bourbons : Louis XVIII. Il « octroie » une Charte (le roi la donne, le peuple ne vote pas).",
    textes: "Charte constitutionnelle de 1814", etat: "Disparu" },
  { nom: "Cent-Jours", debut: 1815, fin: 1815, type: "empire",
    resume: "Retour de Napoléon (mars) jusqu'à Waterloo (18 juin) et la seconde abdication.",
    textes: "Acte additionnel de 1815", etat: "Disparu" },
  { nom: "Seconde Restauration", debut: 1815, fin: 1830, type: "monarchie",
    resume: "Louis XVIII puis Charles X. Fin avec les « Trois Glorieuses » (27-29 juillet 1830).",
    textes: "Charte de 1814 (reprise)", etat: "Disparu" },
  { nom: "Monarchie de Juillet", debut: 1830, fin: 1848, type: "monarchie",
    resume: "Louis-Philippe Ier, « roi des Français » (et non plus « de France »). Charte révisée, drapeau tricolore rétabli.",
    textes: "Charte de 1830", etat: "Disparu" },
  { nom: "IIe République", debut: 1848, fin: 1852, type: "republique",
    resume: "Gouvernement provisoire (février 1848), abolition de l'esclavage (27 avril 1848), suffrage universel masculin. Louis-Napoléon Bonaparte élu président le 10 décembre 1848, coup d'État le 2 décembre 1851.",
    textes: "Constitution de 1848", etat: "Disparu" },
  { nom: "Second Empire", debut: 1852, fin: 1870, type: "empire",
    resume: "Napoléon III. Fin après la défaite de Sedan (2 septembre 1870).",
    textes: "Constitution de 1852", etat: "Disparu" },
  { nom: "IIIe République", debut: 1870, fin: 1940, type: "republique",
    resume: "Proclamée le 4 septembre 1870. Régime le plus long depuis 1789 (70 ans). Lois Ferry, loi de 1905, 14-18. Fin : vote des pleins pouvoirs à Pétain le 10 juillet 1940.",
    textes: "Lois constitutionnelles de 1875", etat: "Disparu" },
  { nom: "Régime de Vichy (« État français »)", debut: 1940, fin: 1944, type: "exception",
    resume: "Maréchal Pétain. Régime autoritaire de collaboration, qui supprime la devise et la République. Il n'a jamais été reconnu comme légitime après la Libération : la République est réputée n'avoir jamais cessé d'exister.",
    textes: "Actes constitutionnels de 1940 (pas de Constitution)", etat: "Disparu" },
  { nom: "Gouvernement provisoire de la République française (GPRF)", debut: 1944, fin: 1946, type: "republique",
    resume: "Général de Gaulle puis d'autres. Droit de vote des femmes (ordonnance du 21 avril 1944, premier vote en 1945). Sécurité sociale (1945).",
    textes: "Aucune (provisoire) — 1er projet de 1946 rejeté par référendum", etat: "Disparu" },
  { nom: "IVe République", debut: 1946, fin: 1958, type: "republique",
    resume: "Régime parlementaire, instable (nombreux gouvernements). Guerre d'Algérie. Fin en mai-juin 1958 avec le retour du général de Gaulle.",
    textes: "Constitution de 1946", etat: "Disparu" },
  { nom: "Ve République", debut: 1958, fin: null, type: "republique",
    resume: "Régime actuel. Exécutif fort : Président de la République. Élection du Président au suffrage universel direct depuis 1962.",
    textes: "Constitution de 1958", etat: "En vigueur" },
];

const TYPE_LABELS = {
  monarchie: "Monarchie",
  empire: "Empire",
  republique: "République",
  exception: "Régime d'exception",
};

// statut : appliquee | jamais | charte | autre
const CONSTITUTIONS = [
  { annee: 1791, date: "3 septembre 1791", nom: "Constitution de 1791", regime: "Monarchie constitutionnelle",
    statut: "appliquee", note: "Adoptée par l'Assemblée constituante, appliquée jusqu'au 10 août 1792 (chute de la royauté)." },
  { annee: 1793, date: "24 juin 1793 (référendum juillet-août)", nom: "Constitution de 1793 (an I)", regime: "Ire République (Convention)",
    statut: "jamais", note: "Approuvée par référendum mais JAMAIS APPLIQUÉE : suspendue dès octobre 1793 jusqu'à la paix. Rédigée sous la Convention." },
  { annee: 1795, date: "22 août 1795 (an III)", nom: "Constitution de l'an III", regime: "Directoire",
    statut: "appliquee", note: "Adoptée et appliquée. Deux chambres + Directoire de 5 membres." },
  { annee: 1799, date: "13 décembre 1799 (an VIII)", nom: "Constitution de l'an VIII", regime: "Consulat",
    statut: "appliquee", note: "Adoptée après le coup d'État de brumaire, appliquée. Pouvoir fort au Premier consul Bonaparte." },
  { annee: 1802, date: "4 août 1802 (an X)", nom: "Constitution de l'an X", regime: "Consulat à vie",
    statut: "appliquee", note: "Bonaparte devient consul à vie (modifie la Constitution de 1799 par sénatus-consulte)." },
  { annee: 1804, date: "18 mai 1804 (an XII)", nom: "Constitution de l'an XII", regime: "Premier Empire",
    statut: "appliquee", note: "Napoléon Ier empereur des Français, hérédité dans sa famille." },
  { annee: 1814, date: "4 juin 1814", nom: "Charte constitutionnelle de 1814", regime: "Restauration",
    statut: "charte", note: "CHARTE octroyée par Louis XVIII : donnée par le roi, pas adoptée par le peuple ni par une assemblée constituante." },
  { annee: 1815, date: "22 avril 1815", nom: "Acte additionnel aux Constitutions de l'Empire", regime: "Cent-Jours",
    statut: "autre", note: "Texte libéral de Napoléon pendant les Cent-Jours. Soumis à plébiscite mais très brièvement en vigueur (fin avec Waterloo)." },
  { annee: 1830, date: "14 août 1830", nom: "Charte de 1830", regime: "Monarchie de Juillet",
    statut: "charte", note: "CHARTE révisée : elle n'est plus octroyée, Louis-Philippe l'accepte. Drapeau tricolore rétabli." },
  { annee: 1848, date: "4 novembre 1848", nom: "Constitution de 1848", regime: "IIe République",
    statut: "appliquee", note: "Adoptée et appliquée. Président élu au suffrage universel direct (masculin). Une seule Assemblée." },
  { annee: 1852, date: "14 janvier 1852", nom: "Constitution de 1852", regime: "Second Empire",
    statut: "appliquee", note: "Rédigée par Louis-Napoléon après son coup d'État. L'Empire est rétabli en décembre 1852." },
  { annee: 1875, date: "24-25 février et 16 juillet 1875", nom: "Lois constitutionnelles de 1875", regime: "IIIe République",
    statut: "appliquee", note: "Pas une « Constitution » unique mais 3 lois. Elles restent en vigueur 65 ans (jusqu'en 1940)." },
  { annee: 1946, date: "13 octobre 1946", nom: "Constitution de 1946", regime: "IVe République",
    statut: "appliquee", note: "Adoptée par référendum. Un premier projet avait été REJETÉ par référendum le 5 mai 1946. Préambule de 1946 toujours en vigueur." },
  { annee: 1958, date: "4 octobre 1958", nom: "Constitution de 1958", regime: "Ve République",
    statut: "appliquee", note: "Approuvée par référendum le 28 septembre 1958. Toujours en vigueur (révisée plusieurs fois : 1962, 2000, 2008…)." },
];

const STATUT_LABELS = {
  appliquee: "Adoptée et appliquée",
  jamais: "Adoptée, JAMAIS appliquée",
  charte: "Charte",
  autre: "Cas particulier",
};

// Institutions actuelles (Ve République). pouvoir : executif | legislatif | judiciaire | controle | territoire
const INSTITUTIONS = [
  { id: "president", pouvoir: "executif", nom: "Président de la République", emoji: "🏛️",
    role: "Chef de l'État. Garant de la Constitution et de l'indépendance nationale. Chef des armées. Préside le Conseil des ministres, promulgue les lois, peut dissoudre l'Assemblée nationale (art. 12) et soumettre certains textes à référendum (art. 11).",
    compo: "Une seule personne.",
    nomination: "Élu au suffrage universel direct pour 5 ans (quinquennat), renouvelable une fois consécutivement.",
    lieu: "Palais de l'Élysée, Paris 8e.",
    relations: ["Nomme le Premier ministre", "Nomme les ministres sur proposition du Premier ministre", "Peut dissoudre l'Assemblée nationale", "Nomme 3 des 9 membres du Conseil constitutionnel", "Nomme le Défenseur des droits"],
    astuce: "Élysée = Élu par tous, 5 ans." },
  { id: "pm", pouvoir: "executif", nom: "Premier ministre", emoji: "🏢",
    role: "Dirige l'action du Gouvernement (art. 21). Responsable de l'exécution des lois. Le Gouvernement dépose des projets de loi (les parlementaires, des propositions de loi).",
    compo: "Une seule personne, chef du Gouvernement.",
    nomination: "Nommé par le Président de la République (pas élu directement). Il est en pratique issu de la majorité de l'Assemblée nationale.",
    lieu: "Hôtel de Matignon, Paris 7e.",
    relations: ["Nommé par le Président", "Propose les ministres au Président", "Dirige le Gouvernement", "Peut engager la responsabilité du Gouvernement devant l'Assemblée (art. 49)"],
    astuce: "Matignon = Ministre (le chef), nommé." },
  { id: "gouvernement", pouvoir: "executif", nom: "Gouvernement", emoji: "👥",
    role: "« Détermine et conduit la politique de la Nation » (art. 20). Dispose de l'administration et de la force armée.",
    compo: "Premier ministre + ministres (+ secrétaires d'État). Les ministres sont nommés par le Président sur proposition du Premier ministre.",
    nomination: "Nommé (jamais élu). Ne peut pas cumuler avec un mandat parlementaire.",
    lieu: "Ministères à Paris (Matignon pour le Premier ministre).",
    relations: ["Responsable devant l'Assemblée nationale (motion de censure)", "Propose des lois (projets de loi)", "Exécute les lois votées par le Parlement"],
    astuce: "Peut tomber par une motion de censure de l'Assemblée." },

  { id: "parlement", pouvoir: "legislatif", nom: "Parlement", emoji: "📜",
    role: "Vote la loi, contrôle le Gouvernement, évalue les politiques publiques (art. 24). Composé de 2 chambres : bicamérisme.",
    compo: "Assemblée nationale (577 députés) + Sénat (348 sénateurs).",
    nomination: "Députés élus directement ; sénateurs élus indirectement.",
    lieu: "Paris : Palais Bourbon (Assemblée), Palais du Luxembourg (Sénat). Congrès à Versailles.",
    relations: ["Peut renverser le Gouvernement (Assemblée nationale)", "Peut être dissous (Assemblée nationale seulement)", "Réuni à Versailles en Congrès pour réviser la Constitution (3/5 des voix)"],
    astuce: "2 chambres : AN (directe) + Sénat (indirecte)." },
  { id: "an", pouvoir: "legislatif", nom: "Assemblée nationale", emoji: "🏛️",
    role: "Chambre basse. Vote la loi, contrôle le Gouvernement (peut le renverser par motion de censure). A le dernier mot en cas de désaccord avec le Sénat.",
    compo: "577 députés.",
    nomination: "Élus au suffrage universel direct pour 5 ans, scrutin majoritaire à 2 tours dans chaque circonscription.",
    lieu: "Palais Bourbon, Paris 7e.",
    relations: ["Peut renverser le Gouvernement", "Peut être dissoute par le Président", "Dialogue avec le Sénat (navette parlementaire)"],
    astuce: "AN = 577 députés, élus tous par le peuple, 5 ans." },
  { id: "senat", pouvoir: "legislatif", nom: "Sénat", emoji: "🏛️",
    role: "Chambre haute. Vote la loi, contrôle le Gouvernement, représente les collectivités territoriales (art. 24). Ne peut pas être dissous.",
    compo: "348 sénateurs (depuis 2011).",
    nomination: "Élus au suffrage universel INDIRECT par des « grands électeurs » (élus locaux) pour 6 ans, renouvellement par moitié tous les 3 ans.",
    lieu: "Palais du Luxembourg, Paris 6e.",
    relations: ["Ne peut pas être dissous", "Ne peut pas renverser le Gouvernement", "Le Président du Sénat nomme 3 membres du Conseil constitutionnel"],
    astuce: "Sénat = 6 ans, indirect, représente les territoires." },

  { id: "cc", pouvoir: "controle", nom: "Conseil constitutionnel", emoji: "⚖️",
    role: "Vérifie qu'une loi respecte la Constitution (contrôle de constitutionnalité), contrôle la régularité des élections nationales et référendums. Depuis 2010 : QPC (question prioritaire de constitutionnalité) posée par un justiciable.",
    compo: "9 membres, mandat de 9 ans non renouvelable. Les anciens présidents de la République sont membres de droit à vie (en pratique ils ne siègent plus).",
    nomination: "3 nommés par le Président de la République, 3 par le président de l'Assemblée nationale, 3 par le président du Sénat. Renouvellement par tiers tous les 3 ans.",
    lieu: "Palais-Royal, Paris 1er.",
    relations: ["Contrôle les lois votées par le Parlement", "Reçoit les saisines du Président, du Premier ministre, des présidents de chambre, de 60 députés ou 60 sénateurs", "Reçoit des QPC via le Conseil d'État et la Cour de cassation"],
    astuce: "9 membres, 9 ans, 3+3+3." },
  { id: "ce", pouvoir: "judiciaire", nom: "Conseil d'État", emoji: "📕",
    role: "Plus haute juridiction de l'ordre ADMINISTRATIF (litiges avec l'administration). Conseille aussi le Gouvernement sur ses projets de loi et d'ordonnance.",
    compo: "Vice-président (premier rang des membres) + conseillers d'État, maîtres des requêtes, auditeurs.",
    nomination: "Hauts fonctionnaires (en général issus de l'ENA/INSP, aujourd'hui l'Institut national du service public), certains nommés au tour extérieur par le Gouvernement.",
    lieu: "Palais-Royal, Paris 1er.",
    relations: ["Sommet de la justice administrative", "Conseille le Gouvernement", "Transmet les QPC au Conseil constitutionnel", "Créé en 1799 (Consulat)"],
    astuce: "CE = administration. Créé par Bonaparte en 1799." },
  { id: "cassation", pouvoir: "judiciaire", nom: "Cour de cassation", emoji: "⚖️",
    role: "Plus haute juridiction de l'ordre JUDICIAIRE (civil et pénal). Ne rejuge pas les faits : elle vérifie que la loi a été bien appliquée.",
    compo: "Premier président, présidents de chambre, conseillers. Procureur général.",
    nomination: "Magistrats nommés par le Président de la République après avis du Conseil supérieur de la magistrature.",
    lieu: "Palais de justice de Paris, île de la Cité (Paris 1er).",
    relations: ["Sommet de la justice judiciaire", "Transmet les QPC au Conseil constitutionnel", "Héritière du Tribunal de cassation de 1790"],
    astuce: "Cass = Civil et pénal (justice « ordinaire »)." },
  { id: "tribconf", pouvoir: "judiciaire", nom: "Tribunal des conflits", emoji: "🤝",
    role: "Arbitre entre justice judiciaire et justice administrative quand on ne sait pas quel juge est compétent.",
    compo: "Membres du Conseil d'État et de la Cour de cassation à parts égales.",
    nomination: "Désignés par leurs juridictions d'origine.",
    lieu: "Paris (Palais-Royal).",
    relations: ["Entre le Conseil d'État et la Cour de cassation"],
    astuce: "Le juge de paix entre les deux ordres." },
  { id: "juridictions", pouvoir: "judiciaire", nom: "Juridictions judiciaires et administratives", emoji: "🏛️",
    role: "Deux ordres de justice distincts. Judiciaire : tribunaux judiciaires, cours d'appel, Cour de cassation (civil, pénal). Administratif : tribunaux administratifs, cours administratives d'appel, Conseil d'État (litiges avec l'État et les collectivités).",
    compo: "Magistrats professionnels (et jurés populaires en cour d'assises).",
    nomination: "Magistrats nommés ; recrutés par concours (École nationale de la magistrature pour le judiciaire).",
    lieu: "Partout en France (tribunaux, cours d'appel…).",
    relations: ["Judiciaire gardien de la liberté individuelle (art. 66)", "Séparation des ordres judiciaire/administratif", "Indépendance garantie par le CSM"],
    astuce: "2 ordres, 2 sommets : Cassation (judiciaire), Conseil d'État (administratif)." },
  { id: "csm", pouvoir: "controle", nom: "Conseil supérieur de la magistrature (CSM)", emoji: "🧑‍⚖️",
    role: "Garantit l'indépendance de l'autorité judiciaire. Intervient dans la nomination et la discipline des magistrats.",
    compo: "Deux formations : siège (juges) et parquet (procureurs). Magistrats + personnalités qualifiées + un conseiller d'État + un avocat.",
    nomination: "Membres nommés par le Président de la République, les présidents des assemblées, le Conseil d'État, la Cour de cassation… Depuis 2008, le Président de la République ne préside plus le CSM : c'est le Premier président de la Cour de cassation (siège) et le procureur général (parquet).",
    lieu: "Paris.",
    relations: ["Protège les magistrats des pressions politiques", "Donne des avis sur les nominations de magistrats"],
    astuce: "CSM = protège l'indépendance des juges." },
  { id: "comptes", pouvoir: "controle", nom: "Cour des comptes", emoji: "🧮",
    role: "Contrôle l'usage de l'argent public (État, Sécurité sociale, collectivités). Publie des rapports. Assiste le Parlement et le Gouvernement.",
    compo: "Premier président + magistrats de la Cour des comptes. Chambres régionales des comptes pour les collectivités.",
    nomination: "Magistrats nommés ; le Premier président est nommé par le Président de la République.",
    lieu: "Rue Cambon, Paris 1er.",
    relations: ["Contrôle l'État et les collectivités", "Assiste le Parlement et le Gouvernement", "Créée en 1807 sous Napoléon Ier"],
    astuce: "Cour des comptes = vérifie les dépenses publiques. Créée en 1807." },
  { id: "cese", pouvoir: "controle", nom: "CESE (Conseil économique, social et environnemental)", emoji: "🌱",
    role: "Assemblée consultative : donne des avis au Gouvernement et au Parlement. Représente la société civile (syndicats, associations, entreprises). Peut être saisi par pétition citoyenne.",
    compo: "175 conseillers (depuis la loi organique de 2021).",
    nomination: "Désignés par les organisations représentatives (syndicats, associations, etc.), mandat de 5 ans.",
    lieu: "Palais d'Iéna, Paris 16e.",
    relations: ["Donne des avis (consultatif, ne décide pas)", "Conseille Gouvernement et Parlement"],
    astuce: "CESE = la société civile qui donne son avis." },
  { id: "defenseur", pouvoir: "controle", nom: "Défenseur des droits", emoji: "🛡️",
    role: "Autorité indépendante inscrite dans la Constitution (art. 71-1, 2008). Défend les droits des citoyens face aux administrations, protège les enfants, lutte contre les discriminations, contrôle la déontologie des forces de sécurité.",
    compo: "Une personne, assistée de collèges.",
    nomination: "Nommé par le Président de la République pour 6 ans, non renouvelable (après avis des commissions parlementaires).",
    lieu: "Paris 7e.",
    relations: ["Saisi gratuitement par tout citoyen", "Indépendant du Gouvernement"],
    astuce: "Défenseur des droits = recours gratuit pour le citoyen." },

  { id: "communes", pouvoir: "territoire", nom: "Communes", emoji: "🏠",
    role: "Niveau le plus proche des citoyens : état civil, écoles maternelle/primaire, urbanisme, voirie locale.",
    compo: "Conseil municipal (dirigé par le maire). Environ 35 000 communes en France.",
    nomination: "Conseillers municipaux élus au suffrage universel direct pour 6 ans ; le maire est élu par le conseil municipal.",
    lieu: "Mairie.",
    relations: ["Regroupées en intercommunalités", "Représentées au Sénat via les grands électeurs"],
    astuce: "Commune = mairie = maire." },
  { id: "departements", pouvoir: "territoire", nom: "Départements", emoji: "🗺️",
    role: "Action sociale (RSA, personnes âgées, enfance), collèges, routes départementales. Créés en 1790.",
    compo: "Conseil départemental, présidé par un président. 101 départements (dont 5 outre-mer).",
    nomination: "Conseillers départementaux élus pour 6 ans.",
    lieu: "Hôtel du département (chef-lieu = préfecture).",
    relations: ["Représentent l'État via le préfet", "Créés par l'Assemblée constituante en 1790"],
    astuce: "Départements = collèges + social. Nés en 1790." },
  { id: "regions", pouvoir: "territoire", nom: "Régions", emoji: "🧭",
    role: "Développement économique, transports (TER), lycées, formation professionnelle, aménagement du territoire.",
    compo: "Conseil régional, présidé par un président. 18 régions (13 en métropole dont la Corse, 5 outre-mer) depuis le 1er janvier 2016.",
    nomination: "Conseillers régionaux élus pour 6 ans.",
    lieu: "Hôtel de région (chef-lieu).",
    relations: ["Fusion des régions : 22 → 13 en métropole (loi de 2015)"],
    astuce: "Régions = lycées + TER. 22 → 13 en 2016." },
];

const POUVOIRS = {
  executif: { titre: "Pouvoir exécutif", sous: "Applique les lois, gouverne" },
  legislatif: { titre: "Pouvoir législatif", sous: "Fait les lois" },
  judiciaire: { titre: "Pouvoir judiciaire / juridictions", sous: "Juge, applique la loi" },
  controle: { titre: "Contrôle, conseil et indépendance", sous: "Garde-fous de la démocratie" },
  territoire: { titre: "Collectivités territoriales", sous: "L'organisation locale" },
};

// Institutions et organes disparus
const DISPARUES = [
  { nom: "États généraux", periode: "jusqu'en 1789", note: "Assemblée des 3 ordres convoquée par le roi (dernière réunion : 5 mai 1789)." },
  { nom: "Assemblée nationale constituante", periode: "1789-1791", note: "Rédige la Constitution de 1791 et crée les départements (1790)." },
  { nom: "Assemblée législative", periode: "1791-1792", note: "Chambre unique sous la monarchie constitutionnelle." },
  { nom: "Convention nationale", periode: "1792-1795", note: "Abolit la royauté, instaure la Ire République." },
  { nom: "Directoire, Conseil des Cinq-Cents, Conseil des Anciens", periode: "1795-1799", note: "Exécutif de 5 directeurs + 2 chambres." },
  { nom: "Tribunat, Corps législatif, Sénat conservateur", periode: "1799-1814", note: "Assemblées du Consulat et de l'Empire, sous contrôle du pouvoir." },
  { nom: "Chambre des pairs, Chambre des députés", periode: "1814-1848", note: "Parlement des monarchies constitutionnelles (Restauration, Monarchie de Juillet)." },
  { nom: "Assemblée nationale (1848), Corps législatif (1852-1870)", periode: "1848-1870", note: "IIe République puis Second Empire." },
  { nom: "Chambre des députés + Sénat (IIIe)", periode: "1875-1940", note: "Régime d'assemblée. Le Sénat existe encore, mais sous d'autres règles." },
  { nom: "Conseil de la République", periode: "1946-1958", note: "Nom du Sénat sous la IVe République." },
  { nom: "Assemblée de l'Union française", periode: "1946-1958", note: "Organe consultatif de la IVe République." },
  { nom: "Conseil constitutionnel (ancien rôle)", periode: "depuis 1958", note: "Existe encore, mais son pouvoir a changé avec la QPC (2010)." },
];

// Régions : tuiles carte schématique. col/row = position approximative sur une grille.
const REGIONS = [
  { id: "hdf", nom: "Hauts-de-France", col: 4, row: 1, cs: 2, rs: 1, chef: "Lille", anciennes: ["Nord-Pas-de-Calais (Lille)", "Picardie (Amiens)"], couleur: 1 },
  { id: "nor", nom: "Normandie", col: 2, row: 2, cs: 2, rs: 1, chef: "Rouen", anciennes: ["Basse-Normandie (Caen)", "Haute-Normandie (Rouen)"], couleur: 2 },
  { id: "idf", nom: "Île-de-France", col: 4, row: 2, cs: 1, rs: 1, chef: "Paris", anciennes: [], couleur: 6 },
  { id: "ge", nom: "Grand Est", col: 5, row: 2, cs: 2, rs: 2, chef: "Strasbourg", anciennes: ["Alsace (Strasbourg)", "Champagne-Ardenne (Châlons-en-Champagne)", "Lorraine (Metz)"], couleur: 3 },
  { id: "bre", nom: "Bretagne", col: 1, row: 3, cs: 1, rs: 1, chef: "Rennes", anciennes: [], couleur: 6 },
  { id: "pdl", nom: "Pays de la Loire", col: 2, row: 3, cs: 1, rs: 1, chef: "Nantes", anciennes: [], couleur: 6 },
  { id: "cvl", nom: "Centre-Val de Loire", col: 3, row: 3, cs: 2, rs: 1, chef: "Orléans", anciennes: ["Centre (renommée Centre-Val de Loire en 2015)"], couleur: 6 },
  { id: "bfc", nom: "Bourgogne-Franche-Comté", col: 5, row: 4, cs: 2, rs: 1, chef: "Dijon", anciennes: ["Bourgogne (Dijon)", "Franche-Comté (Besançon)"], couleur: 4 },
  { id: "na", nom: "Nouvelle-Aquitaine", col: 2, row: 4, cs: 2, rs: 2, chef: "Bordeaux", anciennes: ["Aquitaine (Bordeaux)", "Limousin (Limoges)", "Poitou-Charentes (Poitiers)"], couleur: 5 },
  { id: "aura", nom: "Auvergne-Rhône-Alpes", col: 4, row: 5, cs: 3, rs: 1, chef: "Lyon", anciennes: ["Auvergne (Clermont-Ferrand)", "Rhône-Alpes (Lyon)"], couleur: 7 },
  { id: "occ", nom: "Occitanie", col: 3, row: 6, cs: 2, rs: 1, chef: "Toulouse", anciennes: ["Languedoc-Roussillon (Montpellier)", "Midi-Pyrénées (Toulouse)"], couleur: 8 },
  { id: "paca", nom: "Provence-Alpes-Côte d'Azur", col: 5, row: 6, cs: 2, rs: 1, chef: "Marseille", anciennes: [], couleur: 6 },
  { id: "cor", nom: "Corse", col: 7, row: 7, cs: 1, rs: 1, chef: "Ajaccio", anciennes: [], couleur: 6 },
];

const OUTRE_MER = [
  { nom: "Guadeloupe", chef: "Basse-Terre" },
  { nom: "Martinique", chef: "Fort-de-France" },
  { nom: "Guyane", chef: "Cayenne" },
  { nom: "La Réunion", chef: "Saint-Denis" },
  { nom: "Mayotte", chef: "Mamoudzou" },
];

// Dates civiques (frise des grandes dates)
const DATES = [
  { an: 1789, jour: "14 juillet", txt: "Prise de la Bastille (symbole de la fin de l'arbitraire royal)." },
  { an: 1789, jour: "26 août", txt: "Déclaration des droits de l'homme et du citoyen (DDHC)." },
  { an: 1790, jour: "14 juillet", txt: "Fête de la Fédération. Création des départements (décembre 1789 - mars 1790)." },
  { an: 1792, jour: "21-22 septembre", txt: "Abolition de la royauté, proclamation de la République (an I)." },
  { an: 1848, jour: "27 avril", txt: "Abolition de l'esclavage (décret, grâce à Victor Schœlcher). Suffrage universel masculin en 1848." },
  { an: 1880, jour: "6 juillet", txt: "Loi qui fait du 14 juillet la fête nationale." },
  { an: 1881, jour: "juin", txt: "Lois Jules Ferry : école gratuite (1881) puis obligatoire et laïque (1882)." },
  { an: 1905, jour: "9 décembre", txt: "Loi de séparation des Églises et de l'État (base de la laïcité)." },
  { an: 1944, jour: "21 avril", txt: "Droit de vote des femmes (ordonnance). Premier vote : municipales 1945." },
  { an: 1958, jour: "4 octobre", txt: "Constitution de la Ve République." },
  { an: 1962, jour: "28 octobre", txt: "Référendum : le Président est élu au suffrage universel direct." },
  { an: 1974, jour: "5 juillet", txt: "Majorité à 18 ans (au lieu de 21)." },
  { an: 1981, jour: "9 octobre", txt: "Abolition de la peine de mort (loi Badinter). Inscrite dans la Constitution en 2007." },
  { an: 1982, jour: "2 mars", txt: "Lois Defferre de décentralisation (naissance des régions comme collectivités)." },
  { an: 2000, jour: "24 septembre", txt: "Référendum sur le quinquennat. Premier Président élu pour 5 ans : 2002." },
  { an: 2008, jour: "23 juillet", txt: "Grande révision constitutionnelle (défenseur des droits, QPC créée)." },
  { an: 2010, jour: "1er mars", txt: "Entrée en vigueur de la QPC (question prioritaire de constitutionnalité)." },
  { an: 2016, jour: "1er janvier", txt: "Fusion des régions : de 22 à 13 régions en métropole." },
];

const SYMBOLES = [
  { nom: "Drapeau tricolore", emoji: "🇫🇷", txt: "Bleu, blanc, rouge. Bleu et rouge = couleurs de Paris, blanc = la royauté. Adopté par décret du 15 février 1794. Emblème national selon l'article 2 de la Constitution." },
  { nom: "Marianne", emoji: "👩", txt: "Figure féminine de la République. Son buste est dans les mairies. Elle porte le bonnet phrygien (bonnet de la liberté). Sur les timbres, pièces, documents officiels." },
  { nom: "La Marseillaise", emoji: "🎵", txt: "Hymne national. Composé en 1792 par Rouget de Lisle (« Chant de guerre pour l'armée du Rhin »), adopté hymne national en 1795, confirmé en 1879. Dans la Constitution (art. 2)." },
  { nom: "Devise : Liberté, Égalité, Fraternité", emoji: "✊", txt: "Apparaît dans la Constitution de 1848 et dans celle de 1958 (art. 2). Gravée sur les frontons des bâtiments publics." },
  { nom: "14 juillet", emoji: "🎆", txt: "Fête nationale depuis la loi du 6 juillet 1880. Commémore la prise de la Bastille (1789) et la fête de la Fédération (1790)." },
  { nom: "Laïcité", emoji: "🕊️", txt: "Neutralité de l'État, liberté de conscience et de culte. Loi du 9 décembre 1905, article 1er de la Constitution (« La France est une République laïque »)." },
  { nom: "Démocratie", emoji: "🗳️", txt: "« Gouvernement du peuple, par le peuple et pour le peuple » (art. 2). Le peuple vote : suffrage universel." },
  { nom: "Souveraineté nationale", emoji: "🇫🇷", txt: "« La souveraineté nationale appartient au peuple qui l'exerce par ses représentants et par la voie du référendum » (art. 3)." },
  { nom: "Séparation des pouvoirs", emoji: "⚖️", txt: "Exécutif / législatif / judiciaire séparés. Principe de l'article 16 de la DDHC de 1789 : sans elle, « il n'y a point de Constitution »." },
  { nom: "Abolition de la peine de mort", emoji: "🚫", txt: "Loi du 9 octobre 1981 (garde des Sceaux Robert Badinter). Inscrite dans la Constitution en 2007 (art. 66-1)." },
  { nom: "Quinquennat", emoji: "5️⃣", txt: "Mandat présidentiel de 5 ans (au lieu de 7 ans) depuis le référendum du 24 septembre 2000, appliqué dès 2002. Limité à 2 mandats consécutifs depuis 2008." },
];

// Examen civique (d'après l'infographie fournie)
const EXAMEN = {
  chiffres: [
    { n: "40", l: "questions (QCM)" },
    { n: "45 min", l: "durée maximale" },
    { n: "32/40", l: "minimum requis = 80 %" },
    { n: "3", l: "démarches : CSP, CR, naturalisation" },
    { n: "5", l: "thématiques officielles" },
  ],
  themes: [
    { nom: "Principes et valeurs de la République", emoji: "📜", lien: "Symboles, laïcité, devise, DDHC" },
    { nom: "Droits et devoirs", emoji: "⚖️", lien: "Vote, impôts, égalité, respect de la loi" },
    { nom: "Système institutionnel et politique", emoji: "🏛️", lien: "Cette carte : institutions, Constitution, élections" },
    { nom: "Histoire, géographie et culture", emoji: "🗺️", lien: "Frise, carte des régions, dates" },
    { nom: "Vivre dans la société française", emoji: "👥", lien: "Vie quotidienne, école, santé, travail" },
  ],
  note: "Format et répartition fixés par l'arrêté du 10 octobre 2025 (article 3) et le site officiel formation-civique.interieur.gouv.fr. À revérifier avant l'examen : les textes peuvent évoluer.",
};

// Banque de questions (QCM générés automatiquement à partir des données ci-dessus)
function buildQuiz() {
  const qs = [];
  const sample = (arr, n, excl) => {
    const pool = arr.filter((x) => x !== excl);
    const out = [];
    while (out.length < n && pool.length) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    return out;
  };
  const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  // partie : partie de l'examen (donnees/examen.js) à laquelle la question se rattache.
  const add = (q, bonne, mauvaises, expl, partie = "histoire") => qs.push({ q, choix: shuffle([bonne, ...mauvaises]), bonne, expl, partie });

  // 1. Régime pour une date
  const noms = REGIMES.map((r) => r.nom);
  REGIMES.forEach((r) => {
    if (r.fin && r.fin - r.debut >= 1)
      add(`Quel régime de ${r.debut} à ${r.fin} ?`, r.nom, sample(noms, 3, r.nom), r.resume);
  });
  // 2. Constitution et statut
  CONSTITUTIONS.forEach((c) => {
    const all = Object.values(STATUT_LABELS);
    add(`${c.nom} : quel statut ?`, STATUT_LABELS[c.statut], sample(all, 3, STATUT_LABELS[c.statut]), c.note);
  });
  // 3. Lieu des institutions
  const lieux = INSTITUTIONS.filter((i) => i.lieu.includes("Palais") || i.lieu.includes("Hôtel") || i.lieu.includes("Rue"));
  const lieuxTxt = [...new Set(lieux.map((i) => i.lieu))];
  lieux.forEach((i) =>
    add(`Où siège : ${i.nom} ?`, i.lieu, sample(lieuxTxt, 3, i.lieu), i.astuce || "", "institutions")
  );
  // 4. Nombre de membres
  add("Combien de députés à l'Assemblée nationale ?", "577", ["348", "9", "175"], "AN = 577 députés.", "institutions");
  add("Combien de sénateurs ?", "348", ["577", "9", "101"], "Sénat = 348 sénateurs (depuis 2011).", "institutions");
  add("Combien de membres au Conseil constitutionnel ?", "9", ["12", "577", "7"], "9 membres, 9 ans.", "institutions");
  add("Combien de régions en métropole depuis 2016 ?", "13", ["22", "18", "101"], "22 → 13 (18 avec l'outre-mer).");
  add("Quelle durée du mandat présidentiel aujourd'hui ?", "5 ans", ["7 ans", "6 ans", "4 ans"], "Quinquennat depuis 2002.", "institutions");
  // 5. Régions
  REGIONS.filter((r) => r.anciennes.length > 1).forEach((r) => {
    const ancien = r.anciennes[0].split(" (")[0];
    const autres = REGIONS.filter((x) => x.id !== r.id).map((x) => x.nom);
    add(`${ancien} fait aujourd'hui partie de quelle région ?`, r.nom, sample(autres, 3, r.nom), `Fusion de : ${r.anciennes.join(", ")}`);
  });
  // 6. Dates
  DATES.forEach((d) => {
    const ans = [...new Set(DATES.map((x) => String(x.an)))];
    add(`En quelle année : ${d.txt.split(".")[0]} ?`, String(d.an), sample(ans, 3, String(d.an)), `${d.jour} ${d.an}`);
  });
  return shuffle(qs);
}
