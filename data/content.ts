export const defaultLocale = "fr";
export const supportedLocales = [defaultLocale] as const;

export type SiteLocale = (typeof supportedLocales)[number];

export const siteContent = {
  fr: {
    seo: {
      homeTitle: "Nova — Assistance au mouvement pour la prière",
      description:
        "Nova développe un prototype de dispositif d’assistance au mouvement conçu pour accompagner certains gestes de la prière avec confort, stabilité et dignité.",
    },
    brand: {
      name: "Nova",
      shortDescription:
        "Nova développe un prototype de dispositif d’assistance au mouvement conçu pour accompagner certains gestes de la prière avec confort, stabilité et dignité.",
      status: "Prototype en développement",
    },
    cta: {
      primary: "Nous contacter",
      secondaryDevice: "Découvrir le dispositif",
      secondaryFunctioning: "Comprendre le fonctionnement",
    },
    contact: {
      email: "contact@nova-placeholder.fr",
      location: "Coordonnées officielles à confirmer",
      responseTime: "Réponse de l’équipe sous réserve de disponibilité du prototype.",
    },
    safety: {
      mandatoryNotice:
        "Nova est actuellement un prototype en développement. Les informations présentées sur ce site ne constituent pas un avis médical et ne remplacent pas l’accompagnement d’un professionnel de santé.",
      faqMedicalAnswer:
        "Nova est actuellement présenté comme un prototype d’assistance au mouvement. Il n’est pas présenté comme un dispositif médical certifié et ne remplace pas l’avis d’un professionnel de santé.",
    },
    home: {
      hero: {
        title:
          "Nova accompagne les mouvements de la prière avec confort, stabilité et dignité.",
        subtitle:
          "Un prototype de dispositif d’assistance au mouvement pensé pour accompagner la descente, la position assise et la remontée lors de la prière.",
      },
      problem: {
        title: "Quand certains mouvements deviennent plus difficiles",
        paragraphs: [
          "Pour certaines personnes, certains mouvements de la prière peuvent demander davantage d’attention, de préparation et de confiance, en particulier autour des transitions au niveau des genoux.",
          "Nova est né pour explorer une assistance respectueuse, progressive et centrée sur ces moments précis : descendre, rester assis, se stabiliser puis remonter.",
        ],
      },
      solution: {
        title: "Une assistance pensée comme un accompagnement, pas comme un remplacement",
        description:
          "Nova développe un prototype de dispositif externe d’assistance au mouvement. La présentation V1 met en avant une intention simple : accompagner certaines transitions de la prière avec plus de stabilité, de confort et de confiance.",
        cards: [
          {
            title: "Assistance au mouvement",
            description:
              "Le prototype vise à accompagner certaines transitions sans remplacer l’intention ni le mouvement de l’utilisateur.",
          },
          {
            title: "Confort et stabilité",
            description:
              "L’approche cherche à rendre les transitions plus progressives, plus lisibles et plus rassurantes.",
          },
          {
            title: "Respect de la pratique",
            description:
              "Nova est pensé autour d’un besoin concret lié à la prière, avec une attention portée à la dignité et à la confiance.",
          },
          {
            title: "Prototype en développement",
            description:
              "La solution est encore en phase de structuration. Les usages, validations et démonstrations restent à préciser.",
          },
        ],
      },
      benefits: {
        title: "Une expérience pensée autour des transitions clés",
        description:
          "La page d’accueil met en avant les gestes concernés avec un langage simple, lisible et adapté à une présentation auprès de partenaires, mentors ou utilisateurs potentiels.",
        items: [
          {
            title: "Descente plus progressive",
            description:
              "Le prototype explore un accompagnement plus graduel lors du passage vers le bas du mouvement.",
          },
          {
            title: "Position assise plus stable",
            description:
              "La phase assise est présentée comme un moment où le confort et la stabilité doivent rester centraux.",
          },
          {
            title: "Remontée plus contrôlée",
            description:
              "La remontée est décrite comme une transition à accompagner avec continuité et confiance.",
          },
          {
            title: "Confiance et dignité",
            description:
              "Nova garde une approche humaine, respectueuse et claire sur son état de développement.",
          },
        ],
      },
      prototype: {
        title: "Un prototype présenté avec transparence",
        description:
          "L’accueil présente Nova comme un prototype en développement, non commercialisé pour le moment, avec une communication volontairement prudente.",
        highlights: [
          "Les futurs visuels du prototype pourront être intégrés sans modifier l’architecture.",
          "Les spécifications provisoires donnent un cadre clair aux prochaines itérations.",
          "Le discours reste volontairement sobre pour préserver la crédibilité du projet.",
        ],
      },
      safetyPreview: {
        title: "Une communication prudente, lisible et responsable",
        description:
          "Nova présente clairement l’état du prototype, ses limites actuelles et le cadre de prudence à respecter.",
      },
      faqPreview: {
        title: "Réponses claires aux premières questions",
        description:
          "La FAQ courte clarifie le statut du prototype, sa disponibilité et la manière de contacter l’équipe.",
      },
      finalCta: {
        title: "Ouvrir une discussion sérieuse autour du prototype",
        description:
          "Nova dispose maintenant d’une page d’accueil claire pour partager son avancement, recueillir des retours et préparer la suite du développement.",
      },
    },
    dispositif: {
      eyebrow: "Prototype en développement",
      title: "Le dispositif Nova",
      description:
        "Un prototype d’assistance au mouvement conçu pour accompagner certaines transitions de la prière avec confort, stabilité et dignité.",
      overview: [
        "Nova développe un dispositif externe d’assistance au mouvement. Le prototype vise à accompagner certains gestes de la prière, notamment les transitions qui sollicitent fortement les genoux : la descente, la position au sol et la remontée.",
        "Le but n’est pas de remplacer le mouvement de l’utilisateur, mais d’explorer une assistance progressive et contrôlée pour améliorer la confiance pendant ces transitions.",
      ],
      objectives: [
        {
          title: "Accompagner la descente",
          description:
            "Aider l’utilisateur à aborder la transition vers le sol avec plus de contrôle.",
        },
        {
          title: "Stabiliser certaines postures",
          description:
            "Explorer une assistance qui favorise une posture plus stable pendant les moments exigeants.",
        },
        {
          title: "Aider la remontée",
          description:
            "Accompagner progressivement le retour vers la position debout.",
        },
      ],
      components: [
        {
          title: "Structure externe d’assistance",
          description:
            "Une base générale pensée pour accompagner certaines transitions sans se substituer à l’utilisateur.",
        },
        {
          title: "Zone d’accompagnement du genou",
          description:
            "Une zone dédiée à l’accompagnement des phases qui sollicitent davantage le genou.",
        },
        {
          title: "Système d’ajustement",
          description:
            "Des réglages provisoires sont envisagés pour adapter la mise en place et l’accompagnement.",
        },
        {
          title: "Support de confort",
          description:
            "Des éléments de contact et de maintien pourront évoluer avec les retours utilisateurs.",
        },
        {
          title: "Mécanisme d’assistance",
          description:
            "Une approche générale d’accompagnement de la descente et de la remontée, encore en évolution.",
        },
      ],
      componentsNote:
        "Les détails techniques pourront évoluer avec les prochaines itérations du prototype.",
      movements: [
        {
          title: "Position debout",
          description:
            "L’utilisateur se prépare au mouvement avec le dispositif positionné de manière stable.",
        },
        {
          title: "Descente progressive",
          description:
            "Le prototype explore un accompagnement plus contrôlé pendant la transition vers le sol.",
        },
        {
          title: "Position au sol",
          description:
            "La phase basse reste centrée sur le confort, la dignité et la stabilité recherchée.",
        },
        {
          title: "Remontée accompagnée",
          description:
            "Le retour vers la position debout est pensé comme une transition progressive.",
        },
      ],
      comfort: {
        description:
          "Le prototype est encore en développement. Les choix de confort, d’ajustement et de matériaux pourront évoluer avec les tests et les retours utilisateurs.",
        points: [
          "Ajustement à l’utilisateur",
          "Mise en place simple",
          "Design pensé pour un usage respectueux",
          "Discrétion et stabilité recherchées",
        ],
      },
      prototypeState: {
        title: "État actuel du prototype",
        description:
          "Nova est actuellement au stade de prototype. L’équipe travaille sur la conception, l’amélioration du mécanisme d’assistance et la validation progressive de l’expérience utilisateur.",
        availability: "Non commercialisé pour le moment",
        steps: ["Conception initiale", "Prototype fonctionnel", "Tests et améliorations"],
      },
      limits: {
        title: "Limites actuelles",
        description:
          "Le prototype Nova est en développement. Il n’est pas encore commercialisé et ses performances doivent encore être testées, améliorées et validées.",
        points: [
          "Prototype non commercialisé",
          "Tests utilisateurs à prévoir",
          "Conception encore évolutive",
          "Ne remplace pas un avis médical",
          "Usage final à confirmer après validation",
        ],
      },
      finalCta: {
        title: "Vous souhaitez en savoir plus sur le dispositif ?",
        description:
          "Contactez l’équipe Nova pour poser une question, partager un besoin ou discuter d’une collaboration.",
      },
      visual: {
        label: "Visuel prototype à intégrer",
        note:
          "Aucun visuel produit réel n’est encore disponible dans le dossier public du projet.",
        },
    },
    fonctionnement: {
      eyebrow: "Prototype en développement",
      title: "Comment fonctionne Nova ?",
      description:
        "Nova explore une assistance progressive du mouvement pour accompagner certaines transitions de la prière, notamment la descente, la position au sol et la remontée.",
      visual: {
        label: "Principe de mouvement",
        note:
          "Le fonctionnement reste présenté à un niveau général en attendant les prochains visuels du prototype.",
      },
      principle: {
        title: "Une assistance pensée autour du mouvement réel",
        description:
          "Nova ne cherche pas à remplacer le mouvement de l’utilisateur. Le prototype vise à accompagner certaines transitions en apportant une assistance progressive, avec une attention particulière portée au contrôle, à la stabilité et au confort.",
        cards: [
          {
            title: "Accompagner",
            description:
              "Le prototype vise à soutenir certaines phases du mouvement sans remplacer l’action de l’utilisateur.",
          },
          {
            title: "Stabiliser",
            description:
              "L’objectif est d’explorer une aide qui apporte plus de contrôle pendant les transitions exigeantes.",
          },
          {
            title: "Respecter",
            description:
              "Le fonctionnement est pensé autour des gestes spécifiques de la prière et de la dignité de l’utilisateur.",
          },
        ],
      },
      movementPath: {
        title: "Un parcours en quatre étapes",
        description:
          "Nova se concentre sur les transitions qui sollicitent fortement les genoux pendant la prière.",
        steps: [
          {
            title: "Position debout",
            description:
              "L’utilisateur commence le mouvement de manière naturelle.",
          },
          {
            title: "Descente progressive",
            description:
              "Le prototype vise à accompagner la flexion et à rendre la transition plus contrôlée.",
          },
          {
            title: "Position au sol",
            description:
              "L’objectif est de favoriser une posture plus stable et confortable pendant les moments exigeants.",
          },
          {
            title: "Remontée accompagnée",
            description:
              "Le dispositif vise à soutenir progressivement le retour vers la position debout.",
          },
        ],
      },
      diagram: {
        title: "Un fonctionnement simple à comprendre",
        description:
          "Ce schéma présente le principe général du prototype. Les détails techniques pourront évoluer avec les prochaines itérations et les retours utilisateurs.",
        steps: [
          "Intention de mouvement",
          "Accompagnement mécanique",
          "Stabilisation",
          "Transition plus contrôlée",
        ],
      },
      targetedTransitions: {
        title: "Les transitions ciblées",
        description:
          "Le prototype Nova se concentre sur les moments où l’effort au niveau des genoux peut être plus important.",
        items: [
          "La descente vers le sol",
          "La position assise ou au sol",
          "La transition après la prosternation",
          "La remontée vers la position debout",
        ],
      },
      exclusions: {
        title: "Ce que Nova ne prétend pas faire",
        description:
          "Nova est un prototype en développement. Il ne remplace pas un avis médical, ne garantit pas une adaptation à chaque situation et n’est pas présenté comme une solution certifiée sur le plan médical.",
        points: [
          "Ne remplace pas un professionnel de santé",
          "Ne garantit pas une adaptation à tous les utilisateurs",
          "N’est pas commercialisé pour le moment",
          "Doit encore être testé et amélioré",
        ],
      },
      evolution: {
        title: "Un fonctionnement amené à évoluer",
        description:
          "Le prototype Nova est encore en phase de développement. Les choix mécaniques, ergonomiques et d’ajustement pourront évoluer avec les tests, les retours utilisateurs et les prochaines itérations du projet.",
        steps: [
          "Comprendre les besoins",
          "Tester le prototype",
          "Améliorer l’expérience utilisateur",
        ],
      },
      finalCta: {
        title: "Vous voulez comprendre Nova plus en détail ?",
        description:
          "Contactez l’équipe pour poser une question, discuter du prototype ou partager un besoin spécifique.",
      },
      legacySteps: [
        "L’utilisateur se prépare au mouvement.",
        "Le dispositif accompagne progressivement la descente.",
        "Il aide à maintenir une posture plus stable.",
        "Il accompagne la remontée.",
      ],
      limitations:
        "La V1 ne présente pas encore de paramètres techniques détaillés ni de démonstration réelle. Le fonctionnement reste volontairement expliqué à un niveau général.",
    },
    securite: {
      eyebrow: "Prototype en développement",
      title: "Sécurité et transparence",
      description:
        "Nova est développé avec une approche prudente : comprendre les besoins réels, tester progressivement le prototype et communiquer clairement ses limites.",
      visual: {
        label: "Approche sécurité",
        note: "La sécurité du prototype est présentée à un niveau général en attendant les prochaines validations.",
      },
      approach: {
        title: "Une approche centrée sur l\u0027utilisateur",
        description:
          "La sécurité commence par une compréhension précise des besoins, des contraintes et des limites du prototype. Nova adopte une démarche progressive afin d\u0027améliorer la solution étape par étape, sans présenter le prototype comme un produit finalisé.",
        cards: [
          {
            title: "Comprendre les besoins",
            description: "Identifier les mouvements difficiles et les situations d\u0027usage réelles.",
          },
          {
            title: "Tester progressivement",
            description:
              "Observer le comportement du prototype et améliorer son usage au fil des itérations.",
          },
          {
            title: "Communiquer clairement",
            description: "Présenter les capacités et les limites du prototype avec transparence.",
          },
        ],
      },
      prototypeStatus: {
        title: "Un prototype, pas un produit finalisé",
        description:
          "Nova est actuellement en phase de développement. Le dispositif n\u0027est pas commercialisé et ses caractéristiques peuvent encore évoluer selon les tests, les retours utilisateurs et les choix techniques futurs.",
        points: [
          "Non commercialisé pour le moment",
          "Conception encore évolutive",
          "Tests utilisateurs à prévoir",
          "Informations susceptibles d\u0027évoluer",
        ],
      },
      testing: {
        title: "Ce qui doit être évalué avec prudence",
        description:
          "Ces éléments doivent être observés et améliorés progressivement avant toute mise à disposition plus large.",
        items: [
          "Stabilité pendant les transitions",
          "Confort d\u0027utilisation",
          "Ajustement à différents utilisateurs",
          "Facilité de mise en place",
          "Accompagnement de la descente",
          "Accompagnement de la remontée",
        ],
      },
      limits: {
        title: "Limites actuelles du prototype",
        description:
          "À ce stade, Nova doit être présenté avec prudence. Le prototype permet d\u0027explorer une solution d\u0027assistance au mouvement, mais il ne doit pas être considéré comme une solution finalisée ou adaptée à chaque situation.",
        points: [
          "Prototype encore en développement",
          "Usage final à confirmer",
          "Performances à tester",
          "Adaptation à chaque utilisateur non garantie",
          "Accompagnement professionnel recommandé en cas de situation particulière",
        ],
      },
      warning: {
        title: "Information importante",
        text: "Nova est actuellement un prototype en développement. Les informations présentées sur ce site ne constituent pas un avis médical et ne remplacent pas l\u0027accompagnement d\u0027un professionnel de santé.",
        extra:
          "En cas de douleur, blessure, limitation importante ou situation médicale particulière, il est recommandé de consulter un professionnel qualifié avant d\u0027utiliser une solution d\u0027assistance au mouvement.",
      },
      transparency: {
        title: "Construire avec transparence",
        description:
          "L\u0027objectif de Nova est de continuer à améliorer le prototype en documentant clairement les avancées, les limites et les prochaines étapes du développement.",
        steps: [
          "Collecter les besoins",
          "Améliorer le prototype",
          "Organiser des retours utilisateurs",
          "Préparer les prochaines validations",
        ],
      },
      finalCta: {
        title: "Vous avez une question sur la sécurité ou l\u0027usage du prototype ?",
        description:
          "Contactez l\u0027équipe Nova pour obtenir plus d\u0027informations, partager un besoin ou discuter d\u0027une collaboration.",
      },
    },
    ressources: {
      eyebrow: "Ressources en préparation",
      title: "Ressources Nova",
      description:
        "Retrouvez les documents, supports de présentation et informations utiles pour mieux comprendre le prototype Nova et son état d\u0027avancement.",
      visual: {
        label: "Centre de ressources",
        note: "Les supports seront ajoutés progressivement à mesure que le projet avance.",
      },
      documents: {
        title: "Documents de présentation",
        description:
          "Les documents officiels de Nova seront ajoutés progressivement afin de présenter clairement le prototype, son fonctionnement, ses limites et son évolution.",
        items: [
          {
            title: "Brochure Nova",
            status: "Bientôt disponible",
            description:
              "Un support synthétique pour présenter la mission, le prototype et les objectifs du projet.",
          },
          {
            title: "Fiche d\u0027information",
            status: "Bientôt disponible",
            description:
              "Un document destiné à expliquer les éléments clés du dispositif et son état d\u0027avancement.",
          },
          {
            title: "Présentation du projet",
            status: "Bientôt disponible",
            description:
              "Un support destiné aux partenaires, mentors, incubateurs ou personnes souhaitant mieux comprendre Nova.",
          },
        ],
      },
      visuals: {
        title: "Visuels et démonstrations",
        description:
          "Les visuels du prototype, rendus et vidéos de démonstration seront intégrés au site lorsque les supports définitifs seront disponibles.",
        items: [
          {
            title: "Images du prototype",
            status: "À venir",
            description: "Photos et visuels du prototype en cours de préparation.",
          },
          {
            title: "Rendus ou maquettes",
            status: "À venir",
            description: "Représentations visuelles du concept et de la solution envisagée.",
          },
          {
            title: "Vidéo de démonstration",
            status: "À venir",
            description:
              "Une démonstration visuelle du prototype sera ajoutée lorsque le support sera disponible.",
          },
        ],
      },
      partners: {
        title: "Pour partenaires, mentors et incubateurs",
        description:
          "Nova peut partager des informations plus détaillées avec les personnes ou organisations intéressées par le développement du projet, l\u0027accompagnement entrepreneurial ou une collaboration.",
        items: [
          "Comprendre la mission",
          "Découvrir le prototype",
          "Discuter des besoins utilisateurs",
          "Explorer une collaboration",
        ],
      },
      faq: [
        {
          question: "Les documents sont-ils déjà disponibles ?",
          answer:
            "Les supports officiels sont en préparation et seront ajoutés progressivement.",
        },
        {
          question: "Peut-on demander plus d\u0027informations sur Nova ?",
          answer:
            "Oui, l\u0027équipe peut être contactée pour répondre à une question ou discuter du projet.",
        },
        {
          question: "Les visuels du prototype sont-ils définitifs ?",
          answer:
            "Les visuels pourront évoluer avec les prochaines itérations du prototype.",
        },
        {
          question: "Les ressources sont-elles destinées aux partenaires ?",
          answer:
            "Certaines ressources seront pensées pour les partenaires, mentors, incubateurs et personnes souhaitant mieux comprendre le projet.",
        },
      ],
      finalCta: {
        title: "Vous souhaitez recevoir plus d\u0027informations ?",
        description:
          "Contactez l\u0027équipe Nova pour poser une question, demander un support de présentation ou discuter d\u0027une collaboration.",
      },
    },
    aPropos: {
      eyebrow: "À propos",
      title: "Nova est une startup étudiante orientée vers un besoin humain concret",
      description:
        "Le projet relie ingénierie, respect de la pratique et approche responsable pour construire un prototype sérieux et crédible.",
      mission:
        "Nova est une startup étudiante née d’un objectif simple : utiliser l’ingénierie pour répondre à un besoin humain, concret et profondément lié à la dignité dans la pratique quotidienne de la prière.",
      why:
        "Le projet existe parce que certaines personnes rencontrent des difficultés lors de la descente, de la position assise et de la remontée. Nova explore une réponse technique utile, claire et respectueuse.",
      startup:
        "La structure étudiante permet d’avancer par itérations : compréhension du besoin, définition du prototype, clarification du langage et préparation d’un échange crédible avec des partenaires.",
      values: ["Dignité", "Accessibilité", "Respect", "Innovation utile", "Sécurité", "Confiance"],
      vision:
        "À terme, Nova veut disposer d’une présentation plus complète du prototype, de ses visuels, de ses ressources et d’un site bilingue capable d’accompagner la croissance du projet.",
    },
    contactPage: {
      eyebrow: "Contact",
      title: "Échanger avec l’équipe Nova",
      description:
        "Le formulaire de la V1 est simulé côté client. Il prépare la future connexion à un email, une API ou un CRM.",
      consent:
        "J’accepte que Nova utilise les informations transmises pour répondre à ma demande.",
      success:
        "Merci. Votre demande a bien été enregistrée dans cette version de démonstration du site.",
      profileOptions: [
        "Utilisateur potentiel",
        "Proche / aidant",
        "Professionnel",
        "Partenaire",
        "Autre",
      ],
    },
  },
} as const;

export const content = siteContent[defaultLocale];
