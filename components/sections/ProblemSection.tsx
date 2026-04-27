import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

const problemPoints = [
  "Des transitions qui peuvent demander un effort important.",
  "Un besoin de stabilité et de confiance pendant certains gestes.",
  "Une attente de solutions respectueuses de la pratique et de la dignité.",
];

export function ProblemSection() {
  return (
    <Section
      description="Nova part d’un besoin humain concret et d’une lecture réaliste des difficultés rencontrées pendant certains mouvements."
      eyebrow="Constat"
      id="probleme"
      title={content.home.problem.title}
    >
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <div className="space-y-4 text-base leading-8 text-muted">
            {content.home.problem.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Card>

        <div className="space-y-4">
          {problemPoints.map((item, index) => (
            <Card key={item}>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Point {index + 1}</p>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{item}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
