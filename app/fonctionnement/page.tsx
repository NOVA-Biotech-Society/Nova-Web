import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "Fonctionnement — Nova",
  description: "Principe général, étapes du mouvement et schéma textuel du prototype Nova.",
};

export default function FonctionnementPage() {
  return (
    <>
      <PageHeader
        actions={
          <>
            <Button href="/contact">{content.cta.primary}</Button>
            <Button href="/dispositif" variant="secondary">
              {content.cta.secondaryDevice}
            </Button>
          </>
        }
        description={content.fonctionnement.description}
        eyebrow={content.fonctionnement.eyebrow}
        title={content.fonctionnement.title}
      />

      <Section title="Principe général">
        <Card>
          <p className="text-base leading-8 text-muted">{content.fonctionnement.principle}</p>
        </Card>
      </Section>

      <Section title="Étapes du mouvement" tone="muted">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {content.fonctionnement.steps.map((step, index) => (
            <Card key={step}>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Étape {index + 1}</p>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{step}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Schéma textuel">
        <Card className="bg-[linear-gradient(180deg,#ffffff_0%,#edf4f7_100%)]">
          <p className="text-lg font-semibold tracking-tight sm:text-xl">{content.fonctionnement.diagram}</p>
        </Card>
      </Section>

      <Section title="Ce que Nova ne fait pas">
        <Card>
          <p className="text-sm leading-7 text-muted sm:text-base">{content.fonctionnement.limitations}</p>
        </Card>
      </Section>

      <CTASection
        description="Si vous souhaitez comprendre le cadre de développement ou partager un retour, la prise de contact reste le meilleur point d’entrée."
        secondaryHref="/securite"
        secondaryLabel="Voir la page Sécurité"
        title="Clarifier le fonctionnement du prototype"
      />
    </>
  );
}
