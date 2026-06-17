import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const transitions = [
  {
    title: "Descendre",
    text: "Accompagner la flexion avec plus de contrôle.",
  },
  {
    title: "Position au sol",
    text: "Favoriser une posture plus stable.",
  },
  {
    title: "Se relever",
    text: "Soutenir progressivement le retour debout.",
  },
];

export function BenefitsSection() {
  return (
    <Section
      eyebrow="Fonctionnement"
      id="fonctionnement"
      title="Trois transitions ciblées"
      className="section-band-functioning"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {transitions.map((item, index) => (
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
