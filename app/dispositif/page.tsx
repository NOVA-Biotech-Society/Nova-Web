import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SpecTable } from "@/components/ui/SpecTable";
import { content } from "@/data/content";
import { productSpecs } from "@/data/specs";

export const metadata: Metadata = {
  title: "Le dispositif — Nova",
  description: "Présentation générale du prototype Nova, de son objectif et de ses spécifications provisoires.",
};

export default function DispositifPage() {
  return (
    <>
      <PageHeader
        actions={
          <>
            <Button href="/contact">{content.cta.primary}</Button>
            <Button href="/fonctionnement" variant="secondary">
              {content.cta.secondaryFunctioning}
            </Button>
          </>
        }
        description={content.dispositif.description}
        eyebrow={content.dispositif.eyebrow}
        title={content.dispositif.title}
      />

      <Section title="Présentation générale">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <div className="space-y-4 text-base leading-8 text-muted">
              {content.dispositif.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Card>

          <Card>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Objectif du prototype</p>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{content.dispositif.objective}</p>
          </Card>
        </div>
      </Section>

      <Section title="Composants principaux" tone="muted">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {content.dispositif.components.map((item) => (
            <FeatureCard description={item.description} key={item.title} title={item.title} />
          ))}
        </div>
      </Section>

      <Section description="Ces informations sont provisoires et seront complétées à mesure que le prototype évoluera." title="Spécifications provisoires">
        <SpecTable items={productSpecs} />
      </Section>

      <CTASection
        description="L’équipe Nova peut présenter le cadre du prototype, ses objectifs et son état d’avancement actuel."
        secondaryHref="/contact"
        secondaryLabel="Poser une question"
        title="Discuter du prototype avec l’équipe Nova"
      />
    </>
  );
}
