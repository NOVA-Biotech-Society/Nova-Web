import { getLocale } from "next-intl/server";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { isSupportedLocale, type SiteLocale } from "@/data/content";

type PrototypeCopy = {
  eyebrow: string;
  title: string;
  description: string;
  stepLabel: string;
  steps: string[];
};

const copyByLocale: Record<SiteLocale, PrototypeCopy> = {
  fr: {
    eyebrow: "Prototype",
    title: "Un projet en évolution",
    description:
      "Nova avance étape par étape, avec une approche centrée sur les besoins réels des utilisateurs.",
    stepLabel: "Étape",
    steps: ["Concevoir", "Tester", "Améliorer"],
  },
  en: {
    eyebrow: "Prototype",
    title: "A project in progress",
    description:
      "Nova moves forward step by step, with an approach centered on the real needs of users.",
    stepLabel: "Step",
    steps: ["Design", "Test", "Improve"],
  },
};

export async function PrototypeSection() {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const copy = copyByLocale[locale];

  return (
    <Section
      description={copy.description}
      eyebrow={copy.eyebrow}
      id="prototype"
      title={copy.title}
      tone="accent"
      className="section-band-prototype"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {copy.steps.map((step, index) => (
          <ScrollReveal delay={index * 90} key={step}>
            <Card className="h-full rounded-lg">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                {copy.stepLabel} {index + 1}
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-normal text-foreground">{step}</h3>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
