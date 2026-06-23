import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";
import type { SiteLocale } from "@/data/content";

const copy: Record<SiteLocale, { metaTitle: string; metaDescription: string; label: string; title: string; description: string }> = {
  fr: {
    metaTitle: "Sécurité — Nova",
    metaDescription: "Présentation courte du cadre de prudence autour du prototype Nova.",
    label: "Page simplifiée",
    title: "Sécurité et transparence",
    description:
      "Nova reste présenté comme un prototype en développement : non commercialisé, à tester progressivement et à considérer avec prudence.",
  },
  en: {
    metaTitle: "Safety — Nova",
    metaDescription: "Short presentation of the cautious framework around the Nova prototype.",
    label: "Simplified page",
    title: "Safety and transparency",
    description:
      "Nova remains presented as a prototype in development: not commercially available, to be tested gradually and considered with caution.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = copy[locale as SiteLocale] ?? copy.fr;
  return { title: c.metaTitle, description: c.metaDescription };
}

export default async function SecuritePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copy[locale as SiteLocale] ?? copy.fr;

  return <ShortRoutePage description={c.description} label={c.label} title={c.title} tone="safety" />;
}
