import { Card } from "@/components/ui/Card";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

const movementScope = ["Descente", "Position assise", "Transition", "Remontée"];

export function BenefitsSection() {
  return (
    <Section
      description={content.home.benefits.description}
      eyebrow="Bénéfices"
      id="benefices"
      title={content.home.benefits.title}
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-5 md:grid-cols-2">
          {content.home.benefits.items.map((item) => (
            <FeatureCard description={item.description} key={item.title} title={item.title} />
          ))}
        </div>

        <Card className="bg-[linear-gradient(180deg,#fdfefe_0%,#edf4f7_100%)]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Mouvements concernés</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {movementScope.map((item) => (
              <span
                className="rounded-full border border-border/80 bg-surface px-4 py-2 text-sm font-medium text-foreground"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
            La présentation reste volontairement pédagogique : Nova expose l’intention du prototype sans promettre un
            résultat universel ni un usage déjà finalisé.
          </p>
        </Card>
      </div>
    </Section>
  );
}
