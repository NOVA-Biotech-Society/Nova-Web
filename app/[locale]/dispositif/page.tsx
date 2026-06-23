import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";
import type { SiteLocale } from "@/data/content";

const copy: Record<SiteLocale, { metaTitle: string; metaDescription: string; label: string; title: string; description: string }> = {
  fr: {
    metaTitle: "Le dispositif — Nova",
    metaDescription: "Présentation courte du prototype Nova, recentrée vers la page principale.",
    label: "Page simplifiée",
    title: "Le dispositif Nova",
    description:
      "La présentation du dispositif est désormais concentrée sur la page principale, avec un aperçu visuel et les transitions ciblées.",
  },
  en: {
    metaTitle: "The device — Nova",
    metaDescription: "Short presentation of the Nova prototype, focused on the main page.",
    label: "Simplified page",
    title: "The Nova device",
    description:
      "The device presentation is now concentrated on the main page, with a visual preview and the targeted transitions.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = copy[locale as SiteLocale] ?? copy.fr;
  return { title: c.metaTitle, description: c.metaDescription };
}

export default async function DispositifPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copy[locale as SiteLocale] ?? copy.fr;

  return <ShortRoutePage description={c.description} label={c.label} title={c.title} tone="device" />;
}
