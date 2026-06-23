import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";
import type { SiteLocale } from "@/data/content";

const copy: Record<SiteLocale, { metaTitle: string; metaDescription: string; label: string; title: string; description: string }> = {
  fr: {
    metaTitle: "À propos — Nova",
    metaDescription: "Présentation courte de la mission Nova et de son état de développement.",
    label: "Page simplifiée",
    title: "À propos de Nova",
    description:
      "Nova est un projet étudiant en évolution, centré sur l’assistance au mouvement, la stabilité et la dignité.",
  },
  en: {
    metaTitle: "About — Nova",
    metaDescription: "Short presentation of the Nova mission and its stage of development.",
    label: "Simplified page",
    title: "About Nova",
    description:
      "Nova is an evolving student project focused on movement assistance, stability and dignity.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = copy[locale as SiteLocale] ?? copy.fr;
  return { title: c.metaTitle, description: c.metaDescription };
}

export default async function AProposPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copy[locale as SiteLocale] ?? copy.fr;

  return <ShortRoutePage description={c.description} label={c.label} title={c.title} tone="about" />;
}
