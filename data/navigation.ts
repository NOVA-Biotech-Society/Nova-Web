import type { SiteLocale } from "@/data/content";

export type NavigationItem = {
  label: string;
  href: string;
};

const navigationByLocale: Record<SiteLocale, NavigationItem[]> = {
  fr: [
    { label: "Solution", href: "/#solution" },
    { label: "Fonctionnement", href: "/#fonctionnement" },
    { label: "Sécurité", href: "/#securite" },
    { label: "Prototype", href: "/#prototype" },
    { label: "Connexion", href: "/connect" },
    { label: "Contact", href: "/contact" },
  ],
  en: [
    { label: "Solution", href: "/#solution" },
    { label: "How it works", href: "/#fonctionnement" },
    { label: "Safety", href: "/#securite" },
    { label: "Prototype", href: "/#prototype" },
    { label: "Connect", href: "/connect" },
    { label: "Contact", href: "/contact" },
  ],
};

const primaryCtaByLocale: Record<SiteLocale, NavigationItem> = {
  fr: { label: "Nous contacter", href: "/contact#formulaire-contact" },
  en: { label: "Contact us", href: "/contact#formulaire-contact" },
};

export function getNavigationItems(locale: SiteLocale): NavigationItem[] {
  return navigationByLocale[locale] ?? navigationByLocale.fr;
}

export function getPrimaryCta(locale: SiteLocale): NavigationItem {
  return primaryCtaByLocale[locale] ?? primaryCtaByLocale.fr;
}
