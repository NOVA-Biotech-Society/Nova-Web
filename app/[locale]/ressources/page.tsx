import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";
import type { SiteLocale } from "@/data/content";

const copy: Record<SiteLocale, { metaTitle: string; metaDescription: string; label: string; title: string; description: string }> = {
  fr: {
    metaTitle: "Ressources — Nova",
    metaDescription: "Ressources Nova en préparation pour les prochaines étapes du projet.",
    label: "Page simplifiée",
    title: "Ressources en préparation",
    description:
      "Les documents, visuels et supports de présentation seront ajoutés lorsqu’ils seront prêts à être partagés.",
  },
  en: {
    metaTitle: "Resources — Nova",
    metaDescription: "Nova resources in preparation for the next steps of the project.",
    label: "Simplified page",
    title: "Resources in preparation",
    description:
      "Documents, visuals and presentation materials will be added once they are ready to be shared.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = copy[locale as SiteLocale] ?? copy.fr;
  return { title: c.metaTitle, description: c.metaDescription };
}

export default async function RessourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copy[locale as SiteLocale] ?? copy.fr;

  return <ShortRoutePage description={c.description} label={c.label} title={c.title} tone="resources" />;
}
