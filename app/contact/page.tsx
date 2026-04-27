import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact — Nova",
  description: "Formulaire de contact Nova pour questions, partenariats et demandes d’information.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        description={content.contactPage.description}
        eyebrow={content.contactPage.eyebrow}
        title={content.contactPage.title}
      />

      <Section title="Formulaire de contact">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <ContactForm />

          <div className="space-y-4">
            <Card>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Contact placeholder</p>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{content.contact.email}</p>
            </Card>
            <Card>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Coordonnées</p>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{content.contact.location}</p>
            </Card>
            <Card>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Précision</p>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{content.contact.responseTime}</p>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
