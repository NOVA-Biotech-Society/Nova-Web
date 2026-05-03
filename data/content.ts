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
