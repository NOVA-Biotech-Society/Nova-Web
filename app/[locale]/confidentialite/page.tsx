import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/sections/LegalPage";
import { getContent } from "@/data/content";

const updatedAt: Record<string, string> = { fr: "juin 2026", en: "June 2026" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const legal = getContent(locale).legal.confidentialite;
  return { title: `${legal.title} — Nova`, description: legal.intro };
}

export default async function ConfidentialitePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getContent(locale);
  const legal = content.legal.confidentialite;

  return (
    <LegalPage
      eyebrow={legal.eyebrow}
      title={legal.title}
      intro={legal.intro}
      sections={legal.sections}
      updatedLabel={content.legal.updatedLabel}
      updatedAt={updatedAt[locale] ?? updatedAt.fr}
    />
  );
}
