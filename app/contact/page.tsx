import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact — Nova",
  description:
    "Formulaire de contact Nova pour poser une question, partager un besoin ou discuter d’une collaboration autour du prototype.",
};

const contact = content.contact;
const formCtaLabel = "Accéder au formulaire";

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border/70 bg-[linear-gradient(135deg,#fbfdfe_0%,#edf6fa_56%,#ffffff_100%)] py-16 sm:py-20 lg:py-28">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="max-w-3xl">
              <Badge>{contact.eyebrow}</Badge>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {contact.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                {contact.description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="#formulaire-contact" size="lg">
                  {formCtaLabel}
                </Button>
                <Button href="/dispositif" size="lg" variant="secondary">
                  {content.cta.secondaryDevice}
                </Button>
              </div>
            </div>

            <ProductVisual note={contact.visual.note} title={contact.visual.label} />
          </div>
        </Container>
      </section>

      <Section
        description={contact.form.description}
        eyebrow="Formulaire"
        id="formulaire-contact"
        title={contact.form.title}
      >
        <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
          <ContactForm />

          <div className="space-y-4">
            <Card className="rounded-lg border-primary/10 bg-[linear-gradient(180deg,#101820_0%,#2c6f8e_100%)] text-primary-foreground">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/75">
                Version V1
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                Formulaire simulé
              </h2>
              <p className="mt-4 text-sm leading-7 text-primary-foreground/82 sm:text-base">
                Aucun message n’est envoyé à un service externe pour le moment.
                Le formulaire prépare simplement la future connexion à un
                service email, une API ou un CRM.
              </p>
            </Card>

            <Card className="rounded-lg border-primary/10">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Cadre du contact
              </p>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                Nova est présenté comme un prototype en développement. Les
                demandes sont traitées avec prudence, notamment lorsqu’elles
                concernent l’usage, le confort ou la sécurité.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      <Section
        description={contact.requestTypes.description}
        eyebrow="Demandes"
        title={contact.requestTypes.title}
        tone="muted"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {contact.requestTypes.items.map((item, index) => (
            <Card
              className="h-full rounded-lg border-primary/10 bg-[linear-gradient(180deg,#ffffff_0%,#f8fcfe_100%)] transition-shadow hover:shadow-[0_22px_56px_-32px_rgba(44,111,142,0.32)]"
              key={item.title}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {index + 1}
              </span>
              <h2 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        description={contact.info.description}
        eyebrow="Contact"
        title={contact.info.title}
        tone="accent"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {contact.info.items.map((item) => (
            <Card className="rounded-lg border-primary/10" key={item.label}>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                {item.label}
              </p>
              <p className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                {item.value}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="Suivi" title={contact.nextSteps.title}>
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-4 md:grid-cols-3">
            {contact.nextSteps.items.map((item, index) => (
              <Card className="rounded-lg border-primary/10" key={item}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {index + 1}
                </span>
                <p className="mt-5 text-sm font-semibold leading-7 text-foreground sm:text-base">
                  {item}
                </p>
              </Card>
            ))}
          </div>

          <Card className="rounded-lg border-primary/20 bg-[linear-gradient(135deg,#edf6fa_0%,#ffffff_54%,#f7fbfd_100%)]">
            <Badge>Prudence</Badge>
            <p className="mt-5 text-base font-medium leading-8 text-foreground">
              {contact.finalNote}
            </p>
          </Card>
        </div>
      </Section>

      <CTASection
        description={contact.finalCta.description}
        primaryHref="#formulaire-contact"
        primaryLabel={formCtaLabel}
        secondaryHref="/dispositif"
        secondaryLabel={contact.finalCta.secondaryLabel}
        title={contact.finalCta.title}
      />
    </>
  );
}
