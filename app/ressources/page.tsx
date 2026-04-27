import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "Ressources — Nova",
  description: "Placeholders V1 pour la brochure, la fiche technique et la vidéo de démonstration Nova.",
};

export default function RessourcesPage() {
  return (
    <>
      <PageHeader
        actions={<Button href="/contact">{content.cta.primary}</Button>}
        description={content.ressources.description}
        eyebrow={content.ressources.eyebrow}
        title={content.ressources.title}
      />

      <Section title="Documents et médias Nova">
        <div className="grid gap-5 md:grid-cols-3">
          {content.ressources.items.map((item) => (
            <Card key={item}>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Placeholder V1</p>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{item}</p>
            </Card>
          ))}
        </div>
      </Section>

      <CTASection
        description="Les ressources réelles seront ajoutées dans une seconde phase avec les visuels, la brochure et la démonstration du prototype."
        secondaryHref="/contact"
        secondaryLabel="Demander des informations"
        title="Préparer les futurs supports Nova"
      />
    </>
  );
}
