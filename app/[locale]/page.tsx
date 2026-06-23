import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { CTASection } from "@/components/sections/CTASection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { PrototypeSection } from "@/components/sections/PrototypeSection";
import { SafetyPreviewSection } from "@/components/sections/SafetyPreviewSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { getContent } from "@/data/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const content = getContent(locale);

  return {
    title: content.seo.homeTitle,
    description: content.seo.description,
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <BenefitsSection />
      <SafetyPreviewSection />
      <PrototypeSection />
      <CTASection />
    </>
  );
}
