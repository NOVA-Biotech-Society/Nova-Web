import { getLocale } from "next-intl/server";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { isSupportedLocale, type SiteLocale } from "@/data/content";

type SafetyCopy = {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  note: string;
};

const copyByLocale: Record<SiteLocale, SafetyCopy> = {
  fr: {
    eyebrow: "Sécurité",
    title: "Prototype. Prudence. Transparence.",
    description:
      "Nova est encore en développement. Le prototype n’est pas commercialisé et doit être testé progressivement.",
    points: [
      "Non commercialisé",
      "Tests à prévoir",
      "Ne remplace pas un avis professionnel",
    ],
    note: "Les informations du site ne remplacent pas l’avis d’un professionnel qualifié.",
  },
  en: {
    eyebrow: "Safety",
    title: "Prototype. Caution. Transparency.",
    description:
      "Nova is still in development. The prototype is not commercially available and must be tested gradually.",
    points: [
      "Not commercially available",
      "Testing to come",
      "Does not replace professional advice",
    ],
    note: "The information on this site does not replace the advice of a qualified professional.",
  },
};

export async function SafetyPreviewSection() {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const copy = copyByLocale[locale];

  return (
    <Section
      description={copy.description}
      eyebrow={copy.eyebrow}
      id="securite"
      title={copy.title}
      tone="muted"
      className="section-band-safety"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {copy.points.map((item, index) => (
          <ScrollReveal delay={index * 80} key={item}>
            <Card className="h-full rounded-lg">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">0{index + 1}</span>
              <p className="mt-4 text-lg font-semibold leading-7 text-foreground">{item}</p>
            </Card>
          </ScrollReveal>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-7 text-muted">{copy.note}</p>
    </Section>
  );
}
