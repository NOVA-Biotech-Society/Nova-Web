export type NavigationItem = {
  label: string;
  href: string;
};

export const navigationItems: NavigationItem[] = [
  { label: "Solution", href: "/#solution" },
  { label: "Fonctionnement", href: "/#fonctionnement" },
  { label: "Sécurité", href: "/#securite" },
  { label: "Prototype", href: "/#prototype" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta = {
  label: "Nous contacter",
  href: "/contact#formulaire-contact",
};
