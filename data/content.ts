export const defaultLocale = "fr";
export const supportedLocales = ["fr", "en"] as const;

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
        "Prototype d’assistance au mouvement pour les transitions de la prière.",
      status: "Prototype en développement",
    },
    cta: {
      primary: "Nous contacter",
      secondaryDevice: "Découvrir Nova",
      secondaryFunctioning: "Comprendre le fonctionnement",
    },
    contact: {
      eyebrow: "Contact",
      title: "Échanger avec l’équipe Nova",
      description:
        "Posez une question, partagez un besoin ou ouvrez une discussion autour du prototype.",
      visual: {
        label: "Contact Nova",
        note:
          "Le formulaire est simulé pour la V1 et pourra être relié plus tard à un service d’envoi ou à un CRM.",
      },
      form: {
        title: "Envoyer une demande",
        description:
          "Quelques informations suffisent pour préparer l’échange.",
        consent:
          "J’accepte que Nova utilise les informations transmises pour répondre à ma demande.",
        submitLabel: "Envoyer ma demande",
        pendingLabel: "Préparation en cours...",
        successTitle: "Votre message a bien été préparé.",
        successDescription:
          "Merci pour votre intérêt. Le formulaire reste simulé dans cette V1.",
        profileOptions: [
          "Utilisateur potentiel",
          "Proche / aidant",
          "Professionnel",
          "Partenaire",
          "Autre",
        ],
      },
      requestTypes: {
        title: "Pour quelles demandes ?",
        description:
          "Le formulaire peut être utilisé pour différents types d’échanges autour du projet.",
        items: [
          {
            title: "Question sur le prototype",
            description:
              "Comprendre le fonctionnement général, l’état d’avancement ou les limites actuelles.",
          },
          {
            title: "Besoin utilisateur",
            description:
              "Partager une situation, une difficulté ou un retour pouvant aider à mieux orienter le développement.",
          },
          {
            title: "Partenariat ou mentorat",
            description:
              "Discuter d’un accompagnement, d’une collaboration ou d’une opportunité pour faire avancer Nova.",
          },
          {
            title: "Ressources et présentation",
            description:
              "Demander des informations, supports ou documents lorsque ceux-ci seront disponibles.",
          },
        ],
      },
      info: {
        title: "Informations",
        description:
          "Nova est actuellement un projet étudiant au stade de prototype. Les informations de contact officielles pourront être précisées avec l’évolution du projet.",
        items: [
          {
            label: "Statut du projet",
            value: "Prototype en développement",
          },
          {
            label: "Disponibilité",
            value: "Non commercialisé pour le moment",
          },
          {
            label: "Adresse de contact",
            value: "À confirmer",
          },
        ],
      },
      nextSteps: {
        title: "Après l’envoi",
        items: [
          "Votre demande est prise en compte dans le cadre du projet.",
          "L’équipe peut vous recontacter si des précisions sont nécessaires.",
          "Les demandes liées à la sécurité ou à l’usage seront traitées avec prudence.",
        ],
      },
      finalNote:
        "Les informations partagées ne remplacent pas l’avis d’un professionnel qualifié.",
      finalCta: {
        title: "Vous souhaitez mieux comprendre Nova avant d’écrire ?",
        description:
          "La page principale présente l’essentiel du prototype en quelques sections.",
        secondaryLabel: "Découvrir Nova",
      },
    },
      safety: {
        mandatoryNotice:
          "Nova est actuellement un prototype en développement. Les informations présentées sur ce site ne constituent pas un avis médical et ne remplacent pas l’accompagnement d’un professionnel de santé.",
        faqMedicalAnswer:
        "Nova est actuellement présenté comme un prototype d’assistance au mouvement. Son cadre d’usage reste à définir et il ne remplace pas l’avis d’un professionnel de santé.",
    },
    home: {
      hero: {
        title:
          "Accompagner les mouvements de la prière avec stabilité et dignité.",
        subtitle:
          "Nova développe un prototype d’assistance au mouvement pensé pour les transitions exigeantes : descendre, s’asseoir, puis se relever.",
      },
      problem: {
        title: "Quand certains mouvements deviennent difficiles",
        paragraphs: [
          "La descente, la position au sol et la remontée peuvent demander un effort important au niveau des genoux.",
          "Nova explore une assistance respectueuse, progressive et centrée sur ces transitions.",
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
        title: "Un prototype encore en développement",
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
        title: "Vous souhaitez découvrir Nova ?",
        description:
          "Contactez l’équipe pour poser une question, partager un besoin ou discuter d’une collaboration.",
      },
    },
    legal: {
      updatedLabel: "Dernière mise à jour",
      mentionsLegales: {
        eyebrow: "Informations légales",
        title: "Mentions légales",
        intro:
          "Ces mentions encadrent l’usage du site Nova. Nova est un projet étudiant au stade de prototype ; certaines informations seront précisées à mesure que le projet se structure.",
        sections: [
          {
            heading: "Éditeur du site",
            paragraphs: [
              "Le site Nova est édité dans le cadre d’un projet étudiant. Les coordonnées officielles de l’éditeur seront précisées ultérieurement.",
              "Contact : via le formulaire disponible sur la page Contact.",
            ],
          },
          {
            heading: "Hébergement",
            paragraphs: [
              "Les informations relatives à l’hébergeur seront indiquées ici lors de la mise en ligne définitive du site.",
            ],
          },
          {
            heading: "Propriété intellectuelle",
            paragraphs: [
              "L’ensemble des contenus présents sur ce site (textes, visuels, logo, éléments graphiques) est présenté à titre de démonstration du projet Nova. Toute reproduction sans autorisation est interdite.",
            ],
          },
          {
            heading: "Responsabilité",
            paragraphs: [
              "Nova est un prototype en développement. Les informations présentées sur ce site ne constituent pas un avis médical et ne remplacent pas l’accompagnement d’un professionnel de santé.",
              "Les informations peuvent évoluer et sont fournies sans garantie d’exhaustivité.",
            ],
          },
        ],
      },
      confidentialite: {
        eyebrow: "Protection des données",
        title: "Politique de confidentialité",
        intro:
          "Cette politique explique comment les informations transmises via le site Nova sont utilisées. Nova s’engage à traiter ces informations avec prudence et dans le respect de votre vie privée.",
        sections: [
          {
            heading: "Données collectées",
            paragraphs: [
              "Lorsque vous utilisez le formulaire de contact, les informations que vous transmettez (nom, email, ville ou pays, profil, sujet et message) sont utilisées uniquement pour répondre à votre demande.",
            ],
          },
          {
            heading: "Utilisation des données",
            paragraphs: [
              "Les informations transmises servent exclusivement à traiter votre demande et à échanger avec vous dans le cadre du projet Nova. Elles ne sont ni vendues ni cédées à des tiers à des fins commerciales.",
            ],
          },
          {
            heading: "Mesure d’audience",
            paragraphs: [
              "Le site peut utiliser une mesure d’audience respectueuse de la vie privée, sans cookie publicitaire ni traçage individuel, afin de comprendre l’usage global des pages.",
            ],
          },
          {
            heading: "Vos droits",
            paragraphs: [
              "Vous pouvez demander l’accès, la rectification ou la suppression des informations que vous avez transmises en contactant l’équipe via le formulaire de contact.",
            ],
          },
        ],
      },
    },
  },
  en: {
    seo: {
      homeTitle: "Nova — Movement assistance for prayer",
      description:
        "Nova develops a prototype movement-assistance device designed to support certain prayer movements with comfort, stability and dignity.",
    },
    brand: {
      name: "Nova",
      shortDescription:
        "A movement-assistance prototype for the transitions of prayer.",
      status: "Prototype in development",
    },
    cta: {
      primary: "Contact us",
      secondaryDevice: "Discover Nova",
      secondaryFunctioning: "Understand how it works",
    },
    contact: {
      eyebrow: "Contact",
      title: "Talk to the Nova team",
      description:
        "Ask a question, share a need, or open a conversation about the prototype.",
      visual: {
        label: "Contact Nova",
        note:
          "The form is simulated for V1 and can later be connected to a delivery service or a CRM.",
      },
      form: {
        title: "Send a request",
        description: "A few details are enough to prepare the conversation.",
        consent:
          "I agree that Nova may use the information provided to respond to my request.",
        submitLabel: "Send my request",
        pendingLabel: "Sending...",
        successTitle: "Your message has been sent.",
        successDescription:
          "Thank you for your interest. The team may get back to you if needed.",
        profileOptions: [
          "Potential user",
          "Relative / caregiver",
          "Professional",
          "Partner",
          "Other",
        ],
      },
      requestTypes: {
        title: "What can you reach out about?",
        description:
          "The form can be used for different kinds of conversations around the project.",
        items: [
          {
            title: "Question about the prototype",
            description:
              "Understand how it works in general, its progress, or its current limits.",
          },
          {
            title: "User need",
            description:
              "Share a situation, a difficulty, or feedback that could help guide development.",
          },
          {
            title: "Partnership or mentoring",
            description:
              "Discuss support, a collaboration, or an opportunity to move Nova forward.",
          },
          {
            title: "Resources and presentation",
            description:
              "Request information, materials or documents once they are available.",
          },
        ],
      },
      info: {
        title: "Information",
        description:
          "Nova is currently a student project at the prototype stage. Official contact details will be specified as the project evolves.",
        items: [
          {
            label: "Project status",
            value: "Prototype in development",
          },
          {
            label: "Availability",
            value: "Not commercially available at this time",
          },
          {
            label: "Contact address",
            value: "To be confirmed",
          },
        ],
      },
      nextSteps: {
        title: "After sending",
        items: [
          "Your request is taken into account within the project.",
          "The team may contact you if clarifications are needed.",
          "Requests related to safety or usage are handled with care.",
        ],
      },
      finalNote:
        "The information shared does not replace the advice of a qualified professional.",
      finalCta: {
        title: "Want to understand Nova before writing?",
        description:
          "The main page presents the essentials of the prototype in a few sections.",
        secondaryLabel: "Discover Nova",
      },
    },
    safety: {
      mandatoryNotice:
        "Nova is currently a prototype in development. The information presented on this site does not constitute medical advice and does not replace the support of a healthcare professional.",
      faqMedicalAnswer:
        "Nova is currently presented as a movement-assistance prototype. Its intended use remains to be defined and it does not replace the advice of a healthcare professional.",
    },
    home: {
      hero: {
        title: "Supporting the movements of prayer with stability and dignity.",
        subtitle:
          "Nova develops a movement-assistance prototype designed for the demanding transitions: going down, sitting, then rising again.",
      },
      problem: {
        title: "When certain movements become difficult",
        paragraphs: [
          "Going down, the seated position and rising again can require significant effort at the knees.",
          "Nova explores respectful, gradual assistance focused on these transitions.",
        ],
      },
      solution: {
        title: "Assistance designed as support, not as a replacement",
        description:
          "Nova develops a prototype external movement-assistance device. The V1 presentation highlights a simple intention: to support certain prayer transitions with more stability, comfort and confidence.",
        cards: [
          {
            title: "Movement assistance",
            description:
              "The prototype aims to support certain transitions without replacing the user's intent or movement.",
          },
          {
            title: "Comfort and stability",
            description:
              "The approach seeks to make transitions more gradual, clearer and more reassuring.",
          },
          {
            title: "Respect for the practice",
            description:
              "Nova is designed around a concrete need linked to prayer, with attention to dignity and confidence.",
          },
          {
            title: "Prototype in development",
            description:
              "The solution is still being structured. Uses, validations and demonstrations remain to be specified.",
          },
        ],
      },
      benefits: {
        title: "An experience built around the key transitions",
        description:
          "The home page highlights the movements involved with simple, readable language suited to presentations to partners, mentors or potential users.",
        items: [
          {
            title: "A more gradual descent",
            description:
              "The prototype explores more gradual support during the downward phase of the movement.",
          },
          {
            title: "A more stable seated position",
            description:
              "The seated phase is presented as a moment where comfort and stability must stay central.",
          },
          {
            title: "A more controlled rise",
            description:
              "Rising is described as a transition to support with continuity and confidence.",
          },
          {
            title: "Confidence and dignity",
            description:
              "Nova keeps a human, respectful approach that is clear about its stage of development.",
          },
        ],
      },
      prototype: {
        title: "A prototype still in development",
        description:
          "The home page presents Nova as a prototype in development, not commercially available at this time, with deliberately cautious communication.",
        highlights: [
          "Future visuals of the prototype can be integrated without changing the architecture.",
          "The provisional specifications give a clear framework for the next iterations.",
          "The messaging stays deliberately sober to preserve the project's credibility.",
        ],
      },
      safetyPreview: {
        title: "Cautious, clear and responsible communication",
        description:
          "Nova clearly presents the state of the prototype, its current limits and the cautious framework to respect.",
      },
      faqPreview: {
        title: "Clear answers to the first questions",
        description:
          "The short FAQ clarifies the prototype's status, its availability and how to contact the team.",
      },
      finalCta: {
        title: "Would you like to discover Nova?",
        description:
          "Contact the team to ask a question, share a need or discuss a collaboration.",
      },
    },
    legal: {
      updatedLabel: "Last updated",
      mentionsLegales: {
        eyebrow: "Legal information",
        title: "Legal notice",
        intro:
          "This notice governs the use of the Nova website. Nova is a student project at the prototype stage; some information will be specified as the project takes shape.",
        sections: [
          {
            heading: "Site publisher",
            paragraphs: [
              "The Nova website is published as part of a student project. The official details of the publisher will be specified later.",
              "Contact: via the form available on the Contact page.",
            ],
          },
          {
            heading: "Hosting",
            paragraphs: [
              "Information about the host will be indicated here when the site is finally published.",
            ],
          },
          {
            heading: "Intellectual property",
            paragraphs: [
              "All content on this site (text, visuals, logo, graphic elements) is presented for the purpose of demonstrating the Nova project. Any reproduction without authorization is prohibited.",
            ],
          },
          {
            heading: "Liability",
            paragraphs: [
              "Nova is a prototype in development. The information presented on this site does not constitute medical advice and does not replace the support of a healthcare professional.",
              "Information may change and is provided without any guarantee of completeness.",
            ],
          },
        ],
      },
      confidentialite: {
        eyebrow: "Data protection",
        title: "Privacy policy",
        intro:
          "This policy explains how the information you submit through the Nova website is used. Nova is committed to handling this information carefully and with respect for your privacy.",
        sections: [
          {
            heading: "Data collected",
            paragraphs: [
              "When you use the contact form, the information you provide (name, email, city or country, profile, subject and message) is used only to respond to your request.",
            ],
          },
          {
            heading: "Use of data",
            paragraphs: [
              "The information provided is used exclusively to process your request and to communicate with you within the Nova project. It is neither sold nor transferred to third parties for commercial purposes.",
            ],
          },
          {
            heading: "Audience measurement",
            paragraphs: [
              "The site may use privacy-friendly audience measurement, without advertising cookies or individual tracking, to understand the overall usage of the pages.",
            ],
          },
          {
            heading: "Your rights",
            paragraphs: [
              "You may request access to, correction of, or deletion of the information you submitted by contacting the team through the contact form.",
            ],
          },
        ],
      },
    },
  },
} as const;

export type SiteContent = (typeof siteContent)[SiteLocale];

export function isSupportedLocale(locale: string): locale is SiteLocale {
  return (supportedLocales as readonly string[]).includes(locale);
}

export function getContent(locale: string): SiteContent {
  return isSupportedLocale(locale)
    ? siteContent[locale]
    : siteContent[defaultLocale];
}

export const content = siteContent[defaultLocale];
