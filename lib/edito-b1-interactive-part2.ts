import { DRIVE_BOOKS } from "./interactive-lessons";
import type { EditoB1InteractiveExtension } from "./edito-b1-interactive-part1";

export const EDITO_B1_EXTENSIONS_PART2: EditoB1InteractiveExtension[] = [
  // ==================== UNITÉ 7 · ET SI ON PARTAIT ? ====================
  {
    stageId: "stage-edito-b1-u7",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "Le conditionnel présent/passé & les hypothèses avec SI",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.vocabulaireProgInter.title,
        chapterHint: "Les voyages, l'hébergement & les transports",
        url: DRIVE_BOOKS.vocabulaireProgInter.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u7-mc1",
        prompt: "Complétez l'hypothèse sur le présent (Si + imparfait → conditionnel présent) :",
        sentence: "Si j'avais un mois de vacances, je ________ la France en train de nuit.",
        options: ["traverserai", "traverserais", "traversais"],
        correctIndex: 1,
        explanation: "« Si + imparfait » appelle le conditionnel présent : « je traverserais ».",
      },
      {
        id: "u7-mc2",
        prompt: "Exprimez un regret au conditionnel passé :",
        sentence: "Le musée était complet : nous ________ réserver nos billets la veille !",
        options: ["aurions dû", "devrions", "avons dû"],
        correctIndex: 0,
        explanation: "Pour un regret dans le passé → conditionnel passé : « nous aurions dû + infinitif ».",
      },
    ],
    listeningLab: {
      title: "Le slow travel : voyager moins loin, mais mieux",
      context: "Interview d'un créateur de guides de voyage en train",
      sourceBook: "Édito B1 · Unité 7 (p. 107–115) & DELF B1 CO",
      transcript: [
        {
          speaker: "Animatrice",
          textFr: "Marc, vous défendez le « slow travel », le voyage lent. Qu'est-ce qui différencie cette approche du tourisme classique ?",
        },
        {
          speaker: "Marc",
          textFr: "Au lieu de courir pour visiter cinq capitales en six jours, on reste plus longtemps au même endroit et on privilégie le train ou le vélo. Si les voyageurs ralentissaient un peu, ils découvriraient la vraie vie des habitants.",
        },
        {
          speaker: "Animatrice",
          textFr: "Avez-vous un regret de vos anciens voyages ?",
        },
        {
          speaker: "Marc",
          textFr: "Oui ! Lors de mon premier séjour en Italie, j'aurais dû prendre le temps de discuter dans les petits villages plutôt que de regarder uniquement mon appareil photo.",
        },
      ],
      questions: [
        {
          id: "u7-l1",
          prompt: "Quels moyens de transport le slow travel privilégie-t-il ?",
          options: ["L'avion et la croisière", "Le train ou le vélo", "La voiture de sport"],
          correctIndex: 1,
          explanation: "Marc indique : « on privilégie le train ou le vélo. »",
        },
        {
          id: "u7-l2",
          prompt: "Que gagneraient les voyageurs s'ils ralentissaient ?",
          options: [
            "Ils découvriraient la vraie vie des habitants",
            "Ils visiteraient cinq capitales en six jours",
            "Ils n'auraient plus besoin de billets",
          ],
          correctIndex: 0,
          explanation: "« Si les voyageurs ralentissaient un peu, ils découvriraient la vraie vie des habitants. »",
        },
        {
          id: "u7-l3",
          prompt: "Quel regret Marc exprime-t-il à propos de son premier voyage en Italie ?",
          options: [
            "Il a perdu son appareil photo",
            "Il aurait dû prendre le temps de discuter dans les petits villages",
            "Il n'est pas allé à Rome",
          ],
          correctIndex: 1,
          explanation: "« j'aurais dû prendre le temps de discuter dans les petits villages. »",
        },
      ],
    },
    readingTest: {
      title: "L'échange de maisons : partir à l'étranger sans payer d'hôtel",
      genre: "Article tendance voyage (Édito B1 · Unité 7)",
      sourceBook: "Édito B1 · Unité 7 + Vocabulaire Progressif",
      paragraphs: [
        "Pendant deux semaines en août, Sophie et sa famille ont prêté leur appartement de Nantes à un couple canadien, tout en séjournant gratuitement dans leur maison au bord d'un lac au Québec. L'échange de maisons repose sur la confiance et permet de diviser le budget vacances par deux.",
        "« Si nous avions réservé un hôtel pour quatre personnes en haute saison, cela nous aurait coûté une fortune », raconte Sophie. « En plus, nos hôtes nous avaient laissé leurs vélos et une liste de leurs boulangeries préférées : on se sentait vraiment chez nous dès le premier matin. »",
      ],
      glossary: [
        { term: "séjourner", meaningEn: "to stay (during a trip)" },
        { term: "en haute saison", meaningEn: "during peak tourist season" },
        { term: "nos hôtes", meaningEn: "our hosts" },
        { term: "reposer sur la confiance", meaningEn: "to rely on trust" },
        { term: "coûter une fortune", meaningEn: "to cost a fortune" },
      ],
      trueFalseItems: [
        {
          id: "u7-tf1",
          statement: "Sophie a payé un loyer élevé au couple canadien pour sa maison au Québec.",
          isTrue: false,
          justificationQuote: "« tout en séjournant gratuitement dans leur maison au bord d'un lac au Québec »",
          explanation: "Faux : l'échange de maisons est gratuit et réciproque.",
        },
        {
          id: "u7-tf2",
          statement: "Les hôtes canadiens ont partagé leurs bonnes adresses locales avec Sophie.",
          isTrue: true,
          justificationQuote: "« nos hôtes nous avaient laissé leurs vélos et une liste de leurs boulangeries préférées »",
          explanation: "Vrai : ils ont laissé vélos et recommandations de quartier.",
        },
      ],
      mcqItems: [
        {
          id: "u7-r1",
          prompt: "Sur quelle valeur principale repose l'échange de maisons ?",
          options: ["Sur la confiance", "Sur le luxe hôtelier", "Sur la rapidité des trajets"],
          correctIndex: 0,
          explanation: "« L'échange de maisons repose sur la confiance. »",
        },
        {
          id: "u7-r2",
          prompt: "Pourquoi Sophie est-elle satisfaite sur le plan financier ?",
          options: [
            "Parce que le billet d'avion était offert",
            "Parce que ce système divise le budget vacances par deux",
            "Parce que les restaurants étaient gratuits",
          ],
          correctIndex: 1,
          explanation: "« permet de diviser le budget vacances par deux. »",
        },
      ],
    },
    writingLab: {
      taskType: "Lettre à un(e) ami(e) — Projet de voyage DELF B1 (130–160 mots)",
      sourceBook: "Édito B1 Unité 7 + Modern French Grammar WB (Hypotheses)",
      promptFr:
        "Imaginez que vous gagnez un billet de train illimité en Europe pour trois semaines. Écrivez à votre ami(e) pour lui décrire votre itinéraire idéal en utilisant des hypothèses (Si + imparfait → conditionnel présent) et exprimez un regret sur un voyage passé au conditionnel passé (j'aurais dû / j'aurais aimé).",
      promptHint: "Objectif : ≥ 130 mots, « Si + imparfait + conditionnel présent » + 1 conditionnel passé.",
      minWords: 130,
      targetGrammarLabel: "Hypothèse (Si + imparfait → conditionnel présent) & Conditionnel passé",
      targetGrammarPatterns: [
        "si\\s+[a-zà-ÿ'\\s]+(ais|ait|ions|iez|aient)",
        "(aurais|aurait|aurions|serais|serait)\\s+[a-zà-ÿ]+(é|i|u|is|it|û)",
      ],
      connectorChips: [
        { label: "Si j'avais la chance de…", insertText: "Si j'avais la chance de ", category: "Opinion" },
        { label: "Tout d'abord,", insertText: "Tout d'abord, ", category: "Structure" },
        { label: "Ensuite,", insertText: "Ensuite, ", category: "Structure" },
        { label: "J'aurais dû…", insertText: "Lors de mon dernier voyage, j'aurais dû ", category: "Contraste" },
        { label: "Grâce à", insertText: "Grâce à ", category: "Cause/But" },
      ],
      sampleModelFr:
        "Chère Léa,\n\nImagine un peu : si je gagnais un pass de train illimité pour trois semaines, je partirais immédiatement pour un grand voyage lent à travers la France et la Suisse ! Tout d'abord, je m'arrêterais à Lyon pour goûter la cuisine locale et me promener dans le vieux quartier. Ensuite, je prendrais un train panoramique vers les Alpes pour respirer l'air pur de la montagne.\n\nLors de mon dernier séjour à l'étranger, j'avais voulu tout voir trop vite : j'aurais dû rester plus longtemps dans chaque ville pour discuter avec les habitants. Cette fois, si tu avais quelques jours libres, tu pourrais me rejoindre à Annecy !\n\nQu'en dis-tu ?\nAmira",
    },
    speakingMiniTask: {
      title: "Planifier un voyage responsable en duo",
      delfPart: "Exercice en interaction (DELF B1 Partie 2)",
      roleplayScenario:
        "Vous organisez une semaine de vacances avec un ami. Il veut prendre l'avion pour une destination très touristique ; proposez une alternative plus calme et écologique en utilisant le conditionnel.",
      aiOpeningFr:
        "Cet été, je propose qu'on prenne un vol low-cost pour visiter trois capitales en cinq jours ! Qu'est-ce que tu en penses ?",
      aiFollowUpFr:
        "Hum, je vois ce que tu veux dire… Si on partait plutôt en train, quelle région choisirais-tu et qu'est-ce qu'on y ferait ?",
      targetExpressions: [
        "Si nous partions en train, nous pourrions…",
        "Ce serait beaucoup plus reposant",
        "Lors de mon dernier voyage, j'aurais dû…",
        "On profiterait davantage de la culture locale",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u7-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Hypothèse non réalisée dans le passé",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Complétez cette phrase avec « si + plus-que-parfait → conditionnel passé » :",
        frenchContext: "« Si nous avions pris le train de 8h, nous ________ avant la pluie. »",
        options: ["arriverions", "serions arrivés", "sommes arrivés", "arriverons"],
        acceptedAnswers: ["serions arrivés"],
        displayAnswer: "serions arrivés",
        explanation: "Si + plus-que-parfait → conditionnel passé (« être » pour arriver) : « nous serions arrivés ».",
      },
      {
        id: "u7-wb-extra2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Conditionnel présent irrégulier (venir)",
        sourceBook: "Complete French All-in-One · Ch. 18",
        prompt: "Tapez le verbe « venir » au conditionnel présent (sujet : tu) :",
        frenchContext: "« Si j'organisais ce voyage en train, ________-tu avec moi ? »",
        acceptedAnswers: ["viendrais"],
        displayAnswer: "viendrais",
        explanation: "Radical du futur/conditionnel de « venir » : viendr- → « viendrais ».",
      },
    ],
  },

  // ==================== UNITÉ 8 · LA PLANÈTE EN HÉRITAGE ====================
  {
    stageId: "stage-edito-b1-u8",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "Le gérondif & les verbes/adjectifs à prépositions (à / de)",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.vocabulaireProgInter.title,
        chapterHint: "L'environnement, l'énergie & l'écologie",
        url: DRIVE_BOOKS.vocabulaireProgInter.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u8-mc1",
        prompt: "Exprimez la manière / le moyen grâce au gérondif (en + participe présent) :",
        sentence: "On réduit sa consommation d'énergie ________ les appareils en veille.",
        options: ["en éteignant", "en éteindre", "éteint"],
        correctIndex: 0,
        explanation: "Gérondif de « éteindre » (radical de nous éteignons) → « en éteignant ».",
      },
      {
        id: "u8-mc2",
        prompt: "Choisissez la bonne préposition après « s'engager » :",
        sentence: "Notre université s'engage ________ planter trois cents arbres d'ici juin.",
        options: ["de", "à", "pour"],
        correctIndex: 1,
        explanation: "On dit « s'engager À faire quelque chose ».",
      },
    ],
    listeningLab: {
      title: "Des solutions concrètes pour la ville de demain",
      context: "Extrait d'une table ronde inspirée du documentaire « Demain »",
      sourceBook: "Édito B1 · Unité 8 (p. 123–130) & DELF B1 CO",
      transcript: [
        {
          speaker: "Modératrice",
          textFr: "Nadia, votre association transforme des terrains abandonnés en potagers urbains. Comment les habitants participent-ils ?",
        },
        {
          speaker: "Nadia",
          textFr: "En cultivant ensemble des légumes au pied de leurs immeubles, les voisins apprennent à économiser l'eau et à composter leurs déchets organiques.",
        },
        {
          speaker: "Modératrice",
          textFr: "Est-ce que ce type d'initiative change vraiment les mentalités ?",
        },
        {
          speaker: "Nadia",
          textFr: "Absolument ! Plutôt que de culpabiliser les gens, on leur montre des solutions positives. Les enfants qui récoltent leurs propres tomates refusent ensuite de gaspiller la nourriture.",
        },
      ],
      questions: [
        {
          id: "u8-l1",
          prompt: "Que crée l'association de Nadia sur les terrains abandonnés ?",
          options: ["Des parkings gratuits", "Des potagers urbains", "Des centres commerciaux"],
          correctIndex: 1,
          explanation: "« transforme des terrains abandonnés en potagers urbains. »",
        },
        {
          id: "u8-l2",
          prompt: "Quelle méthode l'association préfère-t-elle pour sensibiliser les habitants ?",
          options: [
            "Donner des amendes sévères",
            "Montrer des solutions positives plutôt que culpabiliser",
            "Distribuer uniquement des brochures théoriques",
          ],
          correctIndex: 1,
          explanation: "« Plutôt que de culpabiliser les gens, on leur montre des solutions positives. »",
        },
        {
          id: "u8-l3",
          prompt: "Quel effet observe-t-elle chez les enfants ?",
          options: [
            "Ils refusent de manger des tomates",
            "Ils refusent ensuite de gaspiller la nourriture",
            "Ils ne veulent plus aller à l'école",
          ],
          correctIndex: 1,
          explanation: "« Les enfants qui récoltent leurs propres tomates refusent ensuite de gaspiller la nourriture. »",
        },
      ],
    },
    readingTest: {
      title: "Réparer plutôt que jeter : le succès des Repair Cafés",
      genre: "Article écologique (Édito B1 · Unité 8)",
      sourceBook: "Édito B1 · Unité 8 + Modern French Grammar WB",
      paragraphs: [
        "Un grille-pain en panne, un vélo qui déraille ou un manteau déchiré : trop souvent, ces objets finissent à la déchetterie alors qu'une réparation de quinze minutes suffirait. Nés aux Pays-Bas et désormais présents dans des centaines de communes françaises, les « Repair Cafés » proposent des ateliers gratuits animés par des bricoleurs bénévoles.",
        "En réparant leur appareil aux côtés d'un expert, les participants prolongent la durée de vie de leurs biens tout en acquérant de nouvelles compétences. Au-delà de l'écologie, ces rencontres chaleureuses prouvent qu'on peut lutter contre l'obsolescence programmée avec entraide et bonne humeur.",
      ],
      glossary: [
        { term: "la déchetterie", meaningEn: "recycling center / dump" },
        { term: "un bricoleur bénévole", meaningEn: "a volunteer handyman / fixer" },
        { term: "prolonger la durée de vie", meaningEn: "to extend the lifespan" },
        { term: "l'obsolescence programmée", meaningEn: "planned obsolescence" },
        { term: "l'entraide", meaningEn: "mutual help / solidarity" },
      ],
      trueFalseItems: [
        {
          id: "u8-tf1",
          statement: "Les ateliers des Repair Cafés coûtent cher mais garantissent une réparation rapide.",
          isTrue: false,
          justificationQuote: "« proposent des ateliers gratuits animés par des bricoleurs bénévoles »",
          explanation: "Faux : les ateliers sont entièrement gratuits et bénévoles.",
        },
        {
          id: "u8-tf2",
          statement: "Les visiteurs apprennent eux-mêmes comment réparer leurs objets pendant l'atelier.",
          isTrue: true,
          justificationQuote: "« En réparant leur appareil aux côtés d'un expert, les participants… acquérant de nouvelles compétences »",
          explanation: "Vrai : ils participent activement à la réparation avec un bénévole.",
        },
      ],
      mcqItems: [
        {
          id: "u8-r1",
          prompt: "Dans quel pays le concept des Repair Cafés est-il né ?",
          options: ["En France", "Aux Pays-Bas", "Au Canada"],
          correctIndex: 1,
          explanation: "« Nés aux Pays-Bas et désormais présents dans des centaines de communes françaises. »",
        },
        {
          id: "u8-r2",
          prompt: "Contre quel phénomène industriel ces cafés luttent-ils ?",
          options: [
            "L'obsolescence programmée",
            "Le manque de cafés en ville",
            "Le prix des billets de train",
          ],
          correctIndex: 0,
          explanation: "« on peut lutter contre l'obsolescence programmée avec entraide et bonne humeur. »",
        },
      ],
    },
    writingLab: {
      taskType: "Lettre ouverte au maire — DELF B1 (140–170 mots)",
      sourceBook: "Édito B1 Unité 8 + Modern French Grammar WB (Persuasion)",
      promptFr:
        "Votre ville souhaite réduire les déchets et développer les espaces verts. Écrivez au maire pour proposer deux projets concrets (ex. Repair Café, pistes cyclables, jardins partagés). Utilisez au moins deux gérondifs (« en développant… », « en encourageant… ») et des verbes à prépositions (s'engager à, décider de, réussir à).",
      promptHint: "Objectif DELF B1 : ≥ 140 mots, formule de politesse officielle + 2 gérondifs (en + -ant).",
      minWords: 140,
      targetGrammarLabel: "Gérondif (en + participe présent) & Verbes à prépositions (à / de)",
      targetGrammarPatterns: [
        "\\ben\\s+[a-zà-ÿ]{3,}ant\\b",
        "(s'engager à|décider de|réussir à|essayer de|continuer à|encourager à|permettre de)",
      ],
      connectorChips: [
        { label: "En développant…", insertText: "En développant ", category: "Cause/But" },
        { label: "En encourageant…", insertText: "En encourageant ", category: "Cause/But" },
        { label: "Tout d'abord,", insertText: "Tout d'abord, ", category: "Structure" },
        { label: "De plus,", insertText: "De plus, ", category: "Structure" },
        { label: "Cependant,", insertText: "Cependant, ", category: "Contraste" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Monsieur le Maire,\n\nEn tant qu'habitante très attachée à la qualité de vie de notre commune, je me permets de vous soumettre deux propositions écologiques simples à mettre en place.\n\nTout d'abord, la mairie pourrait encourager les citoyens à réduire leurs déchets en ouvrant un Repair Café mensuel dans la maison de quartier. En réparant leurs petits appareils avec des bénévoles, les habitants économiseraient de l'argent tout en créant du lien social. De plus, en développant des jardins partagés sur les terrains inutilisés, nous réussirons à rafraîchir le centre-ville pendant l'été.\n\nJe suis convaincue que notre commune a tout à gagner en s'engageant à soutenir ces projets citoyens.\n\nJe vous prie d'agréer, Monsieur le Maire, mes salutations respectueuses.\nAmira",
    },
    speakingMiniTask: {
      title: "Proposer une initiative écologique sur son campus",
      delfPart: "Point de vue argumenté (DELF B1 Partie 3)",
      roleplayScenario:
        "Vous présentez au comité étudiant une action écologique simple (recyclage, gourdes réutilisables, jardin partagé). Utilisez le gérondif pour expliquer l'impact concret.",
      aiOpeningFr:
        "Bonjour ! Notre université veut devenir plus écologique cette année. Quelle mesure concrète nous recommandez-vous d'adopter en priorité ?",
      aiFollowUpFr:
        "Excellente idée ! Comment pouvons-nous motiver les étudiants qui pensent que leurs gestes individuels ne suffisent pas ?",
      targetExpressions: [
        "En installant / en encourageant…, on peut…",
        "Il est essentiel de s'engager à…",
        "Cela permet de sensibiliser sans culpabiliser",
        "Chaque geste collectif compte",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u8-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Gérondif irrégulier (savoir)",
        sourceBook: "Complete French All-in-One · Ch. 24",
        prompt: "Complétez avec le gérondif correct du verbe « savoir » :",
        frenchContext: "« ________ trier correctement ses déchets, chacun protège les océans. »",
        options: ["En savant", "En sachant", "En su", "Sachant de"],
        acceptedAnswers: ["En sachant"],
        displayAnswer: "En sachant",
        explanation: "Les 3 participes présents irréguliers en français sont : être → étant, avoir → ayant, savoir → « sachant ».",
      },
      {
        id: "u8-wb-extra2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Préposition après « réussir »",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Tapez la préposition correcte (1 lettre avec accent) :",
        frenchContext: "« Grâce au compostage, le quartier a réussi ________ réduire ses ordures de 30 %. »",
        acceptedAnswers: ["à"],
        displayAnswer: "à",
        explanation: "On dit toujours « réussir À faire quelque chose ».",
      },
    ],
  },

  // ==================== UNITÉ 9 · UN TOUR EN VILLE ====================
  {
    stageId: "stage-edito-b1-u9",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "Le discours rapporté & les indéfinis (quelques, plusieurs, aucun)",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.vocabulaireProgInter.title,
        chapterHint: "La ville, l'architecture & les déplacements urbains",
        url: DRIVE_BOOKS.vocabulaireProgInter.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u9-mc1",
        prompt: "Transposez cette question au discours rapporté :",
        sentence: "Le guide demande : « Que voulez-vous visiter ? » → Il demande ________ nous voulons visiter.",
        options: ["que", "ce que", "si"],
        correctIndex: 1,
        explanation: "Dans le discours indirect, « Qu'est-ce que / Que… ? » devient toujours « ce que ».",
      },
      {
        id: "u9-mc2",
        prompt: "Choisissez l'adjectif indéfini correct avec « ne » :",
        sentence: "Dans cette rue piétonne, ________ voiture ne peut circuler après 10 heures.",
        options: ["aucune", "plusieurs", "quelques"],
        correctIndex: 0,
        explanation: "« Aucun(e) + nom singulier + ne » exprime quantité zéro (ici « voiture » est féminin → « aucune »).",
      },
    ],
    listeningLab: {
      title: "Visiter Paris autrement avec un Greeter",
      context: "Rencontre avec une habitante bénévole qui fait découvrir son quartier",
      sourceBook: "Édito B1 · Unité 9 (p. 139–146) & DELF B1 CO",
      transcript: [
        {
          speaker: "Touriste",
          textFr: "Bonjour Mireille ! Merci beaucoup de nous accueillir gratuitement aujourd'hui. Pouvez-vous nous expliquer ce qu'est un « Greeter » ?",
        },
        {
          speaker: "Mireille",
          textFr: "Un Greeter est un habitant bénévole passionné par sa ville. Nous ne sommes pas des guides professionnels : nous partageons simplement nos petites rues secrètes, nos parcs et l'histoire vivante de notre quartier.",
        },
        {
          speaker: "Touriste",
          textFr: "Qu'est-ce que les visiteurs vous demandent le plus souvent ?",
        },
        {
          speaker: "Mireille",
          textFr: "Ils me demandent souvent où les Parisiens prennent vraiment leur café et si le quartier a beaucoup changé. Aucune balade ne se ressemble !",
        },
      ],
      questions: [
        {
          id: "u9-l1",
          prompt: "Quel est le statut d'un « Greeter » ?",
          options: [
            "Un guide officiel payant",
            "Un habitant bénévole passionné par sa ville",
            "Un chauffeur de bus touristique",
          ],
          correctIndex: 1,
          explanation: "Mireille dit : « Un Greeter est un habitant bénévole passionné par sa ville. »",
        },
        {
          id: "u9-l2",
          prompt: "Que fait-elle découvrir aux visiteurs ?",
          options: [
            "Les petites rues secrètes, les parcs et la vie du quartier",
            "Uniquement la Tour Eiffel",
            "Les centres commerciaux de banlieue",
          ],
          correctIndex: 0,
          explanation: "« nous partageons simplement nos petites rues secrètes, nos parcs et l'histoire vivante de notre quartier. »",
        },
        {
          id: "u9-l3",
          prompt: "Quelle question les visiteurs lui posent-ils fréquemment ?",
          options: [
            "Où acheter des billets d'avion",
            "Où les habitants prennent leur café et si le quartier a changé",
            "Comment louer une voiture",
          ],
          correctIndex: 1,
          explanation: "« Ils me demandent souvent où les Parisiens prennent vraiment leur café et si le quartier a beaucoup changé. »",
        },
      ],
    },
    readingTest: {
      title: "La « ville du quart d'heure » : réinventer la proximité",
      genre: "Article d'urbanisme (Édito B1 · Unité 9)",
      sourceBook: "Édito B1 · Unité 9 + Vocabulaire Progressif (La ville)",
      paragraphs: [
        "Et si tout ce dont nous avons besoin au quotidien — école, médecin, parc, commerces et transports — se trouvait à moins de quinze minutes à pied ou à vélo ? Ce concept, appelé la « ville du quart d'heure », inspire aujourd'hui plusieurs métropoles européennes qui souhaitent rendre les rues plus calmes et plus respirables.",
        "Certains urbanistes affirment que cette organisation redonne vie aux commerces de proximité et réduit la pollution automobile. Toutefois, quelques habitants rappellent qu'aucune transformation urbaine ne réussit sans améliorer simultanément les transports en commun pour relier aussi la périphérie.",
      ],
      glossary: [
        { term: "la proximité", meaningEn: "proximity / local convenience" },
        { term: "respirable", meaningEn: "breathable / pleasant with clean air" },
        { term: "un urbaniste", meaningEn: "urban planner" },
        { term: "les transports en commun", meaningEn: "public transportation" },
        { term: "la périphérie", meaningEn: "the outskirts / suburbs" },
      ],
      trueFalseItems: [
        {
          id: "u9-tf1",
          statement: "Dans la ville du quart d'heure, les services essentiels sont accessibles en 15 minutes à pied ou à vélo.",
          isTrue: true,
          justificationQuote: "« se trouvait à moins de quinze minutes à pied ou à vélo »",
          explanation: "Vrai : c'est la définition exacte du concept.",
        },
        {
          id: "u9-tf2",
          statement: "Tous les habitants estiment qu'il est inutile d'améliorer les transports en commun en banlieue.",
          isTrue: false,
          justificationQuote: "« aucune transformation urbaine ne réussit sans améliorer simultanément les transports en commun pour relier aussi la périphérie »",
          explanation: "Faux : certains soulignent au contraire la nécessité de bien relier la périphérie.",
        },
      ],
      mcqItems: [
        {
          id: "u9-r1",
          prompt: "Quels deux bénéfices les urbanistes mettent-ils en avant ?",
          options: [
            "Des autoroutes plus larges et des parkings gratuits",
            "Redonner vie aux commerces locaux et réduire la pollution",
            "Augmenter la hauteur des immeubles",
          ],
          correctIndex: 1,
          explanation: "« redonne vie aux commerces de proximité et réduit la pollution automobile. »",
        },
        {
          id: "u9-r2",
          prompt: "Quelle nuance apparaît dans le second paragraphe ?",
          options: [
            "Il faut aussi penser aux habitants de la périphérie",
            "Personne ne veut marcher quinze minutes",
            "Les vélos sont interdits en centre-ville",
          ],
          correctIndex: 0,
          explanation: "Le texte souligne l'importance de relier la périphérie via les transports en commun.",
        },
      ],
    },
    writingLab: {
      taskType: "Compte-rendu & Avis citoyen — DELF B1 (140–170 mots)",
      sourceBook: "Édito B1 Unité 9 + Grammaire Progressive (Discours rapporté)",
      promptFr:
        "Vous avez assisté à une réunion de quartier sur la piétonnisation du centre-ville. Rédigez un court compte-rendu pour votre blog : rapportez ce que le maire et les commerçants ont dit (discours rapporté : « Il a expliqué que… », « Elle a demandé si… »), puis donnez votre opinion personnelle.",
      promptHint: "Objectif DELF B1 : ≥ 140 mots, au moins 2 phrases au discours rapporté + 1 indéfini (plusieurs / quelques / aucun).",
      minWords: 140,
      targetGrammarLabel: "Discours rapporté (a expliqué que / a demandé si / ce que) & Indéfinis",
      targetGrammarPatterns: [
        "(expliqué que|dit que|affirmé que|demandé si|demandé ce que|ajouté que|souligné que)",
        "\\b(plusieurs|quelques|aucun|aucune|certains|chacun)\\b",
      ],
      connectorChips: [
        { label: "Le maire a expliqué que…", insertText: "Le maire a expliqué que ", category: "Structure" },
        { label: "Plusieurs habitants ont demandé si…", insertText: "Plusieurs habitants ont demandé si ", category: "Structure" },
        { label: "Toutefois,", insertText: "Toutefois, ", category: "Contraste" },
        { label: "À mon avis,", insertText: "À mon avis, ", category: "Opinion" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Hier soir, j'ai assisté à la réunion publique consacrée à la piétonnisation de notre centre-ville. Tout d'abord, le maire a expliqué que la réduction des voitures améliorerait la qualité de l'air et rendrait les places plus sûres pour les enfants. Il a ajouté que plusieurs nouvelles pistes cyclables seraient créées dès cet automne.\n\nToutefois, quelques commerçants ont exprimé leur inquiétude : ils ont demandé si les clients venus de la périphérie pourraient encore accéder facilement aux boutiques. Une habitante a également demandé ce que la mairie prévoyait pour les personnes âgées.\n\nÀ mon avis, ce projet est très positif, à condition de renforcer les bus électriques. En conclusion, aucune réforme urbaine ne fonctionne sans écouter tous les usagers.",
    },
    speakingMiniTask: {
      title: "Faire découvrir son quartier préféré à un voyageur",
      delfPart: "Interaction & Description (DELF B1 Partie 2)",
      roleplayScenario:
        "Un ami francophone visite votre ville pour la première fois. Décrivez-lui un quartier que vous aimez et répondez à ses questions sur les transports et l'ambiance.",
      aiOpeningFr:
        "Je suis trop content d'être dans ta ville ! Quel quartier me conseilles-tu de visiter pour sentir la vraie atmosphère locale ?",
      aiFollowUpFr:
        "Ça a l'air magnifique ! Est-ce qu'on peut s'y promener facilement à pied et y a-t-il un endroit calme où prendre un café ?",
      targetExpressions: [
        "Je te conseille absolument le quartier de…",
        "Plusieurs petites rues piétonnes valent le détour",
        "Les habitants disent souvent que…",
        "C'est un lieu vivant où l'on se sent bien",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u9-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Discours rapporté d'une question fermée",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Transformez au discours rapporté :",
        frenchContext: "« Est-ce que le musée est ouvert le lundi ? » → « Elle demande ________ le musée est ouvert le lundi. »",
        options: ["que", "si", "ce que", "est-ce que"],
        acceptedAnswers: ["si"],
        displayAnswer: "si",
        explanation: "Une question fermée (réponse oui/non) s'introduit par « si » au discours indirect.",
      },
      {
        id: "u9-wb-extra2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Interrogation soutenue (inversion)",
        sourceBook: "Modern French Grammar Workbook · Questions",
        prompt: "Complétez la question formelle par inversion (2 mots avec trait d'union) :",
        frenchContext: "« À quelle heure ________ la visite guidée ? » (commencer + elle)",
        acceptedAnswers: ["commence-t-elle"],
        displayAnswer: "commence-t-elle",
        explanation: "Entre une voyelle finale et « il/elle/on », on insère un « -t- » euphonique : « commence-t-elle ».",
      },
    ],
  },

  // ==================== UNITÉ 10 · SOIF D'APPRENDRE ====================
  {
    stageId: "stage-edito-b1-u10",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "La cause, la conséquence & les pronoms relatifs composés (lequel/auquel)",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.modernFrenchGrammarWb.title,
        chapterHint: "Functions · Cause, Consequence & Education",
        url: DRIVE_BOOKS.modernFrenchGrammarWb.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u10-mc1",
        prompt: "Choisissez la préposition de cause positive :",
        sentence: "________ sa bourse Erasmus, elle a pu étudier un semestre à Strasbourg.",
        options: ["À cause de", "Grâce à", "Puisque"],
        correctIndex: 1,
        explanation: "« Grâce à + nom » introduit une cause positive (tandis que « à cause de » introduit une cause négative).",
      },
      {
        id: "u10-mc2",
        prompt: "Complétez avec le pronom relatif composé contracté (à + le programme) :",
        sentence: "Le programme d'échange ________ je participe dure six mois.",
        options: ["lequel", "auquel", "duquel"],
        correctIndex: 1,
        explanation: "Participer À + « le programme » (masculin singulier) → « auquel ».",
      },
    ],
    listeningLab: {
      title: "Partir étudier à l'étranger : un tournant décisif",
      context: "Témoignage d'une étudiante de retour d'un semestre d'échange universitaire",
      sourceBook: "Édito B1 · Unité 10 (p. 155–162) & DELF B1 CO",
      transcript: [
        {
          speaker: "Animateur",
          textFr: "Inès, vous revenez d'un semestre universitaire à Bruxelles. Qu'est-ce qui vous a motivée à postuler ?",
        },
        {
          speaker: "Inès",
          textFr: "Je voulais perfectionner mon français et découvrir une autre méthode d'enseignement. Au début, j'étais un peu stressée à cause des exposés oraux en amphithéâtre, mais mes professeurs ont été très bienveillants.",
        },
        {
          speaker: "Animateur",
          textFr: "Qu'est-ce que cette expérience a changé pour votre avenir ?",
        },
        {
          speaker: "Inès",
          textFr: "Grâce à ce séjour, j'ai gagné en autonomie et j'ai trouvé le master auquel je n'aurais jamais osé candidater auparavant. Je conseille à tous les étudiants de tenter l'aventure !",
        },
      ],
      questions: [
        {
          id: "u10-l1",
          prompt: "Qu'est-ce qui stressait Inès au début de son séjour à Bruxelles ?",
          options: [
            "La météo belge",
            "Les exposés oraux en amphithéâtre",
            "Le prix des manuels scolaires",
          ],
          correctIndex: 1,
          explanation: "« j'étais un peu stressée à cause des exposés oraux en amphithéâtre. »",
        },
        {
          id: "u10-l2",
          prompt: "Comment ses professeurs se sont-ils comportés ?",
          options: [
            "Ils ont été très bienveillants",
            "Ils ont refusé de l'aider",
            "Ils parlaient uniquement anglais",
          ],
          correctIndex: 0,
          explanation: "« mes professeurs ont été très bienveillants. »",
        },
        {
          id: "u10-l3",
          prompt: "Quel bénéfice concret a-t-elle retiré de son échange ?",
          options: [
            "Elle a arrêté ses études",
            "Elle a gagné en autonomie et trouvé un master ambitieux",
            "Elle a changé de langue d'étude",
          ],
          correctIndex: 1,
          explanation: "« Grâce à ce séjour, j'ai gagné en autonomie et j'ai trouvé le master auquel je n'aurais jamais osé candidater. »",
        },
      ],
    },
    readingTest: {
      title: "Apprendre toute sa vie : l'essor des cours ouverts en ligne",
      genre: "Article Éducation (Édito B1 · Unité 10)",
      sourceBook: "Édito B1 · Unité 10 + Vocabulaire Progressif",
      paragraphs: [
        "Aujourd'hui, l'apprentissage ne s'arrête plus à l'obtention d'un diplôme universitaire. Puisque les métiers évoluent très vite, des millions d'adultes suivent des formations en ligne — les MOOC — pour acquérir de nouvelles compétences, apprendre une langue ou préparer une reconversion professionnelle.",
        "Grâce à ces plateformes accessibles depuis chez soi, des personnes travaillant à temps plein peuvent étudier le soir à leur rythme. Néanmoins, les études montrent que le taux d'abandon reste élevé lorsque l'apprenant étudie totalement seul : c'est pourquoi les forums d'entraide et les objectifs hebdomadaires jouent un rôle décisif.",
      ],
      glossary: [
        { term: "une reconversion professionnelle", meaningEn: "career change / retraining" },
        { term: "à temps plein", meaningEn: "full-time" },
        { term: "le taux d'abandon", meaningEn: "the dropout rate" },
        { term: "l'apprenant(e)", meaningEn: "the learner" },
        { term: "jouer un rôle décisif", meaningEn: "to play a decisive role" },
      ],
      trueFalseItems: [
        {
          id: "u10-tf1",
          statement: "Les formations en ligne sont réservées uniquement aux étudiants qui ne travaillent pas.",
          isTrue: false,
          justificationQuote: "« des personnes travaillant à temps plein peuvent étudier le soir à leur rythme »",
          explanation: "Faux : elles permettent justement aux salariés à temps plein de se former à leur rythme.",
        },
        {
          id: "u10-tf2",
          statement: "Les forums d'entraide et les objectifs réguliers aident à ne pas abandonner un cours en ligne.",
          isTrue: true,
          justificationQuote: "« c'est pourquoi les forums d'entraide et les objectifs hebdomadaires jouent un rôle décisif. »",
          explanation: "Vrai : ils réduisent l'isolement et maintiennent la motivation.",
        },
      ],
      mcqItems: [
        {
          id: "u10-r1",
          prompt: "Pourquoi la formation continue devient-elle indispensable ?",
          options: [
            "Parce que les métiers évoluent très vite",
            "Parce que les universités ferment",
            "Parce que les diplômes ne sont plus reconnus",
          ],
          correctIndex: 0,
          explanation: "« Puisque les métiers évoluent très vite, des millions d'adultes suivent des formations en ligne. »",
        },
        {
          id: "u10-r2",
          prompt: "Quelle principale difficulté touche les cours en ligne ?",
          options: [
            "Leur prix trop élevé",
            "Le taux d'abandon élevé quand on étudie totalement seul",
            "Le manque de sujets variés",
          ],
          correctIndex: 1,
          explanation: "« le taux d'abandon reste élevé lorsque l'apprenant étudie totalement seul. »",
        },
      ],
    },
    writingLab: {
      taskType: "Lettre de motivation (Bourse / Échange) — DELF B1 (140–170 mots)",
      sourceBook: "Édito B1 Unité 10 + Modern French Grammar WB (Cause & Consequence)",
      promptFr:
        "Vous candidatez à une bourse d'études francophone d'un semestre. Rédigez une lettre de motivation expliquant votre parcours et vos raisons en utilisant clairement la cause (grâce à, puisque, comme) et la conséquence (c'est pourquoi, par conséquent, donc).",
      promptHint: "Objectif DELF B1 : ≥ 140 mots, au moins 2 connecteurs de cause + 2 connecteurs de conséquence.",
      minWords: 140,
      targetGrammarLabel: "Cause (grâce à / puisque / comme) & Conséquence (c'est pourquoi / par conséquent)",
      targetGrammarPatterns: [
        "(grâce à|puisque|comme|parce que|car)",
        "(c'est pourquoi|par conséquent|donc|si bien que|alors)",
      ],
      connectorChips: [
        { label: "Grâce à…", insertText: "Grâce à ", category: "Cause/But" },
        { label: "Puisque…", insertText: "Puisque ", category: "Cause/But" },
        { label: "C'est pourquoi", insertText: "C'est pourquoi ", category: "Cause/But" },
        { label: "Par conséquent,", insertText: "Par conséquent, ", category: "Cause/But" },
        { label: "De plus,", insertText: "De plus, ", category: "Structure" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Madame, Monsieur,\n\nJe me permets de vous adresser ma candidature pour la bourse d'échange universitaire du prochain semestre. Comme je m'intéresse depuis plusieurs années à la culture francophone et aux sciences humaines, ce programme correspond parfaitement à mon projet académique.\n\nGrâce à mon travail régulier, j'ai atteint le niveau B1 en français et je suis capable de suivre des cours magistraux. C'est pourquoi je souhaite aujourd'hui vivre une immersion complète dans une université partenaire. De plus, puisque la recherche internationale exige une grande ouverture culturelle, ce séjour me permettrait d'enrichir mes méthodes de travail. Par conséquent, je pourrai ensuite partager cette expérience au sein de mon université d'origine.\n\nJe vous remercie de l'attention portée à ma demande et vous prie d'agréer mes salutations distinguées.\nAmira",
    },
    speakingMiniTask: {
      title: "Passer un entretien pour une bourse d'études",
      delfPart: "Entretien motivé (DELF B1 Partie 1–2)",
      roleplayScenario:
        "Le jury de la bourse francophone vous interroge sur vos motivations et ce que ce programme vous apportera. Reliez causes et conséquences avec précision.",
      aiOpeningFr:
        "Bonjour Amira, merci d'être venue. Pourquoi souhaitez-vous intégrer ce programme d'échange francophone plutôt que de rester dans votre université cette année ?",
      aiFollowUpFr:
        "C'est très convaincant ! Et si vous rencontrez des difficultés linguistiques durant les premières semaines, comment réagirez-vous ?",
      targetExpressions: [
        "Grâce à cette bourse, je pourrai…",
        "Puisque mon objectif est de…, c'est pourquoi…",
        "Le programme auquel je postule…",
        "Par conséquent, cela renforcera mon parcours",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u10-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Cause connue de l'interlocuteur (« puisque »)",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Complétez avec le connecteur de cause qui s'appuie sur un fait évident :",
        frenchContext: "« ________ tu maîtrises déjà le niveau A2, tu peux commencer Édito B1 dès aujourd'hui. »",
        options: ["Car", "Puisque", "Grâce à", "Donc"],
        acceptedAnswers: ["Puisque"],
        displayAnswer: "Puisque",
        explanation: "« Puisque » se place souvent en début de phrase pour présenter une cause connue ou évidente (« since »).",
      },
      {
        id: "u10-wb-extra2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Pronom relatif composé féminin",
        sourceBook: "Complete French All-in-One · Ch. 27",
        prompt: "Tapez le pronom relatif composé pour « dans cette bibliothèque » (féminin singulier) :",
        frenchContext: "« C'est la bibliothèque dans ________ je révise tous les samedis. »",
        acceptedAnswers: ["laquelle"],
        displayAnswer: "laquelle",
        explanation: "Après une préposition (« dans ») + nom féminin singulier (« la bibliothèque ») → « laquelle ».",
      },
    ],
  },

  // ==================== UNITÉ 11 · IL VA Y AVOIR DU SPORT ! ====================
  {
    stageId: "stage-edito-b1-u11",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "Les doubles pronoms, la mise en relief & le futur antérieur",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.vocabulaireProgInter.title,
        chapterHint: "Le sport, le bien-être & les loisirs",
        url: DRIVE_BOOKS.vocabulaireProgInter.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u11-mc1",
        prompt: "Placez correctement les deux pronoms (COD + COI) :",
        sentence: "Ton coach t'a envoyé le programme d'entraînement ? — Oui, il ________ a envoyé ce matin.",
        options: ["le me l'", "me l'", "l'me"],
        correctIndex: 1,
        explanation: "Ordre des doubles pronoms : me/te/nous/vous TOUJOURS avant le/la/les → « il me l'a envoyé ».",
      },
      {
        id: "u11-mc2",
        prompt: "Mettez en relief l'élément principal avec « Ce qui… c'est… » :",
        sentence: "________ me motive le plus dans la course à pied, c'est le sentiment de liberté.",
        options: ["Ce que", "Ce qui", "C'est qui"],
        correctIndex: 1,
        explanation: "« Ce qui » est sujet du verbe « motive » → « Ce qui me motive…, c'est… ».",
      },
    ],
    listeningLab: {
      title: "Le sport sur ordonnance : bouger pour sa santé",
      context: "Chronique santé-sport sur le bien-être au quotidien",
      sourceBook: "Édito B1 · Unité 11 (p. 171–178) & DELF B1 CO",
      transcript: [
        {
          speaker: "Journaliste",
          textFr: "Docteur Bernard, en France, les médecins peuvent prescrire une activité physique adaptée. Pourquoi le sport est-il considéré comme un véritable médicament ?",
        },
        {
          speaker: "Dr Bernard",
          textFr: "Parce que trente minutes de marche rapide ou de natation par jour réduisent fortement le stress et les risques cardiovasculaires. Ce qui compte, ce n'est pas la performance, c'est la régularité !",
        },
        {
          speaker: "Journaliste",
          textFr: "Que répondez-vous à ceux qui disent manquer de temps ?",
        },
        {
          speaker: "Dr Bernard",
          textFr: "Je leur conseille de descendre une station de métro plus tôt ou de prendre les escaliers. Quand vous aurez pris cette habitude pendant trois semaines, vous ne pourrez plus vous en passer !",
        },
      ],
      questions: [
        {
          id: "u11-l1",
          prompt: "Qu'est-ce qui compte le plus selon le Dr Bernard ?",
          options: [
            "Gagner des compétitions",
            "La régularité plutôt que la performance",
            "Courir trois heures chaque dimanche",
          ],
          correctIndex: 1,
          explanation: "« Ce qui compte, ce n'est pas la performance, c'est la régularité ! »",
        },
        {
          id: "u11-l2",
          prompt: "Quelle astuce donne-t-il aux personnes qui manquent de temps ?",
          options: [
            "Descendre une station plus tôt ou prendre les escaliers",
            "Acheter des appareils coûteux",
            "Arrêter de travailler le mercredi",
          ],
          correctIndex: 0,
          explanation: "« descendre une station de métro plus tôt ou de prendre les escaliers. »",
        },
        {
          id: "u11-l3",
          prompt: "Au bout de combien de temps cette habitude devient-elle naturelle selon lui ?",
          options: ["Trois jours", "Trois semaines", "Trois ans"],
          correctIndex: 1,
          explanation: "« Quand vous aurez pris cette habitude pendant trois semaines, vous ne pourrez plus vous en passer ! »",
        },
      ],
    },
    readingTest: {
      title: "Le sport féminin gagne enfin sa place dans les médias",
      genre: "Article de société & sport (Édito B1 · Unité 11)",
      sourceBook: "Édito B1 · Unité 11 + Vocabulaire Progressif",
      paragraphs: [
        "Longtemps cantonné à quelques minutes en fin de journal télévisé, le sport féminin connaît aujourd'hui un essor remarquable. Lors des dernières compétitions internationales de football, de tennis et d'athlétisme, les stades ont affiché complet et les audiences télévisées ont battu des records historiques.",
        "Ce qui a changé la donne, c'est à la fois la qualité spectaculaire du jeu et l'engagement des chaînes publiques pour diffuser davantage de rencontres. Dès que les jeunes filles auront des modèles visibles à l'écran, elles seront encore plus nombreuses à s'inscrire dans les clubs sportifs.",
      ],
      glossary: [
        { term: "cantonné à", meaningEn: "confined / limited to" },
        { term: "un essor remarquable", meaningEn: "remarkable growth / boom" },
        { term: "afficher complet", meaningEn: "to be sold out" },
        { term: "changer la donne", meaningEn: "to be a game-changer" },
        { term: "diffuser une rencontre", meaningEn: "to broadcast a match" },
      ],
      trueFalseItems: [
        {
          id: "u11-tf1",
          statement: "Le sport féminin a toujours bénéficié d'une large couverture médiatique à la télévision.",
          isTrue: false,
          justificationQuote: "« Longtemps cantonné à quelques minutes en fin de journal télévisé »",
          explanation: "Faux : il était auparavant très peu couvert.",
        },
        {
          id: "u11-tf2",
          statement: "La visibilité des athlètes féminines encourage les jeunes filles à faire du sport en club.",
          isTrue: true,
          justificationQuote: "« Dès que les jeunes filles auront des modèles visibles à l'écran, elles seront encore plus nombreuses à s'inscrire dans les clubs »",
          explanation: "Vrai : les modèles inspirants favorisent la pratique sportive.",
        },
      ],
      mcqItems: [
        {
          id: "u11-r1",
          prompt: "Quel indicateur prouve le succès récent des compétitions féminines ?",
          options: [
            "Des stades complets et des audiences records",
            "La baisse du prix des télévisions",
            "La disparition des sports collectifs",
          ],
          correctIndex: 0,
          explanation: "« les stades ont affiché complet et les audiences télévisées ont battu des records historiques. »",
        },
        {
          id: "u11-r2",
          prompt: "Quels deux facteurs ont « changé la donne » ?",
          options: [
            "La qualité du jeu et l'engagement des chaînes pour diffuser plus de matchs",
            "Le climat et la taille des ballons",
            "Les réseaux sociaux uniquement",
          ],
          correctIndex: 0,
          explanation: "« à la fois la qualité spectaculaire du jeu et l'engagement des chaînes publiques. »",
        },
      ],
    },
    writingLab: {
      taskType: "Article de forum Santé & Sport — DELF B1 (140–170 mots)",
      sourceBook: "Édito B1 Unité 11 + Grammaire Progressive (Mise en relief & Futur antérieur)",
      promptFr:
        "Faut-il encourager le sport collectif ou le sport individuel pour garder la forme et gérer le stress ? Rédigez un avis nuancé en utilisant une mise en relief (« Ce qui compte, c'est… » / « Ce que j'apprécie, c'est… ») et un futur antérieur (« Quand on aura essayé… »).",
      promptHint: "Objectif DELF B1 : ≥ 140 mots, 1 mise en relief (Ce qui / Ce que… c'est) + 1 futur antérieur.",
      minWords: 140,
      targetGrammarLabel: "Mise en relief (Ce qui / Ce que… c'est) & Futur antérieur (quand + aura/sera + pp)",
      targetGrammarPatterns: [
        "(ce qui|ce que|c'est\\s+[a-zà-ÿ'\\s]+\\s+qui|c'est\\s+[a-zà-ÿ'\\s]+\\s+que)",
        "(quand|dès que|lorsque)[a-zà-ÿ'\\s]+(aurai|auras|aura|aurons|aurez|auront|serai|sera|serons)",
      ],
      connectorChips: [
        { label: "Ce qui compte, c'est…", insertText: "Ce qui compte, c'est ", category: "Opinion" },
        { label: "Ce que j'apprécie, c'est…", insertText: "Ce que j'apprécie, c'est ", category: "Opinion" },
        { label: "Dès que vous aurez…", insertText: "Dès que vous aurez essayé ", category: "Structure" },
        { label: "En revanche,", insertText: "En revanche, ", category: "Contraste" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Choisir entre un sport collectif et une activité individuelle dépend avant tout de sa personnalité et de son emploi du temps. D'une part, les sports collectifs comme le volley-ball ou le football créent une solidarité formidable : ce qui motive les joueurs, c'est l'énergie du groupe et l'envie de progresser ensemble.\n\nEn revanche, les sports individuels comme la natation ou le yoga offrent une liberté précieuse quand on a des horaires chargés. Ce que j'apprécie dans la marche rapide, c'est qu'on peut la pratiquer n'importe où pour libérer son esprit après une journée d'études.\n\nDès que vous aurez testé deux ou trois activités différentes, vous trouverez celle qui vous correspond. En conclusion, l'essentiel n'est pas la compétition, mais le plaisir de bouger régulièrement.",
    },
    speakingMiniTask: {
      title: "Convaincre un ami stressé de reprendre une activité physique",
      delfPart: "Exercice en interaction (DELF B1 Partie 2)",
      roleplayScenario:
        "Votre ami dit qu'il est trop fatigué par ses études pour faire du sport. Encouragez-le en mettant en valeur les bienfaits avec « Ce qui aide vraiment, c'est… ».",
      aiOpeningFr:
        "Je suis épuisé par les révisions cette semaine… Tu me conseilles vraiment d'aller marcher ou nager ? Je n'ai aucune énergie !",
      aiFollowUpFr:
        "Tu as peut-être raison. Quel sport doux tu me recommanderais pour commencer sans me décourager ?",
      targetExpressions: [
        "Ce qui aide le plus contre le stress, c'est…",
        "Dès que tu auras fait vingt minutes de marche, tu te sentiras mieux",
        "Je te le promets !",
        "L'important, c'est la régularité",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u11-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Doubles pronoms (le/la/les + lui/leur)",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Remplacez « cette raquette » et « à son frère » par deux pronoms :",
        frenchContext: "« Elle prête cette raquette à son frère » → « Elle ________ prête. »",
        options: ["lui la", "la lui", "le lui", "la leur"],
        acceptedAnswers: ["la lui"],
        displayAnswer: "la lui",
        explanation: "À la 3e personne, le COD (le/la/les) se place AVANT le COI (lui/leur) → « la lui ».",
      },
      {
        id: "u11-wb-extra2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Futur antérieur après « dès que »",
        sourceBook: "Complete French All-in-One · Ch. 17",
        prompt: "Tapez « terminer » au futur antérieur (sujet : nous, 2 mots) :",
        frenchContext: "« Dès que nous ________ l'entraînement, nous irons boire un jus frais. »",
        acceptedAnswers: ["aurons terminé"],
        displayAnswer: "aurons terminé",
        explanation: "Futur simple de l'auxiliaire (« aurons ») + participe passé (« terminé ») = « aurons terminé ».",
      },
    ],
  },

  // ==================== UNITÉ 12 · CULTIVER LES TALENTS ====================
  {
    stageId: "stage-edito-b1-u12",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "L'opposition et la concession (bien que, malgré, pourtant) & le passé simple",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.modernFrenchGrammarWb.title,
        chapterHint: "Functions · Concession, Argumentation & Cultural Critique",
        url: DRIVE_BOOKS.modernFrenchGrammarWb.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u12-mc1",
        prompt: "Concession : « bien que » (+ subjonctif) vs « malgré » (+ nom) :",
        sentence: "________ ce roman soit très court, il m'a profondément émue.",
        options: ["Malgré", "Bien que", "Pourtant"],
        correctIndex: 1,
        explanation: "Devant un verbe au subjonctif (« soit »), on utilise « Bien que » (tandis que « malgré » est suivi d'un nom).",
      },
      {
        id: "u12-mc2",
        prompt: "Reconnaissez le passé simple littéraire du verbe « écrire » :",
        sentence: "À vingt ans, l'auteur ________ son premier recueil de poèmes.",
        options: ["écrivit", "écrivait", "écrira"],
        correctIndex: 0,
        explanation: "Au passé simple (temps du récit écrit/littéraire), « il écrivit » = « il a écrit ».",
      },
    ],
    listeningLab: {
      title: "À quoi sert l'art dans nos vies quotidiennes ?",
      context: "Émission littéraire et culturelle autour des arts vivants",
      sourceBook: "Édito B1 · Unité 12 (p. 187–195) & DELF B1 CO",
      transcript: [
        {
          speaker: "Présentatrice",
          textFr: "Bonsoir Alain ! Certains disent que la culture et les musées sont un luxe en période difficile. Que leur répondez-vous ?",
        },
        {
          speaker: "Alain",
          textFr: "Bien que l'art ne résolve pas les problèmes matériels immédiatement, il est indispensable pour penser librement et ressentir de l'empathie. Un bon livre ou un film nous permet de vivre mille vies différentes.",
        },
        {
          speaker: "Présentatrice",
          textFr: "Comment donner le goût de la lecture aux plus jeunes ?",
        },
        {
          speaker: "Alain",
          textFr: "Malgré les écrans, les jeunes lisent toujours beaucoup quand on les laisse choisir librement : bandes dessinées, romans graphiques ou récits d'aventure ! L'essentiel, c'est d'en faire un plaisir, pas une corvée.",
        },
      ],
      questions: [
        {
          id: "u12-l1",
          prompt: "Pourquoi l'art est-il indispensable selon Alain ?",
          options: [
            "Parce qu'il remplace les écoles",
            "Parce qu'il aide à penser librement et à développer l'empathie",
            "Parce que les musées sont toujours gratuits",
          ],
          correctIndex: 1,
          explanation: "« il est indispensable pour penser librement et ressentir de l'empathie. »",
        },
        {
          id: "u12-l2",
          prompt: "À quelle condition les jeunes lisent-ils avec plaisir malgré les écrans ?",
          options: [
            "Quand on les laisse choisir librement leurs lectures",
            "Quand on interdit la bande dessinée",
            "Quand ils ont un examen chaque lundi",
          ],
          correctIndex: 0,
          explanation: "« les jeunes lisent toujours beaucoup quand on les laisse choisir librement. »",
        },
        {
          id: "u12-l3",
          prompt: "Quel mot Alain utilise-t-il pour décrire ce que la lecture ne doit PAS devenir ?",
          options: ["Une aventure", "Une corvée", "Un métier"],
          correctIndex: 1,
          explanation: "« L'essentiel, c'est d'en faire un plaisir, pas une corvée. »",
        },
      ],
    },
    readingTest: {
      title: "Alain Mabanckou : les mots comme passerelle entre les cultures",
      genre: "Portrait littéraire (Édito B1 · Unité 12)",
      sourceBook: "Édito B1 · Unité 12 (p. 188–193)",
      paragraphs: [
        "Né au Congo-Brazzaville, l'écrivain Alain Mabanckou découvrit très jeune la magie des histoires grâce aux récits de sa mère et aux livres qu'il empruntait avec passion. Bien que sa famille disposât de peu de moyens, sa curiosité insatiable le mena jusqu'aux plus prestigieux prix littéraires francophones, dont le prix Renaudot.",
        "Dans ses romans plein d'humour et de tendresse, il mêle l'oralité africaine à la tradition littéraire française. Malgré le succès international et sa carrière de professeur en Californie, il rappelle toujours que l'écriture reste un acte de partage accessible à tous ceux qui observent le monde avec attention.",
      ],
      glossary: [
        { term: "insatiable", meaningEn: "insatiable / endless" },
        { term: "mêler", meaningEn: "to blend / weave together" },
        { term: "l'oralité", meaningEn: "oral storytelling tradition" },
        { term: "une passerelle", meaningEn: "a bridge / link" },
        { term: "la tendresse", meaningEn: "warmth / tenderness" },
      ],
      trueFalseItems: [
        {
          id: "u12-tf1",
          statement: "Alain Mabanckou a remporté le prestigieux prix Renaudot.",
          isTrue: true,
          justificationQuote: "« le mena jusqu'aux plus prestigieux prix littéraires francophones, dont le prix Renaudot. »",
          explanation: "Vrai : il a reçu le prix Renaudot.",
        },
        {
          id: "u12-tf2",
          statement: "Son style d'écriture évite totalement l'humour.",
          isTrue: false,
          justificationQuote: "« Dans ses romans plein d'humour et de tendresse »",
          explanation: "Faux : l'humour et la tendresse caractérisent ses romans.",
        },
      ],
      mcqItems: [
        {
          id: "u12-r1",
          prompt: "Quelles deux traditions l'écrivain réunit-il dans ses livres ?",
          options: [
            "L'oralité africaine et la tradition littéraire française",
            "Le journalisme sportif et la science-fiction",
            "La poésie médiévale et le cinéma muet",
          ],
          correctIndex: 0,
          explanation: "« il mêle l'oralité africaine à la tradition littéraire française. »",
        },
        {
          id: "u12-r2",
          prompt: "À quel temps sont conjugués « découvrit » et « mena » dans le texte ?",
          options: ["Au futur simple", "Au passé simple", "Au conditionnel présent"],
          correctIndex: 1,
          explanation: "Ce sont des verbes au passé simple, typique des biographies et récits littéraires.",
        },
      ],
    },
    writingLab: {
      taskType: "Critique culturelle & Essai — DELF B1 Finale (160–180 mots)",
      sourceBook: "Édito B1 Unité 12 + Modern French Grammar WB (Concession)",
      promptFr:
        "Faut-il rendre les musées et les événements culturels gratuits pour tous ? Rédigez un essai argumenté de niveau DELF B1 complet (160+ mots) en utilisant la concession (« Bien que + subjonctif », « Malgré + nom ») et l'opposition (« Cependant / Pourtant / Tandis que »).",
      promptHint: "Objectif DELF B1 officiel : ≥ 160 mots, « Bien que + subjonctif » + « Malgré + nom » + structure en 3 paragraphes.",
      minWords: 160,
      targetGrammarLabel: "Concession (Bien que + subjonctif · Malgré + nom) & Opposition (pourtant / tandis que)",
      targetGrammarPatterns: [
        "(bien que|quoique)[a-zà-ÿ'\\s]+",
        "\\b(malgré|pourtant|cependant|tandis que|alors que)\\b",
      ],
      connectorChips: [
        { label: "Bien que + subj.", insertText: "Bien que la culture soit ", category: "Contraste" },
        { label: "Malgré + nom", insertText: "Malgré le coût de ", category: "Contraste" },
        { label: "D'une part,", insertText: "D'une part, ", category: "Structure" },
        { label: "Pourtant,", insertText: "Pourtant, ", category: "Contraste" },
        { label: "Tandis que", insertText: "tandis que ", category: "Contraste" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "La question de la gratuité des musées suscite régulièrement de vifs débats. D'une part, rendre l'accès gratuit permettrait à chacun, quel que soit son revenu, de découvrir le patrimoine artistique. Bien que les billets coûtent parfois moins cher qu'une sortie au cinéma, le prix reste un frein réel pour de nombreuses familles et étudiants.\n\nCependant, malgré ces arguments généreux, l'entretien des œuvres et l'organisation d'expositions de qualité nécessitent un budget considérable. Pourtant, plusieurs villes européennes ont trouvé un équilibre intelligent : l'entrée est gratuite pour les jeunes et chaque premier dimanche du mois, tandis que les expositions temporaires restent payantes à un tarif raisonnable.\n\nEn conclusion, je pense que la gratuité partielle constitue la meilleure solution. Ainsi, la culture demeure vivante, bien financée et véritablement ouverte à tous les citoyens.",
    },
    speakingMiniTask: {
      title: "Présenter une œuvre d'art, un livre ou un film marquant",
      delfPart: "Point de vue argumenté — Finale B1 (DELF B1 Partie 3)",
      roleplayScenario:
        "Présentez un livre, un film ou une exposition qui vous a marqué(e), en nuancant votre avis avec « Bien que… » et « Malgré… ».",
      aiOpeningFr:
        "Pour conclure votre parcours Édito B1, parlez-moi d'un livre, d'un film ou d'un artiste que vous admirez. Pourquoi cette œuvre vous a-t-elle touchée ?",
      aiFollowUpFr:
        "Très belle analyse ! Pensez-vous que les plateformes numériques aident les artistes indépendants ou rendent leur métier plus difficile ?",
      targetExpressions: [
        "Bien que ce film/livre soit…, il m'a profondément marquée",
        "Malgré quelques longueurs, le message est très fort",
        "Tandis que certains préfèrent…, je trouve que…",
        "C'est une œuvre qui ouvre l'esprit",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u12-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Concession : Malgré vs Bien que",
        sourceBook: "Modern French Grammar Workbook · Concession",
        prompt: "Complétez correctement devant le nom « son jeune âge » :",
        frenchContext: "« ________ son jeune âge, cette pianiste joue avec une maturité exceptionnelle. »",
        options: ["Bien que", "Malgré", "Quoique", "Pourtant"],
        acceptedAnswers: ["Malgré"],
        displayAnswer: "Malgré",
        explanation: "Devant un nom (« son jeune âge »), on emploie « malgré » (jamais « malgré que » en français soigné).",
      },
      {
        id: "u12-wb-extra2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Subjonctif après « bien que » (avoir)",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Tapez « avoir » au subjonctif présent (sujet : il) :",
        frenchContext: "« Bien qu'il ________ beaucoup de talent, il travaille son instrument quatre heures par jour. »",
        acceptedAnswers: ["ait"],
        displayAnswer: "ait",
        explanation: "Subjonctif présent de « avoir » : que j'aie, que tu aies, qu'il « ait ».",
      },
    ],
  },
];
