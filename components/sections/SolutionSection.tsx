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
    </Section>
  );
}
