// Généré par outils/construire_catalogue.py — ne pas modifier à la main.
// Résumés audio, quiz et fiches générés avec Gemini Notebook (NotebookLM).
const RESUMES = [
 {
  "slug": "essentiel",
  "titre": "L'essentiel de l'examen civique",
  "description": "Podcast de révision sur tout le site : régimes et constitutions depuis 1789, dates civiques, institutions de la Ve République, régions de 2016, symboles et valeurs, format de l'examen.",
  "date": "2026-12-06",
  "ordre": 1,
  "audio_plan": 1,
  "audio": "resumes/essentiel/audio.m4a",
  "duree": 846,
  "quiz": [
   {
    "q": "Parmi les textes constitutionnels français de la période révolutionnaire, l'un d'entre eux a été officiellement adopté par référendum mais n'a jamais été mis en application dans les faits. De quel texte s'agit-il ?",
    "indice": "Considérez le texte rédigé sous le régime de la Convention nationale durant la période de la Terreur.",
    "choix": [
     {
      "t": "La Constitution de 1793 (an I)",
      "ok": true,
      "pourquoi": "Bien qu'approuvée par référendum sous la Convention, son application a été suspendue dès octobre 1793 en raison de l'état de guerre jusqu'à l'établissement de la paix."
     },
     {
      "t": "La Constitution de 1791",
      "ok": false,
      "pourquoi": "Ce texte instaurant la monarchie constitutionnelle a bel et bien été appliqué jusqu'à la chute de la royauté le 10 août 1792."
     },
     {
      "t": "La Constitution de l'an III (1795)",
      "ok": false,
      "pourquoi": "Cette constitution a instauré le régine du Directoire avec son exécutif à cinq membres et deux chambres, restant en vigueur jusqu'au coup d'État de Bonaparte en 1799."
     },
     {
      "t": "La Charte constitutionnelle de 1814",
      "ok": false,
      "pourquoi": "Il s'agit d'un texte octroyé par le roi Louis XVIII sous la Première et la Seconde Restauration, qui a été appliqué et non soumis à un référendum populaire."
     }
    ]
   },
   {
    "q": "Un projet de loi vient d'être voté par le Parlement mais n'a pas encore été promulgué. Selon les règles de la Ve République, quelles autorités ou groupes d'élus disposent du droit de saisir le Conseil constitutionnel pour vérifier la conformité du texte avec la Constitution ?",
    "indice": "Pensez aux plus hautes figures de l'exécutif, du législatif, ainsi qu'au seuil minimal de parlementaires requis.",
    "choix": [
     {
      "t": "Le Président de la République, le Premier ministre, les présidents des assemblées ou au moins 60 députés ou 60 sénateurs.",
      "ok": true,
      "pourquoi": "Ces autorités institutionnelles et minorités parlementaires détiennent l'initiative exclusive de la saisine a priori du Conseil constitutionnel avant la promulgation de la loi."
     },
     {
      "t": "Le Premier président de la Cour de cassation et le Vice-président du Conseil d'État agissant conjointement.",
      "ok": false,
      "pourquoi": "Ces deux hauts magistrats interviennent uniquement dans la transmission des Questions prioritaires de constitutionnalité (QPC) pour des lois déjà promulguées."
     },
     {
      "t": "Tout citoyen français ayant réuni une pétition d'au moins 100 000 signatures validée par le CESE.",
      "ok": false,
      "pourquoi": "Le Conseil économique, social et environnemental peut être saisi par pétition citoyenne, mais il n'a pas le pouvoir d'invoquer un contrôle de constitutionnalité des lois."
     },
     {
      "t": "Les conseillers régionaux issus d'au moins trois conseils régionaux distincts.",
      "ok": false,
      "pourquoi": "Les conseils régionaux sont des collectivités territoriales locales qui n'ont aucune compétence pour saisir le juge constitutionnel national."
     }
    ]
   },
   {
    "q": "Si un justiciable souhaite contester une décision prise par une administration publique (par exemple un préfet ou un maire), vers quel ordre de juridiction et quelle plus haute instance doit-il se tourner en dernier ressort ?",
    "indice": "Distinguez l'ordre judiciaire (privé/pénal) de l'ordre spécialisé dans les affaires publiques et créé sous le Consulat en 1799.",
    "choix": [
     {
      "t": "L'ordre administratif, dont le sommet est le Conseil d'État.",
      "ok": true,
      "pourquoi": "Le Conseil d'État constitue la juridiction suprême pour trancher en dernier ressort les litiges opposant les citoyens ou personnes morales aux administrations publiques."
     },
     {
      "t": "L'ordre judiciaire, dont la plus haute instance est la Cour de cassation.",
      "ok": false,
      "pourquoi": "La Cour de cassation traite exclusivement des affaires relevant du droit civil et pénal, et non des litiges de droit public administratif."
     },
     {
      "t": "Le Tribunal des conflits.",
      "ok": false,
      "pourquoi": "Cette juridiction spécifique intervient uniquement pour arbitrer les désaccords d'attribution de compétence entre l'ordre judiciaire et l'ordre administratif."
     },
     {
      "t": "Le Conseil supérieur de la magistrature.",
      "ok": false,
      "pourquoi": "Cet organe garantit l'indépendance de la justice et intervient dans la discipline/nomination des magistrats, sans juger les affaires des citoyens."
     }
    ]
   },
   {
    "q": "Parmi les événements et réformes suivants, lesquels ont été adoptés spécifiquement durant la IIe République (1848-1852) ou sous le Gouvernement provisoire de la République française (1844-1946) ?",
    "indice": "Sélectionnez les avancées historiques promulguées soit au milieu du XIXe siècle (1848), soit dans le contexte immédiat de la fin de la Seconde Guerre mondiale (1944-1945).",
    "choix": [
     {
      "t": "L'abolition définitive de l'esclavage décrétée grâce à Victor Schœlcher en 1848.",
      "ok": true,
      "pourquoi": "Le décret d'abolition de l'esclavage a été signé le 27 avril 1848 sous l'impulsion du gouvernement provisoire de la IIe République."
     },
     {
      "t": "L'ordonnance du 21 avril 1944 accordant le droit de vote aux femmes.",
      "ok": true,
      "pourquoi": "Le droit de vote et d'éligibilité des femmes a été instauré sous le GPRF avant d'être exercé pour la première fois en 1945."
     },
     {
      "t": "La création de la Sécurité sociale en 1945.",
      "ok": true,
      "pourquoi": "La fondation de la Sécurité sociale constitue une avancée majeure promulguée à la Libération sous le Gouvernement provisoire."
     },
     {
      "t": "L'abaissement de l'âge de la majorité civique de 21 ans à 18 ans en 1974.",
      "ok": false,
      "pourquoi": "Cette mesure modifiant l'âge de la majorité a été votée sous la Ve République le 5 juillet 1974."
     }
    ]
   },
   {
    "q": "Depuis l'entrée en vigueur de la réforme territoriale du 1er janvier 2016 (loi de 2015), combien la France compte-t-elle au total de régions administratives sur l'ensemble de son territoire métropolitain et d'outre-mer ?",
    "indice": "Additionnez le nombre restreint de régions métropolitaines issues des fusions régionales de 2016 avec les 5 territoires ultra-marins ayant ce statut.",
    "choix": [
     {
      "t": "18 régions (13 métropolitaines et 5 d'outre-mer)",
      "ok": true,
      "pourquoi": "La réforme a réduit le nombre de régions métropolitaines de 22 à 13, lesquelles s'ajoutent aux 5 régions d'outre-mer pour former un total de 18."
     },
     {
      "t": "22 régions (17 métropolitaines et 5 d'outre-mer)",
      "ok": false,
      "pourquoi": "Le chiffre de 22 représentait l'ancien nombre de régions en métropole avant la fusion du 1er janvier 2016."
     },
     {
      "t": "13 régions (13 métropolitaines uniquement, l'outre-mer ayant un statut distinct)",
      "ok": false,
      "pourquoi": "Bien qu'il y ait 13 régions en métropole, les 5 collectivités d'outre-mer concernées (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte) sont également des régions à part entière."
     },
     {
      "t": "15 régions (10 métropolitaines et 5 d'outre-mer)",
      "ok": false,
      "pourquoi": "Ce décompte sous-estime le nombre réel de régions métropolitaines subsistant après les regroupements régionaux de 2016."
     }
    ]
   },
   {
    "q": "Lors du processus d'élaboration d'une loi, si une désaccord persiste entre l'Assemblée nationale et le Sénat après plusieurs lectures (la navette parlementaire), de quelle manière la Constitution de la Ve République permet-elle de trancher la décision ?",
    "indice": "Réfléchissez à la chambre parlementaire qui bénéficie de la légitimité démocratique directe du peuple.",
    "choix": [
     {
      "t": "L'Assemblée nationale peut donner le dernier mot si le Gouvernement le lui demande.",
      "ok": true,
      "pourquoi": "En raison de son élection au suffrage universel direct, l'Assemblée nationale prévaut sur le Sénat en cas de désaccord final à la demande du Gouvernement."
     },
     {
      "t": "Le Président du Sénat et le Président de l'Assemblée nationale tranchent conjointement à huis clos.",
      "ok": false,
      "pourquoi": "Le texte ne peut pas être arbitré par une décision privée de leurs deux présidents, mais nécessite une procédure législative publique."
     },
     {
      "t": "Le Conseil constitutionnel rédige une version de compromis que les deux chambres doivent accepter.",
      "ok": false,
      "pourquoi": "Le Conseil constitutionnel ne rédige pas les lois et n'intervient pas dans le travail d'écriture parlementaire."
     },
     {
      "t": "Le projet de loi est automatiquement rejeté et ne peut pas faire l'objet d'un nouveau vote avant 3 ans.",
      "ok": false,
      "pourquoi": "La Constitution évite le blocage institutionnel en octroyant la priorité décisionnelle à la chambre basse élue au suffrage direct."
     }
    ]
   },
   {
    "q": "Consacré par le référendum du 24 septembre 2000 et appliqué dès 2002, le terme ___ désigne le mandat présidentiel de 5 ans en France, venu remplacer le septennat.",
    "indice": "Ce mot dérivé du latin indique une durée fixée à cinq années.",
    "reponse": "quinquennat",
    "acceptees": [
     "quinquennat",
     "le quinquennat",
     "Quinquennat"
    ],
    "pourquoi": "Le terme « quinquennat » désigne spécifiquement la période de mandat de cinq ans attribuée au Président de la République suite à la réforme constitutionnelle de 2000."
   },
   {
    "q": "De quelle manière l'histoire politique et le droit constitutionnel républicain qualifient-ils le Régime de Vichy (1940–1944) dirigé par le maréchal Pétain ?",
    "indice": "Pensez au statut de légitimité accordé par le Général de Gaulle et le GPRF aux actes constitutionnels de 1940 à la Libération.",
    "choix": [
     {
      "t": "Un régime d'exception autoritaire non reconnu comme légitime, la République étant réputée n'avoir jamais cessé d'exister.",
      "ok": true,
      "pourquoi": "À la Libération, le Gouvernement provisoire a posé le principe que les actes du Régime de Vichy étaient nuls et non avenus, la République n'ayant juridiquement jamais été interrompue."
     },
     {
      "t": "La IVe République par intérim, dont les lois sont restées pleinement valides après la Libération.",
      "ok": false,
      "pourquoi": "La IVe République n'a débuté qu'en 1946 avec une nouvelle Constitution, succédant au Gouvernement provisoire et non au régime de Vichy."
     },
     {
      "t": "Une monarchie constitutionnelle transitoire reconnue par les textes de la IIIe République.",
      "ok": false,
      "pourquoi": "Le Régime de Vichy (« État français ») était une dictature autoritaire de collaboration ayant aboli les institutions républicaines et la devise nationale, sans rétablir de roi."
     },
     {
      "t": "Une simple collectivité locale temporaire sans prérogatives d'État.",
      "ok": false,
      "pourquoi": "Vichy a exercé le pouvoir central de manière autoritaire sur le territoire, bien qu'il ait été déclaré illégitime à la fin de la guerre."
     }
    ]
   },
   {
    "q": "En quoi la loi du 9 décembre 1905 pose-t-elle le principe fondamental de la laïcité dans les institutions publiques françaises ?",
    "indice": "Combinez la neutralité de la puissance publique avec la garantie de liberté offerte à chaque citoyen.",
    "modele": "La loi du 9 décembre 1905 instaure la séparation des Églises et de l'État. Elle garantit la liberté de conscience et le libre exercice des cultes, tout en affirmant la neutralité de l'État qui ne reconnaît, ne salarie ni ne subventionne aucun culte.",
    "pourquoi": "Cette loi équilibre la neutralité absolue de la puissance publique en matière religieuse avec la protection de la liberté individuelle de croyance ou de non-croyance."
   },
   {
    "q": "Dans le cadre du déroulement officiel de l'examen civique en France, quelles sont les contraintes de format, de temps et de résultat minimal requises ?",
    "indice": "Rappelez-vous des chiffres clés issus du guide officiel concernant le nombre de QCM, la durée limite et le pourcentage de réussite exigé.",
    "choix": [
     {
      "t": "40 questions (QCM), 45 minutes maximum, avec un score minimal requis de 32/40 (soit 80 %).",
      "ok": true,
      "pourquoi": "Le format réglementaire de l'examen civique fixe la durée à 45 minutes pour 40 questions à choix multiples, exigeant 80 % de bonnes réponses pour la réussite."
     },
     {
      "t": "50 questions écrites, 60 minutes maximum, avec un score minimal requis de 25/50 (soit 50 %).",
      "ok": false,
      "pourquoi": "Il ne s'agit pas de 50 questions rédigées avec un seuil de 50 %, mais d'un QCM de 40 questions exigeant 80 % de réussite."
     },
     {
      "t": "30 questions (QCM), 30 minutes maximum, avec un score minimal requis de 30/30 (soit 100 %).",
      "ok": false,
      "pourquoi": "L'examen civique comporte 40 questions et tolère jusqu'à 8 erreurs au maximum (32/40 requis)."
     },
     {
      "t": "Un entretien oral de 45 minutes portant sur les 5 thématiques sans questionnaire écrit.",
      "ok": false,
      "pourquoi": "L'examen civique évalué par ces chiffres clés prend la forme d'un QCM écrit et non d'un entretien oral."
     }
    ]
   },
   {
    "q": "Parmi les institutions et autorités indépendantes suivantes de la Ve République, lesquelles ne rendent pas de jugements juridictionnels mais exercent un rôle de conseil, de consultation ou de protection des droits ?",
    "indice": "Distinguez les organes qui rendent des décisions de justice impératives de ceux qui émettent des avis, veillent à l'indépendance ou assistent le citoyen sans juger le fond d'un litige.",
    "choix": [
     {
      "t": "Le Défenseur des droits, qui protège gratuitement les citoyens face aux dysfonctionnements administratifs et aux discriminations.",
      "ok": true,
      "pourquoi": "Inscrit à l'article 71-1 de la Constitution depuis 2008, il s'agit d'une autorité indépendante chargée d'aider les citoyens en dehors de la voie judiciaire tranchant des litiges."
     },
     {
      "t": "Le Conseil économique, social et environnemental (CESE), qui représente la société civile et donne des avis au Gouvernement et au Parlement.",
      "ok": true,
      "pourquoi": "Le CESE est une assemblée consultative qui émet des avis pour éclairer la décision publique sans voter de lois ni rendre de jugements."
     },
     {
      "t": "Le Conseil supérieur de la magistrature (CSM), qui veille à l'indépendance des juges et donne des avis sur les nominations de magistrats.",
      "ok": true,
      "pourquoi": "Le CSM est l'organe constitutionnel de garantie et de discipline du corps judiciaire sans juger lui-même le contentieux civil ou pénal des citoyens."
     },
     {
      "t": "La Cour de cassation, lorsqu'elle statue sur le respect de la loi dans les affaires civiles ou pénales.",
      "ok": false,
      "pourquoi": "La Cour de cassation est la juridiction suprême de l'ordre judiciaire qui rend des arrêtés juridictionnels."
     }
    ]
   },
   {
    "q": "Quelle est l'origine historique de la composition chromatique du drapeau tricolore français, officiellement adopté sous la Ire République en 1794 ?",
    "indice": "Associez le symbole de la monarchie aux deux couleurs associées à la capitale française pendant les événements de 1789.",
    "choix": [
     {
      "t": "La combinaison du blanc, couleur traditionnelle de la royauté, avec le bleu et le rouge, couleurs de la ville de Paris.",
      "ok": true,
      "pourquoi": "Le symbole associe la couleur royale (blanc) aux couleurs municipales parisiennes (bleu et rouge) portées lors de la Révolution française."
     },
     {
      "t": "La représentation symbolique des trois ordres réuni aux États généraux de 1789.",
      "ok": false,
      "pourquoi": "Les trois ordres de l'Ancien Régime (clergé, noblesse, tiers état) n'ont pas déterminé la création du drapeau tricolore."
     },
     {
      "t": "L'association des couleurs des trois plus grandes régions françaises lors du pacte de la Fédération de 1790.",
      "ok": false,
      "pourquoi": "Le drapeau rassemble le blanc monarchique et les couleurs de Paris, et non celles de provinces ou régions."
     },
     {
      "t": "Un choix décoratif sans portée historique créé sous le Second Empire par Napoléon III.",
      "ok": false,
      "pourquoi": "Le drapeau tricolore a été adopté sous la Révolution française le 15 février 1794 (27 pluviôse an II) et non au XIXe siècle sous Napoléon III."
     }
    ]
   }
  ],
  "fiches": [
   {
    "recto": "Combien de questions comporte l'épreuve du QCM de l'examen civique ?",
    "verso": "40 questions"
   },
   {
    "recto": "Quelle est la durée maximale accordée pour l'examen civique ?",
    "verso": "45 minutes"
   },
   {
    "recto": "Quel est le score minimum requis pour réussir l'examen civique ?",
    "verso": "32/40 (soit 80 % de bonnes réponses)"
   },
   {
    "recto": "Quelles sont les 5 thématiques officielles de l'examen civique ?",
    "verso": "1. Principes et valeurs de la République\n2. Droits et devoirs\n3. Système institutionnel et politique\n4. Histoire, géographie et culture\n5. Vivre dans la société française"
   },
   {
    "recto": "Depuis la réforme territoriale de 2016, combien la France compte-t-elle de régions au total (métropole et outre-mer) ?",
    "verso": "18 régions au total (13 métropolitaines et 5 d'outre-mer)"
   },
   {
    "recto": "Quel est le chef-lieu de la région Hauts-de-France ?",
    "verso": "Lille"
   },
   {
    "recto": "De la fusion de quelles anciennes régions la région Grand Est est-elle issue ?",
    "verso": "L'Alsace, la Champagne-Ardenne et la Lorraine"
   },
   {
    "recto": "Quel est le chef-lieu de la région Nouvelle-Aquitaine ?",
    "verso": "Bordeaux"
   },
   {
    "recto": "Quelles sont les 5 régions d'outre-mer françaises et leurs chefs-lieux ?",
    "verso": "• Guadeloupe : Basse-Terre\n• Martinique : Fort-de-France\n• Guyane : Cayenne\n• La Réunion : Saint-Denis\n• Mayotte : Mamoudzou"
   },
   {
    "recto": "Comment la société de l'Ancien Régime était-elle divisée avant 1789 ?",
    "verso": "En trois ordres : le clergé, la noblesse et le tiers état."
   },
   {
    "recto": "Quelle est la particularité de la Constitution de 1793 (an I) ?",
    "verso": "Elle a été adoptée par référendum sous la Convention, mais n'a JAMAIS été appliquée."
   },
   {
    "recto": "Sous quel régime politique le Code civil a-t-il été créé en 1804 ?",
    "verso": "Le Consulat (sous Napoléon Bonaparte)"
   },
   {
    "recto": "En quoi la Charte constitutionnelle de 1814 diffère-t-elle d'une Constitution classique ?",
    "verso": "C'est une charte octroyée unilatéralement par le roi (Louis XVIII), et non votée par le peuple ou une assemblée."
   },
   {
    "recto": "Quel changement de titre royal intervient sous la Monarchie de Juillet (1830-1848) ?",
    "verso": "Louis-Philippe Ier devient « roi des Français » et non plus « roi de France »."
   },
   {
    "recto": "Quelle République a instauré le suffrage universel masculin et l'abolition définitive de l'esclavage en 1848 ?",
    "verso": "La IIe République"
   },
   {
    "recto": "Quel régime politique a duré 70 ans, constituant la plus longue République de l'histoire de France ?",
    "verso": "La IIIe République (1870–1940)"
   },
   {
    "recto": "Pourquoi le régime de Vichy (1940-1944) n'a-t-il pas été reconnu comme légitime après la Libération ?",
    "verso": "C'était un régime autoritaire de collaboration ayant supprimé la République ; juridiquement, la République est réputée n'avoir jamais cessé d'exister."
   },
   {
    "recto": "Quelle est la forme du texte fondamental de la IIIe République ?",
    "verso": "Il ne s'agissait pas d'une Constitution unique, mais des trois lois constitutionnelles de 1875."
   },
   {
    "recto": "Quelle fut la principale caractéristique de la IVe République qui contribua à sa chute en 1958 ?",
    "verso": "Son instabilité gouvernementale due à un régime strictement parlementaire, accentuée par la guerre d'Algérie."
   },
   {
    "recto": "Quelle est la date d'adoption de la Constitution de la Ve République actuellement en vigueur ?",
    "verso": "Le 4 octobre 1958 (approuvée par référendum le 28 septembre 1958)"
   },
   {
    "recto": "Quel événement historique majeur est associé à la date du 14 juillet 1789 ?",
    "verso": "La prise de la Bastille, symbole de la fin de l'arbitraire royal."
   },
   {
    "recto": "Quand la Déclaration des droits de l'homme et du citoyen (DDHC) a-t-elle été adoptée ?",
    "verso": "Le 26 août 1789"
   },
   {
    "recto": "Grâce aux démarches de quelle personnalité l'abolition de l'esclavage a-t-elle été décrétée le 27 avril 1848 ?",
    "verso": "Victor Schœlcher"
   },
   {
    "recto": "Que prévoyaient les lois Jules Ferry promulguées en 1881 et 1882 ?",
    "verso": "L'instauration de l'école primaire gratuite (1881), puis obligatoire et laïque (1882)."
   },
   {
    "recto": "Quelle est la date de la loi de séparation des Églises et de l'État ?",
    "verso": "Le 9 décembre 1905"
   },
   {
    "recto": "Par quel acte juridique et à quelle date le droit de vote a-t-il été accordé aux femmes en France ?",
    "verso": "Par une ordonnance le 21 avril 1944 (premier vote aux municipales de 1945)."
   },
   {
    "recto": "Depuis quelle année le Président de la République est-il élu au suffrage universel direct ?",
    "verso": "Depuis le référendum du 28 octobre 1962."
   },
   {
    "recto": "En quelle année la majorité civile et électorale a-t-elle été abaissée de 21 à 18 ans ?",
    "verso": "1974 (le 5 juillet 1974)"
   },
   {
    "recto": "Qui est le garde des Sceaux ayant porté la loi d'abolition de la peine de mort le 9 octobre 1981 ?",
    "verso": "Robert Badinter"
   },
   {
    "recto": "Quelle est l'institution créée par Napoléon Ier en 1807 pour vérifier l'usage de l'argent public ?",
    "verso": "La Cour des comptes"
   },
   {
    "recto": "Où réside et siège officiellement le Président de la République française ?",
    "verso": "Au Palais de l'Élysée (Paris 8e)"
   },
   {
    "recto": "Combien de mandats consécutifs le Président de la République peut-il exercer au maximum ?",
    "verso": "Deux mandats consécutifs (quinquennat)"
   },
   {
    "recto": "Quel est le rôle constitutionnel principal du Premier ministre selon l'article 21 ?",
    "verso": "Diriger l'action du Gouvernement et assurer l'exécution des lois."
   },
   {
    "recto": "Où sont situés les bureaux du Premier ministre ?",
    "verso": "À l'Hôtel de Matignon (Paris 7e)"
   },
   {
    "recto": "Par quel moyen l'Assemblée nationale peut-elle renverser le Gouvernement ?",
    "verso": "En votant une motion de censure."
   },
   {
    "recto": "Quelles sont les deux chambres qui composent le Parlement français ?",
    "verso": "L'Assemblée nationale (chambre basse) et le Sénat (chambre haute)."
   },
   {
    "recto": "Combien de députés siègent à l'Assemblée nationale et où se réunissent-ils ?",
    "verso": "577 députés, réunissant au Palais Bourbon (Paris 7e)."
   },
   {
    "recto": "Comment les sénateurs sont-ils élus et pour quelle durée d'exercice ?",
    "verso": "Ils sont élus au suffrage universel INDIRECT par des « grands électeurs » pour un mandat de 6 ans."
   },
   {
    "recto": "En cas de désaccord persistant entre l'Assemblée nationale et le Sénat sur un projet de loi, quelle chambre a le dernier mot ?",
    "verso": "L'Assemblée nationale"
   },
   {
    "recto": "Quelle chambre du Parlement ne peut JAMAIS être dissoute par le Président de la République ?",
    "verso": "Le Sénat"
   },
   {
    "recto": "Quelle est la plus haute juridiction de l'ordre administratif en France ?",
    "verso": "Le Conseil d'État"
   },
   {
    "recto": "Sous quel régime et en quelle année le Conseil d'État a-t-il été créé ?",
    "verso": "En 1799, sous le Consulat (par Napoléon Bonaparte)."
   },
   {
    "recto": "Quel est le rôle exact de la Cour de cassation lors de l'examen d'un litige judiciaire ?",
    "verso": "Elle ne rejuge pas les faits, mais contrôle si la règle de droit a été correctement appliquée."
   },
   {
    "recto": "Quel est le rôle du Tribunal des conflits ?",
    "verso": "Déterminer quelle juridiction (judiciaire ou administrative) est compétente en cas de doute ou de conflit."
   },
   {
    "recto": "Combien de membres composent le Conseil constitutionnel et quelle est la durée de leur mandat ?",
    "verso": "9 membres nommés pour un mandat de 9 ans non renouvelable."
   },
   {
    "recto": "Comment sont désignés les 9 membres du Conseil constitutionnel ?",
    "verso": "3 sont nommés par le Président de la République, 3 par le président de l'Assemblée nationale, et 3 par le président du Sénat."
   },
   {
    "recto": "Qu'est-ce que la QPC (Question prioritaire de constitutionnalité) entrée en vigueur en 2010 ?",
    "verso": "C'est un droit permettant à tout justiciable de soutenir au cours d'un procès qu'une disposition légale porte atteinte aux droits et libertés garantis par la Constitution."
   },
   {
    "recto": "Quelle institution a pour mission garantissant l'indépendance de l'autorité judiciaire et intervenant dans la nomination des magistrats ?",
    "verso": "Le Conseil supérieur de la magistrature (CSM)"
   },
   {
    "recto": "Quelle assemblée consultative réunit 175 conseillers issus de la société civile (syndicats, associations, entreprises) au Palais d'Iéna ?",
    "verso": "Le CESE (Conseil économique, social et environnemental)"
   },
   {
    "recto": "Quelles sont les caractéristiques du mandat du Défenseur des droits ?",
    "verso": "Il est nommé par le Président de la République pour un mandat de 6 ans non renouvelable et peut être saisi gratuitement par tout citoyen."
   },
   {
    "recto": "En quelle année les départements ont-ils été créés en France ?",
    "verso": "En 1790 (par l'Assemblée nationale constituante)"
   },
   {
    "recto": "Quelles compétences scolaires clés sont partagées entre communes, départements et régions ?",
    "verso": "• Communes : écoles maternelles et primaires\n• Départements : collèges\n• Régions : lycées"
   },
   {
    "recto": "Que représentent les couleurs du drapeau tricolore français ?",
    "verso": "Le bleu et le rouge représentent les couleurs de la ville de Paris, et le blanc représente la royauté."
   },
   {
    "recto": "Quel coiffure symbolique Marianne porte-t-elle sur les bustes et timbres officiels ?",
    "verso": "Le bonnet phrygien (symbole de la liberté)"
   },
   {
    "recto": "Qui a écrit « La Marseillaise » en 1792 et sous quel titre originel ?",
    "verso": "Rouget de Lisle, sous le titre « Chant de guerre pour l'armée du Rhin »."
   },
   {
    "recto": "Dans quelles Constitutions la devise « Liberté, Égalité, Fraternité » figure-t-elle explicitement ?",
    "verso": "Dans la Constitution de 1848 (IIe République) et dans celle de 1958 (Ve République)."
   },
   {
    "recto": "Quels sont les trois principes fondamentaux définissant la laïcité républicaine en France ?",
    "verso": "La neutralité de l'État envers toutes les religions, la liberté de conscience, et la liberté de culte."
   },
   {
    "recto": "Selon l'article 3 de la Constitution, à qui appartient la souveraineté nationale ?",
    "verso": "Au peuple, qui l'exerce par ses représentants et par la voie du référendum."
   },
   {
    "recto": "Quel texte fondamental établit pour la première fois que sans séparation des pouvoirs, une société n'a point de Constitution ?",
    "verso": "L'article 16 de la Déclaration des droits de l'homme et du citoyen (DDHC) de 1789."
   },
   {
    "recto": "En quelle année l'abolition de la peine de mort a-t-elle été inscrite dans la Constitution française ?",
    "verso": "En 2007 (article 66-1), après avoir été votée en 1981."
   }
  ]
 },
 {
  "slug": "valeurs",
  "titre": "Principes et valeurs de la République",
  "description": "Devise, symboles, laïcité, langue française et engagement à respecter les principes de la République.",
  "date": "2026-12-08",
  "ordre": 10,
  "partie": "valeurs",
  "audio_plan": 3,
  "elements": {
   "devise": {
    "audio": "resumes/valeurs/devise/audio.m4a",
    "duree": 95
   },
   "laicite": {
    "audio": "resumes/valeurs/laicite/audio.m4a",
    "duree": 114
   },
   "libertes": {
    "audio": "resumes/valeurs/libertes/audio.m4a",
    "duree": 127
   },
   "symboles": {
    "audio": "resumes/valeurs/symboles/audio.m4a",
    "duree": 110
   }
  },
  "audio": "resumes/valeurs/audio.m4a",
  "duree": 78,
  "quiz": [
   {
    "q": "En quelle année la devise « Liberté, Égalité, Fraternité » a-t-elle été adoptée officiellement sous la IIe République ?",
    "indice": "Réfléchissez à la période de la IIe République au XIXe siècle.",
    "choix": [
     {
      "t": "En 1848",
      "ok": true,
      "pourquoi": "La devise trouve ses origines lors de la Révolution de 1789, mais c'est sous la IIe République en 1848 qu'elle est officiellement adoptée comme symbole républicain."
     },
     {
      "t": "En 1789",
      "ok": false,
      "pourquoi": "L'année 1789 marque la Révolution française et l'émergence des concepts de la devise, mais son officialisation formelle est intervenue plus tard."
     },
     {
      "t": "En 1905",
      "ok": false,
      "pourquoi": "L'année 1905 est associée à la loi de séparation des Églises et de l'État, et non à l'adoption de la devise nationale."
     },
     {
      "t": "En 1958",
      "ok": false,
      "pourquoi": "La Constitution de 1958 consacre à nouveau la devise républicaine, mais celle-ci était déjà officielle depuis le XIXe siècle."
     }
    ]
   },
   {
    "q": "Dans un hôpital public, un professionnel de santé refuse de prendre en charge un patient en raison de son origine ou de sa religion. Quelle est la règle applicable selon le droit français ?",
    "indice": "Pensez aux principes d'égalité de traitement et d'accès universel aux services publics.",
    "choix": [
     {
      "t": "Ce refus constitue une discrimination interdite par la loi et passible de sanctions.",
      "ok": true,
      "pourquoi": "Le principe d'égalité devant les services publics interdit strictement de refuser un soin ou une prestation en fonction de l'origine, de la religion ou du handicap."
     },
     {
      "t": "Ce refus est autorisé si le professionnel exprime une conviction personnelle.",
      "ok": false,
      "pourquoi": "Les agents du service public sont tenus de délivrer les soins à tous les usagers sans faire prévaloir leurs opinions personnelles."
     },
     {
      "t": "Ce refus est légal si le patient ne possède pas la nationalité française.",
      "ok": false,
      "pourquoi": "L'accès aux services publics fondamentaux comme la santé est garanti à toute personne présente sur le territoire, indépendamment de sa nationalité."
     },
     {
      "t": "Ce refus est toléré si l'établissement modifie son règlement intérieur.",
      "ok": false,
      "pourquoi": "La loi supérieure interdit à tout service public de restreindre l'accès aux usagers sur des critères discriminatoires."
     }
    ]
   },
   {
    "q": "Que symbolisait l'association des trois couleurs (bleu, blanc, rouge) lors de la création du drapeau tricolore français ?",
    "indice": "Rappelez-vous la combinaison entre la capitale révolutionnaire et la couleur traditionnelle du souverain.",
    "choix": [
     {
      "t": "L'alliance entre la ville de Paris (bleu et rouge) et le roi (blanc).",
      "ok": true,
      "pourquoi": "Le bleu et le rouge étaient historiquement les couleurs de la ville de Paris, tandis que le blanc représentait la monarchie ; leur réunion symbolisait l'union de la Nation et du roi."
     },
     {
      "t": "La représentation des trois valeurs de la devise : Liberté, Égalité et Fraternité.",
      "ok": false,
      "pourquoi": "Chaque couleur du drapeau possède une origine historique liée à Paris et au roi, et non une correspondance terme à terme avec la devise."
     },
     {
      "t": "La représentation des trois ordres de la société sous l'Ancien Régime.",
      "ok": false,
      "pourquoi": "Le tiers état, le clergé et la noblesse ne sont pas représentés par les bandes de couleur du drapeau républicain."
     },
     {
      "t": "L'union des territoires du nord, du centre et du sud de la France.",
      "ok": false,
      "pourquoi": "Le drapeau tricolore n'a pas été conçu à partir d'un découpage géographique des régions françaises."
     }
    ]
   },
   {
    "q": "Que dispose la loi du 9 décembre 1905 concernant le financement des cultes par la République ?",
    "indice": "Pensez aux conséquences financières directes du principe de séparation entre les religions et l'État.",
    "choix": [
     {
      "t": "L'État ne salarie ni ne subventionne aucun culte.",
      "ok": true,
      "pourquoi": "La loi de 1905 établit la séparation des Églises et de l'État, ce qui implique que la puissance publique ne verse plus de traitements ni de subventions aux organisations religieuses."
     },
     {
      "t": "L'État salarie l'ensemble des ministres des cultes pratiqués en France.",
      "ok": false,
      "pourquoi": "Avant 1905, certains cultes reconnus bénéficiaient de traitements publics, mais la loi de séparation a mis fin à ce régime."
     },
     {
      "t": "L'État attribue des subventions en fonction du nombre de fidèles déclarés.",
      "ok": false,
      "pourquoi": "Le principe de neutralité interdit à l'État de comptabiliser ou de financer les cultes selon leur importance numérique."
     },
     {
      "t": "L'État finance la construction de tous les nouveaux lieux de culte.",
      "ok": false,
      "pourquoi": "Les organisations religieuses doivent pourvoir elles-mêmes au financement de leurs édifices depuis la loi de 1905."
     }
    ]
   },
   {
    "q": "Une agente travaillant au guichet d'une mairie souhaite porter un signe religieux visible pendant ses heures de service. Que prévoient les règles de la laïcité ?",
    "indice": "Distinguez les règles s'appliquant aux agents du service public de celles s'appliquant aux simples usagers.",
    "choix": [
     {
      "t": "L'agente doit respecter une stricte neutralité et ne peut pas afficher ses convictions religieuses.",
      "ok": true,
      "pourquoi": "Les personnels exerçant au sein d'un service public ont un devoir de neutralité stricte et ne doivent manifester aucune opinion religieuse ou politique dans leurs fonctions."
     },
     {
      "t": "L'agente est libre de porter ce signe si les usagers du guichet sont d'accord.",
      "ok": false,
      "pourquoi": "Le devoir de neutralité s'impose à l'agent public en toutes circonstances, sans dépendre de l'opinion des usagers présents."
     },
     {
      "t": "L'agente peut afficher sa religion à condition d'exécuter ses tâches avec courtoisie.",
      "ok": false,
      "pourquoi": "La courtoisie professionnelle ne dispense pas l'agent de respecter l'interdiction du port de signes religieux ostensibles."
     },
     {
      "t": "L'agente est autorisée à manifester ses croyances uniquement les jours de fêtes religieuses.",
      "ok": false,
      "pourquoi": "L'obligation de neutralité religieuse s'applique de manière continue durant tout le temps de travail des agents publics."
     }
    ]
   },
   {
    "q": "En quelle année La Marseillaise est-elle devenue définitivement l'hymne national officiel de la France ?",
    "indice": "Considérez la période d'enracinement des grands symboles républicains à la fin du XIXe siècle.",
    "choix": [
     {
      "t": "En 1879, durant la IIIe République.",
      "ok": true,
      "pourquoi": "Composé pendant la Révolution, ce chant est devenu définitivement l'hymne national français sous la IIIe République en 1879."
     },
     {
      "t": "En 1792, dès son écriture par Rouget de Lisle.",
      "ok": false,
      "pourquoi": "En 1792, le chant s'intitulait « Chant de guerre pour l'armée du Rhin » et n'a été reconnu comme hymne définitif qu'au XIXe siècle."
     },
     {
      "t": "En 1830, lors de son arrangement pour orchestre par Berlioz.",
      "ok": false,
      "pourquoi": "L'adaptation par le compositeur Berlioz a contribué à la notoriété du chant, mais n'a pas constitué son adoption officielle."
     },
     {
      "t": "En 1958, lors de l'adoption de la Constitution actuelle.",
      "ok": false,
      "pourquoi": "La Constitution de 1958 confirme le statut d'hymne national, mais l'officialisation remontait déjà à la IIIe République."
     }
    ]
   },
   {
    "q": "Lors d'une élection, un parti politique présente une liste de candidats qui ne respecte pas l'obligation de parité entre les femmes et les hommes. Quelle conséquence la loi prévoit-elle ?",
    "indice": "Pensez au type de sanction appliquée aux partis politiques pour les inciter au respect de la parité.",
    "choix": [
     {
      "t": "Le parti politique s'expose à une pénalité financière sous forme d'amende.",
      "ok": true,
      "pourquoi": "La loi sur la parité politique votée en 2000 contraint les partis à présenter autant d'hommes que de femmes sous peine de sanctions financières."
     },
     {
      "t": "La liste des candidats est automatiquement supprimée du scrutin.",
      "ok": false,
      "pourquoi": "La sanction prévue par le législateur pour encourager la parité repose sur des retenues financières et non sur la disqualification de la liste."
     },
     {
      "t": "Les candidats hommes de la liste voient leurs voix divisées par deux.",
      "ok": false,
      "pourquoi": "Le Code électoral garantit la valeur égale de chaque bulletin de vote déposé dans l'urne."
     },
     {
      "t": "Aucune mesure n'est appliquée car la parité est un simple principe indicatif.",
      "ok": false,
      "pourquoi": "Des règles légales contraignantes imposent le respect de la parité sous peine d'amendes financières."
     }
    ]
   },
   {
    "q": "Quelles sont les deux dates fondatrices commémorées chaque année lors de la fête nationale du 14 juillet ?",
    "indice": "Cherchez deux événements survenus au début de la Révolution française à un an d'intervalle.",
    "choix": [
     {
      "t": "La prise de la Bastille (1789) et la Fête de la Fédération (1790).",
      "ok": true,
      "pourquoi": "Instauré en 1880, le 14 juillet commémore la prise de la Bastille du 14 juillet 1789 et le rassemblement d'unité nationale du 14 juillet 1790."
     },
     {
      "t": "L'adoption de la Déclaration des droits de l'homme (1789) et la loi de 1905.",
      "ok": false,
      "pourquoi": "Ces événements majeurs de l'histoire républicaine ne sont pas la raison d'être de la date du 14 juillet."
     },
     {
      "t": "L'abolition des privilèges (1789) et la proclamation de la Ière République (1792).",
      "ok": false,
      "pourquoi": "L'abolition des privilèges s'est déroulée la nuit du 4 août 1789 et la République a été proclamée en septembre 1792."
     },
     {
      "t": "La fin de la Première Guerre mondiale (1918) et la Libération de Paris (1944).",
      "ok": false,
      "pourquoi": "L'armistice de 1918 est commémoré le 11 novembre et ne correspond pas au choix de la fête nationale opéré en 1880."
     }
    ]
   },
   {
    "q": "Dans un collège public, que précise la Charte de la laïcité à l'école concernant les enseignements et les croyances des élèves ?",
    "indice": "Rappelez-vous le principe de l'autorité des programmes laïques face aux convictions individuelles.",
    "choix": [
     {
      "t": "Aucun élève ne peut invoquer une conviction religieuse pour contester un cours du programme.",
      "ok": true,
      "pourquoi": "Les enseignements scolaires sont laïques, et la Charte interdit de refuser de suivre une partie du programme au nom de croyances personnelles."
     },
     {
      "t": "Un élève peut se faire dispenser d'un cours s'il apporte un mot de ses parents.",
      "ok": false,
      "pourquoi": "Le suivi de l'ensemble des enseignements obligatoires s'impose à tous les élèves sans dispense religieuse."
     },
     {
      "t": "L'enseignant doit modifier le cours si un sujet heurte la foi d'un élève.",
      "ok": false,
      "pourquoi": "Aucun sujet n'est exclu par principe des programmes scientifiques et pédagogiques établis par l'Éducation nationale."
     },
     {
      "t": "Les élèves choisissent librement les matières qu'ils souhaitent étudier selon leurs principes.",
      "ok": false,
      "pourquoi": "L'accès à une culture commune et partagée nécessite le respect de l'assiduité à tous les cours programmés."
     }
    ]
   },
   {
    "q": "Quelle est la conséquence pour une personne étrangère qui refuse de signer le contrat d'engagement à respecter les principes de la République lors d'une demande de titre de séjour ?",
    "indice": "Pensez au caractère strictement obligatoire de ce document pour l'intégration et le séjour en France.",
    "choix": [
     {
      "t": "Le titre de séjour ne peut pas lui être délivré ni renouvelé.",
      "ok": true,
      "pourquoi": "La signature et le respect du contrat d'engagement républicain constituent des conditions obligatoires pour l'obtention ou le renouvellement de tout titre de séjour."
     },
     {
      "t": "La personne doit payer une taxe administrative supplémentaire.",
      "ok": false,
      "pourquoi": "Le respect des principes républicains est un engagement juridique fondamental qui ne peut faire l'objet d'un règlement financier."
     },
     {
      "t": "Le titre de séjour est accordé mais pour une durée réduite à trois mois.",
      "ok": false,
      "pourquoi": "L'absence de signature du contrat empêche la délivrance du document de séjour, sans possibilité d'aménagement temporel."
     },
     {
      "t": "La personne conserve son titre mais perd son droit de travailler en France.",
      "ok": false,
      "pourquoi": "Le contrat conditionne directement l'accès au titre de séjour lui-même et à l'ensemble des droits associés."
     }
    ]
   },
   {
    "q": "En France, un journal publie une caricature se moquant d'une religion. Comment cette publication est-elle considérée selon le droit français ?",
    "indice": "Faites la différence entre la critique d'une croyance ou religion et l'injure visant directement des personnes.",
    "choix": [
     {
      "t": "Elle est autorisée au nom de la liberté d'expression, car le blasphème n'est pas un délit.",
      "ok": true,
      "pourquoi": "La liberté d'expression protège le droit de critiquer ou de satiriser les religions et dogmes, le délit de blasphème n'existant pas dans le droit français."
     },
     {
      "t": "Elle constitue un délit pénal passible d'une fermeture immédiate de l'imprimerie.",
      "ok": false,
      "pourquoi": "Le droit français ne pénalise pas la critique des idées ou des doctrines religieuses."
     },
     {
      "t": "Elle nécessite l'autorisation préalable des autorités de la religion concernée.",
      "ok": false,
      "pourquoi": "Dans une République laïque, la liberté de la presse ne dépend pas de l'accord des institutions religieuses."
     },
     {
      "t": "Elle est interdite si elle est publiée dans un espace ouvert au public.",
      "ok": false,
      "pourquoi": "La liberté de la presse et d'expression s'exerce librement dans la sphère publique tant qu'elle ne constitue pas une incitation à la haine envers des personnes."
     }
    ]
   },
   {
    "q": "Quel symbole républicain non officiel est fréquemment présent sur les maillots des équipes nationales lors des compétitions sportives ?",
    "indice": "Pensez à l'animal historiquement associé à la représentation des sportifs français.",
    "choix": [
     {
      "t": "Le coq.",
      "ok": true,
      "pourquoi": "Le coq est un symbole populaire et traditionnel de la France qui figure sur les maillots sportifs et sur certains monuments."
     },
     {
      "t": "Le bonnet phrygien.",
      "ok": false,
      "pourquoi": "Le bonnet phrygien est l'attribut de Marianne incarnant la liberté, mais il n'est pas l'emblème porté sur les maillots sportifs."
     },
     {
      "t": "Le faisceau de licteur.",
      "ok": false,
      "pourquoi": "Le faisceau de licteur est un symbole étatique d'origine romaine présent sur des passeports et sceaux officiels."
     },
     {
      "t": "La fleur de lys.",
      "ok": false,
      "pourquoi": "La fleur de lys était l'emblème de la monarchie sous l'Ancien Régime et n'est pas un symbole républicain."
     }
    ]
   }
  ],
  "situations": [
   {
    "q": "Vous vous promenez dans la rue pour aller faire vos courses au marché. Une personne marche à côté de vous en portant un vêtement ou un signe religieux visible (comme une croix, un voile ou une kippa). Que dit la loi française concernant cette situation dans l'espace public ?",
    "indice": "Faites la distinction entre la neutralité imposée aux agents publics et les libertés accordées aux usagers et citoyens dans la rue.",
    "choix": [
     {
      "t": "Le port de signes religieux est autorisé dans l'espace public, tant que cela ne trouble pas l'ordre public et respecte les lois.",
      "ok": true,
      "pourquoi": "Dans les lieux ouverts à tous (rues, marchés, magasins), toute personne bénéficie de la liberté de manifester sa religion, sous réserve de ne pas troubler l'ordre public."
     },
     {
      "t": "Le port de signes religieux est strictement interdit dans la rue, car la laïcité impose une neutralité absolue à tous les citoyens.",
      "ok": false,
      "pourquoi": "Le devoir de neutralité religieuse s'impose aux agents des services publics, mais pas aux particuliers dans l'espace public."
     },
     {
      "t": "Le port d'un signe religieux dans la rue nécessite l'obtention d'une autorisation préalable auprès de la mairie.",
      "ok": false,
      "pourquoi": "La liberté de conscience et de religion s'exerce librement sans démarche ni autorisation administrative préalable."
     },
     {
      "t": "La manifestation visuelle d'une religion est autorisée uniquement à l'intérieur des lieux de culte et interdite sur les trottoirs.",
      "ok": false,
      "pourquoi": "L'espace public comprend les rues et commerces où la liberté d'exprimer sa religion est garantie, hors interdiction de dissimulation du visage."
     }
    ]
   },
   {
    "q": "Vous vous rendez dans une mairie pour renouveler votre carte d'identité. L'agent administratif qui vous accueille au guichet porte un signe religieux très visible. Que prévoit le principe de laïcité dans les services publics ?",
    "indice": "Réfléchissez au rôle des représentants de l'État et à l'impératif d'équité envers tous les usagers.",
    "choix": [
     {
      "t": "L'agent public a l'obligation de respecter une stricte neutralité et ne doit pas afficher ses convictions religieuses dans l'exercice de ses fonctions.",
      "ok": true,
      "pourquoi": "Les personnels travaillant dans les services publics sont soumis au devoir de neutralité afin de garantir un traitement égalitaire de tous les usagers."
     },
     {
      "t": "L'agent public est totalement libre d'afficher ses opinions religieuses tant qu'il reste poli avec les usagers.",
      "ok": false,
      "pourquoi": "La neutralité des agents de l'État n'est pas optionnelle et interdit le port de signes religieux durant le service."
     },
     {
      "t": "L'agent peut porter un signe religieux uniquement s'il travaille dans un bureau fermé sans contact avec le public.",
      "ok": false,
      "pourquoi": "Le principe de neutralité s'applique à l'ensemble des agents du service public, qu'ils soient en contact direct avec les usagers ou non."
     },
     {
      "t": "L'usager du service public est tenu de porter lui-même un signe neutre pour pouvoir effectuer sa démarche.",
      "ok": false,
      "pourquoi": "Les usagers des services publics conservent leur liberté de conscience et de religion, sous réserve du respect des règles du service (comme la vérification d'identité)."
     }
    ]
   },
   {
    "q": "Un usager se présente aux urgences d'un hôpital public pour recevoir des soins. Un médecin refuse de prendre en charge cet usager en raison de son origine ou de sa religion. Que dit la loi française ?",
    "indice": "Pensez au principe d'égalité des droits sociaux et d'accès aux services publics essentiels.",
    "choix": [
     {
      "t": "La loi interdit de refuser l'accès aux soins ou aux services publics en raison de l'origine ou de la religion ; toute personne malade doit être soignée.",
      "ok": true,
      "pourquoi": "L'égalité devant les services publics interdit toute discrimination basée sur l'origine, la religion ou d'autres critères protégés par la loi."
     },
     {
      "t": "Le médecin a le droit de sélectionner ses patients selon ses convictions personnelles au nom de sa propre liberté de conscience.",
      "ok": false,
      "pourquoi": "Le principe d'égalité d'accès au service public de santé s'impose aux professionnels et proscrit le refus de soin discriminatoire."
     },
     {
      "t": "L'hôpital public peut refuser un usager s'il ne possède pas la nationalité française.",
      "ok": false,
      "pourquoi": "L'accès aux soins d'urgence est garanti à toute personne présente sur le territoire sans distinction de nationalité."
     },
     {
      "t": "La prise en charge est conditionnée à la signature d'un engagement religieux auprès de l'établissement.",
      "ok": false,
      "pourquoi": "Les services publics sont strictement laïques et ne demandent aucun engagement ou appartenance d'ordre religieux."
     }
    ]
   },
   {
    "q": "Un usager se présente dans un bureau de poste la tête et le visage entièrement dissimulés sous une cagoule ou un voile intégral. Un agent lui demande de découvrir son visage. Quelle règle s'applique ?",
    "indice": "Rappelez-vous la législation encadrant la tenue dans l'espace public fondée sur les principes de sécurité et de vivre-ensemble.",
    "choix": [
     {
      "t": "Il est interdit de dissimuler son visage dans l'espace public afin de garantir la sécurité, l'identification et le vivre-ensemble.",
      "ok": true,
      "pourquoi": "La loi interdit la dissimulation du visage dans tous les lieux ouverts au public pour préserver l'égalité, la fraternité et l'ordre public."
     },
     {
      "t": "La dissimulation du visage est toujours autorisée dès lors qu'elle est justifiée par un motif spirituel ou personnel.",
      "ok": false,
      "pourquoi": "La loi sur la dissimulation du visage s'applique de manière générale dans l'espace public, indépendamment des motifs invoqués."
     },
     {
      "t": "L'interdiction de cacher son visage ne concerne que les transports en commun et non les bâtiments administratifs.",
      "ok": false,
      "pourquoi": "L'interdiction couvre l'ensemble de l'espace public, incluant les voies publiques, les commerces et les services publics."
     },
     {
      "t": "Seules les forces de l'ordre ont le droit de demander à une personne de se déplacer à visage découvert.",
      "ok": false,
      "pourquoi": "Les règles d'accès aux services publics imposent de pouvoir vérifier l'identité de l'usager à visage découvert."
     }
    ]
   },
   {
    "q": "Votre enfant est scolarisé dans un collège public. L'un de ses camarades souhaite porter un signe religieux ostensible (très visible) pendant les cours. Que prévoient la loi de 2004 et la Charte de la laïcité à l'école ?",
    "indice": "Pensez aux règles de laïcité spécifiques appliquées aux élèves au sein de l'Éducation nationale publique.",
    "choix": [
     {
      "t": "Il est interdit aux élèves de porter des signes ou vêtements par lesquels ils manifestent ostensiblement une appartenance religieuse dans les écoles publiques.",
      "ok": true,
      "pourquoi": "La loi de 2004 garantit que l'école publique reste un espace neutre, préservé des pressions et consacré à l'apprentissage commun."
     },
     {
      "t": "Les élèves peuvent porter n'importe quel signe religieux si leurs parents ont donné une autorisation écrite en début d'année.",
      "ok": false,
      "pourquoi": "L'interdiction du port de signes religieux ostensibles par les élèves s'impose à tous dans les établissements scolaires publics."
     },
     {
      "t": "L'interdiction ne concerne que les enseignants, tandis que les élèves bénéficient d'une liberté vestimentaire religieuse totale.",
      "ok": false,
      "pourquoi": "Si les enseignants sont soumis à une neutralité stricte, les élèves sont également soumis à l'interdiction des signes ostensibles depuis 2004."
     },
     {
      "t": "Les signes religieux sont autorisés uniquement durant la pause du déjeuner dans la cour de récréation.",
      "ok": false,
      "pourquoi": "L'interdiction s'applique dans l'enceinte de l'ensemble de l'établissement public d'enseignement (écoles, collèges, lycées)."
     }
    ]
   },
   {
    "q": "Lors d'un entretien d'embauche pour un emploi en entreprise, un recruteur indique à une candidate qu'il compte lui proposer un salaire inférieur à celui d'un homme occupant le même poste à compétences et temps égaux. Que dit le droit français ?",
    "indice": "Rappelez-vous les principes de l'égalité femmes-hommes inscrits dans les textes constitutionnels et la lutte contre le sexisme.",
    "choix": [
     {
      "t": "L'égalité femmes-hommes est garantie par la loi ; verser un salaire inférieur à travail égal en raison du sexe est une discrimination punie par la loi.",
      "ok": true,
      "pourquoi": "Le principe d'égalité garantit aux femmes et aux hommes des droits identiques, notamment en matière de rémunération et d'emploi."
     },
     {
      "t": "L'employeur est libre de fixer des salaires différents selon le sexe s'il s'agit d'une entreprise privée.",
      "ok": false,
      "pourquoi": "L'interdiction des discriminations de salaire fondées sur le sexe s'impose à toutes les entreprises, publiques comme privées."
     },
     {
      "t": "La différence de salaire est légale si la salariée n'a pas négocié sa rémunération lors de la signature du contrat.",
      "ok": false,
      "pourquoi": "La loi impose le principe « à travail égal, salaire égal » indépendamment de la négociation individuelle."
     },
     {
      "t": "L'égalité de salaire ne s'applique qu'aux postes de direction et aux fonctionnaires d'État.",
      "ok": false,
      "pourquoi": "L'égalité professionnelle entre les femmes et les hommes concerne l'ensemble des métiers et tous les niveaux de qualification."
     }
    ]
   },
   {
    "q": "Dans une place publique, une personne aborde calmement des passants pour leur présenter sa religion et distribuer des dépliants d'information, sans faire preuve d'insistance ni de menace. Comment la loi qualifie-t-elle cette démarche ?",
    "indice": "Considérez les conditions d'exercice de la liberté d'expression religieuse en dehors des services publics.",
    "choix": [
     {
      "t": "Le prosélytisme est autorisé dans l'espace public dès lors qu'il ne comporte aucune contrainte, harcèlement ni trouble à l'ordre public.",
      "ok": true,
      "pourquoi": "La liberté de conscience inclut le droit d'exprimer ses convictions et de chercher à convaincre, à condition d'éviter toute pression physique ou psychologique."
     },
     {
      "t": "Toute forme de prosélytisme dans la rue est un délit passible d'une amende immédiate.",
      "ok": false,
      "pourquoi": "Le prosélytisme pacifique n'est pas interdit dans l'espace public ; seul le harcèlement ou le trouble à l'ordre public est sanctionné."
     },
     {
      "t": "La distribution de documents religieux est réservée exclusivement aux abords immédiats des lieux de culte.",
      "ok": false,
      "pourquoi": "L'expression des opinions religieuses peut s'exercer librement dans l'espace public général sous réserve du respect des lois."
     },
     {
      "t": "Parler de religion en public est considéré comme une violation de la neutralité de l'État.",
      "ok": false,
      "pourquoi": "La neutralité s'impose à l'État et aux services publics, pas aux citoyens qui s'expriment dans la rue."
     }
    ]
   },
   {
    "q": "Au cours d'un rassemblement sur la voie publique, un individu détruit et brûle volontairement un drapeau tricolore pour exprimer sa colère. Quelle est la position de la loi française ?",
    "indice": "Réfléchissez au statut légal accordé aux symboles officiels républicains figurant dans la Constitution.",
    "choix": [
     {
      "t": "Il est interdit de faire outrage au drapeau français en le détruisant ou en l'utilisant de manière dégradante en public.",
      "ok": true,
      "pourquoi": "Le drapeau tricolore est un symbole officiel de la République dont la détruction ou la dégradation publique constitue un outrage sanctionné."
     },
     {
      "t": "Brûler un drapeau national est considéré comme une simple liberté d'expression protégée sans réserve par la Constitution.",
      "ok": false,
      "pourquoi": "La liberté d'expression a des limites fixées par la loi, qui interdit explicitement l'outrage public aux symboles nationaux."
     },
     {
      "t": "L'acte est puni uniquement s'il est commis devant un bâtiment militaire ou une préfecture.",
      "ok": false,
      "pourquoi": "L'outrage au drapeau est réprimé dès lors qu'il est accompli publiquement, quel que soit le lieu de l'espace public."
     },
     {
      "t": "Seule la dégradation des monnaies ou des timbres poste fait l'objet de poursuites judiciaires.",
      "ok": false,
      "pourquoi": "L'interdiction de l'outrage concerne spécifiquement les symboles républicains comme le drapeau national et l'hymne."
     }
    ]
   },
   {
    "q": "Vous souhaitez vous associer avec des habitants de votre quartier pour créer un club sportif et d'entraide locale. Quelle liberté fondamentale vous permet de créer cette structure à but non lucratif ?",
    "indice": "Pensez au texte légal majeur de 1901 relatif à l'engagement bénévole et à la fraternité.",
    "choix": [
     {
      "t": "La liberté d'association, issue de la loi de 1901, qui permet à chacun de s'engager librement dans un projet collectif.",
      "ok": true,
      "pourquoi": "La loi de 1901 garantit à toute personne le droit de créer une association ou d'y adhérer pour agir au service d'un projet commun."
     },
     {
      "t": "La liberté du commerce et de l'industrie accordée par le préfet du département.",
      "ok": false,
      "pourquoi": "Créer une association à but non lucratif relève de la liberté d'association et non du droit commercial."
     },
     {
      "t": "L'obligation d'affiliation syndicale inscrite dans le Code du travail.",
      "ok": false,
      "pourquoi": "L'engagement syndical vise la défense des droits des travailleurs, distinct de la création d'une association loi 1901."
     },
     {
      "t": "La liberté de la presse encadrée par la Déclaration des droits de l'homme de 1789.",
      "ok": false,
      "pourquoi": "La liberté de la presse concerne la publication d'informations, tandis que l'action associative repose sur la loi de 1901."
     }
    ]
   },
   {
    "q": "Lors du dépôt d'une demande de titre de séjour en préfecture, une personne étrangère doit signer le « contrat d'engagement à respecter les principes de la République ». Que s'engage-t-elle à respecter ?",
    "indice": "Identifiez les valeurs essentielles et les règles de vie commune enseignées lors de la formation civique.",
    "choix": [
     {
      "t": "Les principes fondamentaux tels que la laïcité, l'égalité femmes-hommes, la liberté d'expression et la devise républicaine.",
      "ok": true,
      "pourquoi": "Ce contrat concrétise l'engagement à respecter les valeurs essentielles de la République française pour vivre dans la société."
     },
     {
      "t": "L'obligation d'adhérer à un parti politique et de voter aux élections départementales.",
      "ok": false,
      "pourquoi": "L'engagement républicain ne contraint personne à adhérer à un parti ni à s'engager politiquement."
     },
     {
      "t": "L'abandon définitif de sa culture et de sa langue d'origine dans sa vie privée.",
      "ok": false,
      "pourquoi": "Le contrat exige le respect des lois et principes républicains, sans interdire les pratiques privées ou l'attachement culturel."
     },
     {
      "t": "L'obligation de travailler exclusivement au service des administrations de l'État.",
      "ok": false,
      "pourquoi": "Le contrat n'impose aucun choix d'employeur ni secteur d'activité professionnelle particulier."
     }
    ]
   }
  ],
  "fiches": [
   {
    "recto": "Quelle est la devise de la République française ?",
    "verso": "« Liberté, Égalité, Fraternité »."
   },
   {
    "recto": "Où peut-on voir la devise de la République en France ?",
    "verso": "Sur les bâtiments publics (mairies, écoles, tribunaux), les pièces de monnaie, les timbres et les documents officiels."
   },
   {
    "recto": "Que signifie le mot 'fraternité' dans la devise française ?",
    "verso": "La solidarité entre les citoyens, permettant de vivre ensemble en harmonie au sein de la société."
   },
   {
    "recto": "Quelle est la devise de l'Union européenne ?",
    "verso": "« Unie dans la diversité »."
   },
   {
    "recto": "Selon l'article 1er de la Constitution, comment la France est-elle définie ?",
    "verso": "Une République indivisible, laïque, démocratique et sociale."
   },
   {
    "recto": "Que signifie la valeur de l'Égalité dans la République française ?",
    "verso": "Que la loi est la même pour tous, et que tous les citoyens disposent des mêmes droits civiques et sociaux."
   },
   {
    "recto": "Complétez la première phrase de la Marseillaise : « Allons enfants de la patrie... »",
    "verso": "« ...Le jour de gloire est arrivé ! »"
   },
   {
    "recto": "Quel prénom féminin incarne un symbole majeur de la République française ?",
    "verso": "Marianne."
   },
   {
    "recto": "Quels sont les principaux symboles représentant la République française ?",
    "verso": "Le drapeau tricolore, la Marseillaise, Marianne, la devise républicaine et la fête nationale du 14 juillet."
   },
   {
    "recto": "Parmi les symboles français, lesquels sont officiellement inscrits dans la Constitution ?",
    "verso": "Le drapeau tricolore, l'hymne national (La Marseillaise), la devise « Liberté, Égalité, Fraternité » et la langue française."
   },
   {
    "recto": "Peut-on brûler ou dégrader publiquement un drapeau français ?",
    "verso": "Non, c'est un délit puni par la loi en tant qu'outrage au drapeau national."
   },
   {
    "recto": "Quels deux événements historiques la fête nationale du 14 juillet commémore-t-elle ?",
    "verso": "La prise de la Bastille (14 juillet 1789) et la Fête de la Fédération (14 juillet 1790)."
   },
   {
    "recto": "Que porte la figure de Marianne sur la tête ?",
    "verso": "Le bonnet phrygien, symbole de liberté."
   },
   {
    "recto": "Quel symbole non officiel de la République figure sur les maillots des équipes nationales de sport ?",
    "verso": "Le coq."
   },
   {
    "recto": "Sur quels objets et documents du quotidien peut-on observer Marianne ?",
    "verso": "Sur les timbres-poste, les pièces de monnaie, les bustes en mairie et les logos officiels de l'État."
   },
   {
    "recto": "Une personne peut-elle changer librement de religion en France ?",
    "verso": "Oui, la liberté de conscience garantit le droit d'avoir, de changer ou de ne plus avoir de religion."
   },
   {
    "recto": "Selon le principe de laïcité, que signifie la neutralité de l'État ?",
    "verso": "L'État ne reconnaît, ne salarie ni ne subventionne aucun culte et traite tous les citoyens à égalité."
   },
   {
    "recto": "En France, l'État peut-il financer ou salarier l'exercice d'un culte religieux ?",
    "verso": "Non, la loi de 1905 interdit le financement des cultes par l'État et les collectivités publiques."
   },
   {
    "recto": "En quelle année la loi de séparation des Églises et de l'État a-t-elle été votée ?",
    "verso": "En 1905."
   },
   {
    "recto": "Que dispose la loi fondamentale de 1905 concernant les Églises et l'État ?",
    "verso": "Elle sépare l'État des religions, garantit la liberté de conscience et assure la neutralité publique."
   },
   {
    "recto": "Que garantit fondamentalement le principe de laïcité en France ?",
    "verso": "La liberté de conscience, la liberté de pratiquer (ou non) une religion et l'égalité devant la loi."
   },
   {
    "recto": "Quel jour célèbre-t-on la Journée nationale de la laïcité en France ?",
    "verso": "Le 9 décembre (date anniversaire du vote de la loi de 1905)."
   },
   {
    "recto": "Règlementairement, quel type de symbole religieux un élève peut-il porter dans une école publique ?",
    "verso": "Aucun signe ni tenue manifestant ostensiblement une appartenance religieuse n'est autorisé."
   },
   {
    "recto": "Quel texte historique de 1789 pose le fondement premier de la liberté de conscience ?",
    "verso": "La Déclaration des droits de l'homme et du citoyen de 1789 (article 10)."
   },
   {
    "recto": "Quelles institutions publiques ont le devoir d'observer une stricte neutralité religieuse ?",
    "verso": "L'État, les collectivités territoriales, les écoles publiques et l'ensemble des services publics."
   },
   {
    "recto": "Comment définit-on brièvement la laïcité républicaine ?",
    "verso": "Un principe constitutionnel assurant la séparation de l'État et des cultes ainsi que la liberté de conscience."
   },
   {
    "recto": "À l'école publique, à quoi sert la Charte de la laïcité ?",
    "verso": "À expliquer les règles du vivre-ensemble et à protéger les élèves de tout prosélytisme ou pression."
   },
   {
    "recto": "Qui doit obligatoirement respecter le devoir de neutralité religieuse dans un service public ?",
    "verso": "Tous les agents et personnels qui travaillent dans les services publics."
   },
   {
    "recto": "Si une personne déclare ne croire en aucun dieu, quel terme qualifie cette position ?",
    "verso": "L'athéisme (la personne est athée)."
   },
   {
    "recto": "Lors d'un entretien d'embauche, quelles questions l'employeur a-t-il le droit de poser ?",
    "verso": "Uniquement des questions en lien direct avec les compétences professionnelles exigées pour le poste."
   },
   {
    "recto": "Déclarer ses revenus aux services fiscaux constitue :",
    "verso": "Une obligation légale et un devoir civique pour contribuer aux charges de la Nation."
   },
   {
    "recto": "En France, à quoi servent principalement les impôts perçus par l'État ?",
    "verso": "À financer les services publics (santé, sécurité, éducation) et la solidarité nationale."
   },
   {
    "recto": "Quel texte législatif fondateur garantit la liberté d'association en France ?",
    "verso": "La loi du 1er juillet 1901."
   },
   {
    "recto": "La liberté d'expression sur les réseaux sociaux est-elle illimitée ?",
    "verso": "Non, elle est limitée par la loi (interdiction de l'injure, de la haine, de la diffamation et de la provocation à la violence)."
   },
   {
    "recto": "En quelle année la Sécurité sociale a-t-elle été établie en France ?",
    "verso": "En 1945."
   },
   {
    "recto": "Qu'est-ce que la liberté d'association ?",
    "verso": "Le droit pour plusieurs personnes de se regrouper librement pour agir ensemble sans but lucratif."
   },
   {
    "recto": "Comment se définit la liberté individuelle en droit français ?",
    "verso": "Le pouvoir de faire tout ce qui ne nuit pas à autrui, dans le respect des lois."
   },
   {
    "recto": "Un usager du service public peut-il exprimer ses convictions religieuses dans une mairie ?",
    "verso": "Oui, tant qu'il respecte les règles du service, le bon ordre et ne fait pas de prosélytisme."
   },
   {
    "recto": "Quel terme désigne spécifiquement la haine, les préjugés ou la discrimination contre les Juifs ?",
    "verso": "L'antisémitisme."
   },
   {
    "recto": "Qu'est-ce que le contrat d'engagement à respecter les principes de la République ?",
    "verso": "Un document obligatoire signé par tout étranger demandant un titre de séjour pour s'engager à respecter les valeurs républicaines."
   },
   {
    "recto": "Quelle est la sanction si un signataire ne respecte pas le contrat d'engagement républicain ?",
    "verso": "Le titre de séjour peut lui être retiré ou ne pas être renouvelé."
   },
   {
    "recto": "Quelles sont les trois couleurs du drapeau français et leur origine ?",
    "verso": "Le bleu et le rouge (couleurs de la ville de Paris) associées au blanc (couleur du roi)."
   },
   {
    "recto": "En quelle année le 14 juillet est-il devenu officiellement le jour de la fête nationale ?",
    "verso": "En 1880."
   },
   {
    "recto": "Qu'est-ce que l'égalité femmes-hommes en République française ?",
    "verso": "La garantie par la loi de droits et de devoirs identiques entre femmes et hommes dans tous les domaines."
   },
   {
    "recto": "En politique française, qu'appelle-t-on la « parité » ?",
    "verso": "L'obligation pour les partis de présenter autant de femmes que d'hommes sur les listes électorales."
   },
   {
    "recto": "Qu'entend-on par « discrimination » au sens de la loi française ?",
    "verso": "Un traitement défavorable injustifié fondé sur un critère interdit par la loi (origine, handicap, religion, sexe...)."
   },
   {
    "recto": "Combien de critères de discrimination la loi française interdit-elle au minimum ?",
    "verso": "Plus de 26 critères (âge, origine, handicap, orientation sexuelle, convictions politiques, etc.)."
   },
   {
    "recto": "Qu'est-ce que le prosélytisme ?",
    "verso": "Le fait de chercher avec insistance à convaincre ou convertir d'autres personnes à sa religion ou ses convictions."
   },
   {
    "recto": "Le blasphème est-il interdit ou puni par la loi en France ?",
    "verso": "Non, le blasphème n'est pas un délit en France en vertu de la liberté d'expression."
   },
   {
    "recto": "Quelle est la langue officielle de la République française ?",
    "verso": "Le français (inscrit à l'article 2 de la Constitution)."
   }
  ]
 },
 {
  "slug": "institutions",
  "titre": "Système institutionnel et politique",
  "description": "État de droit, séparation des pouvoirs, élections, organisation de la République et Union européenne.",
  "date": "2026-12-08",
  "ordre": 11,
  "partie": "institutions",
  "audio_plan": 3,
  "elements": {
   "etat-de-droit": {
    "audio": "resumes/institutions/etat-de-droit/audio.m4a",
    "duree": 112
   },
   "europe": {
    "audio": "resumes/institutions/europe/audio.m4a",
    "duree": 117
   },
   "organisation": {
    "audio": "resumes/institutions/organisation/audio.m4a",
    "duree": 110
   },
   "vote": {
    "audio": "resumes/institutions/vote/audio.m4a",
    "duree": 110
   }
  },
  "audio": "resumes/institutions/audio.m4a",
  "duree": 93,
  "quiz": [
   {
    "q": "En cas de désaccord persistant entre l'Assemblée nationale et le Sénat au cours de la navette parlementaire, quelle institution dispose du dernier mot pour valider définitivement une loi ?",
    "indice": "Pensez à la chambre parlementaire dont les membres (les députés) sont directement élus au suffrage universel par l'ensemble des citoyens français.",
    "choix": [
     {
      "t": "Le Président de la République",
      "ok": false,
      "pourquoi": "Le Président de la République promulgue la loi une fois celle-ci adoptée par le Parlement, mais il ne vote pas les lois et n'a pas le dernier mot en cas de désaccord parlementaire."
     },
     {
      "t": "L'Assemblée nationale",
      "ok": true,
      "pourquoi": "Si la commission mixte paritaire ne parvient pas à un accord entre députés et sénateurs, l'Assemblée nationale possède le dernier mot dans le processus législatif."
     },
     {
      "t": "Le Conseil constitutionnel",
      "ok": false,
      "pourquoi": "Le Conseil constitutionnel est chargé de vérifier la conformité des textes de loi à la Constitution, et non de trancher les désaccords politiques entre les deux chambres."
     },
     {
      "t": "Le Conseil d'État",
      "ok": false,
      "pourquoi": "Le Conseil d'État donne des avis juridiques sur les projets de loi du Gouvernement avant leur dépôt, mais il ne participe pas au vote de la loi."
     }
    ]
   },
   {
    "q": "Marc souhaite inscrire son enfant de 4 ans à l'école maternelle publique de son quartier. À quelle collectivité territoriale doit-il s'adresser pour cette démarche administrative ?",
    "indice": "Considérez la collectivité locale la plus proche du quotidien des citoyens, dirigée par le maire.",
    "choix": [
     {
      "t": "Le Département",
      "ok": false,
      "pourquoi": "Le Département est responsable de la gestion, de la construction et de l'entretien des collèges, pas des écoles maternelles."
     },
     {
      "t": "La Région",
      "ok": false,
      "pourquoi": "La Région prend en charge les lycées, le développement économique ainsi que les transports régionaux."
     },
     {
      "t": "La Commune",
      "ok": true,
      "pourquoi": "Dans le cadre de la décentralisation, la commune gère les écoles maternelles et primaires ainsi que les services de proximité."
     },
     {
      "t": "La Préfecture",
      "ok": false,
      "pourquoi": "La Préfecture est un service déconcentré de l'État s'occupant des titres de séjour, des cartes d'identité et de la sécurité, et non de la scolarité primaire."
     }
    ]
   },
   {
    "q": "Où se situe le siège officiel du Parlement européen, où se réunissent les eurodéputés pour voter les textes de loi à l'échelle de l'Union européenne ?",
    "indice": "Il s'agit d'une grande ville française située en Alsace, symbole de la réconciliation franco-allemande.",
    "choix": [
     {
      "t": "Bruxelles",
      "ok": false,
      "pourquoi": "Bruxelles accueille le siège de la Commission européenne et du Conseil de l'Union européenne, mais pas le siège officiel du Parlement."
     },
     {
      "t": "Strasbourg",
      "ok": true,
      "pourquoi": "Strasbourg est le siège officiel du Parlement européen, où se trouve son hémicycle principal."
     },
     {
      "t": "Luxembourg",
      "ok": false,
      "pourquoi": "Luxembourg héberge la Cour de justice de l'Union européenne."
     },
     {
      "t": "Francfort",
      "ok": false,
      "pourquoi": "Francfort est la ville où se trouve le siège de la Banque centrale européenne."
     }
    ]
   },
   {
    "q": "Elena a 25 ans, vit en France depuis 10 ans et possède la nationalité espagnole. Souhaitant s'investir dans la vie démocratique, peut-elle voter à l'élection présidentielle française ?",
    "indice": "Distinguez les élections réservées exclusivement aux citoyens français de celles ouvertes aux ressortissants de l'UE.",
    "choix": [
     {
      "t": "Oui, car elle réside en France depuis plus de 6 mois et possède la citoyenneté européenne.",
      "ok": false,
      "pourquoi": "La citoyenneté européenne permet de voter aux élections municipales et européennes, mais pas à l'élection présidentielle d'un autre État membre."
     },
     {
      "t": "Non, car il faut obligatoirement posséder la nationalité française pour voter à l'élection présidentielle.",
      "ok": true,
      "pourquoi": "Pour participer aux élections nationales françaises (présidentielles et législatives), il est indispensable d'avoir la nationalité française."
     },
     {
      "t": "Oui, à condition d'obtenir une autorisation spéciale auprès du préfet de son département.",
      "ok": false,
      "pourquoi": "Le droit de vote dépend de critères constitutionnels stricts (nationalité, âge, inscription) et ne peut pas être accordé par dérogation préfectorale."
     },
     {
      "t": "Non, car elle doit obligatoirement avoir au moins 30 ans pour voter à ce scrutin.",
      "ok": false,
      "pourquoi": "L'âge légal pour être électeur en France est fixé à 18 ans pour toutes les élections."
     }
    ]
   },
   {
    "q": "En France, quel pouvoir est chargé d'élaborer, de discuter et de voter les lois ?",
    "indice": "Ce pouvoir est exercé par les représentants du peuple réunis au sein des deux chambres du Parlement.",
    "choix": [
     {
      "t": "Le pouvoir exécutif",
      "ok": false,
      "pourquoi": "Le pouvoir exécutif (Président et Gouvernement) applique les lois et conduit la politique nationale."
     },
     {
      "t": "Le pouvoir législatif",
      "ok": true,
      "pourquoi": "Le pouvoir législatif, exercé par le Parlement (Assemblée nationale et Sénat), a pour rôle d'élaborer et de voter les lois."
     },
     {
      "t": "L'autorité judiciaire",
      "ok": false,
      "pourquoi": "L'autorité judiciaire contrôle le respect des lois et rend la justice de façon indépendante."
     },
     {
      "t": "Le pouvoir préfectoral",
      "ok": false,
      "pourquoi": "Les préfets représentent l'État au niveau local et dépendent du pouvoir exécutif, ils ne votent pas les lois."
     }
    ]
   },
   {
    "q": "Sarah doit faire une demande pour renouveler son titre de séjour en France. Auprès de quel organisme représentant l'État dans le département doit-elle effectuer sa démarche ?",
    "indice": "Cherchez l'institution dirigée par le représentant officiel du Gouvernement dans le département.",
    "choix": [
     {
      "t": "Le Conseil départemental",
      "ok": false,
      "pourquoi": "Le Conseil départemental est une collectivité locale décentralisée gérant les aides sociales et les collèges, pas la délivrance des titres de séjour."
     },
     {
      "t": "La Préfecture",
      "ok": true,
      "pourquoi": "Le Préfet dirige les services de l'État dans le département et la Préfecture est chargée de délivrer les titres et autorisations administratives."
     },
     {
      "t": "La Mairie",
      "ok": false,
      "pourquoi": "La Mairie s'occupe des services de proximité communaux (état civil, écoles primaires), mais la gestion de l'immigration et des titres de séjour relève des services de l'État."
     },
     {
      "t": "Le Tribunal administratif",
      "ok": false,
      "pourquoi": "Le Tribunal administratif est une juridiction chargée de trancher les litiges entre les citoyens et l'administration, et non de délivrer les titres administratifs initiaux."
     }
    ]
   },
   {
    "q": "Quel compositeur est l'auteur de la musique de l'« Ode à la joie », devenue l'hymne officiel de l'Union européenne ?",
    "indice": "C'est un compositeur allemand majeur du début du XIXe siècle, créateur de la Neuvième Symphonie.",
    "choix": [
     {
      "t": "Wolfgang Amadeus Mozart",
      "ok": false,
      "pourquoi": "Mozart est un compositeur classique célèbre, mais il n'a pas composé l'hymne européen."
     },
     {
      "t": "Ludwig van Beethoven",
      "ok": true,
      "pourquoi": "L'hymne européen est tiré de la Neuvième Symphonie composée en 1823 par Ludwig van Beethoven."
     },
     {
      "t": "Johann Sebastian Bach",
      "ok": false,
      "pourquoi": "Bach est un compositeur de la période baroque, antérieur à la création de cette œuvre."
     },
     {
      "t": "Claude Debussy",
      "ok": false,
      "pourquoi": "Debussy est un compositeur français du XIXe-XXe siècle, non lié à l'hymne européen."
     }
    ]
   },
   {
    "q": "Antonio, citoyen italien résidant légalement en France depuis deux ans, souhaite exercer son droit de vote. À quels scrutins peut-il participer en France ?",
    "indice": "Rappelez-vous des droits électoraux attachés à la citoyenneté européenne instituée par le traité de Maastricht.",
    "choix": [
     {
      "t": "Aux élections présidentielles et législatives",
      "ok": false,
      "pourquoi": "Les élections nationales françaises sont réservées uniquement aux citoyens possédant la nationalité française."
     },
     {
      "t": "Aux élections municipales et aux élections européennes",
      "ok": true,
      "pourquoi": "Les citoyens des pays membres de l'Union européenne résidant en France peuvent voter aux élections municipales et européennes en s'inscrivant sur les listes électorales."
     },
     {
      "t": "À toutes les élections françaises sans restriction",
      "ok": false,
      "pourquoi": "La citoyenneté européenne ne confère pas un droit de vote universel pour les scrutins nationaux d'un autre pays."
     },
     {
      "t": "À aucune élection tant qu'il n'a pas la nationalité française",
      "ok": false,
      "pourquoi": "Les traités européens accordent spécifiquement aux ressortissants communautaires le droit de vote local (municipal) et européen dans leur pays de résidence."
     }
    ]
   },
   {
    "q": "En France, quelle est la durée du mandat du maire et des conseillers municipaux élus lors des élections municipales ?",
    "indice": "Les conseillers municipaux, départementaux et régionaux partagent tous la même durée de mandat local.",
    "choix": [
     {
      "t": "5 ans",
      "ok": false,
      "pourquoi": "Le mandat de 5 ans concerne le Président de la République et les députés de l'Assemblée nationale."
     },
     {
      "t": "6 ans",
      "ok": true,
      "pourquoi": "Les élus municipaux (maire et conseillers municipaux) sont élus pour un mandat de 6 ans au suffrage direct."
     },
     {
      "t": "3 ans",
      "ok": false,
      "pourquoi": "La durée de 3 ans correspond à la fréquence de renouvellement par moitié du Sénat, et non au mandat municipal."
     },
     {
      "t": "7 ans",
      "ok": false,
      "pourquoi": "Le septennat était l'ancienne durée du mandat présidentiel avant la réforme de l'an 2000."
     }
    ]
   },
   {
    "q": "Quel traité fondamental, signé en 1992, a officiellement créé l'Union européenne et instauré la citoyenneté européenne ?",
    "indice": "Ce traité porte le nom d'une ville située aux Pays-Bas.",
    "choix": [
     {
      "t": "Le traité de Paris",
      "ok": false,
      "pourquoi": "Le traité de Paris a créé la CECA (Communauté européenne du charbon et de l'acier) en 1951."
     },
     {
      "t": "Le traité de Rome",
      "ok": false,
      "pourquoi": "Le traité de Rome a fondé la CEE (Communauté économique européenne) en 1957."
     },
     {
      "t": "Le traité de Maastricht",
      "ok": true,
      "pourquoi": "Le traité de Maastricht, signé en 1992, marque la naissance de l'Union européenne et garantit la libre circulation des personnes, des biens et des capitaux."
     },
     {
      "t": "Le traité de Lisbonne",
      "ok": false,
      "pourquoi": "Le traité de Lisbonne a été signé en 2007 pour modifier et adapter le fonctionnement des institutions existantes."
     }
    ]
   },
   {
    "q": "Pendant une campagne électorale, un citoyen constate que les candidats de petits partis politiques disposent également d'un temps de parole garanti dans les médias audiovisuels. Quel principe protège cette règle ?",
    "indice": "Pensez au principe constitutionnel qui assure la diversité des opinions politiques dans une démocratie.",
    "choix": [
     {
      "t": "La séparation des pouvoirs judiciaire et exécutif",
      "ok": false,
      "pourquoi": "La séparation des pouvoirs garantit l'indépendance de la justice vis-à-vis du gouvernement, sans régir les règles de temps de parole dans les médias."
     },
     {
      "t": "Le pluralisme des partis politiques et l'équité d'expression",
      "ok": true,
      "pourquoi": "La loi garantit le pluralisme politique et impose aux médias d'assurer une expression équitable entre les différentes opinions et formations politiques."
     },
     {
      "t": "Le principe du découpage administratif",
      "ok": false,
      "pourquoi": "Le découpage administratif concerne l'organisation territoriale (communes, départements, régions)."
     },
     {
      "t": "La décentralisation des compétences de l'État",
      "ok": false,
      "pourquoi": "La décentralisation est le transfert de compétences de l'État vers les collectivités territoriales."
     }
    ]
   },
   {
    "q": "Dans le cadre de la répartition des compétences éducatives en France, quelle collectivité territoriale est responsable de la construction, de l'entretien et de la gestion des lycées ?",
    "indice": "Chaque niveau de collectivité s'occupe d'un niveau d'enseignement : les écoles pour la commune, les collèges pour le département, et cette collectivité pour les lycées.",
    "choix": [
     {
      "t": "La Commune",
      "ok": false,
      "pourquoi": "La commune prend en charge les écoles maternelles et primaires."
     },
     {
      "t": "Le Département",
      "ok": false,
      "pourquoi": "Le département gère les collèges."
     },
     {
      "t": "La Région",
      "ok": true,
      "pourquoi": "Dans le cadre de la décentralisation, la Région est chargée d'aménager le territoire, de favoriser l'économie et de gérer les lycées."
     },
     {
      "t": "Le Conseil constitutionnel",
      "ok": false,
      "pourquoi": "Le Conseil constitutionnel vérifie la conformité des lois à la Constitution et ne gère aucun établissement scolaire."
     }
    ]
   },
   {
    "q": "Une fois qu'un texte de loi est définitivement adopté par le Parlement, dans quel délai le Président de la République doit-il le promulguer pour qu'il entre en vigueur ?",
    "indice": "Il s'agit d'un délai d'environ deux semaines durant lequel le texte peut aussi être soumis au Conseil constitutionnel.",
    "choix": [
     {
      "t": "7 jours",
      "ok": false,
      "pourquoi": "Sept jours est un délai trop court par rapport au délai constitutionnel de 15 jours fixé pour la promulgation."
     },
     {
      "t": "15 jours",
      "ok": true,
      "pourquoi": "Le texte de loi adopté est validé et signé par le Président de la République dans un délai de 15 jours avant sa publication au Journal officiel."
     },
     {
      "t": "1 mois",
      "ok": false,
      "pourquoi": "Un mois dépasse la période limite accordée au Président de la République pour signer le texte."
     },
     {
      "t": "6 mois",
      "ok": false,
      "pourquoi": "Un délai de six mois retarderait excessivement l'application de la volonté générale exprimée par le Parlement."
     }
    ]
   },
   {
    "q": "De combien d'étoiles jaunes formant un cercle sur fond bleu le drapeau officiel de l'Union européenne est-il composé ?",
    "indice": "Ce nombre fixe symbolise la perfection et l'unité, tout comme les heures du cadran d'une montre.",
    "choix": [
     {
      "t": "6 étoiles",
      "ok": false,
      "pourquoi": "Six correspond au nombre de pays fondateurs de la CEE en 1957, mais pas au nombre d'étoiles sur le drapeau."
     },
     {
      "t": "12 étoiles",
      "ok": true,
      "pourquoi": "Le drapeau européen comporte 12 étoiles dorées en cercle, symbole d'unité, de solidarité et de perfection, indépendamment du nombre de pays membres."
     },
     {
      "t": "27 étoiles",
      "ok": false,
      "pourquoi": "27 est le nombre d'États membres de l'Union européenne au 1er janvier 2025, mais le drapeau n'ajoute pas d'étoile lors des élargissements."
     },
     {
      "t": "15 étoiles",
      "ok": false,
      "pourquoi": "Quinze ne correspond ni au nombre d'étoiles sur le drapeau ni à l'effectif actuel des États membres."
     }
    ]
   }
  ],
  "fiches": [
   {
    "recto": "Comment est désigné le Premier ministre ?",
    "verso": "Il est nommé par le Président de la République."
   },
   {
    "recto": "Qui peut se présenter aux élections présidentielles ?",
    "verso": "Tout citoyen français majeur (18 ans et plus) qui jouit de ses droits civils et politiques."
   },
   {
    "recto": "À qui appartient la souveraineté nationale ?",
    "verso": "Au peuple français, qui l'exerce par ses représentants et par la voie du référendum."
   },
   {
    "recto": "Qui est élu lors des élections municipales ?",
    "verso": "Les conseillers municipaux (qui élisent ensuite le maire)."
   },
   {
    "recto": "L'inscription sur les listes électorales est-elle obligatoire pour voter ?",
    "verso": "Oui, l'inscription est obligatoire pour pouvoir voter, et se fait à la demande du citoyen en mairie."
   },
   {
    "recto": "Quelle condition est nécessaire pour voter aux élections présidentielles ?",
    "verso": "Être de nationalité française, être majeur (18 ans), jouir de ses droits civils et politiques, et être inscrit sur les listes électorales."
   },
   {
    "recto": "Quelle condition faut-il remplir pour être candidat aux élections municipales ?",
    "verso": "Être majeur, avoir ses droits civils et politiques, et avoir une attache de résidence ou fiscale dans la commune."
   },
   {
    "recto": "Quelles sont les autorités politiques élues directement par les citoyens ?",
    "verso": "Le Président de la République, les députés, les conseillers municipaux, départementaux, régionaux et eurodéputés."
   },
   {
    "recto": "Quelles sont les principales fonctions du maire ?",
    "verso": "Diriger la commune, gérer l'urbanisme, les écoles primaires et maternelles, l'action sociale et la sécurité locale."
   },
   {
    "recto": "Où une personne n'ayant pas d'accès à internet peut-elle s'inscrire sur les listes électorales ?",
    "verso": "À la mairie de sa commune de résidence."
   },
   {
    "recto": "À quel âge peut-on devenir électeur ?",
    "verso": "À 18 ans (être majeur)."
   },
   {
    "recto": "En France, est-ce obligatoire de voter ?",
    "verso": "Non, le vote est un droit et non un devoir obligatoire."
   },
   {
    "recto": "A-t-on le droit de ne pas respecter une loi ?",
    "verso": "Non, dans un État de droit, la loi s'impose à tous, citoyens comme représentants de l'État."
   },
   {
    "recto": "Comment sont désignés les députés ?",
    "verso": "Ils sont élus au suffrage universel direct par les citoyens français pour un mandat de 5 ans."
   },
   {
    "recto": "Qui vote les lois ?",
    "verso": "Le Parlement (composé de l'Assemblée nationale et du Sénat)."
   },
   {
    "recto": "Quels sont les trois pouvoirs concernés par la séparation des pouvoirs ?",
    "verso": "Le pouvoir législatif, le pouvoir exécutif et l'autorité judiciaire."
   },
   {
    "recto": "Qu'est-ce que l'État de droit ?",
    "verso": "Un système où la loi est la même pour tous et supérieure aux autorités, garantissant le respect des droits fondamentaux."
   },
   {
    "recto": "Quelles sont les durées du mandat du conseil municipal et du maire ?",
    "verso": "6 ans."
   },
   {
    "recto": "Qui est élu lors des élections législatives ?",
    "verso": "Les 577 députés de l'Assemblée nationale."
   },
   {
    "recto": "Quelle est la durée du mandat du Président de la République française ?",
    "verso": "5 ans."
   },
   {
    "recto": "Quelle est la durée du mandat des députés ?",
    "verso": "5 ans."
   },
   {
    "recto": "Quelle est la durée du mandat des sénateurs ?",
    "verso": "6 ans."
   },
   {
    "recto": "Qui dirige l'action du gouvernement ?",
    "verso": "Le Premier ministre."
   },
   {
    "recto": "En France, est-ce possible d'adhérer à un parti politique ?",
    "verso": "Oui, chaque citoyen est libre de rejoindre le parti politique correspondant à ses convictions."
   },
   {
    "recto": "Qui sanctionne l'auteur d'un vol ?",
    "verso": "La justice pénale (l'autorité judiciaire / les juges)."
   },
   {
    "recto": "Qui gère les collèges publics ?",
    "verso": "Le département (le Conseil départemental)."
   },
   {
    "recto": "Qui gère les écoles primaires et maternelles publiques ?",
    "verso": "La commune (la mairie)."
   },
   {
    "recto": "Comment sont désignés les maires ?",
    "verso": "Ils sont élus par les conseillers municipaux de la commune."
   },
   {
    "recto": "Quelle collectivité territoriale est responsable des transports régionaux ?",
    "verso": "La région (le Conseil régional)."
   },
   {
    "recto": "Quelle est l'une des voies possibles pour modifier la Constitution ?",
    "verso": "Le référendum (ou la révision votée par le Parlement réuni en Congrès)."
   },
   {
    "recto": "Qui assure l'intérim du président de la République en cas de décès ?",
    "verso": "Le président du Sénat."
   },
   {
    "recto": "Quel est le rôle du Conseil constitutionnel ?",
    "verso": "Vérifier la conformité des lois à la Constitution et surveiller la régularité des élections nationales."
   },
   {
    "recto": "Quelle condition est obligatoire pour se présenter à l'élection présidentielle ?",
    "verso": "Être de nationalité française, être majeur (18 ans) et jouir de ses droits civils et politiques."
   },
   {
    "recto": "Combien y a-t-il de départements en France ?",
    "verso": "101 départements (96 en métropole et 5 en Outre-mer)."
   },
   {
    "recto": "Comment est organisé le découpage administratif de la France ?",
    "verso": "En ministères (administration centrale) et collectivités territoriales (communes, départements, régions)."
   },
   {
    "recto": "Qui représente l'État dans un département ?",
    "verso": "Le Préfet."
   },
   {
    "recto": "Quel est le rôle du Président de la République ?",
    "verso": "Chef de l'État et des armées, il nomme le Premier ministre, veille au respect de la Constitution et garantit l'indépendance nationale."
   },
   {
    "recto": "Quel est le rôle du Premier ministre ?",
    "verso": "Diriger l'action du Gouvernement et assurer l'exécution des lois."
   },
   {
    "recto": "Quel est le rôle du Défenseur des droits ?",
    "verso": "Protéger les droits et libertés des citoyens face aux administrations et lutter contre les discriminations."
   },
   {
    "recto": "En quelle année la citoyenneté européenne a-t-elle été créée ?",
    "verso": "En 1992 (par le traité de Maastricht)."
   },
   {
    "recto": "Quel est le dernier État à avoir intégré l'Union Européenne en 2013 ?",
    "verso": "La Croatie."
   },
   {
    "recto": "Qui a composé l'hymne de l'Union européenne ?",
    "verso": "Ludwig van Beethoven (« L'Ode à la joie »)."
   },
   {
    "recto": "Quand est célébrée la Journée de l'Europe ?",
    "verso": "Le 9 mai."
   },
   {
    "recto": "Où est le siège de la Banque centrale européenne ?",
    "verso": "À Francfort (Allemagne)."
   },
   {
    "recto": "Où est le siège de la Commission européenne ?",
    "verso": "À Bruxelles (Belgique)."
   },
   {
    "recto": "Qui siège au Parlement européen ?",
    "verso": "Les députés européens (eurodéputés), élus par les citoyens des États membres."
   },
   {
    "recto": "Les citoyens de l'Union européenne peuvent-ils voter aux élections locales dans un autre État de l'Union ?",
    "verso": "Oui, ils peuvent voter aux élections municipales et européennes s'ils résident dans cet État."
   },
   {
    "recto": "Combien d'États font partie de l'Union européenne au 1er janvier 2025 ?",
    "verso": "27 États membres."
   },
   {
    "recto": "En quelle année le traité de Maastricht, qui marque la fondation de l'Union européenne, a-t-il été signé ?",
    "verso": "En 1992."
   },
   {
    "recto": "Quel traité concerne la fondation de l'Union européenne ?",
    "verso": "Le traité de Maastricht (1992)."
   },
   {
    "recto": "Quel État a quitté l'Union Européenne en 2020 ?",
    "verso": "Le Royaume-Uni."
   },
   {
    "recto": "Quel est l'hymne de l'Union Européenne ?",
    "verso": "L'« Ode à la joie » (composé par Ludwig van Beethoven)."
   },
   {
    "recto": "De quoi est composé le drapeau européen ?",
    "verso": "De 12 étoiles jaunes formant un cercle sur un fond bleu."
   },
   {
    "recto": "Qui élit les députés européens ?",
    "verso": "Les citoyens des États membres de l'Union européenne au suffrage universel direct."
   },
   {
    "recto": "Où est le siège du Parlement européen ?",
    "verso": "À Strasbourg (France)."
   }
  ]
 },
 {
  "slug": "droits",
  "titre": "Droits et devoirs",
  "description": "Droits fondamentaux (DDHC, libertés) et obligations de toute personne qui vit en France.",
  "date": "2026-12-08",
  "ordre": 12,
  "partie": "droits",
  "audio_plan": 3,
  "elements": {
   "devoirs": {
    "audio": "resumes/droits/devoirs/audio.m4a",
    "duree": 94
   },
   "droits-fondamentaux": {
    "audio": "resumes/droits/droits-fondamentaux/audio.m4a",
    "duree": 110
   }
  },
  "audio": "resumes/droits/audio.m4a",
  "duree": 82,
  "quiz": [
   {
    "q": "Que signifie l'article 4 de la Déclaration des Droits de l'Homme et du Citoyen de 1789, selon lequel « la liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui » ?",
    "indice": "Réfléchissez à l'équilibre nécessaire entre la liberté personnelle et le respect de la vie collective.",
    "choix": [
     {
      "t": "La liberté individuelle s'arrête là où elle commence à porter atteinte aux droits, à la sécurité ou à la tranquillité des autres.",
      "ok": true,
      "pourquoi": "Ce principe établit que les droits de chacun sont délimités par le respect des droits d'autrui et la préservation de l'ordre public."
     },
     {
      "t": "Chacun est libre d'agir selon ses désirs sans aucune restriction légale ni contrainte sociale.",
      "ok": false,
      "pourquoi": "La liberté sans limite nuirait à la vie en société et à la sécurité des autres citoyens."
     },
     {
      "t": "Seul l'État peut restreindre les libertés sans avoir à justifier d'un motif d'intérêt général.",
      "ok": false,
      "pourquoi": "Les restrictions aux libertés doivent impérativement être motivées par la loi et la défense de l'intérêt général ou de l'ordre public."
     },
     {
      "t": "Les libertés individuelles sont absolues et ne peuvent subir aucune limitation en société.",
      "ok": false,
      "pourquoi": "Les libertés ne sont pas absolues, car l'exercice des droits de chacun doit s'accorder avec la protection de l'ensemble de la collectivité."
     }
    ]
   },
   {
    "q": "Dans un couple, un conjoint interdit à l'autre de travailler, refuse qu'il possède son propre compte bancaire et contrôle la moindre de ses dépenses. De quel type de violence s'agit-il ?",
    "indice": "Considérez le domaine spécifique sur lequel porte le contrôle abusif du partenaire.",
    "choix": [
     {
      "t": "Une violence économique.",
      "ok": true,
      "pourquoi": "La violence économique consiste à priver son partenaire d'autonomie financière pour exercer une domination et un contrôle sur sa vie."
     },
     {
      "t": "Une simple organisation financière du ménage autorisée par le mariage.",
      "ok": false,
      "pourquoi": "La loi garantit l'autonomie financière de chaque individu, et le contrôle abusif des ressources financières d'un partenaire constitue une infraction."
     },
     {
      "t": "Une violence exclusivement morale sans portée juridique.",
      "ok": false,
      "pourquoi": "La violence économique est une forme de violence reconnue et interdite par la loi au même titre que les autres violences."
     },
     {
      "t": "Une atteinte à la seule liberté de circulation.",
      "ok": false,
      "pourquoi": "Bien qu'elle restreigne l'autonomie, cette conduite vise spécifiquement le contrôle de l'argent et des moyens de subsistance."
     }
    ]
   },
   {
    "q": "Parmi les propositions suivantes, laquelle constitue un devoir spécifique réservé aux citoyens français, contrairement aux résidents étrangers ?",
    "indice": "Identifiez l'obligation qui découle directement de la possession des droits civiques et politiques.",
    "choix": [
     {
      "t": "La possibilité d'être tiré au sort pour siéger comme juré lors d'un procès en cour d'assises.",
      "ok": true,
      "pourquoi": "La participation directe à l'administration de la justice en tant que juré d'assises est liée à la citoyenneté française et à la possession des droits civiques."
     },
     {
      "t": "L'obligation de déclarer et de payer ses impôts en France.",
      "ok": false,
      "pourquoi": "Toute personne résidant en France et disposant de revenus doit contribuer aux impôts, quelle que soit sa nationalité."
     },
     {
      "t": "L'obligation de porter assistance à une personne en danger.",
      "ok": false,
      "pourquoi": "Le devoir d'assistance à personne en danger s'impose à toute personne présente sur le territoire français."
     },
     {
      "t": "Le devoir de respecter les lois et de préserver l'environnement.",
      "ok": false,
      "pourquoi": "Le respect des lois et la protection de l'environnement sont des obligations communes à l'ensemble des résidents français."
     }
    ]
   },
   {
    "q": "Un voisin entend régulièrement des cris et suspecte qu'un enfant mineur subit des maltraitances physiques et des humiliations graves. Quel numéro gratuit et joignable 24h/24 peut-il appeler pour signaler cette situation ?",
    "indice": "Pensez au service d'urgence spécialisé dans la protection des mineurs vulnérables.",
    "choix": [
     {
      "t": "Le 119 (Allô Enfance en danger).",
      "ok": true,
      "pourquoi": "Le 119 est le numéro national dédié à la prévention et au signalement des situations d'enfants en danger ou en risque de l'être."
     },
     {
      "t": "Le 115.",
      "ok": false,
      "pourquoi": "Le 115 est le numéro d'urgence dédié à la prise en charge et à l'hébergement des personnes sans abri."
     },
     {
      "t": "Le 3919.",
      "ok": false,
      "pourquoi": "Le 3919 est le numéro d'écoute et d'orientation spécifiquement destiné aux femmes victimes de violences conjugales ou sexistes."
     },
     {
      "t": "Le 3018.",
      "ok": false,
      "pourquoi": "Le 3018 est la ligne d'assistance dédiée spécifiquement aux victimes de harcèlement scolaire et de cyberharcèlement."
     }
    ]
   },
   {
    "q": "En droit français, quelle règle fondamentale régit la notion de consentement lors d'un acte sexuel ?",
    "indice": "Considérez les caractéristiques d'un accord véritablement partagé et révocable.",
    "choix": [
     {
      "t": "Le consentement doit être réciproque, libre, clair et peut être retiré à tout moment.",
      "ok": true,
      "pourquoi": "Tout rapprochement intime nécessite l'accord explicite et continu des deux partenaires, sachant que l'absence de refus explicite ou le silence ne valent pas consentement."
     },
     {
      "t": "Le silence d'une personne vaut consentement légal tant qu'il n'y a pas de résistance physique.",
      "ok": false,
      "pourquoi": "Le silence ou l'incapacité de répondre ne constituent en aucun cas un accord donné."
     },
     {
      "t": "Le consentement donné au début d'une relation amoureuse demeure valable pour tous les actes futurs.",
      "ok": false,
      "pourquoi": "Le consentement est temporaire et spécifique à un acte donné ; il doit être renouvelé et peut être révoqué à tout moment."
     },
     {
      "t": "Le consentement n'est exigé que pour les personnes qui ne sont pas mariées ensemble.",
      "ok": false,
      "pourquoi": "Personne n'a le droit d'imposer un acte sexuel non désiré, y compris au sein du couple ou du mariage."
     }
    ]
   },
   {
    "q": "Que prévoit la loi française concernant les mutilations sexuelles féminines comme l'excision ?",
    "indice": "Rappelez-vous la portée de la protection accordée par la loi française à l'intégrité physique.",
    "choix": [
     {
      "t": "Elles sont strictement interdites et sévèrement punies, y compris si les faits sont commis à l'étranger.",
      "ok": true,
      "pourquoi": "La loi française protège l'intégrité physique de la personne et interdit toute mutilation, même commise hors du territoire national."
     },
     {
      "t": "Elles sont tolérées si elles répondent à des coutumes ou traditions familiales anciennes.",
      "ok": false,
      "pourquoi": "Aucune coutume ni tradition ne peut justifier une atteinte aux droits fondamentaux et à la santé d'une personne."
     },
     {
      "t": "Elles sont permises à condition qu'un accord parental explicite ait été signé.",
      "ok": false,
      "pourquoi": "Les parents ont le devoir de protéger les droits fondamentaux de leur enfant et ne peuvent autoriser un acte illégal."
     },
     {
      "t": "Elles ne sont poursuivies que si la victime dépose plainte à sa majorité.",
      "ok": false,
      "pourquoi": "Il s'agit de crimes pénalement poursuivis par la justice dès le signalement des faits."
     }
    ]
   },
   {
    "q": "Une personne étrangère installée en France voit son titre de séjour arriver à sa date de fin de validité. Que doit-elle faire pour se conformer aux lois françaises ?",
    "indice": "Pensez aux démarches exigées pour conserver un statut légal sur le territoire.",
    "choix": [
     {
      "t": "Demander le renouvellement de son titre de séjour avant son expiration pour demeurer en situation régulière.",
      "ok": true,
      "pourquoi": "Le respect des conditions de séjour régulier impose de renouveler ses documents administratifs dans les délais prévus par la loi."
     },
     {
      "t": "Attendre un contrôle d'identité pour solliciter la mise à jour de ses papiers.",
      "ok": false,
      "pourquoi": "C'est au résident d'entreprendre les démarches requises dans les temps, sous peine de se retrouver en situation irrégulière."
     },
     {
      "t": "Considérer que son titre est prolongé automatiquement sans démarche nécessaire.",
      "ok": false,
      "pourquoi": "Le renouvellement d'un titre de séjour n'est jamais tacite et exige une démarche administrative volontaire."
     },
     {
      "t": "Demander obligatoirement la nationalité française le jour même de l'expiration.",
      "ok": false,
      "pourquoi": "La demande de nationalité répond à des critères spécifiques et ne remplace pas l'obligation de maintenir un titre de séjour valide."
     }
    ]
   },
   {
    "q": "Selon la Charte de l'environnement de 2004, quel est le devoir dévolu à chaque personne résidant en France ?",
    "indice": "Recherchez l'article de la Charte qui traite du rôle individuel de chacun envers le milieu naturel.",
    "choix": [
     {
      "t": "Prendre part à la préservation et à l'amélioration de l'environnement.",
      "ok": true,
      "pourquoi": "L'article 2 de la Charte énonce que la protection du cadre de vie et de la nature est un devoir citoyen partagé par tous."
     },
     {
      "t": "Déléger la protection de la nature exclusivement aux collectivités territoriales.",
      "ok": false,
      "pourquoi": "Même si les autorités publiques ont des responsabilités, la responsabilité environnementale incombe également à chaque individu."
     },
     {
      "t": "Participer financièrement à des associations écologiques privées.",
      "ok": false,
      "pourquoi": "Le devoir légal concerne les comportements et actions de préservation au quotidien, pas une adhésion financière à des associations."
     },
     {
      "t": "Utiliser prioritairement les ressources naturelles pour favoriser le commerce local.",
      "ok": false,
      "pourquoi": "La Charte vise un développement durable qui préserve les ressources pour les générations futures."
     }
    ]
   },
   {
    "q": "Une personne est victime de violences physiques et psychologiques de la part de son conjoint. Elle souhaite obtenir une écoute attentive, des informations sur ses droits et un accompagnement anonyme. Quel numéro national doit-elle composer ?",
    "indice": "Cherchez le numéro spécifique d'écoute pour les violences au sein du couple.",
    "choix": [
     {
      "t": "Le 3919.",
      "ok": true,
      "pourquoi": "Le 3919 est le numéro national de référence, gratuit et confidentiel, destiné aux femmes victimes de violences conjugales et à leur entourage."
     },
     {
      "t": "Le 115.",
      "ok": false,
      "pourquoi": "Le 115 est destiné à la recherche de solutions d'hébergement d'urgence pour les personnes sans abri."
     },
     {
      "t": "Le 3018.",
      "ok": false,
      "pourquoi": "Le 3018 est le numéro dédié à la lutte contre les violences numériques et le harcèlement en milieu scolaire."
     },
     {
      "t": "Le 196.",
      "ok": false,
      "pourquoi": "Le 196 est le numéro d'urgence réservé au secours en mer."
     }
    ]
   },
   {
    "q": "Que garantit le principe fondamental de la dignité humaine tel qu'il est inscrit dans les textes juridiques européens et français ?",
    "indice": "Pensez au caractère absolu de la valeur de l'être humain, indépendamment de toute considération matérielle.",
    "choix": [
     {
      "t": "Chaque personne possède une valeur intrinsèque et mérite un respect inconditionnel, sans jamais être traitée comme un objet.",
      "ok": true,
      "pourquoi": "La dignité humaine constitue le socle inaliénable de tous les droits fondamentaux, protégeant l'être humain contre tout traitement dégradant."
     },
     {
      "t": "La dignité dépend de la nationalité, de la situation financière et du comportement civique de la personne.",
      "ok": false,
      "pourquoi": "La dignité humaine est inconditionnelle et s'applique à tout être humain, indépendamment de son statut ou de sa condition."
     },
     {
      "t": "Ce principe autorise la commercialisation d'organes humains s'il existe un accord contractuel écrit.",
      "ok": false,
      "pourquoi": "Le corps humain ne peut être une source de profit, ce qui découle directement de la protection de l'intégrité et de la dignité."
     },
     {
      "t": "Le principe de dignité ne s'applique qu'aux citoyens majeurs jouissant de l'intégralité de leurs droits politiques.",
      "ok": false,
      "pourquoi": "Les droits fondamentaux liés à la dignité s'appliquent à tous dès la naissance, sans distinction d'âge ou de nationalité."
     }
    ]
   },
   {
    "q": "Quelle est la position de la législation française concernant la prostitution et le recours aux prestations sexuelles tarifées ?",
    "indice": "Considérez les règles légales visant l'acheteur d'actes sexuels en France.",
    "choix": [
     {
      "t": "L'achat d'actes sexuels est strictement interdit par la loi et puni par des sanctions pénales.",
      "ok": true,
      "pourquoi": "La loi française pénalise les clients qui achètent des actes sexuels afin de lutter contre le proxénétisme et la traite des êtres humains."
     },
     {
      "t": "L'achat d'actes sexuels est autorisé à condition d'être effectué dans un établissement réservé.",
      "ok": false,
      "pourquoi": "Il n'existe pas d'établissements autorisés pour l'achat d'actes sexuels en France."
     },
     {
      "t": "Le recours aux prestations sexuelles est entièrement libre pour tous les adultes consentants.",
      "ok": false,
      "pourquoi": "La loi interdit expressément l'achat d'actes sexuels sur l'ensemble du territoire."
     },
     {
      "t": "Seules les personnes étrangères sont verbalisées en cas d'achat d'actes sexuels.",
      "ok": false,
      "pourquoi": "L'interdiction légale de l'achat d'actes sexuels s'applique à toute personne sur le sol français, sans distinction de nationalité."
     }
    ]
   },
   {
    "q": "Afin de préserver la sécurité et l'ordre public, quelle règle s'impose concernant les tenues vestimentaires dans l'espace public en France ?",
    "indice": "Pensez aux règles de sécurité liées à la possibilité d'identifier les personnes dans les lieux ouverts à tous.",
    "choix": [
     {
      "t": "Il est interdit de porter une tenue destinée à dissimuler son visage dans l'espace public.",
      "ok": true,
      "pourquoi": "Pour des raisons de sécurité publique et de vie en société, la loi interdit le port de vêtements visant à cacher le visage dans les lieux publics."
     },
     {
      "t": "Il est obligatoire de porter une tenue de couleur claire lors des déplacements piétons nocturnes.",
      "ok": false,
      "pourquoi": "Les règles de sécurité routière recommandent d'être visible mais n'imposent pas une couleur vestimentaire aux piétons."
     },
     {
      "t": "Les contraintes vestimentaires ne s'appliquent qu'aux usagers des transports en commun.",
      "ok": false,
      "pourquoi": "L'interdiction de dissimuler son visage s'applique à l'ensemble de l'espace public (rues, commerces, administrations, transports, etc.)."
     },
     {
      "t": "Chaque commune décide librement des tenues autorisées ou interdites sans cadre national.",
      "ok": false,
      "pourquoi": "L'interdiction de dissimuler son visage est fixée par une loi nationale s'appliquant sur tout le territoire."
     }
    ]
   }
  ],
  "situations": [
   {
    "q": "Vous êtes témoin d'une agression physique violente dans la rue. L'agresseur s'enfuit et la victime est gravement blessée. Que vous impose la loi française en tant que témoin de cette situation d'urgence ?",
    "indice": "Réfléchissez au principe d'assistance immédiate exigé par la loi envers une personne dont l'intégrité physique est menacée.",
    "choix": [
     {
      "t": "Portez secours à la personne en danger ou alertez immédiatement les services d'urgence, sous peine d'être poursuivi pour non-assistance à personne en danger.",
      "ok": true,
      "pourquoi": "Le Code pénal et les obligations des résidents imposent le devoir d'assistance à toute personne en danger, notamment en prévenant les secours (police, SAMU, pompiers)."
     },
     {
      "t": "Vous êtes libre d'intervenir ou d'ignorer la scène, car le secours aux victimes est une responsabilité réservée exclusivement aux forces de l'ordre.",
      "ok": false,
      "pourquoi": "La loi française fait de l'assistance à personne en danger un devoir légal pour tout habitant, et non une simple faculté réservée aux policiers."
     },
     {
      "t": "Vous devez obligatoirement vous interposer physiquement face à l'agresseur armé, même si cela met votre propre vie en péril direct.",
      "ok": false,
      "pourquoi": "L'obligation d'assistance consiste à porter secours selon ses capacités sans se mettre soi-même en danger, par exemple en appelant immédiatement les secours."
     },
     {
      "t": "Vous devez attendre le lendemain pour adresser une lettre d'information écrite aux services municipaux de votre mairie.",
      "ok": false,
      "pourquoi": "Une alerte différée auprès de la mairie ne constitue pas une assistance immédiate à une personne dont la vie ou la santé est en danger imminent."
     }
    ]
   },
   {
    "q": "Au sein de votre couple, votre partenaire refuse que vous ayez un compte bancaire personnel, contrôle l'ensemble de vos dépenses et vous prive de moyens financiers pour vos besoins élémentaires. Comment la loi française qualifie-t-elle ce comportement ?",
    "indice": "Pensez aux différentes formes de violences au sein du couple qui ne laissent pas nécessairement de traces physiques.",
    "choix": [
     {
      "t": "Il s'agit d'une violence économique, une forme de violence entre conjoints strictement interdite en France.",
      "ok": true,
      "pourquoi": "Le contrôle total des ressources financières du partenaire pour le dominer constitue une violence économique, au même titre que les violences physiques ou psychologiques."
     },
     {
      "t": "Il s'agit d'une simple règle d'organisation familiale légale accordée par le Code civil au chef de famille.",
      "ok": false,
      "pourquoi": "L'égalité des partenaires prévaut et le contrôle financier abusif est qualifié de violence économique interdite par la législation française."
     },
     {
      "t": "Il s'agit d'un simple désaccord privé qui ne peut faire l'objet d'aucune qualification juridique ni sanction.",
      "ok": false,
      "pourquoi": "La violence économique est reconnue par la loi comme une atteinte aux droits fondamentaux de la personne au sein du couple."
     },
     {
      "t": "Il s'agit d'une infraction au Code de la route jugée par le tribunal de police.",
      "ok": false,
      "pourquoi": "Les violences intra-familiales relèvent du droit pénal protégeant les personnes, et non des règles de circulation routière."
     }
    ]
   },
   {
    "q": "Lors d'une discussion, votre voisin affirme qu'il donne parfois des gifles ou des fessées à ses enfants pour les punir et leur enseigner la discipline. Que précise la législation française concernant l'éducation des enfants ?",
    "indice": "Considérez les règles légales encadrant les méthodes éducatives et la protection des mineurs contre toute forme de maltraitance.",
    "choix": [
     {
      "t": "Les gifles, les fessées ainsi que toutes les formes de violences physiques ou humiliations psychologiques sont strictement interdites par la loi.",
      "ok": true,
      "pourquoi": "La loi française proscrit explicitement tout recours aux violences physiques (dont fessées et gifles) et psychologiques dans le cadre de l'autorité parentale et de l'éducation."
     },
     {
      "t": "Les punitions corporelles légères sont autorisées si elles sont administrées uniquement par les parents au domicile familial.",
      "ok": false,
      "pourquoi": "Aucun cadre familial ni intention éducative ne peut justifier légalement l'usage de châtiments corporels sur un mineur."
     },
     {
      "t": "Les gifles sont autorisées à condition qu'elles ne laissent aucune marque ou hématome visible sur le corps de l'enfant.",
      "ok": false,
      "pourquoi": "L'interdiction de la violence envers les enfants est absolue et ne dépend pas de la présence ou de l'absence de traces physiques ultérieures."
     },
     {
      "t": "Les violences éducatives sont autorisées jusqu'à l'âge de 12 ans révolus.",
      "ok": false,
      "pourquoi": "La protection des enfants contre la maltraitance et les violences s'applique de la naissance jusqu'à leur majorité civile."
     }
    ]
   },
   {
    "q": "Vous résidez en France sous couvert d'un titre de séjour valide et vous percevez des revenus d'activité. Une personne vous indique que seuls les citoyens de nationalité française doivent déclarer et payer des impôts. Que dit la règle fiscale française ?",
    "indice": "Pensez au principe de contribution commune inscrit dans la Déclaration des droits de l'homme et du citoyen pour le fonctionnement des services publics.",
    "choix": [
     {
      "t": "Toute personne résidant en France a l'obligation de déclarer ses revenus et de payer ses impôts selon ses facultés, quelle que soit sa nationalité.",
      "ok": true,
      "pourquoi": "L'obligation fiscale s'impose à tous les résidents en France pour participer au financement des services publics collectifs (écoles, hôpitaux, sécurité)."
     },
     {
      "t": "Les personnes de nationalité étrangère sont entièrement exonérées d'impôts sur le revenu pendant leurs cinq premières années de résidence.",
      "ok": false,
      "pourquoi": "La nationalité n'octroie pas d'exonération fiscale générale; tout résident remplissant les conditions d'imposition doit contribuer à l'effort commun."
     },
     {
      "t": "La déclaration d'impôts est une démarche facultative basée sur le volontariat pour l'ensemble des habitants.",
      "ok": false,
      "pourquoi": "La déclaration annuelle des ressources et le paiement des impôts constituent des obligations légales strictes pour chaque résident."
     },
     {
      "t": "Seules les personnes disposant du droit de vote aux élections présidentielles sont soumises à l'impôt.",
      "ok": false,
      "pourquoi": "L'impôt est lié à la résidence fiscale et aux revenus perçus sur le territoire, indépendamment de la possession des droits politiques d'éligibilité ou de vote."
     }
    ]
   },
   {
    "q": "Dans votre quartier, vous observez un habitant déverser ses huiles usagées et abandonner ses déchets plastiques dans le parc public adjacent. En quoi ce comportement enfreint-il les devoirs des résidents inscrits dans les textes fondamentaux ?",
    "indice": "Rappelez-vous les principes fixés par l'article 2 de la Charte de l'environnement concernant la responsabilité de chacun.",
    "choix": [
     {
      "t": "Toute personne a le devoir constitutionnel de préserver l'environnement, notamment en ne jetant pas ses déchets dans la nature et en triant ses ordures.",
      "ok": true,
      "pourquoi": "La Charte de l'environnement de 2004 stipule que toute personne a le devoir de prendre part à la préservation et à l'amélioration de l'environnement."
     },
     {
      "t": "La protection de l'environnement est un devoir qui incombe uniquement aux entreprises industrielles et non aux particuliers.",
      "ok": false,
      "pourquoi": "La Charte de l'environnement énonce un devoir individuel et collectif qui s'adresse à chaque citoyen et résident au quotidien."
     },
     {
      "t": "L'abandon de déchets dans les parcs publics est autorisé s'il s'agit d'emballages recyclables ou biodégradables.",
      "ok": false,
      "pourquoi": "Le dépôt sauvage d'ordures et de polluants est interdit dans les espaces communs, quel que soit le matériau déposé."
     },
     {
      "t": "Le respect des espaces naturels est une obligation facultative liée uniquement à l'adhésion à une association écologiste.",
      "ok": false,
      "pourquoi": "La préservation de l'environnement est une obligation légale et citoyenne qui s'impose à l'ensemble des résidents en France."
     }
    ]
   },
   {
    "q": "Un citoyen français de 26 ans, inscrit sur les listes électorales, reçoit une convocation administrative lui apprenant qu'il est tiré au sort pour être juré lors d'une session de la cour d'assises. Quelle est la portée de cette convocation ?",
    "indice": "Réfléchissez à l'obligation civique qui associe directement les citoyens au fonctionnement de l'institution judiciaire lors des procès pour crimes.",
    "choix": [
     {
      "t": "Être juré d'assises est un devoir civique obligatoire qui permet la participation directe des citoyens à la justice pénale.",
      "ok": true,
      "pourquoi": "Tout citoyen français remplissant les conditions légales (plus de 23 ans, jouissance des droits civiques) tiré au sort doit participer au jury d'assises, sauf motif de dispense reconnu."
     },
     {
      "t": "Il s'agit d'une invitation purement facultative que le citoyen peut refuser librement sans fournir d'explication.",
      "ok": false,
      "pourquoi": "Participer comme juré d'assises constitue une obligation citoyenne légale et non une simple suggestion optionnelle."
     },
     {
      "t": "Cette fonction est strictement réservée aux personnes titulaires d'un diplôme universitaire en droit pénal.",
      "ok": false,
      "pourquoi": "Les jurés d'assises représentent la société civile et sont tirés au sort parmi les citoyens inscrits sur les listes électorales sans condition de diplôme."
     },
     {
      "t": "Ce rôle fait partie intégrante du programme d'enseignement de la Journée Défense et Citoyenneté (JDC) pour les mineurs.",
      "ok": false,
      "pourquoi": "Le rôle de juré s'adresse aux citoyens majeurs âgés de plus de 23 ans dans le cadre des procès criminels."
     }
    ]
   },
   {
    "q": "Une jeune femme habitant en France est emmenée à l'étranger par ses proches sous prétexte de vacances, mais apprend sur place qu'ils prévoient de lui faire subir une mutilation sexuelle (excision). Que prévoit la loi française dans cette situation ?",
    "indice": "Considérez le principe d'extraterritorialité de la loi française destiné à protéger l'intégrité physique des femmes et des jeunes filles.",
    "choix": [
     {
      "t": "Les mutilations sexuelles féminines sont sévèrement punies par la loi française, y compris lorsque les faits sont commis à l'étranger.",
      "ok": true,
      "pourquoi": "La loi française interdit de manière absolue les mutilations sexuelles féminines et poursuit leurs auteurs ou complices même si l'acte a été exécuté en dehors du territoire national."
     },
     {
      "t": "La loi française s'incline devant les coutumes familiales lorsque l'intervention a lieu dans le pays d'origine des parents.",
      "ok": false,
      "pourquoi": "Aucune tradition ni coutume ne peut prévaloir sur la loi française et le respect de l'intégrité physique de la personne."
     },
     {
      "t": "L'excision est autorisée si l'intéressée est majeure et qu'une autorisation manuscrite des parents a été rédigée.",
      "ok": false,
      "pourquoi": "Considérée comme une atteinte grave aux droits fondamentaux et à l'intégrité du corps humain, la mutilation sexuelle reste totalement interdite."
     },
     {
      "t": "Les tribunaux français ne peuvent intervenir que si l'opération médicale a été réalisée dans un hôpital public français.",
      "ok": false,
      "pourquoi": "La compétence pénale française s'étend aux mutilations sexuelles commises hors de France sur des résidents ou ressortissants."
     }
    ]
   },
   {
    "q": "Dans le centre-ville, un passeur ou un intermédiaire tente de vendre un acte sexuel en échange d'argent à des passants. Quelle est la position stricte de la législation française concernant la prostitution et l'achat d'actes sexuels ?",
    "indice": "Pensez aux mesures législatives visant à lutter contre la traite des êtres humains et l'exploitation sexuelle en ciblant la demande.",
    "choix": [
     {
      "t": "L'achat d'actes sexuels est strictement interdit en France et les clients qui paient pour un acte sexuel encourent des sanctions pénales.",
      "ok": true,
      "pourquoi": "La législation française pénalise les clients et interdisent l'achat d'actes sexuels, tout en luttant contre le proxénétisme et la traite des êtres humains."
     },
     {
      "t": "L'achat d'actes sexuels est une transaction commerciale libre et autorisée dans tous les lieux publics.",
      "ok": false,
      "pourquoi": "L'achat d'actes sexuels est explicitement prohibé par la loi sur l'ensemble du territoire français."
     },
     {
      "t": "Seules les personnes victimes de la prostitution sont sanctionnées par une amende, tandis que les clients ne sont pas inquiétés.",
      "ok": false,
      "pourquoi": "La loi française protège les personnes prostituées et sanctionne au contraire les acheteurs d'actes sexuels ainsi que les proxénètes."
     },
     {
      "t": "La prostitution est autorisée sous réserve d'obtenir une patente commerciale auprès du tribunal de commerce.",
      "ok": false,
      "pourquoi": "L'achat d'un acte sexuel ne constitue pas un commerce légal en France et fait l'objet d'une interdiction pénale."
     }
    ]
   },
   {
    "q": "Sur votre lieu de travail ou dans les transports, un collègue ou un usager vous impose de manière répétée des propos, remarques ou chantage à connotation sexuelle ou sexiste sans votre consentement. Comment cette infraction est-elle définie ?",
    "indice": "Identifiez l'infraction caractérisée par des remarques, sifflements ou chantages sexuels répétés et non désirés.",
    "choix": [
     {
      "t": "Il s'agit de harcèlement sexuel, une forme de violence sexuelle interdite et sanctionnée par la loi.",
      "ok": true,
      "pourquoi": "L'imposition répétée de propos ou comportements à connotation sexuelle ou sexiste sans consentement constitue le délit de harcèlement sexuel."
     },
     {
      "t": "Il s'agit d'une simple liberté d'expression garantie par la Constitution dans le cadre professionnel.",
      "ok": false,
      "pourquoi": "La liberté d'expression est limitée par la loi et ne saurait justifier des propos ou agissements à caractère sexuel imposés à autrui."
     },
     {
      "t": "Il s'agit d'une contravention mineure qui ne peut faire l'objet d'aucune plainte auprès des services de police.",
      "ok": false,
      "pourquoi": "Le harcèlement sexuel est un délit puni par la loi qui peut donner lieu à un dépôt de plainte au commissariat ou en gendarmerie."
     },
     {
      "t": "Il s'agit d'un manquement administratif qui relève uniquement du règlement intérieur de l'entreprise sans portée pénale.",
      "ok": false,
      "pourquoi": "Le harcèlement sexuel tombe sous le coup de la loi pénale française et dépasse le simple cadre disciplinaire interne."
     }
    ]
   },
   {
    "q": "Lors d'un événement public, les autorités décident d'établir des périmètres de sécurité et de contrôler l'accès des personnes. Au nom de quel principe légal l'État peut-il ainsi encadrer temporairement certaines libertés individuelles ?",
    "indice": "Réfléchissez au motif légitime permettant à l'autorité publique d'assurer la tranquillité, la salubrité et la sécurité de tous dans l'espace collectif.",
    "choix": [
     {
      "t": "Au nom de la défense de l'ordre public, de la sécurité et de la protection des droits d'autrui.",
      "ok": true,
      "pourquoi": "L'article 4 de la Déclaration des droits de l'homme et du citoyen rappelle que la liberté d'un individu s'arrête là où elle nuit à autrui ou porte atteinte à l'ordre et à la sécurité publics."
     },
     {
      "t": "Au nom de la suppression définitive des droits fondamentaux pour l'ensemble des résidents.",
      "ok": false,
      "pourquoi": "Les limites apportées aux libertés sont strictement encadrées et temporaires; elles visent à protéger la société et non à abolir les droits."
     },
     {
      "t": "Afin de retirer la nationalité française aux organisateurs de l'événement.",
      "ok": false,
      "pourquoi": "L'encadrement des libertés individuelles pour des raisons de sécurité publique n'a pas de rapport direct avec les procédures de déchéance de nationalité."
     },
     {
      "t": "Afin de rendre payant l'accès à l'école publique et aux hôpitaux du secteur.",
      "ok": false,
      "pourquoi": "La préservation de l'ordre public est destinée à garantir la sécurité collective, sans remettre en cause la gratuité des services publics essentiels."
     }
    ]
   },
   {
    "q": "Une personne subit des violences psychologiques et physiques répétées de la part de son conjoint au domicile. Elle souhaite demander de l'aide et être orientée gratuitement en toute confidentialité. Quel numéro national d'urgence spécialisé doit-elle appeler ?",
    "indice": "Pensez au numéro d'appel spécifique d'aide aux victimes de violences au sein du couple mentionné dans la documentation officielle.",
    "choix": [
     {
      "t": "Le 3919, le numéro national d'écoute et d'orientation pour les femmes victimes de violences conjugales.",
      "ok": true,
      "pourquoi": "Le 3919 est le numéro de référence gratuit et confidentiel pour écouter, informer et orienter les victimes de violences au sein du couple."
     },
     {
      "t": "Le 119, qui est réservé uniquement aux démarches relatives au tri des déchets ménagers.",
      "ok": false,
      "pourquoi": "Le 119 est le numéro d'urgence dédié à la prévention de l'enfance en danger et non à la gestion des ordures."
     },
     {
      "t": "Le 3018, qui est le service en ligne de paiement des impôts sur le revenu.",
      "ok": false,
      "pourquoi": "Le 3018 est le numéro d'urgence destiné au signalement du harcèlement scolaire."
     },
     {
      "t": "Le 115, qui sert exclusivement à faire une demande de passeport en préfecture.",
      "ok": false,
      "pourquoi": "Le 115 est le numéro dédié à l'hébergement d'urgence sociale et non aux démarches de titres d'identité."
     }
    ]
   },
   {
    "q": "Un couple marié résidant en France traverse une crise grave. L'un des deux époux souhaite engager une procédure pour mettre fin au mariage, mais l'autre s'y oppose. Que garantit le principe de liberté conjugale en droit français ?",
    "indice": "Considérez les libertés individuelles au sein du couple concernant le choix d'unir sa vie ou d'y mettre un terme.",
    "choix": [
     {
      "t": "Chaque conjoint conserve la liberté individuelle de rompre l'union (divorce) même en l'absence de faute ou d'accord de l'autre partenaire.",
      "ok": true,
      "pourquoi": "La liberté conjugale garantit aussi bien le droit de s'unir que le droit de mettre fin au mariage, au PACS ou au concubinage."
     },
     {
      "t": "Le divorce est interdit en France si les deux époux n'ont pas obtenu l'accord préalable de leurs parents respectifs.",
      "ok": false,
      "pourquoi": "Les adultes majeurs disposent d'une autonomie juridique pleine pour décider de leur situation conjugale sans autorisation parentale."
     },
     {
      "t": "La séparation nécessite obligatoirement l'accord écrit préalable du maire de la commune de résidence.",
      "ok": false,
      "pourquoi": "La rupture du mariage relève de la liberté des individus et des procédures judiciaires de divorce, non d'un pouvoir discrétionnaire du maire."
     },
     {
      "t": "Une personne mariée perd son droit d'avoir un emploi si elle décide de divorcer.",
      "ok": false,
      "pourquoi": "Le droit au travail est un droit fondamental garanti indépendamment du statut matrimonial ou du choix de divorcer."
     }
    ]
   }
  ],
  "fiches": [
   {
    "recto": "Que sont les droits fondamentaux ?",
    "verso": "Ce sont les droits et libertés élémentaires garantissant à chaque personne la dignité, le respect, l'égalité et la justice."
   },
   {
    "recto": "Quelles sont les trois grandes catégories de droits fondamentaux ?",
    "verso": "1. Les droits liés à la personne humaine\n2. Les droits économiques et sociaux\n3. Les droits dits de troisième génération (collectifs)"
   },
   {
    "recto": "Quel est le rôle du droit de grève ?",
    "verso": "Il permet aux travailleurs de cesser collectivement le travail pour défendre leurs intérêts professionnels et leurs droits."
   },
   {
    "recto": "Au nom de quoi l'État peut-il restreindre certains droits et libertés ?",
    "verso": "Au nom de l'intérêt général, des libertés d'autrui, du respect de la dignité humaine et de la défense de l'ordre public."
   },
   {
    "recto": "Quelle citation célèbre figure à l'article 1er de la Déclaration des droits de l'homme et du citoyen de 1789 ?",
    "verso": "« Les hommes naissent et demeurent libres et égaux en droits. »"
   },
   {
    "recto": "Que signifie le principe selon lequel « la liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui » ?",
    "verso": "Cela signifie que les libertés individuelles ne sont pas illimitées et s'arrêtent là où commencent les droits des autres."
   },
   {
    "recto": "Que garantit la liberté de la presse ?",
    "verso": "Elle garantit le droit d'informer, de publier et de diffuser des opinions sans contrôle ni censure préalable de l'État."
   },
   {
    "recto": "Que permet la liberté de circulation ?",
    "verso": "Elle permet à toute personne de se déplacer librement sur le territoire national, de le quitter et d'y revenir."
   },
   {
    "recto": "Que signifie être citoyen d'un État ?",
    "verso": "Avoir la nationalité de cet État, jouir de ses droits civiques et politiques (comme le vote) et respecter ses lois et devoirs."
   },
   {
    "recto": "Quel droit garantit la protection contre une arrestation ou une détention arbitraire ?",
    "verso": "Le droit à la sûreté (article 7 de la DDHC)."
   },
   {
    "recto": "Quel est le texte fondamental de 1789 établissant les droits et devoirs du citoyen en France ?",
    "verso": "La Déclaration des droits de l'homme et du citoyen (DDHC)."
   },
   {
    "recto": "Quel texte historique affirme que tous les hommes naissent libres et égaux en droits ?",
    "verso": "La Déclaration des droits de l'homme et du citoyen de 1789."
   },
   {
    "recto": "Qu'est-ce que le principe de dignité humaine ?",
    "verso": "C'est le principe selon lequel chaque personne a de la valeur et mérite un respect inconditionnel sans jamais être traitée comme un objet."
   },
   {
    "recto": "Quelles situations constituent une atteinte à la dignité humaine ?",
    "verso": "L'esclavage, la torture, la traite des êtres humains, le travail forcé ou les traitements dégradants."
   },
   {
    "recto": "Qu'est-ce que la liberté d'expression ?",
    "verso": "Le droit de parler, d'écrire et d'imprimer librement ses opinions, sous réserve de répondre de l'abus de cette liberté prévu par la loi."
   },
   {
    "recto": "Pour quels motifs la liberté d'expression peut-elle être limitée par la loi ?",
    "verso": "Pour lutter contre l'incitation à la haine, les injures publiques, la diffamation ou la provocation à la violence."
   },
   {
    "recto": "Quels sont les droits d'une personne lors d'une interpellation ou d'un contrôle par les forces de l'ordre ?",
    "verso": "Le respect des droits de la défense, l'accès à un avocat, le droit au silence et la présomption d'innocence."
   },
   {
    "recto": "Tous les citoyens français ont-ils une obligation religieuse ?",
    "verso": "Non. La France est une République laïque qui garantit la liberté de conscience : chacun est libre d'avoir une religion ou de ne pas en avoir."
   },
   {
    "recto": "À quel âge atteint-on la majorité civile en France ?",
    "verso": "À 18 ans."
   },
   {
    "recto": "À quel âge fixe-t-on la majorité numérique en France ?",
    "verso": "À 15 ans."
   },
   {
    "recto": "Dans quel type de lieu est-il légalement autorisé de fumer ?",
    "verso": "Dans son domicile privé ou dans les espaces extérieurs non soumis à une interdiction municipale ou légale."
   },
   {
    "recto": "Comment la loi qualifie-t-elle la conduite d'un véhicule sans permis de conduire ?",
    "verso": "C'est un délit pénalement sanctionné par la loi."
   },
   {
    "recto": "En quoi consiste le devoir de solidarité entre résidents et citoyens ?",
    "verso": "À participer à l'effort commun (notamment par l'impôt) afin de financer les services publics gratuits et la protection sociale."
   },
   {
    "recto": "Est-il légal d'être marié à plusieurs personnes en même temps en France ?",
    "verso": "Non, la polygamie est strictement interdite en France."
   },
   {
    "recto": "Est-il obligatoire de déclarer ses revenus aux impôts chaque année en France ?",
    "verso": "Oui, la déclaration annuelle d'impôts est une obligation légale pour toute personne résidant en France."
   },
   {
    "recto": "Est-il obligatoire de porter secours à une personne en danger ?",
    "verso": "Oui. L'absence d'aide constitue le délit de « non-assistance à personne en danger »."
   },
   {
    "recto": "Être juré lors d'un procès d'assises est-il facultatif ou obligatoire ?",
    "verso": "C'est un devoir civique obligatoire pour le citoyen désigné par tirage au sort."
   },
   {
    "recto": "À quel âge la vente d'alcool est-elle interdite en France ?",
    "verso": "Aux mineurs de moins de 18 ans."
   },
   {
    "recto": "Comment qualifie-t-on le non-respect du code de la route ?",
    "verso": "C'est une infraction pénale (contravention ou délit selon la gravité de la faute)."
   },
   {
    "recto": "Quel type de peine complémentaire un juge peut-il prononcer lors de condamnations pénales graves ?",
    "verso": "La privation des droits civils et politiques (droit de vote, d'éligibilité, etc.)."
   },
   {
    "recto": "Quelle est la condition obligatoire pour obtenir une carte nationale d'identité française ?",
    "verso": "Avoir la nationalité française."
   },
   {
    "recto": "Que doit faire un citoyen français lorsqu'il est convoqué comme juré d'assises ?",
    "verso": "Il doit se présenter et siéger au procès, sauf motif d'exemption reconnu par la loi."
   },
   {
    "recto": "Quels sont les devoirs majeurs d'un citoyen français ?",
    "verso": "Respecter les lois, participer aux élections par le vote, payer ses impôts et participer à la défense nationale."
   },
   {
    "recto": "Quelle est la catégorie d'infraction la plus grave en droit pénal français ?",
    "verso": "Le crime (jugé par la cour d'assises)."
   },
   {
    "recto": "Qu'est-ce que la citoyenneté numérique ?",
    "verso": "L'utilisation responsable, respectueuse et légale des réseaux sociaux, d'Internet et des outils numériques."
   },
   {
    "recto": "Qu'est-ce que le devoir de mémoire ?",
    "verso": "L'obligation morale d'entretenir le souvenir des événements historiques collectifs et des victimes pour éviter les tragédies futures."
   },
   {
    "recto": "Qui peut être désigné par tirage au sort pour faire partie d'un jury d'assises ?",
    "verso": "Tout citoyen français âgé de plus de 23 ans, jouissant de ses droits civiques et inscrit sur les listes électorales."
   },
   {
    "recto": "Si une personne est privée de ses droits civils et politiques pendant 5 ans, quelle en est la conséquence directe ?",
    "verso": "Elle ne peut ni voter ni se présenter à des mandats électifs durant cette période."
   },
   {
    "recto": "Quels sont les devoirs majeurs de toute personne résidant en France, quelle que soit sa nationalité ?",
    "verso": "Respecter les lois, payer ses impôts, porter secours aux personnes en danger et protéger l'environnement."
   },
   {
    "recto": "Quels sont les trois grands textes historiques qui composent le « bloc de constitutionnalité » avec la Constitution de 1958 ?",
    "verso": "1. La Déclaration des droits de l'homme et du citoyen de 1789\n2. Le Préambule de la Constitution de 1946\n3. La Charte de l'environnement de 2004"
   },
   {
    "recto": "Quelle est la norme juridique suprême en droit français ?",
    "verso": "La Constitution de la Vème République (4 octobre 1958) et son bloc de constitutionnalité."
   },
   {
    "recto": "Que proclame l'article 1er de la Charte de l'environnement de 2004 ?",
    "verso": "« Chacun a le droit de vivre dans un environnement équilibré et respectueux de la santé. »"
   },
   {
    "recto": "Que proclame l'article 2 de la Charte de l'environnement de 2004 ?",
    "verso": "« Toute personne a le devoir de prendre part à la préservation et à l'amélioration de l'environnement. »"
   },
   {
    "recto": "Quels exemples concrets d'actions écoresponsables du quotidien sont préconisés ?",
    "verso": "Trier ses déchets, économiser l'eau et l'énergie, éviter le gaspillage alimentaire, utiliser le vélo et les transports en commun."
   },
   {
    "recto": "Quels types de violences sont strictement interdits en France ?",
    "verso": "Toutes les formes de violences (physiques, psychologiques, économiques, sexuelles), au sein du couple, en famille, au travail ou dans la rue."
   },
   {
    "recto": "Qu'est-ce que la violence économique au sein du couple ?",
    "verso": "Le fait d'exercer un contrôle total sur l'argent ou les ressources financières du partenaire afin de le priver d'autonomie."
   },
   {
    "recto": "Les mutilations sexuelles féminines (excision, infibulation) sont-elles interdites si elles sont commises à l'étranger ?",
    "verso": "Oui. Elles sont sévèrement punies par la loi française, y compris si l'acte est commis à l'étranger."
   },
   {
    "recto": "Les punitions corporelles (fessées, gifles) envers les enfants sont-elles autorisées sous couvert d'éducation ?",
    "verso": "Non. La loi interdit toute violence physique ou psychologique à l'encontre des enfants."
   },
   {
    "recto": "Quel est le numéro de téléphone gratuit d'urgence à appeler en cas d'enfance en danger ?",
    "verso": "Le 119 (Allô Enfance en Danger)."
   },
   {
    "recto": "Comment qualifie-t-on légalement le harcèlement scolaire ?",
    "verso": "C'est un délit puni par la loi."
   },
   {
    "recto": "Quelles sont les règles régissant le consentement lors d'un acte sexuel ?",
    "verso": "Le consentement doit être libre, explicite, mutuel, réciproque et temporaire. Le silence ou l'incapacité ne valent pas consentement."
   },
   {
    "recto": "L'achat d'un acte sexuel est-il autorisé en France ?",
    "verso": "Non. L'achat d'actes sexuels est strictement interdit et pénalisé en France."
   },
   {
    "recto": "Quel est le numéro national d'écoute et d'orientation gratuit pour les violences conjugales ?",
    "verso": "Le 3919."
   },
   {
    "recto": "Quel est le numéro d'appel d'urgence pour contacter la Police ou la Gendarmerie ?",
    "verso": "Le 17 (ou le 112 au niveau européen)."
   },
   {
    "recto": "Quel est le rôle du Défenseur des droits en France ?",
    "verso": "C'est une autorité administrative indépendante qui défend les droits des usagers face aux services publics et lutte contre les discriminations."
   },
   {
    "recto": "Quels sont les droits des conjoints en matière de choix de fonder une famille ?",
    "verso": "Chaque individu est libre de décider d'avoir ou non des enfants. La contraception et l'IVG sont des droits accessibles à toutes."
   },
   {
    "recto": "Qu'est-ce que la déchéance de nationalité ?",
    "verso": "C'est une décision de l'État retirant la nationalité française à un individu dans des conditions d'une extrême gravité prévues par la loi."
   },
   {
    "recto": "Quelle est la différence fondamentale entre les droits individuels de 1789 et les droits économiques et sociaux de 1946 ?",
    "verso": "Les droits de 1789 sont inhérents à la personne dès la naissance, tandis que les droits économiques et sociaux nécessitent l'intervention active de l'État."
   }
  ]
 },
 {
  "slug": "histoire",
  "titre": "Histoire, géographie et culture",
  "description": "Régimes depuis 1789, Ve République, guerres mondiales, construction européenne, géographie et culture.",
  "date": "2026-12-08",
  "ordre": 13,
  "partie": "histoire",
  "audio_plan": 3,
  "elements": {
   "culture": {
    "audio": "resumes/histoire/culture/audio.m4a",
    "duree": 103
   },
   "europe-monde": {
    "audio": "resumes/histoire/europe-monde/audio.m4a",
    "duree": 120
   },
   "geographie": {
    "audio": "resumes/histoire/geographie/audio.m4a",
    "duree": 159
   },
   "guerres": {
    "audio": "resumes/histoire/guerres/audio.m4a",
    "duree": 152
   },
   "regimes": {
    "audio": "resumes/histoire/regimes/audio.m4a",
    "duree": 119
   },
   "ve-republique": {
    "audio": "resumes/histoire/ve-republique/audio.m4a",
    "duree": 111
   }
  },
  "audio": "resumes/histoire/audio.m4a",
  "duree": 79,
  "quiz": [
   {
    "q": "Un jeune âgé de 16 ans souhaite acheter un livre, visiter un musée ou réserver une place de spectacle. Quel dispositif public financé par l'État lui permet de bénéficier d'un crédit réservé aux activités culturelles ?",
    "indice": "Ce dispositif prend la forme d'une application mobile dotée d'un crédit individuel accordé par le gouvernement.",
    "choix": [
     {
      "t": "Le Pass Culture",
      "ok": true,
      "pourquoi": "Le Pass Culture est un dispositif mis en place par l'État pour permettre aux jeunes de 15 à 18 ans d'accéder à l'offre culturelle."
     },
     {
      "t": "Le Chèque Vacances",
      "ok": false,
      "pourquoi": "Le Chèque Vacances vise principalement le financement de séjours et d'activités touristiques régulières, sans cibler exclusivement la culture des adolescents."
     },
     {
      "t": "La Carte Jeune Régionale",
      "ok": false,
      "pourquoi": "Bien que certaines régions proposent des cartes de réductions locales, le Pass Culture est le programme national dédié à cette tranche d'âge."
     },
     {
      "t": "Le Livret d'Épargne Culturel",
      "ok": false,
      "pourquoi": "Ce terme ne correspond à aucun dispositif public officiel d'accès à la culture."
     }
    ]
   },
   {
    "q": "Quel régime politique français a instauré pour la première fois le suffrage universel masculin en 1848 ?",
    "indice": "Ce régime éphémère a succédé à la Monarchie de Juillet avant d'être renversé par le coup d'État de Louis-Napoléon Bonaparte.",
    "choix": [
     {
      "t": "La IIème République",
      "ok": true,
      "pourquoi": "Proclamée après l'abdication de Louis-Philippe en février 1848, la IIème République remplace le suffrage censitaire par le suffrage universel masculin pour les citoyens de 21 ans et plus."
     },
     {
      "t": "La Ière République",
      "ok": false,
      "pourquoi": "La Ière République (1792-1804) a connu des modes de scrutin restreints et censitaires sans pérenniser le suffrage universel masculin."
     },
     {
      "t": "La IIIème République",
      "ok": false,
      "pourquoi": "La IIIème République (1870-1940) a consolidé les institutions démocratiques républicaines, mais le suffrage universel masculin était déjà acquis depuis 1848."
     },
     {
      "t": "La IVème République",
      "ok": false,
      "pourquoi": "La IVème République a été fondée en 1946, deux ans après l'octroi du droit de vote aux femmes en 1944."
     }
    ]
   },
   {
    "q": "Un citoyen assiste à une cérémonie officielle devant le monument aux morts de sa commune un 11 novembre. Quel événement historique est commémoré à cette date ?",
    "indice": "Cet événement met un terme au conflit opposant les soldats appelés les « Poilus » aux empires centraux.",
    "choix": [
     {
      "t": "L'armistice mettant fin aux combats de la Première Guerre mondiale en 1918",
      "ok": true,
      "pourquoi": "Le 11 novembre est un jour férié marquant la signature de l'Armistice de 1918 qui met fin aux affrontements de la Grande Guerre."
     },
     {
      "t": "La capitulation de l'Allemagne nazie marquant la fin de la Seconde Guerre mondiale",
      "ok": false,
      "pourquoi": "La Victoire de 1945 concluant la Seconde Guerre mondiale en Europe est célébrée le 8 mai."
     },
     {
      "t": "La Fête nationale célébrant la prise de la Bastille et la République",
      "ok": false,
      "pourquoi": "La Fête nationale française se déroule le 14 juillet."
     },
     {
      "t": "L'adoption par référendum de la Constitution de la Vème République",
      "ok": false,
      "pourquoi": "La Vème République a été instaurée le 4 octobre 1958 et ne fait pas l'objet d'un jour férié commémoratif le 11 novembre."
     }
    ]
   },
   {
    "q": "Quel est le plus long fleuve de France métropolitaine, s'étendant sur 1 020 kilomètres entre le Massif central et l'océan Atlantique ?",
    "indice": "Ce fleuve traverse notamment les villes de Nevers, Orléans, Blois et Nantes.",
    "choix": [
     {
      "t": "La Loire",
      "ok": true,
      "pourquoi": "Prenant sa source à 1 400 mètres d'altitude dans le Massif central, la Loire est le cours d'eau le plus long du territoire français."
     },
     {
      "t": "La Seine",
      "ok": false,
      "pourquoi": "La Seine mesure 776 kilomètres entre la Bourgogne et la Manche."
     },
     {
      "t": "La Garonne",
      "ok": false,
      "pourquoi": "La Garonne s'étend sur 650 kilomètres et constitue le plus court des cinq grands fleuves français."
     },
     {
      "t": "Le Rhône",
      "ok": false,
      "pourquoi": "Bien que le Rhône mesure 812 kilomètres au total, seuls 522 kilomètres se situent en France."
     }
    ]
   },
   {
    "q": "Sous la Vème République, en quelle année et grâce à l'action de quel ministre de la Justice la peine de mort a-t-elle été définitivement abolie en France ?",
    "indice": "Cette décision s'inscrit au début du premier mandat du président François Mitterrand.",
    "choix": [
     {
      "t": "En 1981, sous la conduite de Robert Badinter",
      "ok": true,
      "pourquoi": "Portée par le ministre de la Justice Robert Badinter sous la présidence de François Mitterrand, la loi du 9 octobre 1981 abolit la peine capitale."
     },
     {
      "t": "En 1975, sous la conduite de Simone Veil",
      "ok": false,
      "pourquoi": "Simone Veil est à l'origine de la loi de 1975 dépénalisant l'interruption volontaire de grossesse."
     },
     {
      "t": "En 1958, sous la conduite de Charles de Gaulle",
      "ok": false,
      "pourquoi": "L'année 1958 correspond à la fondation de la Vème République, époque à laquelle la peine capitale était toujours appliquée."
     },
     {
      "t": "En 2007, sous la conduite de Jacques Chirac",
      "ok": false,
      "pourquoi": "L'année 2007 marque l'inscription de cette abolition dans la Constitution, mais la peine de mort était déjà supprimée par la loi depuis 1981."
     }
    ]
   },
   {
    "q": "Un résident français prépare un déplacement en Guyane. Avec quel pays d'Amérique du Sud ce département d'outre-mer partage-t-il une frontière terrestre ?",
    "indice": "Il s'agit du plus grand État d'Amérique latine.",
    "choix": [
     {
      "t": "Le Brésil",
      "ok": true,
      "pourquoi": "La Guyane française possède des frontières terrestres avec le Brésil au sud et à l'est, ainsi qu'avec le Suriname à l'ouest."
     },
     {
      "t": "L'Argentine",
      "ok": false,
      "pourquoi": "L'Argentine se situe dans la partie méridionale du continent sud-américain, sans frontière commune avec la France."
     },
     {
      "t": "Le Venezuela",
      "ok": false,
      "pourquoi": "Le Venezuela est situé au nord-ouest de la Guyane française, séparé de celle-ci par d'autres États."
     },
     {
      "t": "La Colombie",
      "ok": false,
      "pourquoi": "La Colombie occupe le nord-ouest du continent sud-américain et ne touche pas le territoire guyanien."
     }
    ]
   },
   {
    "q": "Quel acteur clé de la Résistance française a été chargé par le général de Gaulle en 1943 d'unifier les mouvements clandestins au sein du Conseil National de la Résistance (CNR) ?",
    "indice": "Ancien préfet, son nom est aujourd'hui associé à l'unité de la Résistance et au Panthéon.",
    "choix": [
     {
      "t": "Jean Moulin",
      "ok": true,
      "pourquoi": "Envoyé en France occupée, Jean Moulin accomplit la mission d'unifier la résistance intérieure française en fondant le CNR en 1943."
     },
     {
      "t": "Philippe Pétain",
      "ok": false,
      "pourquoi": "Le maréchal Pétain a dirigé le régime autoritaire et collaborationniste de Vichy."
     },
     {
      "t": "Raymond Poincaré",
      "ok": false,
      "pourquoi": "Raymond Poincaré exerçait la présidence de la République durant la Première Guerre mondiale."
     },
     {
      "t": "Adolphe Thiers",
      "ok": false,
      "pourquoi": "Adolphe Thiers a dirigé le gouvernement au début de la IIIème République en 1871."
     }
    ]
   },
   {
    "q": "Quelle célèbre femme de lettres du XXe siècle est l'auteure de l'ouvrage « Le Deuxième Sexe », contenant la citation emblématique « On ne naît pas femme, on le devient » ?",
    "indice": "Elle fut une philosophe et écrivaine existentialiste française emblématique du XXe siècle.",
    "choix": [
     {
      "t": "Simone de Beauvoir",
      "ok": true,
      "pourquoi": "Simone de Beauvoir est une figure majeure du féminisme dont les écrits ont marqué la défense de l'égalité et des droits des femmes."
     },
     {
      "t": "George Sand",
      "ok": false,
      "pourquoi": "George Sand est une romancière romantique du XIXe siècle, auteur notamment de *La Mare au Diable*."
     },
     {
      "t": "Marguerite Yourcenar",
      "ok": false,
      "pourquoi": "Marguerite Yourcenar est célèbre pour ses romans historiques comme *Mémoires d'Hadrien* et pour son élection à l'Académie française en 1980."
     },
     {
      "t": "Annie Ernaux",
      "ok": false,
      "pourquoi": "Annie Ernaux est une auteure française contemporaine récompensée par le prix Nobel de littérature."
     }
    ]
   },
   {
    "q": "Depuis la promulgation de quelle loi majeure de 1795 soutenue par la ministre de la Santé de l'époque, l'Interruption Volontaire de Grossesse (IVG) est-elle dépénalisée en France ?",
    "indice": "Ce texte porte le nom de la ministre de la Santé qui a défendu cette avancée majeure devant l'Assemblée nationale.",
    "choix": [
     {
      "t": "La loi Veil du 17 janvier 1975",
      "ok": true,
      "pourquoi": "Présentée par Simone Veil sous la présidence de Valéry Giscard d'Estaing, la loi du 17 janvier 1975 garantit le droit d'avorter dans des conditions médicalisées."
     },
     {
      "t": "La loi Taubira du 17 mai 2013",
      "ok": false,
      "pourquoi": "La loi Taubira a ouvert le mariage et l'adoption aux couples de même sexe."
     },
     {
      "t": "La loi Ferry du 28 mars 1882",
      "ok": false,
      "pourquoi": "Les lois Jules Ferry définissent le cadre de l'école primaire gratuite, laïque et obligatoire."
     },
     {
      "t": "La loi Badinter du 9 octobre 1981",
      "ok": false,
      "pourquoi": "La loi Badinter concerne la suppression de la peine de mort."
     }
    ]
   },
   {
    "q": "Quelle métropole détient le statut de préfecture et chef-lieu de la région Auvergne-Rhône-Alpes ?",
    "indice": "Cette grande ville traversée par le Rhône et la Saône est célèbre pour sa colline de Fourvière.",
    "choix": [
     {
      "t": "Lyon",
      "ok": true,
      "pourquoi": "Lyon est le chef-lieu administratif de la région Auvergne-Rhône-Alpes et la troisième commune de France."
     },
     {
      "t": "Grenoble",
      "ok": false,
      "pourquoi": "Grenoble est la préfecture du département de l'Isère, mais pas le chef-lieu régional."
     },
     {
      "t": "Clermont-Ferrand",
      "ok": false,
      "pourquoi": "Clermont-Ferrand est la préfecture du Puy-de-Dôme et l'ancienne capitale de l'Auvergne."
     },
     {
      "t": "Saint-Étienne",
      "ok": false,
      "pourquoi": "Saint-Étienne est la préfecture du département de la Loire."
     }
    ]
   },
   {
    "q": "Quel recueil fondamental promulgué par Napoléon Bonaparte en 1804 sous le 1er Empire garantit l'égalité devant la loi et régit la propriété, les contrats et la vie familiale ?",
    "indice": "Ce texte juridique unifié est souvent appelé le « Code Napoléon ».",
    "choix": [
     {
      "t": "Le Code civil",
      "ok": true,
      "pourquoi": "Le Code civil de 1804 unifie le droit français en fixant des règles communes applicables à tous les citoyens sur l'ensemble du territoire."
     },
     {
      "t": "La Déclaration des droits de l'homme et du citoyen",
      "ok": false,
      "pourquoi": "La Déclaration des droits de l'homme et du citoyen a été rédigée au début de la Révolution française en 1789."
     },
     {
      "t": "La Charte constitutionnelle",
      "ok": false,
      "pourquoi": "La Charte constitutionnelle a été promulguée par Louis XVIII en 1814 lors de la Restauration."
     },
     {
      "t": "Le Code du travail",
      "ok": false,
      "pourquoi": "Le Code du travail est un ensemble législatif régissant les relations professionnelles élaboré progressivement ultérieurement."
     }
    ]
   },
   {
    "q": "Sous la IIIème République, quelle transformation essentielle du système éducatif a été instaurée par les lois portées par Jules Ferry en 1881 et 1882 ?",
    "indice": "Ces réformes visaient à soustraire l'enseignement primaire à l'influence religieuse et à le rendre accessible à tous les enfants.",
    "choix": [
     {
      "t": "L'instauration de l'école publique gratuite, laïque et obligatoire",
      "ok": true,
      "pourquoi": "Les lois Jules Ferry de 1881 (gratuité) et 1882 (laïcité et obligation d'instruction) établissent les fondements de l'école républicaine."
     },
     {
      "t": "La création du baccalauréat et la fondation des premiers lycées",
      "ok": false,
      "pourquoi": "Le baccalauréat et les lycées ont été créés au début du XIXe siècle sous le Consulat et le 1er Empire."
     },
     {
      "t": "L'obligation du port de l'uniforme dans tous les établissements secondaires",
      "ok": false,
      "pourquoi": "Les lois Jules Ferry ne portaient pas sur le port de l'uniforme mais sur l'accès et les principes de l'enseignement."
     },
     {
      "t": "Le paiement d'un impôt spécifique par les parents pour financer l'instruction",
      "ok": false,
      "pourquoi": "La réforme institue au contraire la gratuité totale de l'école primaire publique."
     }
    ]
   },
   {
    "q": "Des vacanciers se rendent en Normandie pour visiter une île rocheuse emblématique coiffée d'une abbaye gothique, célèbre pour le spectacle de ses fortes marées. Quel est ce site classé par l'UNESCO ?",
    "indice": "Ce monument historique se trouve à la frontière côtière entre la Normandie et la Bretagne.",
    "choix": [
     {
      "t": "Le Mont Saint-Michel",
      "ok": true,
      "pourquoi": "Le Mont Saint-Michel et sa baie constituent un site naturel et historique majeur situé sur le littoral normand."
     },
     {
      "t": "Le Fort Boyard",
      "ok": false,
      "pourquoi": "Le Fort Boyard est un ouvrage militaire maritime situé sur la côte atlantique en Charente-Maritime."
     },
     {
      "t": "La Citadelle de Bonifacio",
      "ok": false,
      "pourquoi": "La citadelle de Bonifacio se trouve au sud de la Corse, au sommet de falaises surplombant la Méditerranée."
     },
     {
      "t": "La Dune du Pilat",
      "ok": false,
      "pourquoi": "La Dune du Pilat est une formation sableuse naturelle située dans le Sud-Ouest, en Gironde."
     }
    ]
   },
   {
    "q": "Selon les données officielles du bilan démographique au 1er janvier 2025, quelle est la population totale estimée de la France (métropole et DROM inclus) ?",
    "indice": "La France se classe ainsi au deuxième rang des pays les plus peuplés de l'Union européenne.",
    "choix": [
     {
      "t": "68,6 millions d'habitants",
      "ok": true,
      "pourquoi": "La France compte environ 68,6 millions d'habitants au 1er janvier 2025 (dont 66,4 millions en métropole et 2,3 millions dans les DROM)."
     },
     {
      "t": "55,2 millions d'habitants",
      "ok": false,
      "pourquoi": "Ce nombre est nettement inférieur au bilan démographique actuel de la population française."
     },
     {
      "t": "83,6 millions d'habitants",
      "ok": false,
      "pourquoi": "Ce chiffre correspond à la population estimée de l'Allemagne, pays le plus peuplé de l'Union européenne."
     },
     {
      "t": "78,1 millions d'habitants",
      "ok": false,
      "pourquoi": "Ce montant surestime la population française recensée."
     }
    ]
   }
  ],
  "fiches": [
   {
    "recto": "Quel texte fondamental garantissant les règles de droit civil a été promulgué sous Napoléon Ier en 1804 ?",
    "verso": "Le Code civil"
   },
   {
    "recto": "Quel est l'objectif des lois scolaires adoptées sous la IIIe République par Jules Ferry ?",
    "verso": "Rendre l'école publique gratuite (1881), laïque et obligatoire (1882)."
   },
   {
    "recto": "Dans quelle ville les rois de France étaient-ils traditionnellement sacrés et couronnés ?",
    "verso": "À Reims"
   },
   {
    "recto": "Quel roi de France a été exécuté par guillotine en 1793 durant la Révolution française ?",
    "verso": "Louis XVI"
   },
   {
    "recto": "En quelle année a débuté la Révolution française ?",
    "verso": "En 1789"
   },
   {
    "recto": "En quelle année Napoléon Bonaparte est-il proclamé empereur sous le nom de Napoléon Ier ?",
    "verso": "En 1804"
   },
   {
    "recto": "Citez une figure historique ayant joué un rôle central dans la fondation de la République française.",
    "verso": "Maximilien Robespierre (ou le marquis de La Fayette, Léon Gambetta, Charles de Gaulle)"
   },
   {
    "recto": "Citez un pays d'Afrique du Nord qui a été une colonie ou un territoire sous souveraineté française.",
    "verso": "L'Algérie"
   },
   {
    "recto": "Qui est l'homme politique à l'origine des lois rendant l'école publique gratuite, laïque et obligatoire ?",
    "verso": "Jules Ferry"
   },
   {
    "recto": "En quelle année l'esclavage a-t-il été définitivement aboli dans les colonies françaises ?",
    "verso": "En 1848"
   },
   {
    "recto": "Qui a rédigé le décret du 27 avril 1848 abolissant définitivement l'esclavage en France ?",
    "verso": "Victor Schœlcher"
   },
   {
    "recto": "Depuis quelle année l'école publique primaire est-elle gratuite en France ?",
    "verso": "Depuis 1881"
   },
   {
    "recto": "Quel droit fondamental a été accordé aux femmes en France le 21 avril 1944 ?",
    "verso": "Le droit de vote"
   },
   {
    "recto": "Quel port français était le principal centre de la traite négrière au XVIIIe siècle ?",
    "verso": "Nantes"
   },
   {
    "recto": "Quel mouvement intellectuel du XVIIIe siècle a dénoncé l'esclavage et défendu l'égalité des êtres humains ?",
    "verso": "Les philosophes des Lumières"
   },
   {
    "recto": "Citez deux présidents de la Ve République française.",
    "verso": "Charles de Gaulle et François Mitterrand (ou Georges Pompidou, Valéry Giscard d'Estaing, Jacques Chirac, Nicolas Sarkozy, François Hollande, Emmanuel Macron)"
   },
   {
    "recto": "Pourquoi l'année 1958 est-elle une date clé de l'histoire politique française ?",
    "verso": "Elle marque l'instauration de la Ve République et l'adoption de sa Constitution."
   },
   {
    "recto": "Pour quelle avancée majeure de la société française Simone Veil est-elle particulièrement connue ?",
    "verso": "La dépénalisation / légalisation de l'interruption volontaire de grossesse (IVG) en 1975."
   },
   {
    "recto": "Depuis quelle réforme constitutionnelle le président de la République est-il élu au suffrage universel direct ?",
    "verso": "Depuis la réforme de 1962, sous le mandat de Charles de Gaulle."
   },
   {
    "recto": "Sous quel président de la République la peine de mort a-t-elle été abolie en France en 1981 ?",
    "verso": "François Mitterrand (loi défendue par le ministre de la Justice Robert Badinter)"
   },
   {
    "recto": "Que célèbre la fête nationale du 14 juillet en France ?",
    "verso": "Elle célèbre la République française et la prise de la Bastille de 1789."
   },
   {
    "recto": "Dans quelle région métropolitaine se situent les plages du Débarquement du 6 juin 1944 ?",
    "verso": "En Normandie"
   },
   {
    "recto": "À quelle date exacte le général de Gaulle a-t-il lancé depuis Londres son appel à la résistance ?",
    "verso": "Le 18 juin 1940"
   },
   {
    "recto": "Qu'est-ce que la Shoah ?",
    "verso": "Le génocide de près de 6 millions de Juifs d'Europe perpétré par le régime nazi pendant la Seconde Guerre mondiale."
   },
   {
    "recto": "Quelles sont les dates de début et de fin de la Seconde Guerre mondiale ?",
    "verso": "1939 - 1945"
   },
   {
    "recto": "Quelles sont les dates de début et de fin de la Première Guerre mondiale ?",
    "verso": "1914 - 1918"
   },
   {
    "recto": "Que célèbre-t-on le jour férié du 8 mai en France ?",
    "verso": "La victoire des Alliés et la capitulation de l'Allemagne nazie en 1945."
   },
   {
    "recto": "Citez une personnalité emblématique de la Résistance française lors de la Seconde Guerre mondiale.",
    "verso": "Jean Moulin (fondateur du Conseil national de la Résistance) ou le général Charles de Gaulle."
   },
   {
    "recto": "Que commémore le jour férié du 11 novembre en France ?",
    "verso": "L'armistice de 1918 qui a mis fin aux combats de la Première Guerre mondiale."
   },
   {
    "recto": "Quelle organisation internationale de maintien de la paix a été fondée en 1945 à la fin de la Seconde Guerre mondiale ?",
    "verso": "L'Organisation des Nations Unies (ONU)"
   },
   {
    "recto": "À quel mois de l'année 1944 la ville de Paris a-t-elle été libérée de l'occupation nazie ?",
    "verso": "En août 1944"
   },
   {
    "recto": "Que symbolise le jour férié du 1er mai en France ?",
    "verso": "La Fête du travail (fête des travailleurs)"
   },
   {
    "recto": "Citez un des six pays fondateurs de la construction européenne.",
    "verso": "La France (ou l'Allemagne, l'Italie, la Belgique, les Pays-Bas, le Luxembourg)."
   },
   {
    "recto": "En quelle année l'Union européenne a-t-elle été officiellement instituée par le traité de Maastricht ?",
    "verso": "En 1992"
   },
   {
    "recto": "Quelle organisation européenne créée en 1951 constitue la toute première étape de la construction européenne ?",
    "verso": "La CECA (Communauté Européenne du Charbon et de l'Acier)"
   },
   {
    "recto": "En quelle année l'euro est-il devenu la monnaie fiduciaire officielle de la France ?",
    "verso": "En 2002"
   },
   {
    "recto": "Quelle chaîne de montagnes sert de frontière naturelle entre la France et l'Espagne ?",
    "verso": "Les Pyrénées"
   },
   {
    "recto": "Quelle chaîne de montagnes sépare la France et l'Italie ?",
    "verso": "Les Alpes"
   },
   {
    "recto": "Quel célèbre monument historique s'élève sur un îlot rocheux en Normandie ?",
    "verso": "L'abbaye du Mont-Saint-Michel"
   },
   {
    "recto": "Citez une métropole française figurant parmi les 10 plus grandes du pays.",
    "verso": "La Métropole du Grand Paris (ou Aix-Marseille-Provence, Lyon, Lille, Bordeaux, Toulouse, Nantes, Nice, Montpellier, Strasbourg)."
   },
   {
    "recto": "Citez une île formant un Département et Région d'Outre-Mer (DROM) dans la mer des Caraïbes.",
    "verso": "La Guadeloupe (ou la Martinique)"
   },
   {
    "recto": "Citez une île métropolitaine située dans la mer Méditerranée faisant partie du territoire français.",
    "verso": "La Corse"
   },
   {
    "recto": "Quel est le sommet le plus élevé de France et d'Europe occidentale ?",
    "verso": "Le Mont-Blanc (4 808 mètres)"
   },
   {
    "recto": "Citez une île française située dans l'océan Indien.",
    "verso": "La Réunion (ou Mayotte)"
   },
   {
    "recto": "Quel département français d'outre-mer situé en Amérique du Sud possède une frontière terrestre avec le Brésil ?",
    "verso": "La Guyane"
   },
   {
    "recto": "Depuis quelle ville de Guyane décolle la fusée européenne Ariane ?",
    "verso": "Kourou"
   },
   {
    "recto": "Citez deux façades maritimes qui bordent la France métropolitaine.",
    "verso": "L'océan Atlantique et la mer Méditerranée (ou la Manche, la mer du Nord)."
   },
   {
    "recto": "Quelle mer borde au nord le littoral français et le sépare du Royaume-Uni ?",
    "verso": "La Manche"
   },
   {
    "recto": "Qu'est-ce que la France d'outre-mer ?",
    "verso": "L'ensemble des territoires sous souveraineté française situés en dehors du continent européen."
   },
   {
    "recto": "Quelle est la population totale de la France au 1er janvier 2025 ?",
    "verso": "Environ 68,6 millions d'habitants"
   },
   {
    "recto": "Quel est le premier grand port maritime français sur la mer Méditerranée ?",
    "verso": "Marseille"
   },
   {
    "recto": "Combien de régions administratives compte la France métropolitaine ?",
    "verso": "13 régions métropolitaines (18 au total avec l'outre-mer)."
   },
   {
    "recto": "Quel est le chef-lieu (préfecture) de la région Auvergne-Rhône-Alpes ?",
    "verso": "Lyon"
   },
   {
    "recto": "Quel est le chef-lieu (préfecture) de la région Bretagne ?",
    "verso": "Rennes"
   },
   {
    "recto": "Quel est le chef-lieu (préfecture) de la région Provence-Alpes-Côte d'Azur ?",
    "verso": "Marseille"
   },
   {
    "recto": "Quelle île de l'océan Indien est devenue le 101ème département français en 2011 ?",
    "verso": "Mayotte"
   },
   {
    "recto": "Quelle région française réunit les massifs des Alpes et du Massif central ?",
    "verso": "Auvergne-Rhône-Alpes"
   },
   {
    "recto": "Quel fleuve prend sa source en Bourgogne et traverse Paris ?",
    "verso": "La Seine"
   },
   {
    "recto": "Citez un roman célèbre écrit par Victor Hugo.",
    "verso": "Les Misérables (ou Notre-Dame de Paris, Le Dernier Jour d'un condamné)"
   },
   {
    "recto": "Citez un grand peintre romantique ou impressionniste français.",
    "verso": "Eugène Delacroix (ou Claude Monet, Paul Cézanne, Auguste Renoir)"
   },
   {
    "recto": "Citez un plat traditionnel inscrit au patrimoine gastronomique de la France.",
    "verso": "Le bœuf bourguignon (ou le cassoulet, la choucroute alsacienne, la bouillabaisse, la fondue savoyarde)"
   },
   {
    "recto": "Qui a peint le célèbre tableau 'La Liberté guidant le peuple' ?",
    "verso": "Eugène Delacroix"
   },
   {
    "recto": "Dans quel musée national parisien est exposée 'La Joconde' de Léonard de Vinci ?",
    "verso": "Le musée du Louvre"
   },
   {
    "recto": "Quel château royal bâti près de Paris incarne la monarchie absolue de Louis XIV ?",
    "verso": "Le château de Versailles"
   },
   {
    "recto": "Quel peintre impressionniste est le célèbre auteur de la série des 'Nymphéas' ?",
    "verso": "Claude Monet"
   },
   {
    "recto": "Pendant quel événement annuel peut-on visiter gratuitement des monuments et lieux culturels habituellement fermés ?",
    "verso": "Les Journées européennes du patrimoine"
   },
   {
    "recto": "Qui est l'auteur des paroles et de la musique de 'La Marseillaise' ?",
    "verso": "Claude Joseph Rouget de Lisle"
   },
   {
    "recto": "À quelle occasion la Tour Eiffel a-t-elle été construite à Paris ?",
    "verso": "Pour l'Exposition universelle de 1889 célébrant le centenaire de la Révolution française."
   },
   {
    "recto": "Qui était Molière au XVIIe siècle ?",
    "verso": "Un dramaturge, comédien et metteur en scène majeur du théâtre classique français."
   },
   {
    "recto": "Qui était Charles Baudelaire ?",
    "verso": "Un poète français du XIXe siècle, auteur du célèbre recueil 'Les Fleurs du Mal'."
   },
   {
    "recto": "Qui était George Sand ?",
    "verso": "Une écrivaine engagée du XIXe siècle, première femme à rivaliser avec les auteurs masculins de son époque."
   },
   {
    "recto": "Qui était Simone de Beauvoir ?",
    "verso": "Une écrivaine, philosophe et figure majeure du féminisme du XXe siècle, auteure du 'Deuxième Sexe'."
   },
   {
    "recto": "Qui était Albert Camus ?",
    "verso": "Un écrivain et philosophe français du XXe siècle, auteur de 'L'Étranger' et prix Nobel de littérature."
   },
   {
    "recto": "Quelle écrivaine est devenue en 1980 la première femme élue à l'Académie française ?",
    "verso": "Marguerite Yourcenar"
   },
   {
    "recto": "Qui était Auguste Rodin ?",
    "verso": "Un célèbre sculptrice et sculpteur français, auteur de sculptures majeures comme 'Le Penseur'."
   },
   {
    "recto": "Citez un célèbre compositeur français de musique moderne.",
    "verso": "Claude Debussy (auteur de 'Clair de Lune')"
   }
  ]
 },
 {
  "slug": "societe",
  "titre": "Vivre dans la société française",
  "description": "Démarches, urgences, santé, travail, école et vie de famille au quotidien.",
  "date": "2026-12-08",
  "ordre": 14,
  "partie": "societe",
  "audio_plan": 3,
  "elements": {
   "demarches": {
    "audio": "resumes/societe/demarches/audio.m4a",
    "duree": 112
   },
   "emploi": {
    "audio": "resumes/societe/emploi/audio.m4a",
    "duree": 102
   },
   "parentalite": {
    "audio": "resumes/societe/parentalite/audio.m4a",
    "duree": 101
   },
   "sante": {
    "audio": "resumes/societe/sante/audio.m4a",
    "duree": 109
   }
  },
  "audio": "resumes/societe/audio.m4a",
  "duree": 98,
  "quiz": [
   {
    "q": "Un locataire résidant dans un logement non meublé (hors zone tendue) souhaite donner son congé à son propriétaire. Quel est le délai de préavis légal standard qu'il doit respecter ?",
    "indice": "Considérez la durée de droit commun prévue pour un logement vide avant la fin effective du contrat de location.",
    "choix": [
     {
      "t": "3 mois",
      "ok": true,
      "pourquoi": "Le contrat de location d'un logement vide impose un préavis standard de 3 mois au locataire pour notifier son départ, sauf dans des situations particulières."
     },
     {
      "t": "1 mois",
      "ok": false,
      "pourquoi": "Ce délai plus court s'applique uniquement sous certaines conditions spécifiques, comme pour les logements meublés ou situés en zone tendue."
     },
     {
      "t": "6 mois",
      "ok": false,
      "pourquoi": "Cette durée dépasse le délai légal imposé aux locataires, qui est fixé au maximum à trois mois en règle générale."
     },
     {
      "t": "15 jours",
      "ok": false,
      "pourquoi": "Cette période est trop brève et ne correspond pas au préavis de droit commun prévu par le Code du logement."
     }
    ]
   },
   {
    "q": "Quelle est la durée légale du travail prise comme référence hebdomadaire pour un salarié travaillant à temps complet en France ?",
    "indice": "Réfléchissez au seuil horaire à partir duquel les heures effectuées sont comptabilisées comme des heures supplémentaires.",
    "choix": [
     {
      "t": "35 heures par semaine",
      "ok": true,
      "pourquoi": "Le droit du travail établit la durée légale de référence à 35 heures hebdomadaires pour l'ensemble des entreprises."
     },
     {
      "t": "39 heures par semaine",
      "ok": false,
      "pourquoi": "Ce chiffre correspond à une ancienne durée légale ou implique l'accomplissement d'heures supplémentaires."
     },
     {
      "t": "40 heures par semaine",
      "ok": false,
      "pourquoi": "Ce volume horaire est supérieur à la durée légale hebdomadaire de référence fixée par la réglementation."
     },
     {
      "t": "48 heures par semaine",
      "ok": false,
      "pourquoi": "Cette valeur correspond au plafond maximal absolu autorisé sur une semaine donnée, et non à la durée légale de référence."
     }
    ]
   },
   {
    "q": "Auprès de quel organisme une personne doit-elle adresser ses démarches pour obtenir le remboursement de ses frais de santé de base ?",
    "indice": "Pensez à l'organisme local responsable du traitement de vos feuilles de soins et du lien avec l'Assurance maladie.",
    "choix": [
     {
      "t": "La Caisse primaire d'Assurance maladie (CPAM)",
      "ok": true,
      "pourquoi": "La CPAM fait le lien entre les usagers et l'Assurance maladie pour enregistrer les droits et verser les remboursements des soins."
     },
     {
      "t": "La Banque de France",
      "ok": false,
      "pourquoi": "Cette institution s'occupe de la stabilité des prix et de l'accompagnement des personnes en surendettement."
     },
     {
      "t": "La préfecture du département",
      "ok": false,
      "pourquoi": "La préfecture traite des titres de séjour et des démarches administratives d'état ou de citoyenneté, non de la santé."
     },
     {
      "t": "La Caisse d'allocations familiales (CAF)",
      "ok": false,
      "pourquoi": "Cet organisme gère les prestations sociales et familiales, mais pas la prise en charge médicale directe des actes de santé."
     }
    ]
   },
   {
    "q": "À partir de quel âge et jusqu'à quel âge l'instruction est-elle obligatoire en France pour tous les enfants ?",
    "indice": "L'instruction obligatoire débute dès l'entrée en maternelle et s'étend jusqu'à la fin de l'âge du collège.",
    "choix": [
     {
      "t": "De 3 ans à 16 ans",
      "ok": true,
      "pourquoi": "L'instruction est obligatoire pour tout enfant résidant en France dès l'âge de 3 ans et jusqu'à ses 16 ans."
     },
     {
      "t": "De 6 ans à 18 ans",
      "ok": false,
      "pourquoi": "L'obligation d'instruction commence dès l'école maternelle (3 ans) et non au cours élémentaire."
     },
     {
      "t": "De 3 ans à 18 ans",
      "ok": false,
      "pourquoi": "L'instruction obligatoire prend fin à 16 ans, bien que la poursuite d'études ou de formations reste possible jusqu'à la majorité."
     },
     {
      "t": "De 5 ans à 15 ans",
      "ok": false,
      "pourquoi": "Ces tranches d'âge ne correspondent pas aux bornes fixées par le système éducatif français."
     }
    ]
   },
   {
    "q": "En France, quelle union est la seule officiellement et légalement reconnue par l'État ?",
    "indice": "Identifiez la cérémonie officielle républicaine célébrée par un officier d'état civil.",
    "choix": [
     {
      "t": "Le mariage civil célébré à la mairie",
      "ok": true,
      "pourquoi": "Seul le mariage civil célébré par un officier d'état civil à la mairie produit des effets juridiques valables en France."
     },
     {
      "t": "Le mariage uniquement religieux",
      "ok": false,
      "pourquoi": "Une cérémonie religieuse n'a pas de valeur légale au regard du droit civil français sans mariage à la mairie."
     },
     {
      "t": "Le mariage coutumier non enregistré",
      "ok": false,
      "pourquoi": "Les unions coutumières non enregistrées auprès de l'état civil ne sont pas reconnues légalement par la République."
     },
     {
      "t": "Le contrat privé sous seing privé",
      "ok": false,
      "pourquoi": "Un acte privé rédigé entre personnes ne constitue pas une célébration officielle du mariage au sens de la loi."
     }
    ]
   },
   {
    "q": "Quelles sanctions pénales maximales encourt un employeur qui emploie un salarié sans le déclarer (travail dissimulé) ?",
    "indice": "Considérez la sévérité des pénalités prévues pour lutter contre le travail dissimulé.",
    "choix": [
     {
      "t": "Jusqu'à 3 ans de prison et 45 000 € d'amende",
      "ok": true,
      "pourquoi": "Le travail non déclaré est interdit par la loi et expose l'employeur à des peines allant jusqu'à 3 ans de prison et 45 000 € d'amende."
     },
     {
      "t": "Un simple avertissement écrit sans amende",
      "ok": false,
      "pourquoi": "Le travail dissimulé constitue une infraction pénalement sanctionnée et non une simple négligence administrative sans suite."
     },
     {
      "t": "Une amende forfaitaire de 150 €",
      "ok": false,
      "pourquoi": "Les pénalités financières prévues par le Code du travail en cas d'emploi non déclaré sont très largement supérieures."
     },
     {
      "t": "La saisie immédiate de tous ses biens personnels",
      "ok": false,
      "pourquoi": "La loi prévoit des sanctions d'emprisonnement et d'amendes, mais pas la saisie automatique immédiate de l'ensemble du patrimoine."
     }
    ]
   },
   {
    "q": "Dans le cadre du parcours de soins coordonnés, quel est le rôle principal du médecin traitant ?",
    "indice": "Pensez au praticien généraliste choisi pour coordonner l'ensemble de votre dossier médical.",
    "choix": [
     {
      "t": "Assurer le suivi médical régulier et orienter le patient vers des spécialistes",
      "ok": true,
      "pourquoi": "Le médecin traitant centralise les informations de santé, suit le patient et l'oriente au besoin vers d'autres professionnels de santé."
     },
     {
      "t": "Fixer directement le montant des cotisations sociales du patient",
      "ok": false,
      "pourquoi": "La fixation des prélèvements et des cotisations dépend de l'État et des caisses de Sécurité sociale, pas des médecins."
     },
     {
      "t": "Remplacer l'Assurance maladie pour rembourser les consultations",
      "ok": false,
      "pourquoi": "Le médecin délivre des soins et des ordonnances, tandis que la caisse d'Assurance maladie s'occupe des remboursements."
     },
     {
      "t": "Délivrer les autorisations de travail et titres de séjour",
      "ok": false,
      "pourquoi": "Ces démarches administratives relèvent des compétences des services de la préfecture et non de la médecine de ville."
     }
    ]
   },
   {
    "q": "Quel dispositif est mis en place dans les établissements scolaires pour accompagner les élèves arrivants qui ne maîtrisent pas la langue française ?",
    "indice": "Ce dispositif linguistique est directement implanté à l'école pour les enfants nouvellement arrivés en France.",
    "choix": [
     {
      "t": "Les Unités Pédagogiques pour Élèves étrangers Allophones Arrivants (UPE2A)",
      "ok": true,
      "pourquoi": "L'UPE2A propose des cours de français adaptés pour permettre aux élèves allophones de s'intégrer au cursus scolaire."
     },
     {
      "t": "Le dispositif OEPRE",
      "ok": false,
      "pourquoi": "Le dispositif OEPRE s'adresse aux parents d'élèves étrangers pour les former au français et au fonctionnement de l'école."
     },
     {
      "t": "Le Contrat d'Engagement Jeune (CEJ)",
      "ok": false,
      "pourquoi": "Le CEJ est un parcours d'accompagnement vers l'emploi géré par la Mission Locale ou France Travail pour les jeunes adultes."
     },
     {
      "t": "Le permis à 1 € par jour",
      "ok": false,
      "pourquoi": "Ce dispositif sert au financement de la formation à la conduite automobile pour les 15-25 ans."
     }
    ]
   },
   {
    "q": "Combien de temps au minimum avant la fin de validité de son titre de séjour faut-il déposer sa demande de renouvellement ?",
    "indice": "Anticipez le délai nécessaire à la préfecture pour traiter le dossier de renouvellement.",
    "choix": [
     {
      "t": "Au moins 3 mois avant l'expiration",
      "ok": true,
      "pourquoi": "La demande de renouvellement du titre de séjour doit être effectuée au moins 3 mois avant la date de fin de validité."
     },
     {
      "t": "15 jours avant l'expiration",
      "ok": false,
      "pourquoi": "Ce délai est insuffisant pour permettre à la préfecture d'instruire la demande avant la fin de validité du titre."
     },
     {
      "t": "6 mois après l'expiration",
      "ok": false,
      "pourquoi": "Introduire une demande après l'expiration expose l'usager à des pénalités ou à la perte de ses droits de séjour."
     },
     {
      "t": "Le jour exact du déménagement",
      "ok": false,
      "pourquoi": "Le renouvellement d'un titre de séjour suit un calendrier lié à la date d'expiration du document, et non à un déménagement."
     }
    ]
   },
   {
    "q": "En France, que désigne le terme « SMIC » dans le domaine de l'emploi ?",
    "indice": "Il s'agit du seuil de rémunération obligatoire en dessous duquel aucun employeur ne peut rémunérer un salarié.",
    "choix": [
     {
      "t": "Le salaire horaire minimum en dessous duquel un salarié ne peut pas être payé",
      "ok": true,
      "pourquoi": "Le Salaire Minimum Interprofessionnel de Croissance représente le montant plancher légal de la rémunération d'un travailleur."
     },
     {
      "t": "Le montant maximal des cotisations sociales prélevées sur le salaire",
      "ok": false,
      "pourquoi": "Le SMIC désigne un niveau minimal de rémunération garanti au salarié et non un plafond de cotisations."
     },
     {
      "t": "Une aide financière accordée aux entreprises créatrices d'emploi",
      "ok": false,
      "pourquoi": "Le SMIC est le salaire minimum garanti par la loi, pas un dispositif de subvention publique pour les entreprises."
     },
     {
      "t": "Le montant fixe des indemnités de licenciement",
      "ok": false,
      "pourquoi": "Les indemnités de rupture de contrat dépendent de l'ancienneté et du contrat de travail, distinctes du SMIC."
     }
    ]
   },
   {
    "q": "Quel numéro d'urgence joignable 24h/24 et 7j/7 faut-il composer par téléphone en cas de besoin médical urgent (SAMU) ?",
    "indice": "Ce numéro d'urgence à deux chiffres permet d'obtenir directement une régulation médicale d'urgence.",
    "choix": [
     {
      "t": "Le 15",
      "ok": true,
      "pourquoi": "Le 15 est le numéro d'urgence dédié au SAMU pour la prise en charge des détresses médicales."
     },
     {
      "t": "Le 17",
      "ok": false,
      "pourquoi": "Le 17 est réservé aux urgences de police secours pour signaler des infractions ou des agressions."
     },
     {
      "t": "Le 18",
      "ok": false,
      "pourquoi": "Le 18 est le numéro d'urgence des sapeurs-pompiers en cas d'incendie ou d'accident."
     },
     {
      "t": "Le 115",
      "ok": false,
      "pourquoi": "Le 115 concerne l'assistance sociale pour la prise en charge des personnes sans domicile fixe."
     }
    ]
   },
   {
    "q": "Où et dans quel délai doit être faite la déclaration de naissance obligatoire d'un enfant ?",
    "indice": "Cherchez l'administration communale de proximité et la période très courte (moins d'une semaine) prescrite par la loi.",
    "choix": [
     {
      "t": "À la mairie du lieu de naissance dans les 5 jours qui suivent la naissance",
      "ok": true,
      "pourquoi": "La déclaration de naissance doit obligatoirement être réalisée dans les 5 jours suivant l'accouchement auprès de la mairie compétente."
     },
     {
      "t": "À la préfecture dans les 30 jours suivant la naissance",
      "ok": false,
      "pourquoi": "La déclaration d'état civil d'une naissance relève des services municipaux et doit se faire sous 5 jours."
     },
     {
      "t": "Au centre de Sécurité sociale dans les 3 mois",
      "ok": false,
      "pourquoi": "L'Assurance maladie intervient dans un second temps pour le rattachement, après l'acte de naissance délivré en mairie."
     },
     {
      "t": "Au tribunal de grande instance avant le premier anniversaire",
      "ok": false,
      "pourquoi": "La mairie établit directement l'acte de naissance dès les premiers jours, sans passer par une instance judiciaire."
     }
    ]
   },
   {
    "q": "Comment s'exerce l'autorité parentale sur un enfant mineur en cas de séparation ou de divorce des parents ?",
    "indice": "Rappelez-vous le principe d'égalité des droits et devoirs maintenus pour les deux parents quelle que soit leur situation conjugale.",
    "choix": [
     {
      "t": "Les deux parents continuent d'exercer ensemble l'autorité parentale",
      "ok": true,
      "pourquoi": "La séparation des parents n'a pas d'effet sur l'autorité parentale, qui demeure exercée conjointement par le père et la mère."
     },
     {
      "t": "L'autorité parentale est attribuée uniquement au parent chez qui l'enfant habite",
      "ok": false,
      "pourquoi": "Le lieu de résidence principale de l'enfant ne retire pas l'exercice des droits et devoirs parentaux à l'autre parent."
     },
     {
      "t": "L'autorité parentale est automatiquement retirée et confiée à l'État",
      "ok": false,
      "pourquoi": "Le retrait de l'autorité parentale est une mesure d'exception prononcée par un tribunal en cas de mise en danger ou désintérêt grave."
     },
     {
      "t": "Seul le parent disposant des revenus les plus élevés exerce l'autorité parentale",
      "ok": false,
      "pourquoi": "Les droits parentaux sont égaux et indépendants du niveau de revenus ou de la situation financière des parents."
     }
    ]
   },
   {
    "q": "Une personne étrangère en situation régulière résidant en France a-t-elle la possibilité de créer une entreprise ?",
    "indice": "L'entrepreneuriat est accessible à tous sous réserve de disposer d'un titre de séjour régulier et d'effectuer les démarches requises.",
    "choix": [
     {
      "t": "Oui, toute personne étrangère en situation régulière peut créer une entreprise en France",
      "ok": true,
      "pourquoi": "La création d'entreprise est ouverte aux personnes étrangères sous réserve du respect des démarches d'immatriculation et de légalité."
     },
     {
      "t": "Non, la création d'entreprise est réservée aux seuls citoyens français",
      "ok": false,
      "pourquoi": "La nationalité française n'est pas une condition requise pour fonder ou reprendre une activité économique en France."
     },
     {
      "t": "Oui, mais uniquement si elle s'associe à parts égales avec un fonctionnaire",
      "ok": false,
      "pourquoi": "Aucun partenariat avec un agent public n'est imposé pour établir une société privée."
     },
     {
      "t": "Non, sauf si elle justifie de l'obtention d'un diplôme universitaire français",
      "ok": false,
      "pourquoi": "Aucun diplôme n'est exigé pour créer une entreprise, à l'exception de certaines professions réglementées."
     }
    ]
   },
   {
    "q": "En quoi consiste la formation proposée dans le cadre du dispositif OEPRE (« Ouvrir l'École aux Parents pour la Réussite des Enfants ») ?",
    "indice": "Ce programme s'adresse aux parents d'élèves étrangers pour favoriser la réussite éducative de leurs enfants.",
    "choix": [
     {
      "t": "Des ateliers gratuits pour les parents étrangers afin d'apprendre le français et comprendre l'école",
      "ok": true,
      "pourquoi": "OEPRE permet aux parents d'élèves étrangers de travailler la langue française, les valeurs républicaines et l'organisation scolaire."
     },
     {
      "t": "Un cours de soutien financier direct pour payer les fournitures scolaires",
      "ok": false,
      "pourquoi": "OEPRE est un programme éducatif et d'intégration citoyenne, et non un dispositif de versement d'aides financières."
     },
     {
      "t": "Un service de garderie d'enfants fonctionnant pendant les vacances d'été",
      "ok": false,
      "pourquoi": "Les ateliers OEPRE sont destinés à la formation des parents pendant l'année scolaire et non à la garde d'enfants."
     },
     {
      "t": "Une évaluation du niveau académique des professeurs de l'enseignement public",
      "ok": false,
      "pourquoi": "Le dispositif vise l'accompagnement des familles étrangères et ne concerne pas le contrôle du corps enseignant."
     }
    ]
   }
  ],
  "fiches": [
   {
    "recto": "Où faut-il déclarer la naissance d'un enfant en France ?",
    "verso": "À la mairie du lieu de naissance."
   },
   {
    "recto": "Dans quel délai la déclaration de naissance doit-elle être effectuée après l'accouchement ?",
    "verso": "Dans les 5 jours qui suivent la naissance."
   },
   {
    "recto": "Quelle action le locataire d'un logement peut-il réaliser sans l'autorisation du propriétaire ?",
    "verso": "L'entretien courant du logement et les petites réparations locatives."
   },
   {
    "recto": "Quel type de mariage est le seul reconnu légalement en France ?",
    "verso": "Le mariage civil."
   },
   {
    "recto": "Quelle est la règle concernant le stationnement sur une place réservée aux personnes handicapées ?",
    "verso": "Il est strictement interdit aux personnes ne possédant pas l'autorisation ou la carte réservée."
   },
   {
    "recto": "Si un appareil ou un équipement du logement subit des dégradations ou une panne importante, à qui incombe la réparation majeure ?",
    "verso": "Au propriétaire (bailleur), qui doit assurer les réparations majeures et le maintien en état du logement."
   },
   {
    "recto": "Dans quel cas est-il obligatoire de déclarer son enfant au service d'état civil ?",
    "verso": "Pour toute naissance survenue sur le territoire français."
   },
   {
    "recto": "Quand faut-il déclarer un changement d'adresse auprès des services publics après un déménagement ?",
    "verso": "Le plus rapidement possible, dans un délai maximum de 3 mois."
   },
   {
    "recto": "Quel numéro d'urgence permet d'appeler la police ?",
    "verso": "Le 17."
   },
   {
    "recto": "Quel numéro d'urgence permet de joindre le SAMU pour une urgence médicale ?",
    "verso": "Le 15."
   },
   {
    "recto": "Quel est le numéro d'urgence européen accessible pour tout type d'urgence ?",
    "verso": "Le 112."
   },
   {
    "recto": "Quel organisme est responsable de faire valoir le droit au compte en cas de refus d'ouverture d'un compte bancaire ?",
    "verso": "La Banque de France."
   },
   {
    "recto": "Qui peut demander le divorce de personnes mariées ?",
    "verso": "L'un des époux ou les deux époux d'un commun accord."
   },
   {
    "recto": "Auprès de quel organisme faut-il demander le remboursement des frais de santé en France ?",
    "verso": "La Caisse primaire d'Assurance maladie (CPAM)."
   },
   {
    "recto": "Où peut-on se rendre pour obtenir des conseils sur la contraception et la santé sexuelle ?",
    "verso": "Dans les centres de santé sexuelle."
   },
   {
    "recto": "Qu'est-ce que le secret médical dans le domaine de la santé ?",
    "verso": "L'obligation légale pour les professionnels de santé de garder confidentielles toutes les informations concernant le patient."
   },
   {
    "recto": "À quoi sert la carte Vitale ?",
    "verso": "Elle atteste des droits à l'Assurance maladie et permet la télétransmission pour un remboursement rapide des soins."
   },
   {
    "recto": "À quoi sert une mutuelle santé (couverture complémentaire) ?",
    "verso": "Elle complète la prise en charge financière des soins et médicaments non remboursés à 100 % par la Sécurité sociale."
   },
   {
    "recto": "Qu'est-ce que le tiers payant ?",
    "verso": "Un dispositif dispensant le patient d'avancer les frais pris en charge par l'Assurance maladie."
   },
   {
    "recto": "L'inscription à l'Assurance maladie pour toute personne résidant en France de manière stable et régulière est-elle facultative ou obligatoire ?",
    "verso": "Elle est obligatoire."
   },
   {
    "recto": "L'interruption volontaire de grossesse (IVG) est-elle légale en France ?",
    "verso": "Oui, l'avortement est légal et pris en charge."
   },
   {
    "recto": "Quelle est la situation juridique du travail non déclaré (travail dissimulé) en France ?",
    "verso": "Il est strictement interdit par la loi et passible de sanctions pénales et financières."
   },
   {
    "recto": "Qu'est-ce que le SMIC en France ?",
    "verso": "Le Salaire Minimum Interprofessionnel de Croissance, correspondant au salaire horaire minimum légal."
   },
   {
    "recto": "Quelle est la première démarche recommandable pour une personne à la recherche d'un emploi en situation régulière ?",
    "verso": "S'inscrire auprès de France Travail."
   },
   {
    "recto": "Quelle est la durée légale du travail à temps complet par semaine en France ?",
    "verso": "35 heures par semaine."
   },
   {
    "recto": "Une personne étrangère en situation régulière peut-elle créer son entreprise en France ?",
    "verso": "Oui, il n'est pas nécessaire d'avoir la nationalité française pour créer une entreprise."
   },
   {
    "recto": "Une femme a-t-elle le droit de créer une entreprise en France ?",
    "verso": "Oui, les femmes ont les mêmes droits que les hommes pour créer et gérer une entreprise."
   },
   {
    "recto": "Quels sont les principaux textes fixant les règles du droit du travail en France ?",
    "verso": "Le Code du travail, les conventions collectives et le règlement intérieur de l'entreprise."
   },
   {
    "recto": "Quels litiges sont traités par le Conseil de prud'hommes ?",
    "verso": "Les conflits individuels entre un salarié et son employeur liés au contrat de travail (licenciement, salaires, etc.)."
   },
   {
    "recto": "Qui a le droit de adhérer ou créer un syndicat professionnel en France ?",
    "verso": "Chaque salarié bénéficie de la liberté syndicale."
   },
   {
    "recto": "Est-il possible de licencier une salariée en raison de sa grossesse ou de son congé maternité ?",
    "verso": "Non, c'est une discrimination strictement interdite par la loi."
   },
   {
    "recto": "Auprès de quelle institution administrative les parents doivent-ils inscrire leurs enfants à l'école publique ?",
    "verso": "À la mairie de leur commune de résidence."
   },
   {
    "recto": "En cas de séparation ou de divorce, qui exerce l'autorité parentale ?",
    "verso": "Les deux parents continuent d'exercer conjointement l'autorité parentale."
   },
   {
    "recto": "De quel âge à quel âge l'instruction des enfants est-elle obligatoire en France ?",
    "verso": "De 3 ans à 16 ans."
   },
   {
    "recto": "Quelles sanctions risquent des parents qui ne respectent pas l'obligation d'instruction de leur enfant ?",
    "verso": "Une amende et une peine de prison."
   },
   {
    "recto": "Qu'est-ce que l'autorité parentale ?",
    "verso": "L'ensemble des droits et devoirs des parents envers leur enfant mineur pour protéger sa santé, sa sécurité, sa moralité et son éducation."
   },
   {
    "recto": "À quel âge commence l'instruction obligatoire pour les enfants résidant en France ?",
    "verso": "À l'âge de 3 ans."
   },
   {
    "recto": "Jusqu'à quel âge l'instruction est-elle obligatoire ?",
    "verso": "Jusqu'à 16 ans."
   },
   {
    "recto": "Comment s'appelle l'établissement scolaire que les élèves intègrent directement après l'école élémentaire ?",
    "verso": "Le collège."
   },
   {
    "recto": "Comment les parents d'élèves peuvent-ils s'impliquer dans la vie de l'école ?",
    "verso": "En rejoignant une association de parents d'élèves ou en se présentant aux élections de représentants de parents d'élèves."
   },
   {
    "recto": "Quel dispositif d'enseignement est prévu pour les enfants arrivants qui ne parlent pas français (allophones) ?",
    "verso": "Des cours adaptés d'apprentissage intensif du français (unités UPE2A)."
   },
   {
    "recto": "Comment sont accueillis les enfants en situation de handicap dans le système scolaire français ?",
    "verso": "Ils sont scolarisés avec les autres enfants et peuvent bénéficier d'aménagements spécifiques."
   },
   {
    "recto": "Est-il permis aux parents d'infliger des punitions physiques à leurs enfants ?",
    "verso": "Non, toute violence physique ou psychologique est strictement interdite."
   },
   {
    "recto": "À quoi sert le dispositif OEPRE mis en place dans le cadre scolaire ?",
    "verso": "À proposer des ateliers gratuits aux parents étrangers pour apprendre le français, les valeurs de la République et le fonctionnement de l'école."
   },
   {
    "recto": "Quel est le numéro d'urgence à composer pour signaler une situation d'enfance en danger ?",
    "verso": "Le 119."
   },
   {
    "recto": "Quels sont les deux contrats de travail à durée indéterminée et déterminée les plus fréquents en France ?",
    "verso": "Le CDI (Contrat à durée indéterminée) et le CDD (Contrat à durée déterminée)."
   },
   {
    "recto": "Combien de jours ouvrables de congés payés un salarié acquiert-il par mois de travail effectif ?",
    "verso": "2,5 jours ouvrables par mois de travail."
   },
   {
    "recto": "Quel est le rôle de l'Inspection du travail ?",
    "verso": "Contrôler l'application du droit du travail et informer employeurs et salariés sur leurs droits et obligations."
   },
   {
    "recto": "Qu'est-ce que le parcours de soins coordonnés en France ?",
    "verso": "Le fait de consulter d'abord son médecin traitant, qui oriente ensuite si nécessaire vers des médecins spécialistes."
   },
   {
    "recto": "Quelle est la fonction principale d'un médecin traitant ?",
    "verso": "Assurer le suivi médical régulier du patient, centraliser son dossier médical et coordonner son parcours de soins."
   },
   {
    "recto": "Qu'est-ce que la Complémentaire Santé Solidaire (C2S) ?",
    "verso": "Une aide prenant en charge les dépenses de santé des personnes aux ressources modestes sans avance de frais."
   },
   {
    "recto": "Quelle démarche administrative est obligatoire chaque année entre avril et mai pour toute personne majeure résidant en France ?",
    "verso": "La déclaration de revenus (déclaration d'impôts)."
   },
   {
    "recto": "Quelle assurance est obligatoire pour couvrir les dommages causés involontairement à autrui dans la vie quotidienne ?",
    "verso": "L'assurance responsabilité civile."
   },
   {
    "recto": "Au moins combien de mois avant la fin de validité de son titre de séjour faut-il demander son renouvellement en préfecture ?",
    "verso": "Au moins 3 mois avant l'échéance du titre."
   }
  ]
 }
];
