import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const safetyPoints = [
  "Non commercialisé",
  "Tests à prévoir",
  "Ne remplace pas un avis professionnel",
];

export function SafetyPreviewSection() {
  return (
    <Section
      description="Nova est encore en développement. Le prototype n’est pas commercialisé et doit être testé progressivement."
      eyebrow="Sécurité"
      id="securite"
      title="Prototype. Prudence. Transparence."
      tone="muted"
      className="section-band-safety"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {safetyPoints.map((item, index) => (
          <ScrollReveal delay={index * 80} key={item}>
            <Card className="h-full rounded-lg">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">0{index + 1}</span>
              <p className="mt-4 text-lg font-semibold leading-7 text-foreground">{item}</p>
            </Card>
          </ScrollReveal>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-7 text-muted">
        Les informations du site ne remplacent pas l’avis d’un professionnel qualifié.
      </p>
    </Section>
  );
}
