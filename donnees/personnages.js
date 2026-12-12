// Personnages célèbres à reconnaître en image (mémoire visuelle) : portrait, ou leur œuvre la plus connue.
// Textes : fiches officielles « Patrimoine français : des artistes emblématiques… » et questions officielles ;
// images : Wikimedia Commons, domaine public ou licence libre (crédit affiché sous chaque image).
"use strict";

const PERSONNAGES = [
 {
  "id": "la-fontaine",
  "nom": "Jean de La Fontaine",
  "vie": "1621-1695",
  "role": "Poète, auteur des Fables",
  "oeuvreMontree": "",
  "oeuvres": [
   "Le Corbeau et le Renard",
   "La Cigale et la Fourmi",
   "Le Lièvre et la Tortue"
  ],
  "fait": "Ses fables mettent en scène des animaux et donnent une morale ; on les apprend à l'école.",
  "indice": "Une grande perruque bouclée comme une crinière de lion : le lion des Fables.",
  "questions": [],
  "img": "images/culture/la-fontaine.jpg",
  "credit": {
   "auteur": "Hyacinthe Rigaud",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:La_Fontaine_par_Rigaud.jpg"
  }
 },
 {
  "id": "moliere",
  "nom": "Molière",
  "vie": "1622-1673",
  "role": "Comédien et auteur de théâtre",
  "oeuvreMontree": "",
  "oeuvres": [
   "Le Malade imaginaire",
   "Tartuffe",
   "L'Avare"
  ],
  "fait": "Figure majeure du théâtre classique : il critique les défauts humains par le rire.",
  "indice": "Couronne de laurier et costume romain : un comédien sur scène.",
  "questions": [
   182
  ],
  "img": "images/culture/moliere.jpg",
  "credit": {
   "auteur": "Nicolas Mignard",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Moli%C3%A8re_-_Nicolas_Mignard_(1658).jpg"
  }
 },
 {
  "id": "hugo",
  "nom": "Victor Hugo",
  "vie": "1802-1885",
  "role": "Écrivain, poète, romancier",
  "oeuvreMontree": "",
  "oeuvres": [
   "Les Misérables",
   "Notre-Dame de Paris",
   "Le Dernier Jour d'un condamné"
  ],
  "fait": "Écrivain engagé du romantisme : ses œuvres dénoncent les injustices sociales.",
  "indice": "Un vieil homme à barbe blanche, la tête dans la main : il pense aux Misérables.",
  "questions": [
   167
  ],
  "img": "images/culture/hugo.jpg",
  "credit": {
   "auteur": "Léon Bonnat",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Bonnat_Hugo001z.jpg"
  }
 },
 {
  "id": "baudelaire",
  "nom": "Charles Baudelaire",
  "vie": "1821-1867",
  "role": "Poète",
  "oeuvreMontree": "",
  "oeuvres": [
   "Les Fleurs du Mal",
   "Le Spleen de Paris"
  ],
  "fait": "Il a modernisé la poésie ; ses poèmes ont d'abord choqué, puis fasciné.",
  "indice": "Un regard sombre et inquiet : le poète de la mélancolie (le spleen).",
  "questions": [
   183
  ],
  "img": "images/culture/baudelaire.jpg",
  "credit": {
   "auteur": "Étienne Carjat",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:%C3%89tienne_Carjat,_Portrait_of_Charles_Baudelaire,_circa_1862.jpg"
  }
 },
 {
  "id": "sand",
  "nom": "George Sand",
  "vie": "1804-1876",
  "role": "Écrivaine",
  "oeuvreMontree": "",
  "oeuvres": [
   "La Mare au Diable",
   "Consuelo",
   "Indiana"
  ],
  "fait": "Romancière engagée, elle défend les droits des femmes.",
  "indice": "Une femme qui signe d'un prénom d'homme, George, drapée dans un grand manteau.",
  "questions": [
   184
  ],
  "img": "images/culture/sand.jpg",
  "credit": {
   "auteur": "Nadar",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:George_Sand_by_Nadar,_1864.jpg"
  }
 },
 {
  "id": "beauvoir",
  "nom": "Simone de Beauvoir",
  "vie": "1908-1986",
  "role": "Écrivaine, philosophe féministe",
  "oeuvreMontree": "",
  "oeuvres": [
   "Le Deuxième Sexe",
   "Mémoires d'une jeune fille rangée",
   "Les Mandarins"
  ],
  "fait": "« On ne naît pas femme, on le devient » (Le Deuxième Sexe).",
  "indice": "Les cheveux relevés, le regard décidé : le combat pour l'égalité des femmes.",
  "questions": [
   185
  ],
  "img": "images/culture/beauvoir.jpg",
  "credit": {
   "auteur": "Liu Dong'ao",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Simone_de_Beauvoir_1955.jpg"
  }
 },
 {
  "id": "camus",
  "nom": "Albert Camus",
  "vie": "1913-1960",
  "role": "Écrivain, philosophe, journaliste",
  "oeuvreMontree": "",
  "oeuvres": [
   "L'Étranger",
   "La Peste",
   "La Chute"
  ],
  "fait": "Il développe l'idée de l'absurde ; prix Nobel de littérature.",
  "indice": "Un homme en imperméable, assis à son bureau : l'auteur de L'Étranger.",
  "questions": [
   186
  ],
  "img": "images/culture/camus.jpg",
  "credit": {
   "auteur": "United Press International",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Albert_Camus,_gagnant_de_prix_Nobel,_portrait_en_buste,_pos%C3%A9_au_bureau,_faisant_face_%C3%A0_gauche,_cigarette_de_tabagisme.jpg"
  }
 },
 {
  "id": "yourcenar",
  "nom": "Marguerite Yourcenar",
  "vie": "1903-1987",
  "role": "Écrivaine",
  "oeuvreMontree": "",
  "oeuvres": [
   "Mémoires d'Hadrien",
   "L'Œuvre au noir"
  ],
  "fait": "En 1980, première femme élue à l'Académie française.",
  "indice": "Une dame aux cheveux blancs, de profil : la première femme de l'Académie française.",
  "questions": [
   187
  ],
  "img": "images/culture/yourcenar.jpg",
  "credit": {
   "auteur": "Anefo / R.C. Croes (Nationaal Archief)",
   "licence": "CC BY-SA 3.0 nl",
   "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/nl/deed.en",
   "source": "https://commons.wikimedia.org/wiki/File:Marguerite_Yourcenar_redux.jpg"
  }
 },
 {
  "id": "delacroix",
  "nom": "Eugène Delacroix",
  "vie": "1798-1863",
  "role": "Peintre du romantisme",
  "oeuvreMontree": "La Liberté guidant le peuple",
  "oeuvres": [
   "La Liberté guidant le peuple",
   "Scènes des massacres de Scio",
   "La Mort de Sardanapale"
  ],
  "fait": "Couleurs vives, mouvement, passion : il ouvre la voie aux peintres modernes.",
  "indice": "Une femme brandit le drapeau tricolore sur une barricade : La Liberté guidant le peuple.",
  "questions": [
   171,
   168
  ],
  "img": "images/culture/delacroix.jpg",
  "credit": {
   "auteur": "Eugène Delacroix",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Eug%C3%A8ne_Delacroix_-_La_libert%C3%A9_guidant_le_peuple.jpg"
  }
 },
 {
  "id": "cezanne",
  "nom": "Paul Cézanne",
  "vie": "1839-1906",
  "role": "Peintre, précurseur de l'art moderne",
  "oeuvreMontree": "La Montagne Sainte-Victoire",
  "oeuvres": [
   "Les Joueurs de cartes",
   "Montagne Sainte-Victoire",
   "Pommes et oranges"
  ],
  "fait": "Il peint avec des formes géométriques et pose les bases du cubisme.",
  "indice": "Une montagne faite de formes simples, comme des blocs : la Sainte-Victoire.",
  "questions": [
   188,
   168
  ],
  "img": "images/culture/cezanne.jpg",
  "credit": {
   "auteur": "Paul Cézanne",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:La_Montagne_Sainte-Victoire_vue_de_la_carri%C3%A8re_Bib%C3%A9mus,_par_Paul_C%C3%A9zanne.jpg"
  }
 },
 {
  "id": "monet",
  "nom": "Claude Monet",
  "vie": "1840-1926",
  "role": "Peintre impressionniste",
  "oeuvreMontree": "Les Nymphéas",
  "oeuvres": [
   "Impression, Soleil levant",
   "Les Nymphéas",
   "La Gare Saint-Lazare"
  ],
  "fait": "L'impressionnisme tient son nom de son tableau Impression, Soleil levant.",
  "indice": "Des fleurs d'eau qui flottent dans la lumière : les Nymphéas.",
  "questions": [
   175,
   168
  ],
  "img": "images/culture/monet.jpg",
  "credit": {
   "auteur": "Merryjack (photo du tableau)",
   "licence": "CC BY 4.0",
   "licenceUrl": "https://creativecommons.org/licenses/by/4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Claude_Monet,_Nympheas_(Waterlilies)_c_1914-17_Giverny_-_Flickr_-_JC_Merriman.jpg"
  }
 },
 {
  "id": "renoir",
  "nom": "Auguste Renoir",
  "vie": "1841-1919",
  "role": "Peintre impressionniste",
  "oeuvreMontree": "Bal du moulin de la Galette",
  "oeuvres": [
   "Le Déjeuner des canotiers",
   "Bal du moulin de la Galette",
   "La Balançoire"
  ],
  "fait": "Il peint des scènes joyeuses de la vie quotidienne, en pleine lumière.",
  "indice": "Une fête en plein air, on danse au soleil : la douceur de vivre.",
  "questions": [
   191,
   168
  ],
  "img": "images/culture/renoir.jpg",
  "credit": {
   "auteur": "Pierre-Auguste Renoir",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Pierre-Auguste_Renoir,_Le_Moulin_de_la_Galette.jpg"
  }
 },
 {
  "id": "debussy",
  "nom": "Claude Debussy",
  "vie": "1862-1918",
  "role": "Compositeur",
  "oeuvreMontree": "",
  "oeuvres": [
   "Clair de Lune",
   "Prélude à l'après-midi d'un faune",
   "La Mer"
  ],
  "fait": "Considéré comme le père de la musique moderne.",
  "indice": "Un grand front, une barbe noire : le compositeur de Clair de Lune.",
  "questions": [
   190
  ],
  "img": "images/culture/debussy.jpg",
  "credit": {
   "auteur": "Nadar",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Claude_Debussy_ca_1908,_foto_av_F%C3%A9lix_Nadar.jpg"
  }
 },
 {
  "id": "piaf",
  "nom": "Édith Piaf",
  "vie": "1915-1963",
  "role": "Chanteuse",
  "oeuvreMontree": "",
  "oeuvres": [
   "La vie en rose",
   "L'Hymne à l'amour",
   "La Foule"
  ],
  "fait": "Surnommée « la Môme Piaf », une icône de la chanson française.",
  "indice": "Une petite femme qui rit, cheveux bouclés : La vie en rose.",
  "questions": [],
  "img": "images/culture/piaf.jpg",
  "credit": {
   "auteur": "Studio Harcourt",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Piaf_Harcourt_1946_2.jpg"
  }
 },
 {
  "id": "rodin",
  "nom": "Auguste Rodin",
  "vie": "1840-1917",
  "role": "Sculpteur",
  "oeuvreMontree": "Le Penseur",
  "oeuvres": [
   "Le Penseur",
   "Le Baiser",
   "La Porte de l'Enfer"
  ],
  "fait": "Il révolutionne la sculpture ; un musée lui est consacré à Paris.",
  "indice": "Un homme assis, le menton sur la main, qui réfléchit : Le Penseur.",
  "questions": [
   189
  ],
  "img": "images/culture/rodin.jpg",
  "credit": {
   "auteur": "Auguste Rodin",
   "licence": "CC0",
   "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
   "source": "https://commons.wikimedia.org/wiki/File:Le_Penseur_Mus%C3%A9e_Rodin_Paris_S.1295.jpg"
  }
 },
 {
  "id": "claudel",
  "nom": "Camille Claudel",
  "vie": "1864-1943",
  "role": "Sculptrice",
  "oeuvreMontree": "La Valse",
  "oeuvres": [
   "La Valse",
   "La vieille Hélène",
   "Femme accroupie"
  ],
  "fait": "Ses sculptures expriment la douleur, l'amour, la solitude.",
  "indice": "Deux danseurs enlacés qui tournent : La Valse.",
  "questions": [],
  "img": "images/culture/claudel.jpg",
  "credit": {
   "auteur": "Pierre André Leclercq (photo de la sculpture)",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Camille_Claudel,_%22La_Valse%22,_1889-1905,_bronze_fonte_(1).jpg"
  }
 },
 {
  "id": "chagall",
  "nom": "Marc Chagall",
  "vie": "1887-1985",
  "role": "Peintre devenu français",
  "oeuvreMontree": "",
  "oeuvres": [
   "La Vie",
   "Plafond de l'Opéra Garnier",
   "La Guerre"
  ],
  "fait": "Né en Russie, français en 1937 ; il peint le plafond de l'Opéra Garnier (1962).",
  "indice": "Un homme venu de Russie, pinceau en tête : le plafond coloré de l'Opéra Garnier.",
  "questions": [],
  "img": "images/culture/chagall.jpg",
  "credit": {
   "auteur": "Carl Van Vechten",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Portrait_of_Marc_Chagall,_1941.jpg"
  }
 },
 {
  "id": "baker",
  "nom": "Joséphine Baker",
  "vie": "1906-1975",
  "role": "Artiste devenue française, résistante",
  "oeuvreMontree": "",
  "oeuvres": [
   "J'ai deux amours",
   "La Sirène des Tropiques"
  ],
  "fait": "Française en 1937, résistante pendant la guerre ; entrée au Panthéon le 30 novembre 2021.",
  "indice": "Une vedette élégante des années 1940 : chanteuse, puis agent secret de la France libre.",
  "questions": [],
  "img": "images/culture/baker.jpg",
  "credit": {
   "auteur": "Studio Harcourt",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Baker_Harcourt_1940.jpg"
  }
 },
 {
  "id": "curie",
  "nom": "Marie Curie",
  "vie": "1867-1934",
  "role": "Physicienne et chimiste",
  "oeuvreMontree": "",
  "oeuvres": [],
  "fait": "Née en Pologne, pionnière de la radioactivité, double prix Nobel.",
  "indice": "Une femme en noir au regard sérieux : la scientifique aux deux prix Nobel.",
  "questions": [
   170
  ],
  "img": "images/culture/curie.jpg",
  "credit": {
   "auteur": "Henri Manuel",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Marie_Curie_c._1920s.jpg"
  }
 },
 {
  "id": "rouget",
  "nom": "Rouget de Lisle",
  "vie": "1760-1836",
  "role": "Compositeur de La Marseillaise",
  "oeuvreMontree": "Rouget de Lisle chantant la Marseillaise (Isidore Pils)",
  "oeuvres": [],
  "fait": "Il compose La Marseillaise en 1792, devenue l'hymne national.",
  "indice": "Un homme debout chante, les autres l'écoutent, émus : la première Marseillaise.",
  "questions": [
   178,
   1
  ],
  "img": "images/culture/rouget.jpg",
  "credit": {
   "auteur": "Isidore Pils",
   "licence": "Domaine public",
   "licenceUrl": "",
   "source": "https://commons.wikimedia.org/wiki/File:Pils_-_Rouget_de_Lisle_chantant_la_Marseillaise.jpg"
  }
 }
];
