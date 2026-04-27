import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "À propos — Nova",
  description: "Mission, valeurs et vision de la startup étudiante Nova.",
};

export default function AProposPage() {
  return (
    <>
      <PageHeader
        actions={<Button href="/contact">{content.cta.primary}</Button>}
        description={content.aPropos.description}
        eyebrow={content.aPropos.eyebrow}
        title={content.aPropos.title}
      />

      <Section title="Mission">
        <Card>
          <p className="text-base leading-8 text-muted">{content.aPropos.mission}</p>
        </Card>
      </Section>

      <Section title="Pourquoi Nova existe" tone="muted">
        <Card>
          <p className="text-base leading-8 text-muted">{content.aPropos.why}</p>
        </Card>
      </Section>

      <Section title="Startup étudiante">
        <Card>
          <p className="text-base leading-8 text-muted">{content.aPropos.startup}</p>
        </Card>
      </Section>

      <Section title="Valeurs">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {content.aPropos.values.map((value) => (
            <Card key={value}>
              <p className="text-lg font-semibold tracking-tight">{value}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Vision">
        <Card>
          <p className="text-base leading-8 text-muted">{content.aPropos.vision}</p>
        </Card>
      </Section>

      <CTASection
        description="Nova avance par étapes et cherche à construire un projet crédible, utile et bien présenté dès sa première version web."
        secondaryHref="/ressources"
        secondaryLabel="Voir les ressources"
        title="Découvrir l’ambition du projet Nova"
      />
    </>
  );
}
