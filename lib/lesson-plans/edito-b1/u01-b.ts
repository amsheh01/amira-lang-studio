import type { MicroLesson } from "../types";

/**
 * Édito B1 · Unité 1 « Vivre ensemble » — micro-leçons 4 et 5.
 */

const STAGE = "stage-edito-b1-u1";

export const EDITO_B1_U1_LESSONS_B: MicroLesson[] = [
  // ======================= LEÇON 4 · CULTURE : LES KOTS + RESTRICTION =======================
  {
    id: "b1-u1-l4",
    stageId: STAGE,
    level: "B1",
    order: 4,
    title: "Vivre en kot à projet (Belgique)",
    subtitle: "Culture francophone · le logement · la négation et la restriction",
    focus: "culture",
    skill: "Listening",
    minutes: 20,
    objectives: [
      "Comprendre un reportage sur la vie étudiante en Belgique",
      "Parler du logement et de la colocation",
      "Utiliser la négation (ne… jamais, ne… personne, ni… ni) et la restriction (ne… que)",
    ],
    sources: [
      { bookKey: "editoB1", pages: "p. 17, 19, 21–23", note: "« Les kots à projet », « Le Kap Délices », Grammaire « La négation et la restriction », Vocabulaire « Le logement, la convivialité »" },
      { bookKey: "grammaireProgInter", pages: "p. 54 et 88", note: "La négation simple, ne… que, la négation des quantités" },
      { bookKey: "vocabulaireProgInter", pages: "chap. Le logement", note: "Louer, emménager, la colocation" },
    ],
    steps: [
      {
        type: "warmup",
        title: "Mise en route",
        emoji: "🇧🇪",
        intro: "« Un petit chez-nous vaut mieux qu'un grand ailleurs. » (proverbe québécois)",
        questions: [
          "Que signifie ce proverbe, selon vous ?",
          "Avez-vous déjà vécu en colocation ? C'était une bonne expérience ?",
          "Dans votre pays, où habitent les étudiants ?",
        ],
        keywords: ["la colocation", "un colocataire", "le loyer", "partager", "un kot"],
      },
      {
        type: "document",
        title: "Les kots à projet de Louvain-la-Neuve",
        kind: "écoute",
        source: "Reportage adapté · d'après Édito B1, Unité 1, compréhension orale (p. 19)",
        dialogue: [
          { speaker: "Journaliste", text: "Nous sommes à Louvain-la-Neuve, une ville universitaire en Belgique. Ici, les étudiants ne parlent pas de chambre ou de studio : ils habitent dans un « kot »." },
          { speaker: "Florence", text: "Oui ! « Kot », c'est un mot flamand qui veut dire « petite cabane ». Chez nous, on n'habite pas seul : on partage une maison avec sept ou huit colocataires." },
          { speaker: "Journaliste", text: "Et un kot à projet, qu'est-ce que c'est ?" },
          { speaker: "Florence", text: "C'est un kot où les colocataires organisent ensemble des activités pour les autres étudiants. Dans mon kot, le Kap Délices, on ne fait que de la cuisine ! On organise des buffets du monde et des cours de cuisine à petit prix." },
          { speaker: "Journaliste", text: "Il y a des règles ?" },
          { speaker: "Florence", text: "Bien sûr. Personne ne peut rester dans un kot à projet sans participer. On ne laisse jamais la vaisselle sale, et on n'invite ni amis ni famille pendant les examens ! Le principe, c'est de créer du lien entre les étudiants." },
        ],
        highlights: [
          "on n'habite pas seul",
          "on ne fait que de la cuisine",
          "Personne ne peut rester",
          "On ne laisse jamais",
          "on n'invite ni amis ni famille",
        ],
        glossary: [
          { term: "un kot", definitionFr: "en Belgique : un logement d'étudiant (chambre ou maison partagée)" },
          { term: "un colocataire", definitionFr: "une personne qui partage le logement et le loyer avec vous" },
          { term: "à petit prix", definitionFr: "pas cher, bon marché" },
          { term: "créer du lien", definitionFr: "aider les gens à se rencontrer, à devenir proches" },
        ],
      },
      {
        type: "comprehension",
        title: "Compréhension guidée",
        items: [
          {
            id: "b1u1l4-c1",
            prompt: "Que veut dire « kot » en flamand ?",
            options: ["petite cabane", "grande maison", "chambre d'hôtel"],
            correctIndex: 0,
            explanation: "« Kot, c'est un mot flamand qui veut dire petite cabane. »",
          },
          {
            id: "b1u1l4-c2",
            prompt: "Qu'est-ce qu'un kot à projet ?",
            options: [
              "Un kot réservé aux étudiants étrangers",
              "Un kot où les colocataires organisent des activités pour les autres",
              "Un kot où chacun vit seul et ne voit personne",
            ],
            correctIndex: 1,
            explanation: "« Les colocataires organisent ensemble des activités pour les autres étudiants. »",
          },
          {
            id: "b1u1l4-c3",
            prompt: "Quelle règle Florence mentionne-t-elle pendant les examens ?",
            options: ["On ne cuisine pas", "On n'invite ni amis ni famille", "On ne fait que dormir"],
            correctIndex: 1,
            explanation: "« On n'invite ni amis ni famille pendant les examens ! »",
            hint: "Écoutez la dernière réplique de Florence.",
          },
        ],
      },
      {
        type: "concept",
        title: "Conceptualisation · Négation ou restriction ?",
        observe: [
          { sentence: "On ne laisse jamais la vaisselle sale.", highlight: "ne laisse jamais" },
          { sentence: "Personne ne peut rester sans participer.", highlight: "Personne ne" },
          { sentence: "On n'invite ni amis ni famille.", highlight: "n'invite ni amis ni famille" },
          { sentence: "Dans mon kot, on ne fait que de la cuisine.", highlight: "ne fait que" },
        ],
        reflect: {
          id: "b1u1l4-r1",
          prompt: "« On ne fait que de la cuisine. » Cette phrase est-elle négative ?",
          options: [
            "Non : « ne… que » veut dire « seulement » (restriction)",
            "Oui : on ne fait pas de cuisine",
            "Oui : on ne fait jamais de cuisine",
          ],
          correctIndex: 0,
          explanation: "« Ne… que » = seulement. La phrase est positive : on fait de la cuisine, et rien d'autre.",
          hint: "Remplacez « ne… que » par « seulement » : le sens change-t-il ?",
        },
        card: {
          title: "La négation et la restriction",
          summary:
            "La négation encadre le verbe conjugué : ne + verbe + pas / jamais / plus / rien / personne. Aux temps composés, « personne » se place après le participe. « Ne… que » n'est pas une négation : c'est une restriction (= seulement).",
          table: {
            headers: ["Phrase affirmative", "Phrase négative / restrictive"],
            rows: [
              ["Je sors souvent / toujours.", "Je ne sors jamais."],
              ["Il habite encore ici.", "Il n'habite plus ici."],
              ["J'ai vu quelque chose.", "Je n'ai rien vu."],
              ["J'ai vu quelqu'un.", "Je n'ai vu personne."],
              ["J'aime le thé et le café.", "Je n'aime ni le thé ni le café."],
              ["Elle achète seulement du bio.", "Elle n'achète que du bio."],
            ],
          },
          uses: [
            { label: "Sujet négatif", example: "Personne n'est venu. · Rien ne change." },
            { label: "Avec un infinitif", example: "Il vaut mieux ne pas déranger. · Je préfère ne rien dire." },
            { label: "Restriction", example: "Je n'ai qu'une semaine de vacances. (= seulement une)" },
          ],
          pitfalls: [
            "À l'oral, on supprime souvent « ne » (« j'ai pas le temps »), mais à l'écrit DELF, gardez-le !",
            "Après la négation, « un/une/des » → « de » : je n'ai pas de voiture. Mais avec « ne… que », pas de changement : je n'ai qu'une voiture.",
            "Avec « ni… ni », l'article indéfini disparaît : il n'a ni frère ni sœur.",
          ],
        },
      },
      {
        type: "vocabulary",
        title: "Le logement et la convivialité",
        groups: [
          {
            title: "Se loger",
            items: [
              { fr: "louer un appartement", definitionFr: "payer chaque mois pour habiter un logement", example: "Nous louons un deux-pièces près de la gare." },
              { fr: "le loyer / les charges", definitionFr: "le prix mensuel / l'eau, le chauffage, l'entretien", example: "Le loyer est de 700 euros, charges comprises." },
              { fr: "le/la propriétaire · le/la locataire", definitionFr: "celui qui possède · celui qui loue", example: "Le propriétaire a augmenté le loyer." },
              { fr: "être en colocation", definitionFr: "partager un logement avec d'autres personnes", example: "Je suis en colocation avec deux amies." },
              { fr: "déménager · emménager", definitionFr: "quitter son logement · s'installer dans un nouveau logement", example: "On a déménagé en juin et emménagé à Lyon." },
            ],
          },
          {
            title: "Le voisinage",
            items: [
              { fr: "être serviable", definitionFr: "aimer aider les autres", example: "Ma voisine est très serviable." },
              { fr: "pendre la crémaillère", definitionFr: "faire une fête pour son nouveau logement", example: "Samedi, on pend la crémaillère !" },
              { fr: "se plaindre du bruit", definitionFr: "protester parce qu'il y a trop de bruit", example: "Le voisin du dessous se plaint du bruit." },
              { fr: "la convivialité", definitionFr: "le plaisir d'être ensemble, l'ambiance sympathique", example: "Ce kot est connu pour sa convivialité." },
            ],
          },
        ],
      },
      {
        type: "practice",
        title: "Pratique guidée",
        levels: [
          {
            label: "Niveau 1 · Reconnaître",
            sourceNote: "D'après Édito B1 p. 22 (ex. 1)",
            choice: [
              {
                id: "b1u1l4-p1",
                prompt: "Quelle phrase exprime une restriction (= seulement) ?",
                options: [
                  "Je n'utilise ni l'appel de phares ni le klaxon.",
                  "Cette soupe n'est jamais bonne.",
                  "Il ne reste que deux chambres libres.",
                ],
                correctIndex: 2,
                explanation: "« Il ne reste que deux chambres » = il reste seulement deux chambres.",
              },
              {
                id: "b1u1l4-p2",
                prompt: "Le contraire de « emménager » est…",
                options: ["déménager", "louer", "pendre la crémaillère"],
                correctIndex: 0,
                explanation: "On déménage (on part) d'un logement, on emménage (on s'installe) dans un autre.",
              },
            ],
          },
          {
            label: "Niveau 2 · Transformer",
            sourceNote: "D'après Grammaire Progressive Intermédiaire (La négation)",
            typed: [
              {
                id: "b1u1l4-t1",
                prompt: "Mettez à la forme négative.",
                sentence: "Je vois quelqu'un dans le couloir.",
                acceptedAnswers: ["je ne vois personne dans le couloir", "je ne vois personne dans le couloir."],
                acceptPattern: "je ne vois personne",
                explanation: "quelqu'un → ne… personne.",
                hint: "Le contraire de « quelqu'un » est…",
              },
              {
                id: "b1u1l4-t2",
                prompt: "Mettez à la forme négative.",
                sentence: "Il habite encore chez ses parents.",
                acceptedAnswers: ["il n'habite plus chez ses parents", "il n'habite plus chez ses parents."],
                acceptPattern: "il n['’]habite plus chez ses parents",
                explanation: "encore → ne… plus. Devant une voyelle, « ne » devient « n' ».",
              },
              {
                id: "b1u1l4-t3",
                prompt: "Reformulez avec « ne… que ».",
                sentence: "Dans ce kot, on parle seulement français.",
                acceptedAnswers: ["dans ce kot, on ne parle que français", "dans ce kot, on ne parle que français.", "on ne parle que français"],
                acceptPattern: "on ne parle que (le )?français",
                explanation: "seulement → ne… que, autour du verbe : on ne parle que français.",
                hint: "« ne » avant le verbe, « que » juste avant le mot limité.",
              },
              {
                id: "b1u1l4-t4",
                prompt: "Mettez à la forme négative avec « ni… ni ».",
                sentence: "Mon colocataire fait la cuisine et le ménage.",
                acceptedAnswers: ["mon colocataire ne fait ni la cuisine ni le ménage", "mon colocataire ne fait ni la cuisine ni le ménage."],
                acceptPattern: "ne fait ni la cuisine ni le m[ée]nage",
                explanation: "« et… et » → « ne… ni… ni ». Ici, l'article défini reste : ni la cuisine ni le ménage.",
              },
            ],
          },
        ],
      },
      {
        type: "production",
        title: "Production · En scène : cherche colocataire !",
        mode: "oral",
        prompt:
          "Vous vivez dans un kot à projet et vous cherchez un(e) nouveau/nouvelle colocataire. Présentez le kot, son projet et ses règles, puis demandez au candidat pourquoi il veut s'installer chez vous.",
        minWords: 50,
        targetPatterns: [
          { label: "Restriction ne… que", pattern: "\\bn(e |')[a-zéèêàùîôç]+ (qu['’]|que )" },
          { label: "Négation variée", pattern: "(ne |n['’])[a-zéèêàùîôç]+ (jamais|plus|rien|personne|ni)|personne ne|rien ne" },
          { label: "Vocabulaire du logement", pattern: "(loyer|charges|colocataire|colocation|cuisine|chambre|emménager|emmenager|kot)" },
        ],
        usefulPhrases: ["Notre kot, c'est…", "Le loyer est de…", "Ici, on ne… que…", "Personne ne…", "Pourquoi est-ce que tu aimerais vivre avec nous ?"],
        model:
          "Salut ! Bienvenue au Kap Délices. Nous sommes huit colocataires et notre projet, c'est la cuisine du monde. Le loyer est de 350 euros, charges comprises. Ici, personne ne mange seul : on dîne ensemble tous les mardis. On ne laisse jamais la cuisine sale et on n'invite ni amis ni famille pendant les examens. Il ne reste qu'une chambre libre ! Alors, dis-moi : pourquoi est-ce que tu aimerais vivre avec nous ?",
      },
      {
        type: "recap",
        title: "Bilan du jour",
        learned: [
          "Les kots à projet : une tradition étudiante belge",
          "Négation : ne… jamais / plus / rien / personne / ni… ni",
          "Restriction : ne… que = seulement (phrase positive !)",
        ],
        canDo: ["Je peux présenter un logement et ses règles", "Je peux comprendre un reportage sur la vie étudiante"],
        vocabToReview: ["le loyer, les charges", "le/la locataire", "emménager", "pendre la crémaillère", "ne… que"],
        nextStep: "Leçon 5 : l'atelier final — rédiger une charte de vie commune avec tout ce que vous avez appris.",
      },
    ],
  },

  // ======================= LEÇON 5 · ATELIER + BILAN =======================
  {
    id: "b1-u1-l5",
    stageId: STAGE,
    level: "B1",
    order: 5,
    title: "Atelier : établir des règles de vie",
    subtitle: "Projet final de l'unité · bilan de toutes les structures",
    focus: "production",
    skill: "Writing",
    minutes: 25,
    objectives: [
      "Rédiger une charte de vie commune",
      "Combiner subjonctif, conseil, négation et restriction",
      "Faire le bilan de l'unité « Vivre ensemble »",
    ],
    sources: [
      { bookKey: "editoB1", pages: "p. 21 et 25–26", note: "« La courtoisie au volant » (modèle de règles), Atelier « Établir des règles de vie en société », test de l'unité" },
      { bookKey: "modernFrenchGrammarWb", pages: "Functions", note: "Rules, instructions, obligation" },
    ],
    steps: [
      {
        type: "warmup",
        title: "Mise en route",
        emoji: "🤝",
        intro: "Sur la route, au bureau, dans un immeuble : pour bien vivre ensemble, il faut des règles… et de la courtoisie.",
        questions: [
          "Quelle règle de politesse est la plus importante pour vous ?",
          "Dans votre pays, les conducteurs sont-ils courtois ?",
          "Si vous écriviez une charte pour votre bureau, quelle serait la première règle ?",
        ],
        keywords: ["la courtoisie", "le savoir-vivre", "une charte", "respecter", "le respect"],
      },
      {
        type: "document",
        title: "Charte de bon voisinage — Résidence Les Tilleuls",
        kind: "lecture",
        source: "Document modèle · inspiré d'Édito B1, « La courtoisie au volant » (p. 21) et Atelier (p. 25)",
        paragraphs: [
          "Chers habitants, pour que notre résidence reste un lieu agréable, le conseil des résidents vous propose ces quelques règles.",
          "1. Le bruit. Il est interdit de faire des travaux le dimanche. Le soir, après 22 heures, il vaudrait mieux baisser la musique et ne pas claquer les portes.",
          "2. Les espaces communs. Il faut que chacun laisse le hall et l'escalier propres. On ne dépose jamais ses sacs-poubelle devant la porte : le local à poubelles est fait pour ça !",
          "3. Les animaux. Les chiens sont les bienvenus, mais nous ne voulons pas qu'ils aboient toute la journée. Nous vous conseillons de ne pas les laisser seuls trop longtemps.",
          "4. La convivialité. Le jardin n'est réservé qu'aux résidents et à leurs invités. Personne ne doit se sentir seul : si vous venez d'emménager, il faudrait que vous veniez à la Fête des voisins, le dernier vendredi de mai !",
        ],
        highlights: [
          "Il est interdit de faire",
          "il vaudrait mieux baisser",
          "Il faut que chacun laisse",
          "On ne dépose jamais",
          "nous ne voulons pas qu'ils aboient",
          "Nous vous conseillons de ne pas les laisser",
          "n'est réservé qu'aux résidents",
          "Personne ne doit",
          "il faudrait que vous veniez",
        ],
        glossary: [
          { term: "une charte", definitionFr: "un texte qui fixe les règles d'un groupe" },
          { term: "les espaces communs", definitionFr: "les lieux partagés : hall, escalier, jardin" },
          { term: "claquer une porte", definitionFr: "fermer une porte avec force et bruit" },
          { term: "être le bienvenu", definitionFr: "être accepté avec plaisir" },
        ],
      },
      {
        type: "comprehension",
        title: "Compréhension · Repérez les fonctions",
        items: [
          {
            id: "b1u1l5-c1",
            prompt: "« Il faut que chacun laisse le hall propre. » Cette phrase exprime…",
            options: ["un conseil", "une obligation", "une restriction"],
            correctIndex: 1,
            explanation: "« Il faut que » + subjonctif = obligation.",
          },
          {
            id: "b1u1l5-c2",
            prompt: "« Le jardin n'est réservé qu'aux résidents. » Cela veut dire que le jardin…",
            options: [
              "est interdit aux résidents",
              "est seulement pour les résidents et leurs invités",
              "n'est jamais ouvert",
            ],
            correctIndex: 1,
            explanation: "« ne… que » = seulement.",
          },
          {
            id: "b1u1l5-c3",
            prompt: "« Il vaudrait mieux baisser la musique. » Est-ce un conseil général ou personnel ?",
            options: ["général (infinitif)", "personnel (subjonctif)", "c'est une interdiction"],
            correctIndex: 0,
            explanation: "Pas de « que » + sujet : c'est un conseil général, suivi de l'infinitif.",
          },
        ],
      },
      {
        type: "concept",
        title: "Synthèse · Les outils pour écrire une charte",
        observe: [
          { sentence: "Il est interdit de faire des travaux le dimanche.", highlight: "Il est interdit de" },
          { sentence: "Il faut que chacun laisse le hall propre.", highlight: "Il faut que chacun laisse" },
          { sentence: "Nous vous conseillons de ne pas les laisser seuls.", highlight: "conseillons de ne pas" },
          { sentence: "Le jardin n'est réservé qu'aux résidents.", highlight: "n'est réservé qu'" },
        ],
        reflect: {
          id: "b1u1l5-r1",
          prompt: "Quelle phrase est correcte pour une charte ?",
          options: [
            "Il faut que chaque colocataire fait la vaisselle.",
            "Il faut que chaque colocataire fasse la vaisselle.",
            "Il faut de chaque colocataire faire la vaisselle.",
          ],
          correctIndex: 1,
          explanation: "« Il faut que » + sujet → subjonctif : qu'il fasse.",
          hint: "Après « il faut que », on n'utilise pas l'indicatif.",
        },
        card: {
          title: "Boîte à outils · Vivre ensemble",
          summary: "Pour écrire des règles, variez les structures : un texte DELF réussi n'utilise pas « il faut » dix fois !",
          table: {
            headers: ["Fonction", "Structures"],
            rows: [
              ["Obligation", "Il faut que + subj. · Il est obligatoire de + inf. · Chacun doit + inf."],
              ["Interdiction", "Il est interdit de + inf. · Nous refusons que + subj. · On ne… jamais"],
              ["Permission", "Il est permis de + inf. · On a le droit de + inf. · Nous acceptons que + subj."],
              ["Conseil", "Il vaudrait mieux (que) · Nous vous conseillons de · Il est préférable de"],
              ["Restriction", "ne… que (= seulement)"],
            ],
          },
          uses: [
            { label: "Introduction", example: "Pour que notre colocation reste agréable, voici nos règles." },
            { label: "Conclusion", example: "Merci à tous pour votre respect et votre bonne humeur !" },
          ],
          pitfalls: [
            "« Pour que » est aussi suivi du subjonctif : pour que notre résidence reste agréable.",
            "Gardez le « ne » de la négation à l'écrit.",
          ],
        },
      },
      {
        type: "practice",
        title: "Bilan de l'unité · Révision mixte",
        levels: [
          {
            label: "Révision · Choisir",
            sourceNote: "Test de l'unité (Édito B1 p. 26) — révision des leçons 1 à 4",
            choice: [
              {
                id: "b1u1l5-p1",
                prompt: "Je ne veux pas que tu ____ du bruit après minuit.",
                options: ["fais", "fasses", "faire"],
                correctIndex: 1,
                explanation: "« Je ne veux pas que tu » → subjonctif : que tu fasses.",
              },
              {
                id: "b1u1l5-p2",
                prompt: "Tu cherches un appartement ? Je te conseille ____ regarder les petites annonces.",
                options: ["que", "de", "à"],
                correctIndex: 1,
                explanation: "Conseiller DE + infinitif.",
              },
              {
                id: "b1u1l5-p3",
                prompt: "« Avoir du pain sur la planche » veut dire…",
                options: ["avoir faim", "avoir beaucoup de travail", "aimer cuisiner"],
                correctIndex: 1,
                explanation: "Expression imagée de la leçon 1.",
              },
              {
                id: "b1u1l5-p4",
                prompt: "Il n'y a ____ deux salles de bains pour huit personnes !",
                options: ["que", "pas", "jamais"],
                correctIndex: 0,
                explanation: "Restriction : il n'y a que deux salles de bains (= seulement deux).",
              },
            ],
          },
          {
            label: "Révision · Écrire",
            sourceNote: "Révision des conjugaisons",
            typed: [
              {
                id: "b1u1l5-t1",
                prompt: "aller → subjonctif",
                sentence: "Pour bien commencer, il faudrait que tu ____ voir tes voisins.",
                acceptedAnswers: ["ailles"],
                explanation: "aller : que j'aille, que tu ailles.",
              },
              {
                id: "b1u1l5-t2",
                prompt: "avoir → subjonctif",
                sentence: "Nous voulons que chaque membre ____ une clé du local.",
                acceptedAnswers: ["ait"],
                explanation: "avoir : que j'aie, qu'il ait.",
              },
            ],
          },
        ],
      },
      {
        type: "production",
        title: "Atelier · Notre charte de vie commune",
        mode: "écrit",
        prompt:
          "Rédigez la charte de vie de votre colocation, de votre bureau ou de votre immeuble : une introduction, au moins 6 règles (obligation, interdiction, permission, conseil, restriction) et une conclusion.",
        minWords: 120,
        targetPatterns: [
          { label: "Obligation + subjonctif", pattern: "(il faut que|il est obligatoire que|pour que)" },
          { label: "Interdiction / permission", pattern: "(il est interdit de|il est permis de|on a le droit de|nous refusons que|nous acceptons que)" },
          { label: "Conseil", pattern: "(il vaudrait mieux|nous vous conseillons de|il est préférable|il est preferable|il est conseillé|il est conseille)" },
          { label: "Négation / restriction", pattern: "(ne |n['’])[a-zéèêàùîôç]+ (jamais|plus|rien|personne|que |qu['’])|personne ne" },
        ],
        usefulPhrases: [
          "Pour que notre colocation reste agréable, …",
          "Il faut que chacun…",
          "Il est interdit de…",
          "On a le droit de…, mais…",
          "Nous vous conseillons de…",
          "Merci à tous pour…",
        ],
        model:
          "Charte de la colocation de la rue des Lilas\nPour que notre appartement reste un lieu calme et agréable, voici nos règles.\n1. Il faut que chacun fasse la vaisselle juste après le repas.\n2. Il est interdit de fumer à l'intérieur ; on a le droit de fumer sur le balcon.\n3. Nous refusons que la musique soit forte après 22 heures.\n4. On ne prend jamais la nourriture des autres sans demander.\n5. La salle de bains n'est libre que pendant vingt minutes le matin pour chaque personne.\n6. Nous vous conseillons de noter vos absences sur le calendrier de la cuisine.\nEnfin, il vaudrait mieux que nous dînions ensemble une fois par semaine pour discuter. Merci à tous pour votre respect et votre bonne humeur !",
      },
      {
        type: "recap",
        title: "Bilan de l'unité 1 · Vivre ensemble",
        learned: [
          "Le subjonctif présent pour l'obligation, la volonté, la permission et l'interdiction",
          "Conseiller : infinitif (général) ou subjonctif (personnel)",
          "La négation et la restriction (ne… que)",
          "Le vocabulaire de l'alimentation, du logement et du voisinage",
        ],
        canDo: [
          "Je peux expliquer les règles d'un lieu collectif",
          "Je peux donner des conseils par écrit (courriel DELF)",
          "Je peux rédiger une charte de vie commune",
        ],
        vocabToReview: ["le savoir-vivre", "les espaces communs", "être le bienvenu", "pour que + subjonctif"],
        nextStep: "Bravo ! Les 6 labos de l'unité (Grammaire, Écoute, Lecture, Cahier, Écriture, Oral) sont maintenant ouverts.",
      },
    ],
  },
];
