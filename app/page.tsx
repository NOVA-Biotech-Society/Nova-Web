import type { Metadata } from "next";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { CTASection } from "@/components/sections/CTASection";
import { FAQPreviewSection } from "@/components/sections/FAQPreviewSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { PrototypeSection } from "@/components/sections/PrototypeSection";
import { SafetyPreviewSection } from "@/components/sections/SafetyPreviewSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: content.seo.homeTitle,
  description: content.seo.description,
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <BenefitsSection />
      <PrototypeSection />
      <SafetyPreviewSection />
      <FAQPreviewSection />
      <CTASection />
    </>
  );
}
