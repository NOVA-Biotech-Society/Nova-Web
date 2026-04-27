import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "Sécurité — Nova",
  description: "Cadre de prudence, limites actuelles et transparence autour du prototype Nova.",
};

export default function SecuritePage() {
  return (
    <>
      <PageHeader
        actions={<Button href="/contact">{content.cta.primary}</Button>}
        description={content.securite.description}
        eyebrow={content.securite.eyebrow}
        title={content.securite.title}
      />

      <Section title="Sécurité d’abord">
        <div className="grid gap-5 md:grid-cols-3">
          {content.securite.priorities.map((item) => (
            <Card key={item}>
              <p className="text-sm leading-7 text-muted sm:text-base">{item}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Prototype en développement" tone="muted">
        <div className="grid gap-5 md:grid-cols-3">
          {content.securite.validations.map((item) => (
            <Card key={item}>
              <p className="text-sm leading-7 text-muted sm:text-base">{item}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Limites actuelles">
        <div className="grid gap-5 md:grid-cols-3">
          {content.securite.limits.map((item) => (
            <Card key={item}>
              <p className="text-sm leading-7 text-muted sm:text-base">{item}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Transparence">
        <Card>
          <p className="text-base leading-8 text-muted">{content.securite.transparency}</p>
        </Card>
      </Section>

      <Section title="Avertissement important">
        <Card className="bg-primary text-primary-foreground">
          <p className="text-base leading-8 text-primary-foreground/92">{content.safety.mandatoryNotice}</p>
        </Card>
      </Section>

      <CTASection
        description="Nova privilégie une communication prudente et transparente. Le formulaire de contact permet d’ouvrir un échange dans ce cadre."
        secondaryHref="/fonctionnement"
        secondaryLabel="Comprendre le fonctionnement"
        title="Poser une question sur le cadre de développement"
      />
    </>
  );
}
