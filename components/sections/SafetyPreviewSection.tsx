import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

const safetyPoints = [
  "Aucune promesse médicale ou conclusion d’usage généralisée n’est formulée.",
  "Un prototype présenté avec ses limites actuelles et ses prochaines étapes.",
  "Un discours pensé pour rester crédible auprès des partenaires et des utilisateurs potentiels.",
];

export function SafetyPreviewSection() {
  return (
    <Section
      description={content.home.safetyPreview.description}
      eyebrow="Sécurité et confiance"
      id="securite"
      title={content.home.safetyPreview.title}
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="rounded-lg bg-primary text-primary-foreground">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/80">
            Avertissement important
          </p>
          <p className="mt-4 text-base leading-8 text-primary-foreground/92">{content.safety.mandatoryNotice}</p>
        </Card>

        <div className="space-y-4">
          {safetyPoints.map((item) => (
            <Card className="rounded-lg" key={item}>
              <p className="text-sm leading-7 text-muted sm:text-base">{item}</p>
            </Card>
          ))}
          <div className="pt-2">
            <Button href="/securite" variant="secondary">
              Comprendre le cadre de sécurité
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
