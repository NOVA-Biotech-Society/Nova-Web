import type { SiteLocale } from "@/data/content";

export type FaqItem = {
  question: string;
  answer: string;
};

const faqByLocale: Record<SiteLocale, FaqItem[]> = {
  fr: [
    {
      question: "À qui s’adresse Nova ?",
      answer:
        "Nova s’adresse en priorité aux personnes qui recherchent un accompagnement pour certains mouvements de la prière, ainsi qu’à leurs proches, partenaires et interlocuteurs souhaitant comprendre le prototype.",
    },
    {
      question: "Nova est-il déjà disponible ?",
      answer:
        "Non. Nova est actuellement présenté comme un prototype en développement et n’est pas encore disponible à la commercialisation.",
    },
    {
      question: "Nova est-il un dispositif médical ?",
      answer:
        "Nova est actuellement présenté comme un prototype d’assistance au mouvement. Son cadre d’usage reste à définir et il ne remplace pas l’avis d’un professionnel de santé.",
    },
    {
      question: "Est-ce que Nova remplace un avis médical ?",
      answer:
        "Non. Les informations partagées par Nova ont un objectif de présentation du prototype et ne remplacent pas l’accompagnement d’un professionnel de santé.",
    },
    {
      question: "Quels mouvements le prototype cherche-t-il à accompagner ?",
      answer:
        "Le prototype cherche à accompagner la descente, la position assise, certaines transitions et la remontée lors de la prière.",
    },
    {
      question: "Peut-on utiliser Nova à la maison ou à la mosquée ?",
      answer:
        "L’usage exact dépendra de l’évolution du prototype, des validations à venir et des conditions d’utilisation définies plus tard par l’équipe Nova.",
    },
    {
      question: "Comment contacter l’équipe ?",
      answer:
        "Le moyen le plus simple est d’utiliser le formulaire de contact du site. Les coordonnées officielles définitives seront précisées dans une prochaine phase.",
    },
    {
      question: "Le produit est-il commercialisé ?",
      answer:
        "Pas pour le moment. Nova présente actuellement un état de prototype en développement.",
    },
    {
      question: "Peut-on voir une démonstration ?",
      answer:
        "Une vidéo de démonstration et des ressources complémentaires sont prévues plus tard. Elles sont indiquées comme bientôt disponibles dans la V1 du site.",
    },
  ],
  en: [
    {
      question: "Who is Nova for?",
      answer:
        "Nova is primarily for people looking for support with certain prayer movements, as well as their relatives, partners and anyone wishing to understand the prototype.",
    },
    {
      question: "Is Nova already available?",
      answer:
        "No. Nova is currently presented as a prototype in development and is not yet available for sale.",
    },
    {
      question: "Is Nova a medical device?",
      answer:
        "Nova is currently presented as a movement-assistance prototype. Its intended use remains to be defined and it does not replace the advice of a healthcare professional.",
    },
    {
      question: "Does Nova replace medical advice?",
      answer:
        "No. The information shared by Nova is intended to present the prototype and does not replace the support of a healthcare professional.",
    },
    {
      question: "Which movements does the prototype aim to support?",
      answer:
        "The prototype aims to support going down, the seated position, certain transitions and rising again during prayer.",
    },
    {
      question: "Can Nova be used at home or at the mosque?",
      answer:
        "The exact use will depend on how the prototype evolves, the validations to come, and the conditions of use defined later by the Nova team.",
    },
    {
      question: "How can I contact the team?",
      answer:
        "The easiest way is to use the contact form on the site. The final official details will be specified in an upcoming phase.",
    },
    {
      question: "Is the product commercially available?",
      answer:
        "Not at this time. Nova is currently at a prototype-in-development stage.",
    },
    {
      question: "Can I see a demonstration?",
      answer:
        "A demonstration video and additional resources are planned for later. They are marked as coming soon in the V1 of the site.",
    },
  ],
};

export function getFaqItems(locale: SiteLocale): FaqItem[] {
  return faqByLocale[locale] ?? faqByLocale.fr;
}
