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
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-5 md:grid-cols-2">
          {content.home.benefits.items.map((item) => (
            <FeatureCard description={item.description} key={item.title} title={item.title} />
          ))}
        </div>

        <Card className="rounded-lg bg-[linear-gradient(180deg,#fdfefe_0%,#edf4f7_100%)]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Mouvements concernés</p>
          <div className="mt-6 grid gap-3">
            {movementScope.map((item, index) => (
              <div className="flex items-center gap-4 border-b border-border/80 pb-3 last:border-b-0 last:pb-0" key={item}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {index + 1}
                </span>
                <span className="text-base font-semibold text-foreground">{item}</span>
              </div>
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
