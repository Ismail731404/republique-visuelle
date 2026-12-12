// Schémas de révision des éléments de l'examen, rédigés d'après les fiches officielles
// de formation-civique.interieur.gouv.fr (Licence Ouverte etalab-2.0) et vérifiés avec les
// questions officielles. Rendus par js/composants/schemas.js.
//
// Types de blocs :
//   carte-mentale { centre, branches: [{ titre, items[] }] }
//   frise        { items: [{ gros, label, texte }] }           (dates ou âges, dans l'ordre)
//   echelle      { items: [{ gros, label, lignes[] }] }        (du plus léger au plus grave)
//   parcours     { etapes: [{ titre, texte }] }                (étapes successives)
//   cartes       { items: [{ gros, label, texte? }] }          (chiffres, numéros)
//   comparaison  { colonnes: [{ titre, items[] }] }
//   retenir      { items[] }                                   (pièges et points clés)
// Chaque bloc a un `titre`. **gras** autorisé dans les textes.
"use strict";

const SCHEMAS = {
  /* =================== DROITS ET DEVOIRS =================== */
  "droits-fondamentaux": [
    { type: "image-ia", titre: "🎨 Choisir librement son conjoint", id: "choix-conjoint" },
    { type: "images-dates", titre: "📸 Les deux grands textes en images", ids: ["ddhc", "constitution"] },
    { type: "carte-mentale", titre: "Les 3 familles de droits fondamentaux",
      centre: "Droits fondamentaux\nles mêmes pour tous : dignité, respect, égalité, justice",
      branches: [
        { titre: "1. Droits de la personne (« droits de »)", items: [
          "**Égalité** devant la loi, l'impôt, la justice, l'emploi ; suffrage universel ; égalité femmes-hommes",
          "**Liberté** : expression, culte, grève",
          "**Sûreté** : procès équitable, présomption d'innocence, avocat, droit au silence (contre l'arrestation arbitraire)",
          "**Propriété** ; résistance à l'oppression" ] },
        { titre: "2. Droits économiques et sociaux (Préambule de 1946)", items: [
          "Droit à l'**emploi** (art. 5)", "Protection de la **santé** (art. 11)",
          "Enseignement public **gratuit et laïque** (art. 13)", "Ils ont besoin de l'**action de l'État**" ] },
        { titre: "3. Droits de 3e génération (« droits pour »)", items: [
          "La **paix**", "Un **environnement sain** (Charte de l'environnement)",
          "Les **générations futures**", "L'**assistance humanitaire**" ] },
      ] },
    { type: "frise", titre: "Les textes qui protègent nos droits", items: [
      { gros: "1789", label: "DDHC", texte: "Déclaration des droits de l'homme et du citoyen, **26 août 1789**, 17 articles" },
      { gros: "1804", label: "Code civil", texte: "Sous Napoléon Ier" },
      { gros: "1946", label: "Préambule", texte: "Droits économiques et sociaux, égalité femmes-hommes" },
      { gros: "1958", label: "Constitution", texte: "**4 octobre 1958**, approuvée par référendum (82 %) le 28 septembre" },
      { gros: "1959", label: "CEDH", texte: "Convention européenne des droits de l'homme mise en place" },
      { gros: "2000", label: "Charte UE", texte: "Charte des droits fondamentaux de l'Union européenne (dignité : art. 1)" },
      { gros: "2004", label: "Charte de l'environnement", texte: "Ajoutée à la Constitution en **2005**" } ] },
    { type: "carte-mentale", titre: "Le bloc de constitutionnalité : la règle la plus haute",
      centre: "Toutes les lois doivent le respecter\ngardien : le Conseil constitutionnel",
      branches: [
        { titre: "Constitution de 1958", items: ["Préambule + 108 articles"] },
        { titre: "DDHC de 1789", items: ["Droits naturels et inaliénables"] },
        { titre: "Préambule de 1946", items: ["Droits sociaux"] },
        { titre: "Charte de l'environnement de 2004", items: ["« Chacun a le droit de vivre dans un environnement équilibré »"] },
      ] },
    { type: "cartes", titre: "Les articles de la DDHC qui tombent", items: [
      { gros: "Art. 1", label: "« Les hommes naissent et demeurent libres et égaux en droits »" },
      { gros: "Art. 2", label: "Liberté, propriété, sûreté, résistance à l'oppression" },
      { gros: "Art. 4", label: "« La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui »" },
      { gros: "Art. 6", label: "La loi est l'expression de la volonté générale" },
      { gros: "Art. 9", label: "Présomption d'innocence" },
      { gros: "Art. 10-11", label: "Liberté d'opinion (même religieuse) et d'expression" },
      { gros: "Art. 13", label: "Contribution commune (l'impôt) selon ses moyens" },
      { gros: "Art. 16", label: "Sans garantie des droits ni séparation des pouvoirs, « point de Constitution »" } ] },
    { type: "comparaison", titre: "Mon corps, mon couple : mes choix", colonnes: [
      { titre: "Disposer de son corps", items: [
        "Contraception : gratuite sans avance de frais pour les femmes de moins de 26 ans ; anonyme et gratuite pour les mineures",
        "IVG : loi Veil du **17 janvier 1975**, sans autorisation des parents (mineure accompagnée d'un majeur de son choix), prise en charge à 100 %",
        "Pas besoin de l'accord du partenaire" ] },
      { titre: "Libertés dans le couple", items: [
        "Choisir librement son conjoint, quel que soit son sexe ; **consentement libre** obligatoire (art. 146 du Code civil)",
        "Divorce sans faute ; PACS rompu en mairie ; concubinage libre",
        "PMA ouverte à toutes les femmes depuis le **2 août 2021**" ] } ] },
    { type: "parcours", titre: "Faire respecter ses droits : vers qui se tourner ?", etapes: [
      { titre: "Police ou gendarmerie", texte: "Porter plainte (contre quelqu'un ou **contre X**)" },
      { titre: "Défenseur des droits", texte: "Autorité indépendante : discriminations, conflit avec un service public" },
      { titre: "Maisons de justice et du droit", texte: "Conseils juridiques gratuits" },
      { titre: "Conciliateur ou médiateur", texte: "Trouver un accord à l'amiable, sans procès" },
      { titre: "Avocat", texte: "Conseille et défend ; **aide juridictionnelle** si faibles ressources" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Citoyen = a la **nationalité** : droits civiques (vote) et devoirs. La **déchéance de nationalité** fait perdre ces droits.",
      "Le droit qui protège contre l'arrestation arbitraire : le **droit à la sûreté**.",
      "Interpellé par la police : droit à un **avocat**, au **silence**, de faire prévenir un proche.",
      "Article 1er de la Constitution : « République **indivisible, laïque, démocratique et sociale** ».",
      "La liberté d'expression a des limites : injures, diffamation, provocation à la haine ou à la violence." ] },
  ],

  devoirs: [
    { type: "image-ia", titre: "🎨 Contravention, délit, crime en une image", id: "infractions" },
    { type: "image-ia", titre: "🎨 Témoin d'une violence : que faire ?", id: "temoin" },
    { type: "echelle", titre: "Les 3 infractions, de la moins grave à la plus grave", items: [
      { gros: "Contravention", label: "la moins grave", lignes: ["Amende **jusqu'à 1 500 €** (3 000 € en récidive), pas de prison", "**Tribunal de police**", "Ex. : excès de vitesse, tapage nocturne"] },
      { gros: "Délit", label: "intermédiaire", lignes: ["Amende **dès 3 750 €** et prison **2 mois à 10 ans**", "**Tribunal correctionnel**", "Ex. : vol, fraude fiscale, harcèlement, conduite sans permis, ne pas scolariser son enfant"] },
      { gros: "Crime", label: "la plus grave", lignes: ["Réclusion **de 10 à 30 ans ou à perpétuité** (la fiche officielle dit « 15 ans à la perpétuité »)", "**Cour d'assises** ou cour criminelle", "Ex. : meurtre, viol, terrorisme ; la tentative est toujours punie"] } ] },
    { type: "carte-mentale", titre: "Mes libertés ont des limites",
      centre: "« La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui »\nDDHC, article 4",
      branches: [
        { titre: "L'intérêt général", items: ["Ex. : lutte contre le terrorisme"] },
        { titre: "La liberté des autres", items: ["Mes droits s'arrêtent où commencent ceux des autres"] },
        { titre: "L'ordre public", items: ["Sécurité, tranquillité, salubrité", "Ex. : état d'urgence sanitaire (Covid, mars 2020)"] },
        { titre: "La dignité humaine", items: ["Ex. : interdit de cacher son visage dans l'espace public"] },
      ] },
    { type: "comparaison", titre: "Qui doit faire quoi ?", colonnes: [
      { titre: "Toute personne qui vit en France", items: [
        "Respecter les lois", "**Déclarer ses revenus** chaque année et payer l'impôt (DDHC)",
        "Avoir un **titre de séjour valide** (étrangers)", "**Porter secours** à une personne en danger (sinon : non-assistance)",
        "Protéger l'environnement (Charte de 2004, art. 2)" ] },
      { titre: "En plus, le citoyen français", items: [
        "**Voter** : « un droit, c'est aussi un devoir civique » (carte d'électeur)",
        "La **JDC** (Journée défense et citoyenneté ; service national suspendu en 1997)",
        "Être **juré d'assises** s'il est tiré au sort : plus de **23 ans**, inscrit sur les listes électorales ; on ne peut pas refuser sauf motif grave",
        "Contribuer à la défense du pays" ] } ] },
    { type: "cartes", titre: "Les âges et règles à connaître", items: [
      { gros: "18 ans", label: "Majorité civile", texte: "Aussi l'âge minimum pour acheter de l'alcool" },
      { gros: "15 ans", label: "Majorité numérique", texte: "Loi de 2023 : réseaux sociaux sans accord des parents" },
      { gros: "+ de 23 ans", label: "Juré d'assises", texte: "Citoyen tiré au sort" },
      { gros: "1 seul", label: "Mariage à la fois", texte: "La polygamie est interdite" },
      { gros: "Fumer", label: "Interdit dans les lieux publics fermés", texte: "Autorisé dans la rue ou chez soi" } ] },
    { type: "cartes", titre: "Toutes les violences sont interdites", items: [
      { gros: "Psychologiques", label: "Insultes, menaces, confisquer les papiers d'identité" },
      { gros: "Physiques", label: "Gifle, coup, pousser, tirer les cheveux" },
      { gros: "Économiques", label: "Contrôler tout l'argent de son partenaire" },
      { gros: "Sexuelles", label: "Harcèlement, agression, viol (crime), **même dans le couple** ; sans consentement = violence" },
      { gros: "Sur les enfants", label: "Fessées et gifles interdites ; harcèlement scolaire = délit" },
      { gros: "Mutilations", label: "Excision interdite, **même commise à l'étranger**" },
      { gros: "Traite", label: "Exploitation interdite ; **l'achat d'actes sexuels est interdit**" } ] },
    { type: "parcours", titre: "Témoin d'une violence : que faire ?", etapes: [
      { titre: "Se protéger", texte: "Ne pas se mettre en danger" },
      { titre: "Écouter la victime", texte: "Écouter, c'est déjà aider" },
      { titre: "Alerter", texte: "**17** (police) ou **112** ; **119** pour un enfant ; **3919** violences conjugales" },
      { titre: "Orienter", texte: "Associations, professionnels de santé, travailleurs sociaux" },
      { titre: "Témoigner", texte: "Auprès de la police ou d'un juge ; signalement possible" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "La victime de violences n'est **jamais responsable** ; elle peut porter plainte dans **tout** commissariat ou gendarmerie.",
      "Police = en ville ; gendarmerie = zones rurales et routes (les gendarmes sont des **militaires**). Mêmes missions.",
      "Conduire une moto sans permis est un **délit**.",
      "Une condamnation peut priver de ses **droits civiques** : on ne peut plus voter ni être élu.",
      "Devoir de mémoire : se souvenir des drames du passé pour qu'ils ne se reproduisent pas." ] },
  ],

  /* =================== VIVRE DANS LA SOCIÉTÉ FRANÇAISE =================== */
  demarches: [
    { type: "image-ia", titre: "🎨 La mairie, de la naissance au décès", id: "etat-civil" },
    { type: "image-ia", titre: "🎨 Le logement : qui fait quoi ?", id: "logement" },
    { type: "numeros", titre: "Les numéros d'urgence (gratuits, 24 h/24)", items: [
      { num: "15", ico: "🚑", label: "SAMU", texte: "Urgence médicale", couleur: "#d62839" },
      { num: "17", ico: "🚓", label: "Police secours", texte: "Infraction, violence, vol", couleur: "#1d3f8f" },
      { num: "18", ico: "🚒", label: "Pompiers", texte: "Incendie, accident, péril", couleur: "#d62839" },
      { num: "112", ico: "🇪🇺", label: "Urgence européenne", texte: "Tous les cas, partout dans l'UE", couleur: "#d62839" },
      { num: "114", ico: "💬", label: "Par SMS ou appli", texte: "Personnes sourdes ou malentendantes", couleur: "#d62839" },
      { num: "196", ico: "⛵", label: "Secours en mer", texte: "Depuis le littoral (canal 16 en mer)", couleur: "#d62839" },
      { num: "115", ico: "🛏️", label: "Hébergement d'urgence", texte: "Personnes sans abri", couleur: "#6d4aa8" },
      { num: "119", ico: "🧒", label: "Enfance en danger", texte: "Violences sur mineurs", couleur: "#6d4aa8" },
      { num: "3919", ico: "🛡️", label: "Violences conjugales", texte: "Femmes victimes de violences", couleur: "#6d4aa8" },
      { num: "3114", ico: "💙", label: "Prévention du suicide", texte: "24 h/24", couleur: "#6d4aa8" } ],
      legende: [["#d62839", "Secours"], ["#1d3f8f", "Police"], ["#6d4aa8", "Aide et écoute"]] },
    { type: "parcours", titre: "Les étapes de la vie à la mairie (état civil)", etapes: [
      { titre: "Naissance", texte: "Déclaration **obligatoire dans les 5 jours**, à la **mairie du lieu de naissance** (père, mère ou témoin de l'accouchement)" },
      { titre: "Mariage", texte: "Seul le **mariage civil** (en mairie) est reconnu ; plus de 18 ans, consentement libre ; acte de mariage et livret de famille remis" },
      { titre: "Décès", texte: "Déclaration **obligatoire et gratuite** en mairie, dès que possible, par toute personne majeure" } ] },
    { type: "comparaison", titre: "Le logement : qui fait quoi ?", colonnes: [
      { titre: "Le propriétaire", items: [
        "Louer un logement **décent**", "Remettre le bail, l'état des lieux, les diagnostics",
        "Faire les **grosses réparations**" ] },
      { titre: "Le locataire", items: [
        "Payer loyer et charges à temps", "**Assurance habitation obligatoire**",
        "Petites réparations et entretien courant ; peut repeindre ou décorer sans autorisation",
        "Préavis de départ : **3 mois** (1 mois sous conditions : meublé, zone tendue…)" ] } ] },
    { type: "cartes", titre: "Les démarches du quotidien", items: [
      { gros: "Impôts", label: "Déclarer ses revenus **chaque année** (avril-mai), même si on n'a rien gagné (« 0 € »)", texte: "Toute personne de plus de 18 ans qui réside en France" },
      { gros: "Banque", label: "Chacun peut ouvrir un compte", texte: "Si la banque refuse : **droit au compte** via la Banque de France" },
      { gros: "Adresse", label: "Changement d'adresse dans les 3 mois", texte: "Sans domicile : **domiciliation**" },
      { gros: "Permis", label: "Dès 17 ans ; permis étranger valable 1 an", texte: "Ensuite : échange ou permis français" },
      { gros: "Assurance", label: "Responsabilité civile obligatoire", texte: "Répare les dommages causés aux autres" },
      { gros: "Titre de séjour", label: "Renouveler au moins **3 mois avant** la fin", texte: "Avec le contrat d'engagement républicain, l'examen civique et le niveau A2" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Naturalisation **par décret** : au moins **5 ans** de résidence, demande sur l'ANEF ; **par déclaration** : mariage avec un Français, ou ascendant, frère ou sœur de Français.",
      "L'adhésion aux valeurs de la République est vérifiée lors de l'**entretien d'assimilation** en préfecture.",
      "Pas assez d'argent pour un avocat : l'**aide juridictionnelle**.",
      "Le divorce peut être demandé par **un ou les deux** époux.",
      "Place handicapée : réservée aux titulaires de la carte « mobilité inclusion ».",
      "Appareil en panne : la **garantie légale de 2 ans** auprès du vendeur." ] },
  ],

  sante: [
    { type: "image-ia", titre: "🎨 Le parcours de soins en une image", id: "parcours-soins" },
    { type: "parcours", titre: "Le parcours de soins coordonnés", etapes: [
      { titre: "Médecin traitant", texte: "Généraliste déclaré : on le consulte **en premier**, il suit le dossier médical" },
      { titre: "Spécialiste", texte: "Sur orientation du médecin traitant (accès direct : gynécologue, ophtalmologue, pédiatre, psychiatre)" },
      { titre: "Pharmacie", texte: "Médicaments avec l'ordonnance, conseils" },
      { titre: "Hôpital", texte: "Situations graves ; urgences réservées aux urgences vitales" } ] },
    { type: "parcours", titre: "Qui paie mes soins ?", etapes: [
      { titre: "1. Je m'inscris à l'Assurance maladie (obligatoire)", texte: "Auprès de la **CPAM** : protection universelle maladie (**PUMa**) après **3 mois** de résidence stable" },
      { titre: "2. Je reçois ma carte Vitale", texte: "Elle prouve mes droits ; numéro de sécurité sociale à **15 chiffres**. Ce n'est **pas une carte de paiement**." },
      { titre: "3. Le médecin télétransmet", texte: "Feuille de soins électronique → remboursement par la CPAM (la couverture de base)" },
      { titre: "4. La mutuelle complète", texte: "Complémentaire santé, recommandée ; l'employeur privé doit en proposer une ; **Complémentaire santé solidaire** si faibles revenus" } ] },
    { type: "cartes", titre: "Les mots à connaître", items: [
      { gros: "Tiers payant", label: "Ne pas avancer la part remboursée", texte: "Le professionnel est payé directement par l'Assurance maladie" },
      { gros: "Secret médical", label: "Confidentialité", texte: "Le médecin garde secrètes les informations du patient, même après sa mort" },
      { gros: "Consentement", label: "Libre et éclairé", texte: "Le patient peut refuser un traitement ; il choisit librement son médecin" },
      { gros: "15 jours", label: "Accident médical", texte: "Délai pour informer la victime" },
      { gros: "Laïcité", label: "À l'hôpital", texte: "On ne peut pas imposer un choix contraire à l'organisation du service public" } ] },
    { type: "numeros", titre: "Urgence ou pas ?", items: [
      { num: "15", ico: "🚑", label: "SAMU", texte: "Danger vital", couleur: "#d62839" },
      { num: "114", ico: "💬", label: "Par SMS", texte: "Sourds et malentendants", couleur: "#d62839" },
      { num: "3624", ico: "🩺", label: "SOS Médecins", texte: "Sans danger vital : fièvre, douleur", couleur: "#1d3f8f" },
      { num: "32 37", ico: "💊", label: "Pharmacie de garde", texte: "Le soir et le week-end", couleur: "#2a8f4f" } ],
      legende: [["#d62839", "Danger vital"], ["#1d3f8f", "Médecin sans urgence vitale"], ["#2a8f4f", "Pharmacie"]] },
    { type: "comparaison", titre: "Grossesse et droits du corps", colonnes: [
      { titre: "Maternité", items: [
        "Déclarer la grossesse dans les **3 premiers mois**", "Examens obligatoires pris en charge à **100 %**",
        "Accouchement et séjour (jusqu'à 12 jours) à 100 %" ] },
      { titre: "Contraception et IVG", items: [
        "La contraception est un **droit**, y compris pour les mineurs", "IVG **légale jusqu'à 14 semaines**, liberté garantie par la **Constitution**",
        "Centres de santé sexuelle ; dépistage gratuit (CeGIDD)" ] } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Le remboursement se demande à la **CPAM** (Assurance maladie).",
      "Soins gratuits possibles : **PASS** des hôpitaux publics, **PMI** pour les femmes enceintes et les enfants de moins de 6 ans.",
      "Certains vaccins sont **obligatoires** pour entrer à la crèche ou à l'école.",
      "« Mon bilan prévention » : gratuit, aux âges clés (18-25, 45-50, 60-65 et 70-75 ans). « Mon soutien psy » : jusqu'à 12 séances de psychologue remboursées par an depuis juin 2024 (la fiche officielle indique encore 8)." ] },
  ],

  emploi: [
    { type: "image-ia", titre: "🎨 CDI ou CDD ?", id: "cdi-cdd" },
    { type: "parcours", titre: "Chercher un emploi", etapes: [
      { titre: "S'inscrire à France Travail", texte: "**Première démarche**, obligatoire sans emploi (automatique pour les bénéficiaires du RSA)" },
      { titre: "Se faire aider", texte: "Missions locales (16-25 ans), Cap emploi (handicap), OFII, associations" },
      { titre: "Candidater", texte: "CV + lettre de motivation ; un faux diplôme peut entraîner un licenciement" },
      { titre: "Signer un contrat", texte: "CDI, CDD, intérim…" } ] },
    { type: "comparaison", titre: "CDI ou CDD ?", colonnes: [
      { titre: "CDI (durée indéterminée)", items: [
        "Le plus courant, **pas de date de fin**", "Temps plein ou partiel (temps partiel : écrit obligatoire)",
        "Fin : licenciement, démission, retraite, rupture conventionnelle" ] },
      { titre: "CDD (durée déterminée)", items: [
        "A une **date de fin**, pour une tâche limitée (remplacement, surcroît d'activité)", "**Toujours écrit**",
        "En général **18 mois** maximum" ] } ] },
    { type: "barres", titre: "La semaine de travail", unite: "h", items: [
      { label: "Durée légale", valeur: 35, couleur: "#1d3f8f", texte: "Au-delà : heures supplémentaires" },
      { label: "Maximum", valeur: 48, couleur: "#b0301f", texte: "Et pas plus de **10 h par jour**" } ] },
    { type: "calendrier", titre: "Une année : 5 semaines de congés payés", total: 52, marque: 5, unite: "semaines",
      legendeOn: "**5 semaines** de congés payés (2,5 jours par mois travaillé)", legendeOff: "Semaines travaillées" },
    { type: "cartes", titre: "Les chiffres du travail", items: [
      { gros: "35 h", label: "Durée légale par semaine", texte: "Au-delà : heures supplémentaires" },
      { gros: "10 h / 48 h", label: "Maximum par jour / par semaine", texte: "1 607 heures par an" },
      { gros: "2,5 jours", label: "Congés payés par mois travaillé", texte: "Soit 5 semaines par an" },
      { gros: "SMIC", label: "Salaire minimum", texte: "Salaire minimum interprofessionnel de croissance, montant fixé chaque année" },
      { gros: "16 ans", label: "Âge pour travailler", texte: "Mineur : accord du représentant légal" },
      { gros: "28 jours", label: "Congé de paternité et de naissance", texte: "Depuis le 1er juillet 2021 : 25 jours de paternité + 3 jours ouvrables de naissance, dont 7 obligatoires" } ] },
    { type: "carte-mentale", titre: "Mes droits de salarié",
      centre: "Code du travail\n+ conventions collectives + règlement intérieur (50 salariés et plus)",
      branches: [
        { titre: "Se syndiquer", items: ["Droit pour **tous** les salariés, sans obligation ni sanction"] },
        { titre: "Ne pas être discriminé", items: ["Origine, sexe, âge… ; licencier une femme pour sa grossesse est **interdit**"] },
        { titre: "Conflit avec l'employeur", items: ["Le **conseil de prud'hommes** juge les litiges (licenciement, salaire)"] },
        { titre: "Faire respecter la loi", items: ["L'**inspection du travail** contrôle et conseille ; renseignements : 0 806 000 126"] },
      ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Le **travail non déclaré** (travail dissimulé) est interdit : employeur jusqu'à 3 ans de prison et 45 000 € ; le salarié perd ses droits (chômage, retraite, Sécurité sociale).",
      "Un étranger en situation régulière **peut créer son entreprise** ; une femme aussi, sans aucune restriction.",
      "Le congé parental d'éducation : pour le père **ou** la mère salarié.",
      "Reconnaître un diplôme étranger : attestation du centre **ENIC-NARIC** ; la **VAE** valide l'expérience (au moins 1 an)." ] },
  ],

  parentalite: [
    { type: "image-ia", titre: "🎨 L'autorité parentale en une image", id: "autorite-parentale" },
    { type: "ages", titre: "L'école en France : obligatoire de 3 à 16 ans", de: 0, a: 18, graduations: [0, 3, 6, 11, 15, 16, 18],
      periode: { de: 3, a: 16, label: "Instruction **obligatoire** de 3 à 16 ans" }, items: [
      { de: 0, a: 3, label: "Garde", couleur: "#8a93a6", texte: "Crèche, micro-crèche (10 enfants max.), halte-garderie, assistante maternelle" },
      { de: 3, a: 6, label: "Maternelle", couleur: "#d6527a", texte: "Petite, moyenne, grande section ; **instruction obligatoire dès 3 ans**" },
      { de: 6, a: 11, label: "Élémentaire", couleur: "#c9780a", texte: "CP, CE1, CE2, CM1, CM2" },
      { de: 11, a: 15, label: "Collège", couleur: "#2a8f4f", texte: "6e à 3e, puis le **brevet** (DNB)" },
      { de: 15, a: 18, label: "Lycée", couleur: "#1d3f8f", texte: "Seconde, Première, Terminale, puis le **baccalauréat** ; plus obligatoire après 16 ans" } ] },
    { type: "carte-mentale", titre: "L'autorité parentale",
      centre: "L'ensemble des droits et devoirs des parents\nenvers leur enfant de moins de 18 ans",
      branches: [
        { titre: "Les deux parents", items: ["Mêmes droits et devoirs, **mariés ou non, séparés ou divorcés** (sauf décision du juge)"] },
        { titre: "Protéger", items: ["Sécurité, santé, réseaux sociaux ; **aucune violence** physique ou psychologique (fessée interdite)"] },
        { titre: "Éduquer", items: ["Instruction obligatoire de 3 à 16 ans ; sinon amende, et jusqu'à **6 mois de prison et 7 500 €** après mise en demeure"] },
        { titre: "Fin", items: ["À **18 ans**, à l'émancipation, ou retrait par un tribunal (danger, désintérêt, crime)"] },
      ] },
    { type: "cartes", titre: "Les parents et l'école", items: [
      { gros: "Mairie", label: "Inscrire à l'école publique", texte: "Libre choix entre public et privé" },
      { gros: "Livret", label: "Suivre les résultats", texte: "Livret (élémentaire), bulletin (collège, lycée), carnet de liaison, réunions" },
      { gros: "Élections", label: "Représentants des parents", texte: "Voter ou se présenter ; association de parents d'élèves" },
      { gros: "UPE2A", label: "Enfants allophones", texte: "Accueillis à l'école, cours adaptés pour apprendre le français" },
      { gros: "OEPRE", label: "Ateliers pour parents étrangers", texte: "Français, valeurs de la République, école (60 à 120 h)" },
      { gros: "Absence", label: "Motifs acceptés", texte: "Maladie, maladie contagieuse d'un proche, réunion de famille solennelle" } ] },
    { type: "cartes", titre: "Les droits de l'enfant (CIDE, ONU, 20 novembre 1989)", items: [
      { gros: "Identité", label: "Avoir un nom, vivre en famille" },
      { gros: "Santé", label: "Être soigné, bien nourri" },
      { gros: "École", label: "Éducation et loisirs" },
      { gros: "Protection", label: "Contre les violences et l'exploitation" },
      { gros: "Parole", label: "S'exprimer, être entendu" },
      { gros: "Handicap", label: "Vivre avec et comme les autres", texte: "Emploi du temps aménagé possible" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "La loi française passe **avant les traditions** : égalité filles-garçons, même à la maison.",
      "Enfant en danger : **119** ; harcèlement : **3018**.",
      "Les enfants handicapés sont accueillis à l'école, qui s'adapte.",
      "Défenseur des droits (droits de l'enfant) : 09 69 39 00 00." ] },
  ],

  /* =================== PRINCIPES ET VALEURS =================== */
  devise: [
    { type: "image-ia", titre: "🎨 La devise en une image", id: "devise-trois" },
    { type: "image-ia", titre: "🎨 Une mise en situation en une image", id: "discrimination-embauche" },
    { type: "carte-mentale", titre: "Liberté, Égalité, Fraternité",
      centre: "La devise de la République\nofficielle depuis 1848, inscrite dans la Constitution de 1958",
      branches: [
        { titre: "Liberté", items: [
          "Penser, s'exprimer, vivre comme on veut **sans nuire aux autres** (DDHC 1789)",
          "Libertés de chacun : circuler, avoir ou non une religion, choisir son conjoint",
          "Libertés collectives : se réunir, manifester, adhérer à un syndicat" ] },
        { titre: "Égalité", items: [
          "**La loi est la même pour tous**, mêmes droits et mêmes devoirs",
          "Égalité femmes-hommes (Préambule de **1946**) ; **parité** en politique (loi de 2000)",
          "Des tarifs réduits (chômeurs, étudiants) ne sont pas contraires à l'égalité" ] },
        { titre: "Fraternité", items: [
          "= la **solidarité** entre les citoyens, vivre ensemble",
          "Absente de la DDHC de 1789 : elle apparaît en **1848**",
          "Sécurité sociale (**1945**), RSA, retraites, bénévolat dans les associations" ] },
      ] },
    { type: "frise", titre: "L'histoire de la devise", items: [
      { gros: "1789", label: "Révolution", texte: "La devise apparaît" },
      { gros: "1848", label: "IIe République", texte: "Elle devient **officielle**" },
      { gros: "IIIe Rép.", label: "1870-1940", texte: "Gravée partout : mairies, écoles, monuments" },
      { gros: "1958", label: "Ve République", texte: "Toujours dans la Constitution" } ] },
    { type: "photo", titre: "La devise gravée sur un fronton", img: "images/lieux/devise-fronton.jpg",
      legende: "**Liberté, Égalité, Fraternité** au-dessus de l'entrée d'un bâtiment public, à Paris : on la voit sur les mairies, les écoles, les tribunaux.",
      credit: { auteur: "Yannick Bammert", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Libert%C3%A9_Egalit%C3%A9_Fraternit%C3%A9_-_Paris_2010.jpg" } },
    { type: "cartes", titre: "Où voit-on la devise ?", items: [
      { gros: "Frontons", label: "Mairies, écoles, tribunaux" },
      { gros: "Monnaie", label: "Certaines pièces et timbres" },
      { gros: "Papiers", label: "Carte d'identité, documents officiels" },
      { gros: "Constitution", label: "Texte de 1958" } ] },
    { type: "cartes", titre: "Les discriminations sont interdites (plus de 26 critères)", items: [
      { gros: "Racisme", label: "À cause de l'origine" },
      { gros: "Antisémitisme", label: "Haine ou préjugés contre les **Juifs**" },
      { gros: "Sexisme", label: "À cause du sexe : salaire plus bas, moqueries" },
      { gros: "Anti-LGBT+", label: "À cause de l'orientation sexuelle" },
      { gros: "Religion", label: "À cause de sa religion" },
      { gros: "Directe ou indirecte", label: "Refus explicite, ou règle qui désavantage en pratique" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Devise de la France : **Liberté, Égalité, Fraternité**. Devise de l'UE : « **Unie dans la diversité** » (piège classique).",
      "La France est une République « **indivisible, laïque, démocratique et sociale** » (article 1er).",
      "La Sécurité sociale date de **1945**.",
      "Égalité : tous les citoyens ont **les mêmes droits et les mêmes devoirs**." ] },
  ],

  symboles: [
    { type: "image-ia", titre: "🎨 Le 14 juillet en une image", id: "quatorze-juillet" },
    { type: "personnages", titre: "👤 Qui a écrit La Marseillaise ?", ids: ["rouget"] },
    { type: "cartes", titre: "Les symboles de la République", items: [
      { gros: "🇫🇷 Drapeau", label: "Bleu, blanc, rouge", texte: "Bleu et rouge = Paris, blanc = le roi : l'union du roi et du peuple" },
      { gros: "🎵 Marseillaise", label: "L'hymne national", texte: "« Allons enfants de la patrie, le jour de gloire est arrivé »" },
      { gros: "👩 Marianne", label: "Figure de la République", texte: "Porte le **bonnet phrygien** (liberté) ; buste dans toutes les mairies, timbres, pièces" },
      { gros: "✊ Devise", label: "Liberté, Égalité, Fraternité" },
      { gros: "🎆 14 juillet", label: "Fête nationale" },
      { gros: "🐓 Coq", label: "Symbole **non officiel**", texte: "Maillots des équipes de France (Gallus = Gaulois et coq)" } ] },
    { type: "frise", titre: "Les dates des symboles", items: [
      { gros: "1789", label: "Prise de la Bastille", texte: "14 juillet ; Lafayette ajoute le blanc au bleu et rouge" },
      { gros: "1790", label: "Fête de la Fédération", texte: "14 juillet" },
      { gros: "1792", label: "Marseillaise composée", texte: "« Chant de guerre pour l'armée du Rhin » (Rouget de Lisle)" },
      { gros: "1794", label: "Drapeau officiel" },
      { gros: "1795", label: "Chant national", texte: "Le 14 juillet 1795" },
      { gros: "1830", label: "Drapeau tricolore définitif" },
      { gros: "1879", label: "Hymne national", texte: "Sous la IIIe République" },
      { gros: "1880", label: "Le 14 juillet devient fête nationale" } ] },
    { type: "carte-mentale", titre: "Que fête-t-on le 14 juillet ?",
      centre: "Fête nationale depuis 1880\ndéfilé militaire sur les Champs-Élysées, feux d'artifice, bals",
      branches: [
        { titre: "14 juillet 1789", items: ["**Prise de la Bastille** : début de la Révolution, lutte pour la liberté"] },
        { titre: "14 juillet 1790", items: ["**Fête de la Fédération** : unité de la Nation"] },
      ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Brûler ou dégrader le drapeau en public est interdit : c'est un **outrage au drapeau**.",
      "Le coq est un symbole **national mais pas officiel**.",
      "Marianne : prénom **populaire** ; à partir des années 1960, des actrices lui prêtent leurs traits." ] },
  ],

  laicite: [
    { type: "image-ia", titre: "🎨 Qui doit être neutre ?", id: "neutralite" },
    { type: "image-ia", titre: "🎨 La laïcité en une image", id: "laicite" },
    { type: "images-dates", titre: "📸 L'école laïque et 1905 en images", ids: ["ferry", "laicite"] },
    { type: "carte-mentale", titre: "Les 4 piliers de la laïcité",
      centre: "La laïcité\nprincipe de la Constitution (article 1er)",
      branches: [
        { titre: "Liberté de conscience", items: ["Croire, **ne pas croire** (athée), changer de religion"] },
        { titre: "Séparation", items: ["Loi de **1905** : l'État ne reconnaît, ne salarie ni ne subventionne **aucun culte**"] },
        { titre: "Neutralité", items: ["L'État, les collectivités et les services publics sont **neutres**"] },
        { titre: "Égalité", items: ["Tous égaux devant la loi, quelle que soit la religion"] },
      ] },
    { type: "frise", titre: "L'histoire de la laïcité", items: [
      { gros: "1789", label: "DDHC", texte: "Liberté de conscience et de religion : le fondement" },
      { gros: "1801", label: "Concordat", texte: "Relations État – Église catholique" },
      { gros: "1882", label: "École laïque", texte: "École primaire gratuite, obligatoire et laïque" },
      { gros: "1905", label: "Séparation des Églises et de l'État", texte: "Loi du **9 décembre** : texte fondateur ; journée de la laïcité le 9 décembre" },
      { gros: "2004", label: "Signes religieux à l'école", texte: "Signes **ostensibles** interdits aux élèves des écoles publiques" },
      { gros: "2010", label: "Visage caché interdit", texte: "Dans l'espace public (cagoule, voile intégral), sauf lieux de culte" },
      { gros: "2021", label: "Loi confortant la laïcité", texte: "Neutralité des services publics et des associations" } ] },
    { type: "comparaison", titre: "Qui doit être neutre ?", colonnes: [
      { titre: "Les agents publics (doivent être neutres)", items: [
        "Enseignants, agents de mairie, de préfecture, d'hôpital public",
        "**Aucun signe religieux**, pas de prosélytisme pendant le travail",
        "Aucun emblème religieux dans les bureaux et guichets" ] },
      { titre: "Les usagers (sont libres)", items: [
        "Peuvent **porter un signe religieux** à la mairie, à l'hôpital…",
        "Doivent respecter les règles du service (ex. : ôter le voile un instant pour vérifier l'identité)",
        "Ne peuvent pas exiger une adaptation du service pour leur religion" ] } ] },
    { type: "cartes", titre: "La laïcité selon les lieux", items: [
      { gros: "Rue", label: "Libre de montrer sa religion", texte: "Sauf visage caché, ou trouble à l'ordre public" },
      { gros: "École publique", label: "Neutre", texte: "Signe discret permis, signe ostensible interdit ; pas de cours de religion ; on ne refuse pas un cours" },
      { gros: "Entreprise privée", label: "Le salarié peut porter un signe", texte: "Sauf hygiène, sécurité ou bon fonctionnement" },
      { gros: "Hôpital public", label: "Personnel neutre", texte: "Le patient ne peut imposer un acte contraire aux règles" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Le **blasphème n'est pas interdit** et la caricature est libre ; mais les injures et l'incitation à la haine contre des personnes sont punies.",
      "Le **prosélytisme** est autorisé sans contrainte, mais interdit à l'école, dans les services publics et à l'hôpital (pour le personnel).",
      "L'État peut financer la **restauration d'un monument religieux classé**, mais pas un culte.",
      "La France : catholiques majoritaires ; communautés musulmane, juive et bouddhiste les plus importantes d'Europe." ] },
  ],

  libertes: [
    { type: "image-ia", titre: "🎨 La liberté et ses limites", id: "liberte-limite" },
    { type: "images-dates", titre: "📸 1539 : le français devient la langue des lois", ids: ["villers-cotterets"] },
    { type: "carte-mentale", titre: "Les libertés et leurs limites",
      centre: "« La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui »\nDDHC, article 4",
      branches: [
        { titre: "Liberté d'association", items: ["Loi du **1er juillet 1901** : créer ou rejoindre une association", "Créer : **2 personnes**, but non lucratif, statuts, déclaration en préfecture ou en ligne"] },
        { titre: "Liberté d'expression", items: ["Aussi sur les **réseaux sociaux**", "Mais haine, violence, injures interdites"] },
        { titre: "Engagement", items: ["Bénévolat, syndicat, parti politique : ouverts aux Français **et aux étrangers**"] },
      ] },
    { type: "frise", titre: "La langue française", items: [
      { gros: "1539", label: "Le français remplace le latin", texte: "Dans les textes administratifs" },
      { gros: "1992", label: "Dans la Constitution", texte: "« La langue de la République est le français »" } ] },
    { type: "cartes", titre: "Le français, langue de la République", items: [
      { gros: "1 seule", label: "Langue officielle", texte: "École, administration, justice" },
      { gros: "Régionales", label: "Breton, corse, alsacien, basque, créole", texte: "Patrimoine, pas langues officielles ; cours facultatifs" },
      { gros: "Emprunts", label: "Banque (italien), week-end (anglais), chiffre (arabe)" } ] },
    { type: "cartes", titre: "Le contrat d'engagement républicain : 8 principes", items: [
      { gros: "1", label: "Liberté personnelle" }, { gros: "2", label: "Liberté d'expression et de conscience" },
      { gros: "3", label: "Égalité femmes-hommes" }, { gros: "4", label: "Dignité de la personne" },
      { gros: "5", label: "La devise" }, { gros: "6", label: "Les symboles de la République" },
      { gros: "7", label: "Les frontières nationales" }, { gros: "8", label: "La laïcité" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Le contrat d'engagement se signe à **chaque demande** de titre de séjour : sans lui, pas de titre ; si on ne le respecte pas, le titre peut être retiré.",
      "Les **impôts** financent les services publics ; déclarer ses revenus est une **obligation**.",
      "En entretien d'embauche, on peut demander ses compétences et l'**autorisation de travail**, pas sa religion." ] },
  ],

  /* =================== INSTITUTIONS =================== */
  "etat-de-droit": [
    { type: "image-ia", titre: "🎨 Les 3 pouvoirs en une image", id: "trois-pouvoirs" },
    { type: "image-ia", titre: "🎨 Le parcours d'une loi en une image", id: "navette" },
    { type: "cartes", titre: "La séparation des 3 pouvoirs", items: [
      { gros: "Législatif", label: "Fait la loi", texte: "Le **Parlement** : Assemblée nationale (577 députés) + Sénat (348 sénateurs) ; contrôle le Gouvernement" },
      { gros: "Exécutif", label: "Applique la loi", texte: "Le **Président** (Élysée) et le **Gouvernement** : Premier ministre (Matignon) et ministres" },
      { gros: "Judiciaire", label: "Juge", texte: "Juges et magistrats **indépendants**, recrutés par concours" } ] },
    { type: "carte-mentale", titre: "L'État de droit",
      centre: "La loi est la même pour tous, y compris pour l'État\nle contraire : l'État arbitraire",
      branches: [
        { titre: "Les principes", items: ["**Primauté du droit**", "**Égalité devant la loi** (un ministre est jugé comme tout le monde)", "**Séparation des pouvoirs**"] },
        { titre: "En plus", items: ["Légalité (lois votées démocratiquement)", "Sécurité juridique", "Une justice qui protège vraiment"] },
      ] },
    { type: "comparaison", titre: "Les deux ordres de justice", colonnes: [
      { titre: "Justice judiciaire → Cour de cassation", items: [
        "**Civile** : conflits entre personnes (locataire et propriétaire)", "**Pénale** : punit les infractions (vol, excès de vitesse)" ] },
      { titre: "Justice administrative → Conseil d'État", items: [
        "Conflits entre une personne et **l'administration** (État, CAF, préfecture, mairie)" ] } ] },
    { type: "pyramide", titre: "Les tribunaux : une pyramide à 3 niveaux (dans chaque ordre)", niveaux: [
      { titre: "Cassation", texte: "**Cour de cassation** (judiciaire) ou **Conseil d'État** (administratif) : le dernier niveau" },
      { titre: "Appel", texte: "Un **deuxième procès**, quand on le demande" },
      { titre: "Première instance", texte: "Le **premier procès**" } ] },
    { type: "parcours", titre: "Le parcours d'une loi", etapes: [
      { titre: "Initiative", texte: "**Projet de loi** (Gouvernement, examiné par le Conseil d'État) ou **proposition de loi** (députés, sénateurs)" },
      { titre: "Commission puis séance", texte: "Examinée, amendée et votée à l'Assemblée nationale **et** au Sénat" },
      { titre: "Navette parlementaire", texte: "Va et vient jusqu'à un texte identique ; sinon commission mixte (**7 députés + 7 sénateurs**) ; dernier mot à l'**Assemblée nationale**" },
      { titre: "Contrôle", texte: "Le **Conseil constitutionnel** peut être saisi par 60 députés ou 60 sénateurs" },
      { titre: "Promulgation", texte: "Par le Président dans les **15 jours**, puis publication au **Journal officiel**" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Le **Conseil constitutionnel** vérifie que les lois respectent la Constitution et contrôle les élections nationales.",
      "Modifier la Constitution : par **référendum** ou par le **Congrès** (députés et sénateurs réunis à Versailles).",
      "Le **Défenseur des droits** veille au respect des droits et lutte contre les discriminations.",
      "Qui sanctionne un vol ? Le **juge** (tribunal correctionnel). Nul n'est censé ignorer la loi." ] },
  ],

  vote: [
    { type: "image-ia", titre: "🎨 Voter en une image", id: "voter" },
    { type: "cartes", titre: "Pour voter, il faut…", items: [
      { gros: "🇫🇷", label: "Être de nationalité française" },
      { gros: "18 ans", label: "Être majeur" },
      { gros: "Droits", label: "Avoir ses droits civiques et politiques" },
      { gros: "Liste", label: "Être inscrit sur les listes électorales", texte: "À la mairie (ou en ligne, par courrier)" } ] },
    { type: "barres", titre: "Les élections et la durée des mandats (1 case = 1 an)", unite: "ans", items: [
      { valeur: 5, label: "Présidentielle", texte: "Président, suffrage universel **direct** ; candidat : 500 parrainages d'élus", couleur: "#1d3f8f" },
      { valeur: 5, label: "Législatives", texte: "Les **577 députés**", couleur: "#1d3f8f" },
      { valeur: 5, label: "Européennes", texte: "Députés européens (81 pour la France)", couleur: "#1d3f8f" },
      { valeur: 6, label: "Municipales", texte: "Conseillers municipaux, qui **élisent le maire**", couleur: "#b0301f" },
      { valeur: 6, label: "Départementales et régionales", texte: "Conseillers départementaux, régionaux", couleur: "#b0301f" },
      { valeur: 6, label: "Sénatoriales", texte: "Suffrage **indirect** : les grands électeurs ; moitié renouvelée tous les 3 ans", couleur: "#b0301f" } ] },
    { type: "comparaison", titre: "Démocratie et République", colonnes: [
      { titre: "Démocratie (« dêmos kratos » = peuple pouvoir)", items: [
        "« Le gouvernement **du peuple, par le peuple et pour le peuple** »", "La **souveraineté** appartient au peuple (art. 3)",
        "Contraire : la dictature" ] },
      { titre: "République (« res publica » = chose publique)", items: [
        "Le pouvoir est exercé par des **représentants élus**", "Les services publics appartiennent à tous",
        "Contraire : la monarchie (pouvoir héréditaire)" ] } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Le vote **n'est pas obligatoire** : c'est un droit (la carte d'électeur dit aussi « un devoir civique »).",
      "Le vote est **personnel, libre et secret** ; on peut voter pour quelqu'un seulement avec une **procuration**.",
      "Les citoyens de l'UE vivant en France votent aux **municipales** et aux **européennes**.",
      "**Pluralisme** : chacun peut adhérer librement à un parti (article 4 de la Constitution)." ] },
  ],

  organisation: [
    { type: "image-ia", titre: "🎨 Commune, département, région en une image", id: "collectivites" },
    { type: "cartes", titre: "Qui dirige la France ?", items: [
      { gros: "Président", label: "Élu pour 5 ans au suffrage direct", texte: "Chef de l'État et des armées, garant de la Constitution, **nomme le Premier ministre**" },
      { gros: "Premier ministre", label: "Nommé par le Président", texte: "**Dirige l'action du Gouvernement**, propose les ministres" },
      { gros: "577 députés", label: "Assemblée nationale, 5 ans" },
      { gros: "348 sénateurs", label: "Sénat, 6 ans" },
      { gros: "Intérim", label: "En cas de décès du Président", texte: "Le **président du Sénat**" } ] },
    { type: "hemicycle", titre: "Le Parlement : deux assemblées (1 point = 1 siège)", items: [
      { n: 577, label: "députés : Assemblée nationale", texte: "Élus pour **5 ans** par les citoyens (suffrage direct)", couleur: "#1d3f8f" },
      { n: 348, label: "sénateurs : Sénat", texte: "Élus pour **6 ans** par les grands électeurs (suffrage indirect)", couleur: "#b0301f" } ] },
    { type: "carte-mentale", titre: "Les collectivités territoriales (décentralisation)",
      centre: "L'État transfère des compétences aux collectivités\nRégions → départements → communes",
      branches: [
        { titre: "Commune (environ 35 000)", items: ["Maire et conseil municipal (6 ans)", "**Écoles maternelles et primaires**, urbanisme, état civil"] },
        { titre: "Département (101, dont 5 outre-mer)", items: ["Action sociale (RSA, handicap)", "**Collèges**"] },
        { titre: "Région (18, dont 5 outre-mer)", items: ["**Lycées**, **transports régionaux**", "Économie, aménagement du territoire"] },
        { titre: "Statut particulier", items: ["Paris (commune et département), métropole de Lyon, Collectivité européenne d'Alsace, Corse"] },
      ] },
    { type: "cartes", titre: "Qui gère l'école ?", items: [
      { gros: "État", label: "Programmes, enseignants, universités" },
      { gros: "Région", label: "Les lycées" },
      { gros: "Département", label: "Les collèges" },
      { gros: "Commune", label: "Maternelles et primaires" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Le **préfet** représente l'État dans le département : sécurité, titres de séjour, contrôle des collectivités (pas la justice ni l'armée).",
      "Le **maire** est élu par le conseil municipal ; il célèbre les mariages (officier d'état civil) et dirige la police municipale.",
      "Le Premier ministre est **nommé**, pas élu." ] },
  ],

  europe: [
    { type: "image-ia", titre: "🎨 L'Union européenne en une image", id: "libre-circulation" },
    { type: "frise", titre: "La construction européenne", items: [
      { gros: "1950", label: "Déclaration Schuman", texte: "Le **9 mai** : d'où la Journée de l'Europe" },
      { gros: "1951", label: "Traité de Paris", texte: "La CECA (charbon et acier)" },
      { gros: "1957", label: "Traité de Rome", texte: "La CEE, **6 pays fondateurs** : Allemagne, Belgique, **France**, Italie, Luxembourg, Pays-Bas" },
      { gros: "1992", label: "Traité de Maastricht", texte: "Naissance de l'**Union européenne** et de la **citoyenneté européenne**" },
      { gros: "2007", label: "Traité de Lisbonne", texte: "Institutions modernisées, lutte contre le changement climatique" },
      { gros: "2013", label: "Croatie", texte: "Dernier pays entré" },
      { gros: "2020", label: "Brexit", texte: "Le **Royaume-Uni** quitte l'UE : **27 États** aujourd'hui" } ] },
    { type: "cartes", titre: "Les institutions et leur siège", items: [
      { gros: "Parlement", label: "Strasbourg", texte: "**720 eurodéputés** élus pour 5 ans ; vote les lois et le budget" },
      { gros: "Commission", label: "Bruxelles", texte: "27 commissaires ; **propose les lois**" },
      { gros: "Conseil européen", label: "Bruxelles", texte: "Les 27 chefs d'État ou de gouvernement : grandes orientations" },
      { gros: "Conseil de l'UE", label: "Bruxelles", texte: "Les ministres ; vote les lois avec le Parlement" },
      { gros: "Cour de justice", label: "Luxembourg" },
      { gros: "BCE", label: "Francfort", texte: "Banque centrale européenne (euro)" } ] },
    { type: "cartes", titre: "Les symboles de l'Union européenne", items: [
      { gros: "⭐ 12", label: "Étoiles dorées en cercle sur fond bleu" },
      { gros: "🎵 Hymne", label: "« Ode à la joie » de **Beethoven**" },
      { gros: "Devise", label: "« Unie dans la diversité »" },
      { gros: "9 mai", label: "Journée de l'Europe" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Ne pas confondre le **Conseil européen** (chefs d'État) et le **Conseil de l'Union européenne** (ministres).",
      "Les **citoyens de l'UE** élisent les députés européens et peuvent voter aux municipales dans un autre pays de l'UE.",
      "Libre circulation des personnes, des marchandises et des capitaux depuis Maastricht." ] },
  ],

  /* =================== HISTOIRE, GÉOGRAPHIE ET CULTURE =================== */
  regimes: [
    { type: "images-dates", titre: "📸 De Reims à 1944 : une image pour chaque date", ids: ["reims", "bastille", "ddhc", "louis16", "sacre", "esclavage", "ferry", "laicite", "vote-femmes"] },
    { type: "frise", titre: "De la monarchie à la République : les dates qui tombent", items: [
      { gros: "Reims", label: "Sacre des rois de France", texte: "Monarchie absolue ; Louis XIV à **Versailles**" },
      { gros: "1789", label: "La Révolution", texte: "14 juillet : prise de la Bastille ; 26 août : DDHC" },
      { gros: "1792", label: "Ire République", texte: "La royauté est abolie" },
      { gros: "1793", label: "Louis XVI guillotiné", texte: "21 janvier 1793" },
      { gros: "1804", label: "Napoléon Ier empereur", texte: "Et le **Code civil**" },
      { gros: "1848", label: "IIe République", texte: "Suffrage universel masculin ; **abolition de l'esclavage** (Victor Schœlcher)" },
      { gros: "1870", label: "IIIe République" },
      { gros: "1881-82", label: "Lois Jules Ferry", texte: "École **gratuite (1881)**, puis obligatoire et laïque (1882)" },
      { gros: "1905", label: "Séparation des Églises et de l'État" },
      { gros: "1944", label: "Vote des femmes", texte: "Droit de voter et d'être élues" },
      { gros: "1958", label: "Ve République" } ] },
    { type: "carte-mentale", titre: "Esclavage et colonisation",
      centre: "Le commerce « triangulaire »\nEurope → Afrique → Amériques ; 13 à 15 millions d'Africains déportés",
      branches: [
        { titre: "Les ports", items: ["**Nantes** (le principal), Bordeaux, La Rochelle"] },
        { titre: "Abolition", items: ["1794 : 1re abolition", "1802 : rétabli par Napoléon", "**1848** : abolition définitive (**Victor Schœlcher**)", "2001 : reconnu **crime contre l'humanité**"] },
        { titre: "Ils l'ont dénoncé", items: ["Philosophes des Lumières : **Montesquieu**, **Voltaire**, **Condorcet**"] },
        { titre: "Colonies et protectorats", items: ["Colonies : Algérie (1830), Indochine (1887), Madagascar (1895)", "Protectorats : Tunisie (1881), Maroc (1912)"] },
      ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Le **Code civil** a été adopté sous Napoléon Ier (1804).",
      "L'école publique est **gratuite depuis 1881** ; Jules Ferry l'a rendue gratuite, laïque et obligatoire.",
      "La Révolution française commence en **1789** ; Napoléon devient empereur en **1804**." ] },
  ],

  "ve-republique": [
    { type: "images-dates", titre: "📸 Trois dates de la Ve République en images", ids: ["constitution", "veil", "peine-mort"] },
    { type: "frise", titre: "Les présidents de la Ve République", items: [
      { gros: "1959-1969", label: "Charles de Gaulle", texte: "Fonde la Ve République ; fin de la guerre d'Algérie (1962)" },
      { gros: "1969-1974", label: "Georges Pompidou", texte: "Modernisation, industrie" },
      { gros: "1974-1981", label: "Valéry Giscard d'Estaing", texte: "Majorité à **18 ans**, loi sur l'IVG, divorce par consentement mutuel" },
      { gros: "1981-1995", label: "François Mitterrand", texte: "**Abolition de la peine de mort** ; grands travaux (Grand Louvre)" },
      { gros: "1995-2007", label: "Jacques Chirac", texte: "Passage au **quinquennat**" },
      { gros: "2007-2012", label: "Nicolas Sarkozy", texte: "Crise financière de 2008" },
      { gros: "2012-2017", label: "François Hollande", texte: "**Mariage pour tous**" },
      { gros: "Depuis 2017", label: "Emmanuel Macron", texte: "Réélu en 2022 ; crise sanitaire du Covid-19" } ] },
    { type: "cartes", titre: "Les grandes lois de la Ve République", items: [
      { gros: "1958", label: "Constitution", texte: "4 octobre 1958 : naissance de la Ve République" },
      { gros: "1962", label: "Élection du Président au suffrage universel direct", texte: "Décidée par référendum ; première élection en 1965" },
      { gros: "1975", label: "Loi Veil", texte: "**Simone Veil** fait voter la loi sur l'IVG (17 janvier 1975)" },
      { gros: "1981", label: "Peine de mort abolie", texte: "Loi du 9 octobre 1981, **Robert Badinter** ; dans la Constitution en 2007" },
      { gros: "2000", label: "Quinquennat", texte: "Mandat de 5 ans au lieu de 7 (appliqué en 2002)" },
      { gros: "2013", label: "Mariage pour tous", texte: "Loi du 17 mai 2013 (Christiane Taubira)" },
      { gros: "2024", label: "IVG dans la Constitution", texte: "4 mars 2024 : **premier pays au monde**" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "**1958** = naissance de la Ve République ; **1962** = Président élu au suffrage universel direct.",
      "La peine de mort a été abolie sous **François Mitterrand** (ministre de la Justice : Robert Badinter).",
      "Simone Veil a fait voter la loi autorisant l'avortement." ] },
  ],

  guerres: [
    { type: "images-dates", titre: "📸 Les deux guerres mondiales en images", ids: ["poilus", "armistice", "appel", "debarquement", "liberation"] },
    { type: "comparaison", titre: "Les deux guerres mondiales", colonnes: [
      { titre: "1re Guerre mondiale (1914-1918)", items: [
        "Déclenchée par l'assassinat de l'archiduc **François-Ferdinand** à Sarajevo (28 juin 1914)",
        "Triple Entente (**France**, Royaume-Uni, Russie) contre Triple Alliance (Allemagne, Autriche-Hongrie, Italie)",
        "Guerre des tranchées (les « Poilus ») ; entrée des États-Unis en 1917",
        "**Armistice du 11 novembre 1918** ; traité de Versailles (1919)", "Plus de **10 millions** de morts" ] },
      { titre: "2e Guerre mondiale (1939-1945)", items: [
        "Déclenchée par l'**invasion de la Pologne** par l'Allemagne d'Hitler (1er septembre 1939)",
        "Les Alliés (Royaume-Uni, États-Unis, URSS) contre l'Axe (Allemagne, Italie, Japon)",
        "La France est vaincue : armistice du **22 juin 1940**, régime de **Vichy** (Pétain) qui collabore",
        "Capitulation allemande le **8 mai 1945** ; fin le 2 septembre 1945", "Plus de **60 millions** de morts ; création de l'**ONU** (1945)" ] } ] },
    { type: "frise", titre: "La France dans la Seconde Guerre mondiale", items: [
      { gros: "18 juin 1940", label: "Appel du général de Gaulle", texte: "Depuis Londres, à continuer le combat" },
      { gros: "22 juin 1940", label: "Armistice", texte: "Zone occupée au nord, « zone libre » de Vichy au sud" },
      { gros: "Juillet 1942", label: "Rafle du Vel d'Hiv", texte: "13 000 Juifs arrêtés à Paris, dont 4 000 enfants" },
      { gros: "1943", label: "Jean Moulin crée le CNR", texte: "Il unifie la Résistance" },
      { gros: "6 juin 1944", label: "Débarquement en Normandie" },
      { gros: "15 août 1944", label: "Débarquement en Provence" },
      { gros: "25 août 1944", label: "Libération de Paris" },
      { gros: "8 mai 1945", label: "Victoire", texte: "Capitulation de l'Allemagne nazie" } ] },
    { type: "cartes", titre: "La Shoah et la mémoire", items: [
      { gros: "6 millions", label: "Juifs assassinés", texte: "Génocide organisé par l'Allemagne nazie" },
      { gros: "76 000", label: "Juifs déportés depuis la France", texte: "Sur environ 330 000" },
      { gros: "1995", label: "Responsabilité de l'État reconnue", texte: "Dans la déportation des Juifs" },
      { gros: "Résistants", label: "Jean Moulin, de Gaulle, Joséphine Baker" } ] },
    { type: "cartes", titre: "Les 11 jours fériés", items: [
      { gros: "1er janv.", label: "Nouvel An" }, { gros: "Avril", label: "Lundi de Pâques" },
      { gros: "1er mai", label: "Fête du travail", texte: "Le muguet" }, { gros: "8 mai", label: "Victoire de 1945" },
      { gros: "Mai", label: "Ascension" }, { gros: "Juin", label: "Lundi de Pentecôte" },
      { gros: "14 juillet", label: "Fête nationale" }, { gros: "15 août", label: "Assomption" },
      { gros: "1er nov.", label: "Toussaint" }, { gros: "11 nov.", label: "Armistice de 1918" },
      { gros: "25 déc.", label: "Noël" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "**8 mai** = fin de la Seconde Guerre mondiale ; **11 novembre** = fin de la Première.",
      "Décolonisation : guerre d'**Indochine** (1946-1954), guerre d'**Algérie** (1954-1962), indépendances africaines et de Madagascar en **1960**.",
      "Immigration : près d'**1 Français sur 3** est immigré, enfant ou petit-enfant d'immigré." ] },
  ],

  "europe-monde": [
    { type: "images-dates", titre: "📸 L'Europe en images", ids: ["maastricht", "euro"] },
    { type: "frise", titre: "De la CECA à l'euro", items: [
      { gros: "1951", label: "CECA", texte: "**Première étape** : charbon et acier, 6 pays (France, Allemagne, Italie, Belgique, Pays-Bas, Luxembourg)" },
      { gros: "1957", label: "CEE", texte: "Traité de Rome : un marché commun" },
      { gros: "1992", label: "Union européenne", texte: "Traité de Maastricht, citoyenneté européenne" },
      { gros: "2002", label: "L'euro", texte: "Monnaie officielle de la France" } ] },
    { type: "cartes", titre: "La France dans le monde", items: [
      { gros: "ONU", label: "Membre permanent du Conseil de sécurité", texte: "Avec les États-Unis, la Chine, la Russie et le Royaume-Uni : **droit de veto**" },
      { gros: "1960", label: "Puissance nucléaire", texte: "Dissuasion" },
      { gros: "7e", label: "Puissance économique mondiale", texte: "En 2024" },
      { gros: "2e", label: "Espace maritime (ZEE) du monde", texte: "Grâce à l'outre-mer" },
      { gros: "1re", label: "Destination touristique du monde", texte: "Plus de 100 millions de visiteurs en 2024" },
      { gros: "1er", label: "Producteur agricole d'Europe" },
      { gros: "Alliances", label: "UE, ONU, OTAN, G7, G20, Francophonie" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "L'**ONU** a été créée en **1945**, après la Seconde Guerre mondiale.",
      "Pays fondateurs : France, Allemagne, Italie, Belgique, Pays-Bas, Luxembourg (pas le Royaume-Uni ni l'Espagne).",
      "L'UE est fondée en **1992** ; l'euro arrive en **2002**." ] },
  ],

  geographie: [
    { type: "cartes", titre: "La France en chiffres", items: [
      { gros: "68,6 M", label: "Habitants (2025)" },
      { gros: "18", label: "Régions", texte: "13 en métropole + 5 en outre-mer" },
      { gros: "101", label: "Départements", texte: "96 en métropole + 5 en outre-mer ; **Mayotte** = 101e (2011)" },
      { gros: "≈ 35 000", label: "Communes" },
      { gros: "667 000 km²", label: "Superficie", texte: "Dont 543 000 km² en métropole" } ] },
    { type: "carte-mentale", titre: "Montagnes, mers et fleuves",
      centre: "La France métropolitaine\nbordée par 4 mers et océans",
      branches: [
        { titre: "Montagnes", items: ["**Alpes** (frontière avec l'Italie) : le **Mont Blanc**, plus haut sommet", "**Pyrénées** (frontière avec l'Espagne)", "Massif central, Jura, Vosges"] },
        { titre: "Mers et océans", items: ["La **Manche** (entre la France et l'Angleterre)", "La mer du Nord", "L'océan **Atlantique**", "La mer **Méditerranée**"] },
        { titre: "Fleuves", items: ["La **Seine** traverse Paris", "La Loire, le Rhône, la Garonne"] },
      ] },
    { type: "comparaison", titre: "La France d'outre-mer", colonnes: [
      { titre: "DROM (départements et régions)", items: [
        "**Guadeloupe**, **Martinique** (Antilles)", "**Guyane** (frontière avec le Brésil ; fusée Ariane à **Kourou**)",
        "**La Réunion**, **Mayotte** (océan Indien, au sud-est de l'Afrique)", "Les lois s'appliquent comme en métropole" ] },
      { titre: "COM (collectivités)", items: [
        "Saint-Pierre-et-Miquelon, Saint-Barthélemy, Saint-Martin", "Polynésie française (Tahiti), Nouvelle-Calédonie, Wallis-et-Futuna",
        "Terres australes et antarctiques", "**Plus d'autonomie**, lois adaptées" ] } ] },
    { type: "cartes", titre: "Les chefs-lieux des 13 régions", items: [
      { gros: "Lille", label: "Hauts-de-France" }, { gros: "Rouen", label: "Normandie" }, { gros: "Paris", label: "Île-de-France" },
      { gros: "Strasbourg", label: "Grand Est" }, { gros: "Rennes", label: "Bretagne" }, { gros: "Nantes", label: "Pays de la Loire" },
      { gros: "Orléans", label: "Centre-Val de Loire" }, { gros: "Dijon", label: "Bourgogne-Franche-Comté" }, { gros: "Bordeaux", label: "Nouvelle-Aquitaine" },
      { gros: "Lyon", label: "Auvergne-Rhône-Alpes", texte: "Région des stations de ski" }, { gros: "Toulouse", label: "Occitanie" },
      { gros: "Marseille", label: "Provence-Alpes-Côte d'Azur", texte: "Premier port (Marseille-Fos), avec Le Havre" }, { gros: "Ajaccio", label: "Corse" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "13 régions en métropole depuis 2016 (et non 22).",
      "Le **Mont-Saint-Michel** est en **Normandie** ; les plages du débarquement aussi.",
      "Grandes métropoles : Paris, Marseille, Lyon, Toulouse, Nice, Nantes, Montpellier, Strasbourg, Bordeaux, Lille." ] },
  ],

  culture: [
    { type: "images-dates", titre: "📸 Une date en image", ids: ["eiffel"] },
    { type: "personnages", titre: "👤 Écrivains : reconnais-les", ids: ["la-fontaine", "moliere", "hugo", "baudelaire", "sand", "beauvoir", "camus", "yourcenar"] },
    { type: "personnages", titre: "🎨 Peintres et sculpteurs : reconnais leur œuvre", ids: ["delacroix", "monet", "cezanne", "renoir", "rodin", "claudel", "chagall"] },
    { type: "personnages", titre: "🎵 Musique, scène et science", ids: ["debussy", "piaf", "baker", "rouget", "curie"] },
    { type: "cartes", titre: "Les écrivains", items: [
      { gros: "La Fontaine", label: "Les Fables (XVIIe)", texte: "Le Corbeau et le Renard" },
      { gros: "Molière", label: "Dramaturge et comédien (XVIIe)", texte: "Le Malade imaginaire" },
      { gros: "Victor Hugo", label: "Les Misérables, Notre-Dame de Paris", texte: "Romantisme (XIXe)" },
      { gros: "Baudelaire", label: "Poète du XIXe", texte: "Les Fleurs du mal" },
      { gros: "George Sand", label: "Romancière du XIXe", texte: "La Mare au diable" },
      { gros: "S. de Beauvoir", label: "Philosophe, féministe", texte: "Le Deuxième Sexe" },
      { gros: "Albert Camus", label: "Écrivain, prix Nobel", texte: "L'Étranger, La Peste" },
      { gros: "M. Yourcenar", label: "1re femme à l'Académie française" } ] },
    { type: "cartes", titre: "Peintres, sculpteurs, musiciens", items: [
      { gros: "Delacroix", label: "« La Liberté guidant le peuple »" },
      { gros: "Monet", label: "Impressionniste", texte: "Les **Nymphéas**" },
      { gros: "Renoir", label: "Impressionniste" },
      { gros: "Cézanne", label: "Père de la peinture moderne" },
      { gros: "Rodin", label: "Sculpteur", texte: "Et Camille Claudel" },
      { gros: "Musique", label: "Debussy, Ravel, Berlioz", texte: "Rouget de Lisle (La Marseillaise), Édith Piaf" },
      { gros: "Devenus français", label: "Joséphine Baker, Marc Chagall" },
      { gros: "Marie Curie", label: "Physicienne née en Pologne", texte: "Découverte de la radioactivité" } ] },
    { type: "cartes", titre: "Lieux et monuments", items: [
      { gros: "Louvre", label: "La **Joconde**", texte: "Autres musées parisiens : Orsay, Centre Pompidou, Quai Branly" },
      { gros: "Versailles", label: "Château de Louis XIV", texte: "Pouvoir royal" },
      { gros: "Lascaux", label: "Peintures préhistoriques" },
      { gros: "Tour Eiffel", label: "Exposition universelle de 1889" },
      { gros: "Mont-Saint-Michel", label: "Île en Normandie" },
      { gros: "Gastronomie", label: "Pot-au-feu, blanquette, bœuf bourguignon", texte: "Plus de 1 200 fromages" } ] },
    { type: "retenir", titre: "À retenir et pièges", items: [
      "Visiter gratuitement les lieux culturels : les **Journées européennes du patrimoine**.",
      "**Rouget de Lisle** a composé La Marseillaise ; **Beethoven** l'hymne européen.",
      "Le 1er mai : la **Fête du travail**." ] },
  ],
};

if (typeof module !== "undefined") module.exports = { SCHEMAS };
