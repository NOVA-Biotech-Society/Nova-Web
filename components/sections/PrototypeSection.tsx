import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const prototypeSteps = ["Concevoir", "Tester", "Améliorer"];

export function PrototypeSection() {
  return (
    <Section
      description="Nova avance étape par étape, avec une approche centrée sur les besoins réels des utilisateurs."
      eyebrow="Prototype"
      id="prototype"
      title="Un projet en évolution"
      tone="accent"
      className="section-band-prototype"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {prototypeSteps.map((step, index) => (
          <ScrollReveal delay={index * 90} key={step}>
            <Card className="h-full rounded-lg">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Étape {index + 1}</span>
              <h3 className="mt-5 text-2xl font-semibold tracking-normal text-foreground">{step}</h3>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
