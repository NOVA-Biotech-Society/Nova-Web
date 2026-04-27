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
          "Un prototype de dispositif d’assistance au mouvement pensé pour aider la descente, la position assise et la remontée lors de la prière.",
      },
      problem: {
        title: "Quand certains mouvements deviennent plus difficiles",
        paragraphs: [
          "Pour certaines personnes, les mouvements de la prière peuvent devenir difficiles à cause d’une gêne, d’une faiblesse ou d’une limitation au niveau des genoux.",
          "La descente, la position assise et la remontée peuvent demander un effort important. Nova est né pour explorer une assistance respectueuse, progressive et pensée autour de ces transitions.",
        ],
      },
      solution: {
        title: "Une assistance au mouvement pensée comme un accompagnement",
        description:
          "Nova développe un prototype de dispositif externe d’assistance au mouvement. Son objectif est d’accompagner certains gestes de la prière en apportant plus de stabilité, de confort et de confiance à l’utilisateur.",
        cards: [
          {
            title: "Assistance au mouvement",
            description:
              "Le prototype vise à accompagner certaines transitions sans remplacer l’intention ni le mouvement de l’utilisateur.",
          },
          {
            title: "Confort et stabilité",
            description:
              "L’approche cherche à rendre la descente, la position assise et la remontée plus progressives et plus stables.",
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
        title: "Des bénéfices pensés autour des transitions de la prière",
        description:
          "La V1 présente le prototype comme une base d’accompagnement mécanique douce, centrée sur les mouvements les plus sensibles.",
        items: [
          {
            title: "Descente plus progressive",
            description:
              "L’assistance recherchée vise à mieux accompagner le passage vers le bas du mouvement.",
          },
          {
            title: "Position assise plus stable",
            description:
              "Le prototype explore un maintien plus rassurant lors de la phase assise et des pauses intermédiaires.",
          },
          {
            title: "Remontée plus contrôlée",
            description:
              "L’objectif est d’accompagner le retour vers une posture plus haute avec davantage de continuité.",
          },
          {
            title: "Confiance et dignité",
            description:
              "Nova s’inscrit dans une approche humaine où le confort et la confiance restent au centre du projet.",
          },
        ],
      },
      prototype: {
        title: "Un prototype clair sur son état d’avancement",
        description:
          "Le site présente Nova comme un prototype en développement, non commercialisé pour le moment, avec une communication volontairement prudente.",
        highlights: [
          "Architecture du site pensée pour accueillir les futurs visuels et ressources.",
          "Spécifications provisoires déjà structurées pour les prochaines itérations.",
          "Base éditoriale conçue pour rester crédible auprès de partenaires et mentors.",
        ],
      },
      safetyPreview: {
        title: "Sécurité, transparence et prudence dès la première version",
        description:
          "Nova ne fait pas de promesse médicale. Le site explique les limites actuelles du prototype, l’état de développement et le cadre de prudence à respecter.",
      },
      faqPreview: {
        title: "Questions fréquentes",
        description:
          "Les réponses ci-dessous clarifient le statut du prototype, sa disponibilité et la manière de contacter l’équipe.",
      },
      finalCta: {
        title: "Présenter le prototype, poser une question ou ouvrir une discussion",
        description:
          "Nova construit une base sérieuse pour partager son avancement, recueillir des retours et préparer la suite du développement.",
      },
    },
    dispositif: {
      eyebrow: "Le dispositif",
      title: "Une présentation structurée du prototype Nova",
      description:
        "Cette page pose la base produit : intention, structure générale, éléments d’accompagnement et état d’avancement du prototype.",
      overview: [
        "Nova prend la forme d’un prototype de dispositif externe d’assistance au mouvement. Il est pensé pour accompagner certains gestes de la prière avec une approche progressive et respectueuse.",
        "La V1 du site ne détaille pas encore des composants définitifs. Elle présente une architecture claire et des spécifications provisoires prêtes à être enrichies lorsque le prototype évoluera.",
      ],
      objective:
        "L’objectif du prototype est d’explorer une assistance à la descente, à la position assise, aux transitions et à la remontée, afin d’apporter davantage de confort, de stabilité et de confiance.",
      components: [
        {
          title: "Structure externe d’assistance",
          description:
            "Une base structurelle destinée à accompagner le mouvement sans se substituer à l’utilisateur.",
        },
        {
          title: "Zone d’accompagnement du genou",
          description:
            "Une zone pensée pour guider certaines phases du mouvement avec davantage de continuité.",
        },
        {
          title: "Système d’ajustement",
          description:
            "Des réglages provisoires sont envisagés afin d’adapter l’accompagnement à différents profils d’usage.",
        },
        {
          title: "Support de confort",
          description:
            "Des éléments de confort peuvent être intégrés afin de préserver une expérience plus stable et plus rassurante.",
        },
      ],
    },
    fonctionnement: {
      eyebrow: "Fonctionnement",
      title: "Un principe simple : accompagner sans remplacer le mouvement",
      description:
        "Nova présente un schéma de fonctionnement pédagogique pour expliquer l’intention du prototype et la séquence des gestes visés.",
      principle:
        "Nova ne remplace pas le mouvement de l’utilisateur. Le prototype vise à accompagner le mouvement afin de réduire l’effort ressenti et d’améliorer la confiance pendant certaines transitions.",
      steps: [
        "L’utilisateur se prépare au mouvement.",
        "Le dispositif accompagne progressivement la descente.",
        "Il aide à maintenir une posture plus stable.",
        "Il accompagne la remontée.",
      ],
      diagram:
        "Intention de mouvement → Accompagnement mécanique → Stabilisation → Transition plus contrôlée",
      limitations:
        "La V1 ne présente pas encore de paramètres techniques détaillés ni de démonstration réelle. Le fonctionnement reste volontairement expliqué à un niveau général.",
    },
    securite: {
      eyebrow: "Sécurité",
      title: "La prudence fait partie intégrante du projet",
      description:
        "La communication du site pose clairement les limites du prototype, les validations encore à prévoir et le cadre d’utilisation à ne pas extrapoler.",
      priorities: [
        "Présenter Nova comme un prototype en développement.",
        "Éviter toute formulation de promesse médicale ou de validation clinique.",
        "Rendre visibles les limites actuelles et les validations encore nécessaires.",
      ],
      validations: [
        "Définition du cadre d’usage précis.",
        "Documentation des conditions d’utilisation à venir.",
        "Structuration des étapes de test et de revue avant toute diffusion plus large.",
      ],
      limits: [
        "Le prototype n’est pas commercialisé.",
        "Les informations disponibles restent générales et évolutives.",
        "Aucune adaptation universelle ne peut être affirmée à ce stade.",
      ],
      transparency:
        "La V1 privilégie la clarté : ce qui est connu est présenté, ce qui reste à confirmer est explicitement signalé.",
    },
    ressources: {
      eyebrow: "Ressources",
      title: "Les supports Nova seront ajoutés progressivement",
      description:
        "Cette première version prépare les emplacements pour la documentation, les visuels et la démonstration du prototype.",
      items: [
        "Brochure bientôt disponible",
        "Fiche technique bientôt disponible",
        "Vidéo de démonstration bientôt disponible",
      ],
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
