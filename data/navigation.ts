export type NavigationItem = {
  label: string;
  href: string;
};

export const navigationItems: NavigationItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Le dispositif", href: "/dispositif" },
  { label: "Fonctionnement", href: "/fonctionnement" },
  { label: "Sécurité", href: "/securite" },
  { label: "Ressources", href: "/ressources" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta = {
  label: "Nous contacter",
  href: "/contact",
};
