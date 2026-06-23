import { getLocale } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { isSupportedLocale, type SiteLocale } from "@/data/content";

type BenefitsCopy = {
  eyebrow: string;
  title: string;
  transitions: { title: string; text: string }[];
};

const copyByLocale: Record<SiteLocale, BenefitsCopy> = {
  fr: {
    eyebrow: "Fonctionnement",
    title: "Trois transitions ciblées",
    transitions: [
      { title: "Descendre", text: "Accompagner la flexion avec plus de contrôle." },
      { title: "Position au sol", text: "Favoriser une posture plus stable." },
      { title: "Se relever", text: "Soutenir progressivement le retour debout." },
    ],
  },
  en: {
    eyebrow: "How it works",
    title: "Three targeted transitions",
    transitions: [
      { title: "Going down", text: "Support the flexion with more control." },
      { title: "On the ground", text: "Encourage a more stable posture." },
      { title: "Rising", text: "Gradually support the return to standing." },
    ],
  },
};

export async function BenefitsSection() {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const copy = copyByLocale[locale];

  return (
    <Section
      eyebrow={copy.eyebrow}
      id="fonctionnement"
      title={copy.title}
      className="section-band-functioning"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {copy.transitions.map((item, index) => (
          <ScrollReveal delay={index * 90} key={item.title}>
            <article className="h-full rounded-lg border border-border/80 bg-[linear-gradient(180deg,#ffffff_0%,#f6fbfd_100%)] p-7 shadow-[0_20px_56px_-34px_rgba(16,24,32,0.28)] sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-lg font-semibold text-primary-foreground">
                {index + 1}
              </span>
              <h3 className="mt-10 text-2xl font-semibold tracking-normal text-foreground">{item.title}</h3>
              <p className="mt-4 text-base leading-8 text-muted">{item.text}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
