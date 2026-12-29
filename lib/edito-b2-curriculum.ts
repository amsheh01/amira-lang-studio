import {
  DRIVE_BOOKS,
  type InteractiveLessonContent,
  type InteractiveUnitBundle,
} from "./interactive-lessons";
import type { PracticeQuestion } from "./types";

/**
 * Full Chapter 3 (B2) Interactive Curriculum built directly from Amira's
 * "Édito B2 (4e édition, Didier)" + "Grammaire Progressive Avancé B1–B2" +
 * "Modern French Grammar Workbook (Routledge)" covering all 12 book units.
 */
export const EDITO_B2_INTERACTIVE_UNITS: InteractiveUnitBundle[] = [
  // ==================== MODULE 1 · UNITÉS 1–2 (pp. 11–40) ====================
  {
    stageId: "stage-b2-1",
    level: "B2",
    title: "Édito B2 · Unités 1–2 : Écologie & Consommation",
    subtitle: "Se mettre au vert & Être ou avoir ? · Argumenter, Subjonctif nuancé (pp. 11–40)",
    primarySkill: "Grammar",
    interactive: {
      stageId: "stage-b2-1",
      level: "B2",
      unitLabel: "Édito B2 (4e éd.) · Unités 1–2",
      bookTitle: "Édito B2 (4e édition, Didier) + Grammaire Progressive Avancé",
      pageRange: "pp. 11–40",
      driveUrl: DRIVE_BOOKS.editoB2.url,
      workbookRefs: [
        {
          title: DRIVE_BOOKS.editoB2.title,
          chapterHint: "Unité 1 Se mettre au vert & Unité 2 Être ou avoir ?",
          url: DRIVE_BOOKS.editoB2.url,
        },
        {
          title: DRIVE_BOOKS.grammaireProgAvance.title,
          chapterHint: "Indicatif vs Subjonctif (doute, jugement) & Doubles pronoms",
          url: DRIVE_BOOKS.grammaireProgAvance.url,
        },
      ],
      communicationGoals: [
        "Échanger des opinions nuancées et exprimer son accord ou son désaccord",
        "Dénoncer le greenwashing et défendre une consommation responsable (slow fashion)",
        "Maîtriser l'alternance indicatif / subjonctif et les verbes à prépositions complexes",
      ],
      grammarPoints: [
        {
          title: "Indicatif vs Subjonctif dans l'argumentation (B2)",
          rule: "Les verbes de jugement subjectif, de doute ou de souhait exigent le subjonctif (« Il est regrettable que… », « Je doute que… », « Il semble que… »), tandis que la constatation objective garde l'indicatif (« Il est évident que… », « Il me semble que… »).",
          exampleFr: "« Il est regrettable que certaines marques pratiquent le greenwashing alors qu'il est évident que les consommateurs attendent plus de transparence. »",
          bookSource: "Édito B2 (4e éd.) · Unité 2 (p. 36)",
        },
        {
          title: "Verbes et prépositions dans le registre soutenu",
          rule: "Attention aux constructions indirectes fréquentes en B2 : « renoncer à », « s'opposer à », « inciter quelqu'un à », « se méfier de », « se contenter de ».",
          exampleFr: "« Les citoyens se méfient de la publicité trompeuse et incitent les entreprises à agir. »",
          bookSource: "Édito B2 (4e éd.) · Unité 2 (p. 30)",
        },
      ],
      grammarMicroChecks: [
        {
          id: "b2-1-mc1",
          prompt: "Distinction fine B2 : « Il semble que » (sans pronom) vs « Il me semble que » :",
          sentence: "Il semble que la slow fashion ________ de plus en plus d'adeptes à Dakar et à Paris.",
          options: ["séduit", "séduise", "séduira"],
          correctIndex: 1,
          explanation: "« Il semble que » (impersonnel, incertitude) appelle généralement le subjonctif (« séduise »), alors que « Il me semble que » appelle l'indicatif.",
        },
        {
          id: "b2-1-mc2",
          prompt: "Choisissez la préposition exacte après « renoncer » :",
          sentence: "Pendant le défi « Février sans supermarché », ils ont renoncé ________ acheter des produits suremballés.",
          options: ["de", "à", "pour"],
          correctIndex: 1,
          explanation: "On dit toujours « renoncer À faire quelque chose ».",
        },
      ],
      keyVocabulary: [
        { fr: "le greenwashing (l'écoblanchiment)", en: "greenwashing" },
        { fr: "un écogeste", en: "an eco-friendly habit" },
        { fr: "la sobriété", en: "mindful moderation / simplicity" },
        { fr: "une monnaie locale", en: "a local community currency" },
        { fr: "remettre en question", en: "to question / challenge" },
        { fr: "à double tranchant", en: "double-edged" },
      ],
      phoneticsTip: "En argumentation B2, marquez l'emphase intonative sur les connecteurs de nuance (« certes… mais », « toutefois ») pour donner du relief à votre propos.",
      listeningLab: {
        title: "La slow fashion face à la surconsommation textile",
        context: "Reportage radiophonique (Édito B2 · Unité 2 · p. 29)",
        sourceBook: "Édito B2 (4e éd.) · Unité 2 & DELF B2 CO",
        transcript: [
          {
            speaker: "Reporter",
            textFr: "À Dakar comme à Paris, une nouvelle génération de créateurs s'oppose à la fast fashion en réhabilitant les tissus artisanaux et les circuits courts.",
          },
          {
            speaker: "Créatrice",
            textFr: "Certes, un vêtement fabriqué localement coûte plus cher à l'achat, mais il dure cinq fois plus longtemps ! Il est temps que les consommateurs remettent en question le modèle du vêtement jetable.",
          },
          {
            speaker: "Reporter",
            textFr: "Ne craignez-vous pas que les grandes enseignes récupèrent ce discours à travers le greenwashing ?",
          },
          {
            speaker: "Créatrice",
            textFr: "Si, bien sûr ! C'est pourquoi la traçabilité transparente est essentielle : sans preuves concrètes sur les conditions de travail, le label vert ne vaut rien.",
          },
        ],
        questions: [
          {
            id: "b2-1-l1",
            prompt: "Comment la créatrice justifie-t-elle le prix plus élevé des vêtements locaux ?",
            options: [
              "Par la rareté des magasins",
              "Parce qu'ils durent cinq fois plus longtemps",
              "Parce qu'ils sont importés par avion",
            ],
            correctIndex: 1,
            explanation: "« Certes, un vêtement fabriqué localement coûte plus cher à l'achat, mais il dure cinq fois plus longtemps ! »",
          },
          {
            id: "b2-1-l2",
            prompt: "Quel danger le reporter évoque-t-il ?",
            options: [
              "Le greenwashing pratiqué par les grandes enseignes",
              "Le manque de coton dans le monde",
              "La disparition des créateurs indépendants",
            ],
            correctIndex: 0,
            explanation: "« Ne craignez-vous pas que les grandes enseignes récupèrent ce discours à travers le greenwashing ? »",
          },
          {
            id: "b2-1-l3",
            prompt: "Quelle garantie la créatrice juge-t-elle indispensable ?",
            options: [
              "Des campagnes publicitaires colorées",
              "Une traçabilité transparente et des preuves concrètes",
              "Une baisse immédiate des salaires",
            ],
            correctIndex: 1,
            explanation: "« la traçabilité transparente est essentielle : sans preuves concrètes… le label vert ne vaut rien. »",
          },
        ],
      },
      readingTest: {
        title: "Les monnaies locales : relocaliser l'économie au quotidien",
        genre: "Article analytique (Édito B2 · Unité 2 · p. 33)",
        sourceBook: "Édito B2 (4e éd.) · Unité 2",
        paragraphs: [
          "De Bayonne à Lyon, plus de quatre-vingts monnaies locales complémentaires circulent aujourd'hui en France parallèlement à l'euro. Utilisables uniquement dans un réseau d'artisans, de producteurs biologiques et de commerçants indépendants, elles visent à empêcher la richesse créée sur un territoire de partir vers les marchés financiers internationaux.",
          "Toutefois, certains économistes soulignent que leur impact reste modeste tant que le grand public les perçoit comme contraignantes. Pour que ces initiatives changent d'échelle, leurs promoteurs misent désormais sur le paiement mobile et le soutien actif des collectivités locales.",
        ],
        glossary: [
          { term: "parallèlement à", meaningEn: "alongside / in parallel with" },
          { term: "viser à", meaningEn: "to aim to" },
          { term: "contraignant(e)", meaningEn: "inconvenient / burdensome" },
          { term: "changer d'échelle", meaningEn: "to scale up" },
          { term: "une collectivité locale", meaningEn: "a local government authority" },
        ],
        trueFalseItems: [
          {
            id: "b2-1-tf1",
            statement: "Les monnaies locales remplacent totalement l'euro dans les régions concernées.",
            isTrue: false,
            justificationQuote: "« circulent aujourd'hui en France parallèlement à l'euro »",
            explanation: "Faux : ce sont des monnaies complémentaires qui circulent en parallèle de l'euro.",
          },
          {
            id: "b2-1-tf2",
            statement: "Le paiement mobile est envisagé pour faciliter l'adoption des monnaies locales.",
            isTrue: true,
            justificationQuote: "« leurs promoteurs misent désormais sur le paiement mobile et le soutien actif des collectivités locales. »",
            explanation: "Vrai : il vise à lever le frein pratique et à changer d'échelle.",
          },
        ],
        mcqItems: [
          {
            id: "b2-1-r1",
            prompt: "Quel objectif économique poursuivent ces monnaies ?",
            options: [
              "Financer les marchés financiers internationaux",
              "Maintenir la richesse au sein de l'économie locale et indépendante",
              "Supprimer tous les impôts",
            ],
            correctIndex: 1,
            explanation: "« empêcher la richesse créée sur un territoire de partir vers les marchés financiers internationaux. »",
          },
          {
            id: "b2-1-r2",
            prompt: "Quel frein les économistes relèvent-ils ?",
            options: [
              "Leur aspect jugé parfois contraignant par le grand public",
              "Leur interdiction légale en Europe",
              "L'absence totale de commerçants volontaires",
            ],
            correctIndex: 0,
            explanation: "« tant que le grand public les perçoit comme contraignantes. »",
          },
        ],
      },
      writingLab: {
        taskType: "Courrier formel argumenté — DELF B2 (200–250 mots)",
        sourceBook: "Édito B2 (4e éd.) · Unité 2 (p. 35) · Rédiger un courrier formel",
        promptFr:
          "En tant que représentante d'une association étudiante, écrivez au directeur d'une grande enseigne pour dénoncer l'usage excessif des emballages plastiques et proposer un plan de transition vers une consommation plus responsable. Utilisez le subjonctif de jugement (« Il est regrettable que… », « Il conviendrait que… ») et des connecteurs de concession.",
        promptHint: "Objectif DELF B2 : ≥ 200 mots, registre formel soutenu, subjonctif nuancé, argumentation structurée.",
        minWords: 200,
        targetGrammarLabel: "Subjonctif de jugement/doute (Il est regrettable que / Il conviendrait que) & Verbes à prépositions",
        targetGrammarPatterns: [
          "(il est regrettable que|il conviendrait que|il est indispensable que|je doute que|bien que|afin que)",
          "(renoncer à|s'opposer à|inciter|se méfier de|toutefois|néanmoins|certes)",
        ],
        connectorChips: [
          { label: "Certes… mais", insertText: "Certes, … mais ", category: "Contraste" },
          { label: "Il est regrettable que…", insertText: "Il est regrettable que ", category: "Opinion" },
          { label: "Néanmoins,", insertText: "Néanmoins, ", category: "Contraste" },
          { label: "Par ailleurs,", insertText: "Par ailleurs, ", category: "Structure" },
          { label: "En conséquence,", insertText: "En conséquence, ", category: "Cause/But" },
          { label: "En définitive,", insertText: "En définitive, ", category: "Structure" },
        ],
        sampleModelFr:
          "Monsieur le Directeur,\n\nAu nom de notre collectif étudiant engagé pour la transition écologique, je me permets d'attirer votre attention sur la quantité considérable d'emballages plastiques à usage unique encore présents dans vos rayons.\n\nCertes, nous saluons les campagnes de communication que votre enseigne a lancées récemment en faveur du recyclage. Néanmoins, il est regrettable que ces annonces ne s'accompagnent pas d'une réduction tangible des plastiques jetables, ce qui expose votre marque au risque d'être accusée de greenwashing. Par ailleurs, une majorité de jeunes consommateurs se méfient désormais des labels flous et privilégient les entreprises transparentes.\n\nEn conséquence, il conviendrait que vos magasins renoncent progressivement aux barquettes plastiques pour les fruits et légumes et généralisent des rayons en vrac accessibles à tous les budgets. Inciter vos clients à apporter leurs propres contenants, grâce à une remise symbolique, renforcerait durablement leur fidélité.\n\nEn définitive, nous sommes convaincus qu'une politique ambitieuse de sobriété constitue autant un devoir citoyen qu'un atout économique. Dans l'attente de votre réponse, je vous prie d'agréer, Monsieur le Directeur, l'expression de mes salutations distinguées.\nAmira",
      },
      speakingMiniTask: {
        title: "Débat B2 : La sobriété est-elle compatible avec la prospérité ?",
        delfPart: "Défense d'un point de vue argumenté (DELF B2)",
        roleplayScenario:
          "Défendez votre point de vue face à un examinateur qui soutient que la consommation responsable est un luxe réservé à une minorité.",
        aiOpeningFr:
          "Bonjour Amira. Selon certains économistes, demander aux citoyens de moins consommer risque de ralentir l'économie et de pénaliser les ménages modestes. Quelle est votre position ?",
        aiFollowUpFr:
          "Vous évoquez le rôle des entreprises : ne pensez-vous pas que seule la loi peut vraiment les contraindre à changer leurs pratiques ?",
        targetExpressions: [
          "Certes, cet argument mérite d'être nuancé…",
          "Il est regrettable que l'on oppose écologie et pouvoir d'achat",
          "Il conviendrait que les pouvoirs publics incitent à…",
          "En définitive, il ne s'agit pas de privation mais de qualité",
        ],
      },
    },
    questions: [
      {
        id: "b2-u12-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B2",
        topic: "Subjonctif vs Indicatif (jugement)",
        sourceBook: "Édito B2 (4e éd.) · Unité 2 (p. 36)",
        prompt: "Complétez avec le mode grammatical exact :",
        frenchContext: "« Il est regrettable que tant de marques ________ encore du greenwashing. »",
        options: ["font", "fassent", "feront", "faisaient"],
        acceptedAnswers: ["fassent"],
        displayAnswer: "fassent",
        explanation: "« Il est regrettable que » exprime un jugement affectif → subjonctif présent (« fassent »).",
      },
      {
        id: "b2-u12-q2",
        type: "typing",
        skill: "Grammar",
        level: "B2",
        topic: "Verbe à préposition (se méfier de)",
        sourceBook: "Grammaire Progressive Avancé B1–B2",
        prompt: "Tapez le verbe pronominal manquant (signifiant « to be wary of / distrust », à l'infinitif) :",
        frenchContext: "« Les consommateurs apprennent à ________ des promesses écologiques sans preuve. » (2 mots)",
        acceptedAnswers: ["se méfier"],
        displayAnswer: "se méfier",
        explanation: "« Se méfier de quelque chose » est une expression clé du registre B2.",
      },
      {
        id: "b2-u12-q3",
        type: "mcq",
        skill: "Vocabulary",
        level: "B2",
        topic: "Nuancer une concession (B2)",
        sourceBook: "Modern French Grammar Workbook · Concession",
        prompt: "Quel duo introduit le plus élégamment une concession nuancée en DELF B2 ?",
        frenchContext: "« ________ ce projet demande un investissement initial, ________ il sera vite rentable. »",
        options: ["Certes … mais", "Parce que … donc", "Malgré … que", "Puisque … alors"],
        acceptedAnswers: ["Certes … mais"],
        displayAnswer: "Certes … mais",
        explanation: "« Certes…, mais / néanmoins… » est la signature d'une argumentation équilibrée de niveau B2.",
      },
      {
        id: "b2-u12-q4",
        type: "typing",
        skill: "Writing",
        level: "B2",
        topic: "Connecteur de contraste soutenu",
        sourceBook: "Édito B2 (4e éd.) · Unité 1",
        prompt: "Tapez un connecteur soutenu synonyme de « cependant » commençant par « n » :",
        frenchContext: "« Les résultats sont encourageants ; ________, des efforts restent nécessaires. »",
        acceptedAnswers: ["néanmoins"],
        displayAnswer: "néanmoins",
        explanation: "« Néanmoins » (nevertheless) élève immédiatement le registre d'un essai DELF B2.",
      },
    ],
  },

  // ==================== MODULE 2 · UNITÉS 3–4 (pp. 41–70) ====================
  {
    stageId: "stage-b2-2",
    level: "B2",
    title: "Édito B2 · Unités 3–4 : Études, Travail & Numérique",
    subtitle: "Chercher sa voie & Être connecté ou ne pas être · Hypothèse, Cause, Discours rapporté au passé (pp. 41–70)",
    primarySkill: "Reading",
    interactive: {
      stageId: "stage-b2-2",
      level: "B2",
      unitLabel: "Édito B2 (4e éd.) · Unités 3–4",
      bookTitle: "Édito B2 (4e édition, Didier) + Grammaire Progressive Avancé",
      pageRange: "pp. 41–70",
      driveUrl: DRIVE_BOOKS.editoB2.url,
      workbookRefs: [
        {
          title: DRIVE_BOOKS.editoB2.title,
          chapterHint: "Unité 3 Chercher sa voie & Unité 4 Être connecté ou ne pas être",
          url: DRIVE_BOOKS.editoB2.url,
        },
        {
          title: DRIVE_BOOKS.grammaireProgAvance.title,
          chapterHint: "L'hypothèse (à condition que, au cas où) & Discours rapporté au passé",
          url: DRIVE_BOOKS.grammaireProgAvance.url,
        },
      ],
      communicationGoals: [
        "Formuler des hypothèses nuancées sans utiliser « si » (à condition que, au cas où, pourvu que)",
        "Maîtriser la concordance des temps dans le discours rapporté au passé",
        "Analyser les effets de l'hyperconnexion et du travail « phygital »",
      ],
      grammarPoints: [
        {
          title: "Exprimer l'hypothèse au niveau B2 (sans « si »)",
          rule: "« À condition que / Pourvu que / En supposant que » + SUBJONCTIF ; « Au cas où » + CONDITIONNEL ; « À moins que… ne » + SUBJONCTIF.",
          exampleFr: "« Le travail hybride fonctionne bien à condition que les managers fixent des limites claires et au cas où un imprévu surviendrait. »",
          bookSource: "Édito B2 (4e éd.) · Unité 3 (p. 50)",
        },
        {
          title: "Le discours rapporté au passé (concordance des temps)",
          rule: "Quand le verbe introducteur est au passé (« Il a affirmé que… ») : présent → imparfait ; passé composé → plus-que-parfait ; futur simple → conditionnel présent.",
          exampleFr: "« La DRH a annoncé que l'entreprise lancerait un droit à la déconnexion dès l'automne. »",
          bookSource: "Édito B2 (4e éd.) · Unité 4 (p. 65)",
        },
      ],
      grammarMicroChecks: [
        {
          id: "b2-2-mc1",
          prompt: "Quel mode suit la locution « au cas où » ?",
          sentence: "Sauvegardez toujours vos notes en ligne au cas où votre ordinateur ________ en panne.",
          options: ["tombe", "tomberait", "est tombé"],
          correctIndex: 1,
          explanation: "« Au cas où » est TOUJOURS suivi du conditionnel (« tomberait »).",
        },
        {
          id: "b2-2-mc2",
          prompt: "Concordance des temps au passé (futur simple → conditionnel présent) :",
          sentence: "« Nous recruterons trois candidats » → Le directeur a déclaré qu'ils ________ trois candidats.",
          options: ["recruteront", "recruteraient", "recrutent"],
          correctIndex: 1,
          explanation: "Avec un verbe introducteur au passé (« a déclaré »), le futur devient conditionnel présent (« recruteraient »).",
        },
      ],
      keyVocabulary: [
        { fr: "un(e) surdiplômé(e)", en: "overqualified graduate" },
        { fr: "l'alternance / l'apprentissage", en: "work-study apprenticeship" },
        { fr: "le droit à la déconnexion", en: "the right to disconnect" },
        { fr: "l'hyperconnexion", en: "hyperconnectivity" },
        { fr: "en amont", en: "upstream / ahead of time" },
        { fr: "faute de (+ nom)", en: "for lack of" },
      ],
      phoneticsTip: "Marquez nettement l'articulation des verbes déclaratifs variés (« affirmer », « souligner », « déplorer », « nuancer ») qui remplacent le répétitif « dire » en B2.",
      listeningLab: {
        title: "Les recruteurs face aux « soft skills » et aux diplômes",
        context: "Chronique emploi & orientation professionnelle (Édito B2 · Unité 3 · p. 48)",
        sourceBook: "Édito B2 (4e éd.) · Unité 3 & DELF B2 CO",
        transcript: [
          {
            speaker: "Animatrice",
            textFr: "Aujourd'hui, les recruteurs affirment que le diplôme ne suffit plus. Ils recherchent les fameuses « soft skills ». Qu'en pensez-vous, Mehdi ?",
          },
          {
            speaker: "Mehdi",
            textFr: "Effectivement ! Lors d'une récente étude, des directeurs des ressources humaines ont souligné que la capacité d'adaptation et l'esprit d'équipe comptaient autant que le parcours académique.",
          },
          {
            speaker: "Animatrice",
            textFr: "Cela signifie-t-il que les études longues perdent de leur valeur ?",
          },
          {
            speaker: "Mehdi",
            textFr: "Pas du tout, à condition que la formation intègre des expériences concrètes comme l'alternance ou le volontariat, faute de quoi les jeunes diplômés manquent de repères en entreprise.",
          },
        ],
        questions: [
          {
            id: "b2-2-l1",
            prompt: "Que mettent en avant les DRH cités par Mehdi ?",
            options: [
              "L'adaptation et l'esprit d'équipe comptent autant que les diplômes",
              "Les diplômes universitaires ne servent plus à rien",
              "Seules les notes de lycée comptent",
            ],
            correctIndex: 0,
            explanation: "« la capacité d'adaptation et l'esprit d'équipe comptaient autant que le parcours académique. »",
          },
          {
            id: "b2-2-l2",
            prompt: "À quelle condition les études longues gardent-elles toute leur valeur selon lui ?",
            options: [
              "À condition qu'elles durent dix ans",
              "À condition d'intégrer des expériences concrètes (alternance, volontariat)",
              "À condition d'être suivies uniquement à distance",
            ],
            correctIndex: 1,
            explanation: "« à condition que la formation intègre des expériences concrètes comme l'alternance ou le volontariat. »",
          },
          {
            id: "b2-2-l3",
            prompt: "Que signifie « faute de quoi » dans la dernière phrase ?",
            options: [
              "Sinon / sans cela",
              "Grâce à cela",
              "Malgré cela",
            ],
            correctIndex: 0,
            explanation: "« Faute de quoi » signifie « sinon / en l'absence de cela » (registre soutenu B2).",
          },
        ],
      },
      readingTest: {
        title: "Le droit à la déconnexion : une frontière encore fragile",
        genre: "Article de presse (Édito B2 · Unité 4)",
        sourceBook: "Édito B2 (4e éd.) · Unité 4 + Modern French Grammar WB",
        paragraphs: [
          "Depuis 2017, le Code du travail français reconnaît aux salariés un « droit à la déconnexion » afin de protéger leur temps de repos face à la multiplication des messageries professionnelles. Plusieurs entreprises ont annoncé qu'elles couperaient leurs serveurs de courriels entre 20 heures et 7 heures du matin.",
          "Pourtant, les sociologues observent que l'hyperconnexion tient souvent moins aux règles officielles qu'à une pression culturelle implicite : par crainte de paraître moins impliqués, de nombreux cadres consultent encore leur téléphone le dimanche, à moins que leur propre hiérarchie ne donne clairement l'exemple.",
        ],
        glossary: [
          { term: "le Code du travail", meaningEn: "Labor Code / employment law" },
          { term: "implicite", meaningEn: "unspoken / implicit" },
          { term: "un cadre", meaningEn: "an executive / white-collar manager" },
          { term: "à moins que… ne", meaningEn: "unless (+ subjunctive)" },
          { term: "donner l'exemple", meaningEn: "to lead by example" },
        ],
        trueFalseItems: [
          {
            id: "b2-2-tf1",
            statement: "La loi française reconnaît le droit à la déconnexion depuis 2017.",
            isTrue: true,
            justificationQuote: "« Depuis 2017, le Code du travail français reconnaît aux salariés un droit à la déconnexion »",
            explanation: "Vrai : le droit est inscrit dans le Code du travail depuis 2017.",
          },
          {
            id: "b2-2-tf2",
            statement: "Les règles officielles ont suffi à éliminer totalement la consultation des e-mails le week-end.",
            isTrue: false,
            justificationQuote: "« de nombreux cadres consultent encore leur téléphone le dimanche »",
            explanation: "Faux : une pression culturelle implicite pousse encore beaucoup de cadres à rester connectés.",
          },
        ],
        mcqItems: [
          {
            id: "b2-2-r1",
            prompt: "Quelle mesure technique certaines entreprises ont-elles prise ?",
            options: [
              "Interdire les smartphones à tous les salariés",
              "Couper leurs serveurs de courriels la nuit (20h–7h)",
              "Supprimer le télétravail",
            ],
            correctIndex: 1,
            explanation: "« qu'elles couperaient leurs serveurs de courriels entre 20 heures et 7 heures du matin. »",
          },
          {
            id: "b2-2-r2",
            prompt: "Quel facteur est décisif pour que la déconnexion soit réellement respectée ?",
            options: [
              "Que la hiérarchie elle-même donne l'exemple",
              "Que les salariés travaillent le dimanche matin",
              "Que les réunions soient plus longues",
            ],
            correctIndex: 0,
            explanation: "« à moins que leur propre hiérarchie ne donne clairement l'exemple. »",
          },
        ],
      },
      writingLab: {
        taskType: "Essai structuré — DELF B2 (200–250 mots)",
        sourceBook: "Édito B2 (4e éd.) · Unités 3–4",
        promptFr:
          "Les outils numériques (IA, messageries instantanées, travail à distance) améliorent-ils réellement notre efficacité ou menacent-ils notre équilibre mental ? Rédigez un essai structuré B2 utilisant au moins deux expressions d'hypothèse/condition (« à condition que », « au cas où », « à moins que ») et la cause soutenue (« faute de », « en raison de »).",
        promptHint: "Objectif DELF B2 : ≥ 200 mots, plan dialectique (thèse / nuance / synthèse), hypothèse B2 + cause soutenue.",
        minWords: 200,
        targetGrammarLabel: "Hypothèse B2 (à condition que / au cas où / à moins que) & Cause soutenue (faute de / en raison de)",
        targetGrammarPatterns: [
          "(à condition que|pourvu que|au cas où|à moins que|en supposant que)",
          "(faute de|en raison de|étant donné que|du fait de|puisque)",
        ],
        connectorChips: [
          { label: "À condition que…", insertText: "à condition que ", category: "Cause/But" },
          { label: "Au cas où + cond.", insertText: "au cas où ", category: "Cause/But" },
          { label: "Faute de…", insertText: "faute de ", category: "Cause/But" },
          { label: "En raison de…", insertText: "en raison de ", category: "Cause/But" },
          { label: "Toutefois,", insertText: "Toutefois, ", category: "Contraste" },
          { label: "En somme,", insertText: "En somme, ", category: "Structure" },
        ],
        sampleModelFr:
          "Omniprésents dans notre vie professionnelle et universitaire, les outils numériques soulèvent aujourd'hui un paradoxe frappant : conçus pour nous faire gagner du temps, ils génèrent souvent un sentiment d'urgence permanent.\n\nD'une part, il est indéniable que les plateformes collaboratives et l'intelligence artificielle démultiplient notre efficacité. En raison de l'accès instantané aux ressources et de la souplesse du travail hybride, chacun peut organiser ses journées plus librement et collaborer au-delà des frontières.\n\nToutefois, cette liberté apparente comporte un risque d'épuisement, faute de frontière claire entre vie privée et obligations professionnelles. Les notifications constantes fragmentent notre attention et nuisent à la réflexion profonde. À moins que les entreprises n'instaurent de véritables règles de déconnexion — et ne les appliquent elles-mêmes —, la surcharge mentale continuera de progresser.\n\nEn somme, le numérique demeure un allié formidable à condition que nous restions maîtres de nos outils plutôt que leurs esclaves. L'enjeu de demain n'est pas technologique, mais culturel : apprendre à préserver des plages de silence au cas où la frénésie numérique menacerait notre créativité.",
      },
      speakingMiniTask: {
        title: "Défendre l'équilibre humain à l'ère de l'hyperconnexion",
        delfPart: "Exposé & Débat (DELF B2)",
        roleplayScenario:
          "Exposez brièvement les bénéfices et les dérives des messageries professionnelles, puis répondez aux contre-arguments de l'examinateur.",
        aiOpeningFr:
          "Bonjour ! Pensez-vous que l'on puisse vraiment imposer une déconnexion numérique aux jeunes générations qui sont nées avec un smartphone à la main ?",
        aiFollowUpFr:
          "Mais dans un monde ultra-compétitif, refuser de répondre le soir ne risque-t-il pas de pénaliser sa carrière ?",
        targetExpressions: [
          "À condition que la règle soit collective et portée par la direction",
          "Faute de repos véritable, la créativité diminue",
          "En raison de la surcharge cognitive…",
          "Il convient de distinguer disponibilité et efficacité",
        ],
      },
    },
    questions: [
      {
        id: "b2-u34-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B2",
        topic: "Hypothèse avec « à condition que »",
        sourceBook: "Édito B2 (4e éd.) · Unité 3 (p. 50)",
        prompt: "Conjuguez « savoir » correctement après « à condition que » :",
        frenchContext: "« L'IA est un outil formidable à condition que l'on ________ vérifier ses réponses. »",
        options: ["sait", "sache", "saurait", "savait"],
        acceptedAnswers: ["sache"],
        displayAnswer: "sache",
        explanation: "« À condition que » exige toujours le subjonctif (« que l'on sache »).",
      },
      {
        id: "b2-u34-q2",
        type: "typing",
        skill: "Grammar",
        level: "B2",
        topic: "Discours rapporté au passé (concordance)",
        sourceBook: "Édito B2 (4e éd.) · Unité 4 (p. 65)",
        prompt: "Transposez « je vais envoyer » au discours rapporté au passé (sujet : il, 2 mots) :",
        frenchContext: "« Il a promis qu'il ________ le rapport avant midi. »",
        acceptedAnswers: ["allait envoyer"],
        displayAnswer: "allait envoyer",
        explanation: "Au discours rapporté au passé, le futur proche (« va envoyer ») devient « allait + infinitif ».",
      },
      {
        id: "b2-u34-q3",
        type: "mcq",
        skill: "Vocabulary",
        level: "B2",
        topic: "Cause soutenue (manque)",
        sourceBook: "Grammaire Progressive Avancé B1–B2",
        prompt: "Choisissez la préposition signifiant « par manque de » :",
        frenchContext: "« ________ financement suffisant, le projet d'école de la seconde chance a été reporté. »",
        options: ["Grâce à", "Faute de", "Afin de", "Quoique"],
        acceptedAnswers: ["Faute de"],
        displayAnswer: "Faute de",
        explanation: "« Faute de + nom sans article » exprime l'absence / le manque (cause négative soutenue).",
      },
      {
        id: "b2-u34-q4",
        type: "typing",
        skill: "Grammar",
        level: "B2",
        topic: "Mode après « au cas où »",
        sourceBook: "Édito B2 (4e éd.) · Unité 3",
        prompt: "Tapez « avoir » au conditionnel présent (sujet : vous) :",
        frenchContext: "« Gardez mon numéro au cas où vous ________ besoin d'aide. »",
        acceptedAnswers: ["auriez"],
        displayAnswer: "auriez",
        explanation: "« Au cas où » exige toujours le conditionnel : « vous auriez ».",
      },
    ],
  },

  // ==================== MODULE 3 · UNITÉS 5–8 (pp. 71–130) ====================
  {
    stageId: "stage-b2-3",
    level: "B2",
    title: "Édito B2 · Unités 5–8 : Histoire, Médias & Santé",
    subtitle: "Concession avancée, Nominalisation éditoriale, Propositions temporelles & Mise en relief (pp. 71–130)",
    primarySkill: "Writing",
    interactive: {
      stageId: "stage-b2-3",
      level: "B2",
      unitLabel: "Édito B2 (4e éd.) · Unités 5–8",
      bookTitle: "Édito B2 (4e édition, Didier) + Modern French Grammar WB",
      pageRange: "pp. 71–130",
      driveUrl: DRIVE_BOOKS.editoB2.url,
      workbookRefs: [
        {
          title: DRIVE_BOOKS.editoB2.title,
          chapterHint: "U5 Histoire · U6 Lever l'ancre · U7 Le sens de l'actu · U8 Prenez soin de vous",
          url: DRIVE_BOOKS.editoB2.url,
        },
        {
          title: DRIVE_BOOKS.modernFrenchGrammarWb.title,
          chapterHint: "Functions · Time Clauses, Nominalisation & Contrast",
          url: DRIVE_BOOKS.modernFrenchGrammarWb.url,
        },
      ],
      communicationGoals: [
        "Articuler des propositions temporelles (avant que + subj., après que + ind., jusqu'à ce que + subj.)",
        "Condenser une idée par la nominalisation dans la presse et les essais",
        "Analyser la critique médiatique, le patrimoine historique et les enjeux de santé publique",
      ],
      grammarPoints: [
        {
          title: "Propositions temporelles : subjonctif vs indicatif (B2)",
          rule: "Antériorité (« avant que… ne », « en attendant que », « jusqu'à ce que ») → SUBJONCTIF. Simultanéité (« pendant que », « tandis que ») et postériorité (« après que », « dès que ») → INDICATIF.",
          exampleFr: "« Il faut vérifier la source avant que la rumeur ne se propage, mais dès que l'enquête paraît, les lecteurs y voient plus clair. »",
          bookSource: "Édito B2 (4e éd.) · Unité 8 (p. 118)",
        },
        {
          title: "La nominalisation et la critique médiatique",
          rule: "Transformer une phrase verbale en groupe nominal densifie le style écrit : « Le public se méfie des chaînes d'info » → « La méfiance croissante du public envers l'information en continu ».",
          exampleFr: "« La multiplication des infox appelle un renforcement de l'esprit critique. »",
          bookSource: "Édito B2 (4e éd.) · Unité 7 (p. 110)",
        },
      ],
      grammarMicroChecks: [
        {
          id: "b2-3-mc1",
          prompt: "Mode après « avant que » :",
          sentence: "Protégeons ce monument historique avant qu'il ne ________ trop tard.",
          options: ["est", "soit", "sera"],
          correctIndex: 1,
          explanation: "« Avant que (+ ne explétif) » exige toujours le subjonctif : « soit ».",
        },
        {
          id: "b2-3-mc2",
          prompt: "Concession soutenue avec « avoir beau + infinitif » :",
          sentence: "Les chercheurs ________ alerter sur la sédentarité, les écrans restent omniprésents.",
          options: ["ont beau", "sont beaux", "font beau"],
          correctIndex: 0,
          explanation: "« Avoir beau + infinitif » = « même si / bien que » (très idiomatique et apprécié au DELF B2).",
        },
      ],
      keyVocabulary: [
        { fr: "le patrimoine culturel", en: "cultural heritage" },
        { fr: "l'esprit critique", en: "critical thinking" },
        { fr: "la sédentarité", en: "sedentary lifestyle" },
        { fr: "la prévention", en: "preventive healthcare" },
        { fr: "avoir beau (+ inf.)", en: "no matter how much / although" },
        { fr: "en dépit de (+ nom)", en: "in spite of / despite (formal)" },
      ],
      phoneticsTip: "Maîtrisez le « ne » explétif après « avant que » (« avant qu'il ne soit trop tard ») : il n'a pas de valeur négative, mais signe un français élégant de niveau B2.",
      listeningLab: {
        title: "Faut-il reconstruire les monuments historiques à l'identique ?",
        context: "Débat d'historiens et d'architectes (Édito B2 · Unité 5 · p. 77)",
        sourceBook: "Édito B2 (4e éd.) · Unité 5 & DELF B2 CO",
        transcript: [
          {
            speaker: "Animatrice",
            textFr: "Après un incendie ou une dégradation, faut-il restaurer un monument exactement comme autrefois ou oser une touche contemporaine ?",
          },
          {
            speaker: "Architecte",
            textFr: "En dépit des polémiques, l'histoire montre que les grandes cathédrales ont toujours évolué au fil des siècles ! Chaque époque y a laissé son empreinte.",
          },
          {
            speaker: "Historienne",
            textFr: "Vous avez beau défendre la créativité moderne, les citoyens sont profondément attachés à la silhouette familière de leur patrimoine. Avant qu'on ne modifie un édifice emblématique, une consultation publique est indispensable.",
          },
        ],
        questions: [
          {
            id: "b2-3-l1",
            prompt: "Quel argument l'architecte avance-t-il en faveur d'une touche contemporaine ?",
            options: [
              "C'est toujours beaucoup moins cher",
              "Les monuments ont historiquement évolué à chaque époque",
              "Les anciens matériaux n'existent plus",
            ],
            correctIndex: 1,
            explanation: "« les grandes cathédrales ont toujours évolué au fil des siècles ! Chaque époque y a laissé son empreinte. »",
          },
          {
            id: "b2-3-l2",
            prompt: "Que réclame l'historienne avant toute transformation moderne ?",
            options: [
              "Une consultation publique",
              "Un vote secret d'architectes uniquement",
              "La démolition de l'ancien bâtiment",
            ],
            correctIndex: 0,
            explanation: "« Avant qu'on ne modifie un édifice emblématique, une consultation publique est indispensable. »",
          },
          {
            id: "b2-3-l3",
            prompt: "Quelle nuance exprime « Vous avez beau défendre… » ?",
            options: [
              "Une concession (« Même si vous défendez… »)",
              "Une admiration totale",
              "Une hypothèse future",
            ],
            correctIndex: 0,
            explanation: "« Avoir beau + infinitif » marque la concession polie mais ferme dans un débat.",
          },
        ],
      },
      readingTest: {
        title: "Santé publique : le défi de la prévention face à la sédentarité",
        genre: "Éditorial Santé (Édito B2 · Unité 8 · p. 124)",
        sourceBook: "Édito B2 (4e éd.) · Unité 8",
        paragraphs: [
          "Les médecins ont beau répéter que l'activité physique quotidienne est la meilleure médecine préventive, nos modes de vie urbains nous maintiennent assis plus de huit heures par jour. En dépit des campagnes d'information, la sédentarité progresse chez les jeunes adultes autant que chez les salariés de bureau.",
          "C'est précisément l'aménagement de notre environnement qui doit évoluer avant que les maladies chroniques ne saturent les hôpitaux : multiplier les parcs accessibles, sécuriser les trajets cyclables et valoriser la prévention dès l'école apparaissent comme les leviers les plus efficaces.",
        ],
        glossary: [
          { term: "la médecine préventive", meaningEn: "preventive medicine" },
          { term: "en dépit de", meaningEn: "in spite of" },
          { term: "saturer", meaningEn: "to overwhelm / saturate" },
          { term: "un levier", meaningEn: "a lever / key driver" },
          { term: "l'aménagement", meaningEn: "urban planning / layout" },
        ],
        trueFalseItems: [
          {
            id: "b2-3-tf1",
            statement: "Les campagnes d'information ont réussi à faire reculer la sédentarité chez les jeunes adultes.",
            isTrue: false,
            justificationQuote: "« En dépit des campagnes d'information, la sédentarité progresse chez les jeunes adultes »",
            explanation: "Faux : malgré les campagnes, la sédentarité continue de progresser.",
          },
          {
            id: "b2-3-tf2",
            statement: "L'auteur estime que l'aménagement urbain joue un rôle majeur dans la santé publique.",
            isTrue: true,
            justificationQuote: "« C'est précisément l'aménagement de notre environnement qui doit évoluer… multiplier les parcs accessibles, sécuriser les trajets cyclables »",
            explanation: "Vrai : modifier l'environnement quotidien est présenté comme un levier clé.",
          },
        ],
        mcqItems: [
          {
            id: "b2-3-r1",
            prompt: "Combien d'heures par jour nos modes de vie urbains nous maintiennent-ils assis ?",
            options: ["Plus de huit heures", "Deux heures", "Quatre heures"],
            correctIndex: 0,
            explanation: "« nous maintiennent assis plus de huit heures par jour. »",
          },
          {
            id: "b2-3-r2",
            prompt: "Quelle structure de mise en relief ouvre le deuxième paragraphe ?",
            options: [
              "« C'est précisément… qui… »",
              "« Bien que… »",
              "« Au cas où… »",
            ],
            correctIndex: 0,
            explanation: "« C'est précisément l'aménagement de notre environnement qui doit évoluer… »",
          },
        ],
      },
      writingLab: {
        taskType: "Article de presse analytique — DELF B2 (200–250 mots)",
        sourceBook: "Édito B2 (4e éd.) · Unités 7–8",
        promptFr:
          "Les pouvoirs publics doivent-ils investir davantage dans la prévention (sport, éducation aux médias, alimentation saine) plutôt que d'attendre que les crises surviennent ? Rédigez un éditorial B2 utilisant au moins une proposition temporelle au subjonctif (« avant que… ne », « jusqu'à ce que ») et une concession soutenue (« en dépit de », « avoir beau »).",
        promptHint: "Objectif DELF B2 : ≥ 200 mots, nominalisation, « avant que / jusqu'à ce que + subjonctif » + « en dépit de / avoir beau ».",
        minWords: 200,
        targetGrammarLabel: "Temporelles (avant que / jusqu'à ce que + subj.) & Concession (en dépit de / avoir beau)",
        targetGrammarPatterns: [
          "(avant que|jusqu'à ce que|en attendant que)",
          "(en dépit de|avoir beau|ont beau|a beau|bien que|néanmoins)",
        ],
        connectorChips: [
          { label: "En dépit de…", insertText: "En dépit de ", category: "Contraste" },
          { label: "Avant que… ne + subj.", insertText: "avant qu'il ne soit ", category: "Structure" },
          { label: "Les experts ont beau…", insertText: "Les experts ont beau rappeler que ", category: "Contraste" },
          { label: "C'est précisément… qui", insertText: "C'est précisément ", category: "Opinion" },
          { label: "Par conséquent,", insertText: "Par conséquent, ", category: "Cause/But" },
        ],
        sampleModelFr:
          "En matière de santé publique comme d'éducation aux médias, nos sociétés ont longtemps privilégié la réaction dans l'urgence plutôt que l'anticipation. Pourtant, les spécialistes ont beau alerter depuis des années sur le coût humain et financier de cette approche, les budgets dédiés à la prévention demeurent souvent insuffisants.\n\nEn dépit des progrès remarquables de la médecine moderne, la progression des maladies liées au stress et à la sédentarité démontre qu'il faut agir bien en amont. C'est précisément l'éducation dès le plus jeune âge — à l'alimentation équilibrée, au sport quotidien et à l'esprit critique face aux écrans — qui permet de bâtir une société plus résiliente.\n\nIl est donc urgent de réorienter nos priorités collectives avant que nos systèmes de santé ne soient durablement saturés. Certes, les bénéfices de la prévention ne se mesurent pas toujours à court terme, ce qui explique parfois l'hésitation des décideurs. Néanmoins, investir durablement dans le bien-être quotidien jusqu'à ce que ces habitudes deviennent naturelles constitue le choix le plus lucide et le plus humain pour les générations futures.",
      },
      speakingMiniTask: {
        title: "Débattre de la prévention en santé & des médias",
        delfPart: "Défense d'un point de vue (DELF B2)",
        roleplayScenario:
          "L'examinateur soutient que la santé relève uniquement de la responsabilité individuelle. Nuancez son point de vue avec « En dépit de… » et « C'est précisément… qui… ».",
        aiOpeningFr:
          "Chacun est libre de manger ce qu'il veut et de passer le temps qu'il souhaite devant les écrans ! Pourquoi l'État devrait-il intervenir dans nos habitudes quotidiennes ?",
        aiFollowUpFr:
          "Ne craignez-vous pas qu'une prévention trop présente soit perçue comme moralisatrice par les citoyens ?",
        targetExpressions: [
          "En dépit de la liberté individuelle, l'environnement joue un rôle majeur",
          "Les médecins ont beau prévenir…",
          "Il faut agir avant que les problèmes ne s'aggravent",
          "C'est précisément l'éducation qui permet un choix éclairé",
        ],
      },
    },
    questions: [
      {
        id: "b2-u58-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B2",
        topic: "Temporelle « jusqu'à ce que » + subjonctif",
        sourceBook: "Édito B2 (4e éd.) · Unité 8 (p. 118)",
        prompt: "Conjuguez « comprendre » après « jusqu'à ce que » :",
        frenchContext: "« L'association poursuivra sa campagne jusqu'à ce que le public ________ l'importance du dépistage. »",
        options: ["comprend", "comprenne", "comprendra", "comprenait"],
        acceptedAnswers: ["comprenne"],
        displayAnswer: "comprenne",
        explanation: "« Jusqu'à ce que » (comme « avant que ») exige toujours le subjonctif → « comprenne ».",
      },
      {
        id: "b2-u58-q2",
        type: "typing",
        skill: "Vocabulary",
        level: "B2",
        topic: "Nominalisation éditoriale (croître)",
        sourceBook: "Édito B2 (4e éd.) · Unité 7 (p. 110)",
        prompt: "Tapez le nom féminin issu du verbe « croître » (utilisé en économie/presse) :",
        frenchContext: "« La ________ des plateformes vidéo transforme le journalisme contemporain. »",
        acceptedAnswers: ["croissance"],
        displayAnswer: "croissance",
        explanation: "Croître → « la croissance ».",
      },
      {
        id: "b2-u58-q3",
        type: "mcq",
        skill: "Grammar",
        level: "B2",
        topic: "Concession soutenue « en dépit de »",
        sourceBook: "Grammaire Progressive Avancé B1–B2",
        prompt: "Complétez devant le groupe nominal « ses faibles ressources » :",
        frenchContext: "« ________ ses faibles ressources, ce journal indépendant publie des enquêtes remarquables. »",
        options: ["Bien que", "En dépit de", "Quoique", "Pourtant"],
        acceptedAnswers: ["En dépit de"],
        displayAnswer: "En dépit de",
        explanation: "« En dépit de + nom » est l'équivalent soutenu de « malgré ».",
      },
      {
        id: "b2-u58-q4",
        type: "typing",
        skill: "Grammar",
        level: "B2",
        topic: "Expression de concession « avoir beau »",
        sourceBook: "Modern French Grammar Workbook · Concession",
        prompt: "Complétez l'expression idiomatique de concession (sujet : nous, 2 mots) :",
        frenchContext: "« Nous ________ multiplier les vérifications, les rumeurs circulent toujours très vite. »",
        acceptedAnswers: ["avons beau"],
        displayAnswer: "avons beau",
        explanation: "« Nous avons beau + infinitif » = « Même si nous multiplions… ».",
      },
    ],
  },

  // ==================== MODULE 4 · UNITÉS 9–12 (pp. 131–190) ====================
  {
    stageId: "stage-b2-4",
    level: "B2",
    title: "Édito B2 · Unités 9–12 : Société, Langue, Science & Arts",
    subtitle: "Passif avancé, Francophonie, Futur antérieur, Participe présent & Adjectif verbal (pp. 131–190)",
    primarySkill: "Speaking",
    interactive: {
      stageId: "stage-b2-4",
      level: "B2",
      unitLabel: "Édito B2 (4e éd.) · Unités 9–12",
      bookTitle: "Édito B2 (4e édition, Didier) + Grammaire Progressive Avancé",
      pageRange: "pp. 131–190",
      driveUrl: DRIVE_BOOKS.editoB2.url,
      workbookRefs: [
        {
          title: DRIVE_BOOKS.editoB2.title,
          chapterHint: "U9 Richesse en partage · U10 Parlez-vous français ? · U11 Science · U12 Force des arts",
          url: DRIVE_BOOKS.editoB2.url,
        },
        {
          title: DRIVE_BOOKS.grammaireProgAvance.title,
          chapterHint: "Participe présent vs Adjectif verbal & Tournures passives impersonnelles",
          url: DRIVE_BOOKS.grammaireProgAvance.url,
        },
      ],
      communicationGoals: [
        "Distinguer participe présent (invariable) et adjectif verbal (variable, parfois orthographe différente)",
        "Maîtriser les alternatives élégantes au passif (« se faire + inf. », « se voir + inf. », passif pronominal)",
        "Débattre des enjeux scientifiques, linguistiques et artistiques au niveau DELF B2 complet",
      ],
      grammarPoints: [
        {
          title: "Participe présent (invariable) vs Adjectif verbal (accordé)",
          rule: "Le participe présent exprime une action (souvent suivi d'un complément) et reste INVARIABLE : « Des artistes provoquant le débat ». L'adjectif verbal exprime une qualité et s'accorde (parfois avec changement d'orthographe : convainquant → convaincant, négligeant → négligent).",
          exampleFr: "« Des arguments convaincants, convainquant même les plus sceptiques. »",
          bookSource: "Grammaire Progressive Avancé B1–B2 + Édito B2 U12",
        },
        {
          title: "Alternatives élégantes à la voix passive (B2)",
          rule: "Pour éviter des passifs lourds (« a été récompensée par… »), le français soutenu utilise « se voir + infinitif », « se faire + infinitif » ou la forme pronominale passive (« cette œuvre se lit facilement »).",
          exampleFr: "« Cette jeune chercheuse s'est vu attribuer un prix international pour ses travaux. »",
          bookSource: "Édito B2 (4e éd.) · Unité 9 (p. 134)",
        },
      ],
      grammarMicroChecks: [
        {
          id: "b2-4-mc1",
          prompt: "Distinction orthographique B2 (adjectif verbal variable) :",
          sentence: "L'oratrice a présenté des preuves particulièrement ________.",
          options: ["convainquantes", "convaincantes", "convainquant"],
          correctIndex: 1,
          explanation: "L'adjectif verbal de « convaincre » s'écrit avec « c » (sans « qu ») et s'accorde → « convaincantes ».",
        },
        {
          id: "b2-4-mc2",
          prompt: "Passif pronominal naturel en français :",
          sentence: "Dans les pays francophones, les accents régionaux ________ avec de plus en plus de fierté.",
          options: ["se revendiquent", "sont revendiquant", "se sont revendiqué"],
          correctIndex: 0,
          explanation: "Le passif pronominal (« se revendiquent ») exprime élégamment « sont revendiqués ».",
        },
      ],
      keyVocabulary: [
        { fr: "la glottophobie", en: "accent / linguistic discrimination" },
        { fr: "l'intelligence artificielle générative", en: "generative AI" },
        { fr: "l'éthique scientifique", en: "scientific ethics" },
        { fr: "susciter l'émotion", en: "to evoke emotion" },
        { fr: "un chef-d'œuvre", en: "a masterpiece" },
        { fr: "remettre en cause", en: "to call into question" },
      ],
      phoneticsTip: "Dans votre exposé final B2, variez le rythme : ralentissez légèrement sur votre problématique et votre conclusion pour marquer votre autorité discursive.",
      listeningLab: {
        title: "Les accents en français : richesse culturelle ou discrimination ?",
        context: "Podcast linguistique (Édito B2 · Unité 10 · p. 147)",
        sourceBook: "Édito B2 (4e éd.) · Unité 10 & DELF B2 CO",
        transcript: [
          {
            speaker: "Animatrice",
            textFr: "Dans notre podcast « Parlez-vous français ? », le linguiste Philippe Blanchet évoque la « glottophobie », c'est-à-dire la discrimination liée à l'accent.",
          },
          {
            speaker: "Linguiste",
            textFr: "En France, on a longtemps valorisé un seul accent parisien standard, reléguant les accents régionaux ou francophones du Sud, de Belgique ou d'Afrique au second plan — y compris à la télévision ou en entretien d'embauche.",
          },
          {
            speaker: "Animatrice",
            textFr: "Les mentalités évoluent-elles aujourd'hui ?",
          },
          {
            speaker: "Linguiste",
            textFr: "Heureusement, oui ! De plus en plus de journalistes et d'artistes revendiquent leur accent comme une part légitime de leur identité. Une langue vivante ne peut que s'appauvrir si l'on impose une prononciation uniforme.",
          },
        ],
        questions: [
          {
            id: "b2-4-l1",
            prompt: "Que désigne le terme « glottophobie » ?",
            options: [
              "La peur d'apprendre une langue étrangère",
              "La discrimination fondée sur l'accent ou la façon de parler",
              "L'oubli des règles d'orthographe",
            ],
            correctIndex: 1,
            explanation: "« la discrimination liée à l'accent ».",
          },
          {
            id: "b2-4-l2",
            prompt: "Dans quels contextes cette discrimination se manifeste-t-elle selon le linguiste ?",
            options: [
              "Uniquement dans les manuels scolaires anciens",
              "Notamment à la télévision et en entretien d'embauche",
              "Seulement en dehors de France",
            ],
            correctIndex: 1,
            explanation: "« y compris à la télévision ou en entretien d'embauche. »",
          },
          {
            id: "b2-4-l3",
            prompt: "Quelle conviction conclut son intervention ?",
            options: [
              "Une langue vivante s'appauvrit si l'on impose une prononciation uniforme",
              "Tous les francophones devraient adopter le même accent",
              "Les accents régionaux vont disparaître d'ici dix ans",
            ],
            correctIndex: 0,
            explanation: "« Une langue vivante ne peut que s'appauvrir si l'on impose une prononciation uniforme. »",
          },
        ],
      },
      readingTest: {
        title: "L'intelligence artificielle peut-elle remplacer la sensibilité artistique ?",
        genre: "Tribune culturelle (Édito B2 · Unités 11–12)",
        sourceBook: "Édito B2 (4e éd.) · Unités 11–12",
        paragraphs: [
          "Capables de composer une symphonie ou de générer un tableau en quelques secondes, les intelligences artificielles bouleversent le monde de la création. Certains observateurs y voient un outil fascinant permettant aux artistes d'explorer des formes inédites, tandis que d'autres s'inquiètent de voir le droit d'auteur remis en cause.",
          "Toutefois, créer une œuvre ne se résume pas à combiner statistiquement des styles existants : l'art naît d'une expérience vécue, d'une vulnérabilité et d'un regard singulier sur notre époque. Tant que le public cherchera dans un livre ou un tableau la trace d'une conscience humaine, la sensibilité de l'artiste demeurera irremplaçable.",
        ],
        glossary: [
          { term: "bouleverser", meaningEn: "to disrupt / turn upside down" },
          { term: "inédit(e)", meaningEn: "unprecedented / brand-new" },
          { term: "le droit d'auteur", meaningEn: "copyright" },
          { term: "singulier(ère)", meaningEn: "unique / distinctive" },
          { term: "demeurer", meaningEn: "to remain (formal)" },
        ],
        trueFalseItems: [
          {
            id: "b2-4-tf1",
            statement: "Selon l'auteur, l'art consiste essentiellement à combiner statistiquement des styles passés.",
            isTrue: false,
            justificationQuote: "« créer une œuvre ne se résume pas à combiner statistiquement des styles existants : l'art naît d'une expérience vécue »",
            explanation: "Faux : il oppose justement le calcul statistique à l'expérience humaine vécue.",
          },
          {
            id: "b2-4-tf2",
            statement: "Certains professionnels s'inquiètent des conséquences de l'IA sur le droit d'auteur.",
            isTrue: true,
            justificationQuote: "« tandis que d'autres s'inquiètent de voir le droit d'auteur remis en cause. »",
            explanation: "Vrai : le texte mentionne explicitement l'inquiétude sur le droit d'auteur.",
          },
        ],
        mcqItems: [
          {
            id: "b2-4-r1",
            prompt: "Quel aspect positif de l'IA dans l'art certains observateurs soulignent-ils ?",
            options: [
              "Un outil permettant d'explorer des formes inédites",
              "La suppression des musées",
              "La fin de l'apprentissage musical",
            ],
            correctIndex: 0,
            explanation: "« un outil fascinant permettant aux artistes d'explorer des formes inédites. »",
          },
          {
            id: "b2-4-r2",
            prompt: "Pourquoi l'artiste humain reste-t-il irremplaçable d'après la conclusion ?",
            options: [
              "Parce que les ordinateurs sont trop lents",
              "Parce que le public cherche la trace d'une conscience et d'une expérience humaines",
              "Parce que l'IA ne peut pas générer d'images",
            ],
            correctIndex: 1,
            explanation: "« Tant que le public cherchera… la trace d'une conscience humaine, la sensibilité de l'artiste demeurera irremplaçable. »",
          },
        ],
      },
      writingLab: {
        taskType: "Tribune d'opinion — DELF B2 Finale (220–250 mots)",
        sourceBook: "Édito B2 (4e éd.) · Unités 11–12",
        promptFr:
          "Faut-il encadrer strictement l'intelligence artificielle dans les domaines de l'art, de l'éducation et de la médecine ? Rédigez une tribune argumentée de niveau DELF B2 complet (≥ 220 mots) intégrant un adjectif verbal ou participe présent et une tournure passive élégante.",
        promptHint: "Objectif DELF B2 officiel : ≥ 220 mots, problématique claire, nuances, exemples concrets et conclusion ouverte.",
        minWords: 220,
        targetGrammarLabel: "Participe présent / Adjectif verbal & Tournure passive / Connecteurs B2",
        targetGrammarPatterns: [
          "\\b[a-zà-ÿ]{4,}(ant|ante|ants|antes)\\b",
          "(se voit|se voient|se fait|est encadrée|doit être|certes|toutefois|néanmoins|en définitive)",
        ],
        connectorChips: [
          { label: "D'emblée,", insertText: "D'emblée, ", category: "Structure" },
          { label: "Certes… néanmoins", insertText: "Certes, … néanmoins ", category: "Contraste" },
          { label: "Permettant de…", insertText: "permettant de ", category: "Cause/But" },
          { label: "En revanche,", insertText: "En revanche, ", category: "Contraste" },
          { label: "En définitive,", insertText: "En définitive, ", category: "Structure" },
        ],
        sampleModelFr:
          "L'essor fulgurant de l'intelligence artificielle soulève aujourd'hui une question décisive : jusqu'où devons-nous encadrer cette technologie sans brider l'innovation ? D'emblée, il convient de reconnaître les progrès impressionnants qu'elle offre déjà à la médecine et à l'éducation.\n\nCertes, en médecine, des algorithmes analysant des milliers d'imageries permettent de dépister certaines pathologies plus tôt et d'épauler efficacement les praticiens. Dans l'apprentissage des langues, ces outils personnalisés favorisent la pratique quotidienne. Néanmoins, laisser ces systèmes évoluer sans cadre éthique précis comporte des risques majeurs : atteintes au droit d'auteur des artistes, diffusion de biais invisibles et dépendance intellectuelle des étudiants.\n\nEn revanche, une régulation intelligente ne signifie pas interdire le progrès. En exigeant la transparence sur les données utilisées et en garantissant qu'une décision médicale ou pédagogique demeure supervisée par un être humain, la société protège ce qu'elle a de plus précieux : la responsabilité et l'empathie.\n\nEn définitive, encadrer l'intelligence artificielle dès maintenant est la condition indispensable pour qu'elle reste un outil au service de l'humain et non son substitut.",
      },
      speakingMiniTask: {
        title: "Grand Oral B2 : Progrès scientifique, éthique & créativité",
        delfPart: "Exposé & Débat final (DELF B2)",
        roleplayScenario:
          "Vous passez l'épreuve orale du DELF B2. Présentez une position équilibrée sur la place de l'IA dans la création artistique ou la médecine, puis répondez aux questions de l'examinateur.",
        aiOpeningFr:
          "Bonjour Amira, bienvenue à cette simulation DELF B2 ! Pensez-vous que l'intelligence artificielle menace la créativité humaine ou qu'elle peut au contraire l'enrichir ?",
        aiFollowUpFr:
          "Vous mentionnez la transparence et l'éthique : à votre avis, qui doit fixer ces limites — les États, les entreprises technologiques ou les citoyens eux-mêmes ?",
        targetExpressions: [
          "D'emblée, il convient de nuancer ce débat",
          "Certes, ces outils offrent des perspectives inédites, néanmoins…",
          "C'est une question d'éthique autant que de technologie",
          "En définitive, l'humain doit rester au centre de la décision",
        ],
      },
    },
    questions: [
      {
        id: "b2-u912-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B2",
        topic: "Participe présent vs Adjectif verbal",
        sourceBook: "Grammaire Progressive Avancé B1–B2",
        prompt: "Choisissez la forme variable correcte (adjectif verbal) :",
        frenchContext: "« Ses explications sont très ________ sur le plan scientifique. »",
        options: ["convainquantes", "convaincantes", "convainquant", "convaincant"],
        acceptedAnswers: ["convaincantes"],
        displayAnswer: "convaincantes",
        explanation: "Adjectif verbal féminin pluriel de « convaincre » → « convaincantes ».",
      },
      {
        id: "b2-u912-q2",
        type: "typing",
        skill: "Grammar",
        level: "B2",
        topic: "Participe présent invariable",
        sourceBook: "Édito B2 (4e éd.) · Unité 12",
        prompt: "Tapez le participe présent invariable de « savoir » :",
        frenchContext: "« ________ que l'exposition fermait bientôt, nous avons réservé nos places en ligne. »",
        acceptedAnswers: ["Sachant", "sachant"],
        displayAnswer: "Sachant",
        explanation: "Participe présent irrégulier de « savoir » = « sachant » (invariable).",
      },
      {
        id: "b2-u912-q3",
        type: "mcq",
        skill: "Vocabulary",
        level: "B2",
        topic: "Registre soutenu (remettre en cause)",
        sourceBook: "Édito B2 (4e éd.) · Unité 11",
        prompt: "Quelle locution verbale soutenue signifie « to question / challenge » ?",
        frenchContext: "« Cette découverte scientifique ________ plusieurs hypothèses anciennes. »",
        options: ["remet en cause", "met en retard", "prend en compte", "tient en compte"],
        acceptedAnswers: ["remet en cause"],
        displayAnswer: "remet en cause",
        explanation: "« Remettre en cause / remettre en question » est indispensable dans l'argumentation B2.",
      },
      {
        id: "b2-u912-q4",
        type: "typing",
        skill: "Writing",
        level: "B2",
        topic: "Alternative au passif (« se voir »)",
        sourceBook: "Édito B2 (4e éd.) · Unité 9 (p. 134)",
        prompt: "Complétez la tournure passive élégante (verbe « voir » au présent, 2 mots) :",
        frenchContext: "« Cette romancière ________ attribuer le prix Goncourt des lycéens. »",
        acceptedAnswers: ["se voit"],
        displayAnswer: "se voit",
        explanation: "« Se voir + infinitif » remplace élégamment le passif (« reçoit / s'est vu attribuer »).",
      },
    ],
  },
];

export const EDITO_B2_QUESTIONS: PracticeQuestion[] =
  EDITO_B2_INTERACTIVE_UNITS.flatMap((u) => u.questions);

export function getEditoB2InteractiveLesson(
  stageId: string
): InteractiveLessonContent | undefined {
  return EDITO_B2_INTERACTIVE_UNITS.find((u) => u.stageId === stageId)
    ?.interactive;
}
