import { FeatureCard } from "@/components/ui/FeatureCard";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export function SolutionSection() {
  return (
    <Section
      description={content.home.solution.description}
      eyebrow="Solution"
      id="solution"
      title={content.home.solution.title}
      tone="muted"
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {content.home.solution.cards.map((card) => (
          <FeatureCard description={card.description} key={card.title} title={card.title} />
        ))}
      </div>
      <div className="mt-10 rounded-lg border border-primary/15 bg-primary/8 px-5 py-5 text-sm leading-7 text-muted sm:px-6 sm:text-base">
        Nova est présenté comme un prototype en développement : la page d’accueil explique l’intention, le cadre et les
        limites avec un langage volontairement prudent.
      </div>
    </Section>
  );
}
