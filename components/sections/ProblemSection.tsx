import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

const problemPoints = [
  {
    title: "Mouvements sensibles",
    description: "La descente, la position assise et la remontée peuvent concentrer l’effort ressenti.",
  },
  {
    title: "Besoin de confiance",
    description: "L’objectif est d’explorer une transition plus stable, sans remplacer le mouvement de la personne.",
  },
  {
    title: "Respect de la pratique",
    description: "Nova place la dignité, le confort et la discrétion au centre de son approche.",
  },
];

export function ProblemSection() {
  return (
    <Section
      description="Nova part d’un besoin humain concret et d’une lecture réaliste des difficultés rencontrées pendant certains mouvements."
      eyebrow="Constat"
      id="probleme"
      title={content.home.problem.title}
    >
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div className="max-w-2xl">
          <div className="space-y-5 text-lg leading-9 text-muted">
            {content.home.problem.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 h-px w-24 bg-primary" />
        </div>

        <div className="grid gap-4">
          {problemPoints.map((item) => (
            <Card className="rounded-lg" key={item.title}>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">{item.title}</p>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
