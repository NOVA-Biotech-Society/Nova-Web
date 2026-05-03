import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SpecTable } from "@/components/ui/SpecTable";
import { content } from "@/data/content";
import { productSpecs } from "@/data/specs";

export function PrototypeSection() {
  return (
    <Section
      description={content.home.prototype.description}
      eyebrow="Prototype"
      id="prototype"
      title={content.home.prototype.title}
      tone="accent"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="rounded-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">État de présentation</p>
          <h3 className="mt-4 text-2xl font-semibold text-foreground">Une base claire avant les visuels définitifs</h3>
          <ul className="mt-5 space-y-4 text-sm leading-7 text-muted sm:text-base">
            {content.home.prototype.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/dispositif" variant="secondary">
              {content.cta.secondaryDevice}
            </Button>
          </div>
        </Card>

        <SpecTable items={productSpecs} />
      </div>
    </Section>
  );
}
