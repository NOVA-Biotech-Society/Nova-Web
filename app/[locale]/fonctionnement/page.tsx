import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ShortRoutePage } from "@/components/sections/ShortRoutePage";
import type { SiteLocale } from "@/data/content";

const copy: Record<SiteLocale, { metaTitle: string; metaDescription: string; label: string; title: string; description: string }> = {
  fr: {
    metaTitle: "Fonctionnement — Nova",
    metaDescription: "Présentation courte du fonctionnement général du prototype Nova.",
    label: "Page simplifiée",
    title: "Fonctionnement",
    description:
      "Le fonctionnement est présenté en trois mouvements sur la page principale : descendre, position au sol et se relever.",
  },
  en: {
    metaTitle: "How it works — Nova",
    metaDescription: "Short presentation of how the Nova prototype works in general.",
    label: "Simplified page",
    title: "How it works",
    description:
      "How it works is presented in three movements on the main page: going down, on the ground, and rising.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = copy[locale as SiteLocale] ?? copy.fr;
  return { title: c.metaTitle, description: c.metaDescription };
}

export default async function FonctionnementPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copy[locale as SiteLocale] ?? copy.fr;

  return <ShortRoutePage description={c.description} label={c.label} title={c.title} tone="functioning" />;
}
