import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/forms/ContactForm";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { getContent, type SiteLocale } from "@/data/content";

const pageLabels: Record<SiteLocale, {
  metaTitle: string;
  metaDescription: string;
  accessForm: string;
  discover: string;
  asideEyebrow: string;
  asideTitle: string;
  asideText: string;
  cautionBadge: string;
}> = {
  fr: {
    metaTitle: "Contact — Nova",
    metaDescription:
      "Formulaire de contact Nova pour poser une question, partager un besoin ou discuter d’une collaboration autour du prototype.",
    accessForm: "Accéder au formulaire",
    discover: "Découvrir Nova",
    asideEyebrow: "Échange direct",
    asideTitle: "Votre message arrive à l’équipe",
    asideText:
      "Les informations transmises sont utilisées uniquement pour répondre à votre demande.",
    cautionBadge: "Prudence",
  },
  en: {
    metaTitle: "Contact — Nova",
    metaDescription:
      "Nova contact form to ask a question, share a need, or discuss a collaboration around the prototype.",
    accessForm: "Go to the form",
    discover: "Discover Nova",
    asideEyebrow: "Direct contact",
    asideTitle: "Your message reaches the team",
    asideText:
      "The information you provide is used only to respond to your request.",
    cautionBadge: "Caution",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const labels = pageLabels[locale as SiteLocale] ?? pageLabels.fr;

  return {
    title: labels.metaTitle,
    description: labels.metaDescription,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const content = getContent(locale);
  const contact = content.contact;
  const labels = pageLabels[locale as SiteLocale] ?? pageLabels.fr;

  return (
    <>
      <section className="page-band-contact border-b border-border/70 py-14 sm:py-20">
        <Container className="max-w-7xl">
          <div className="max-w-3xl">
            <Badge>{contact.eyebrow}</Badge>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-normal text-foreground sm:text-6xl">
              {contact.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{contact.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#formulaire-contact" size="lg">
                {labels.accessForm}
              </Button>
              <Button href="/#solution" size="lg" variant="secondary">
                {labels.discover}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-band-contact-soft scroll-mt-24 py-16 sm:py-20" id="formulaire-contact">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(18rem,0.72fr)]">
            <ContactForm />

            <aside className="space-y-4">
              <Card className="rounded-lg">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{labels.asideEyebrow}</p>
                <h2 className="mt-4 text-2xl font-semibold tracking-normal text-foreground">{labels.asideTitle}</h2>
                <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{labels.asideText}</p>
              </Card>

              <Card className="rounded-lg bg-[linear-gradient(180deg,#ffffff_0%,#eef6f9_100%)]">
                <Badge>{labels.cautionBadge}</Badge>
                <p className="mt-5 text-base font-medium leading-8 text-foreground">{contact.finalNote}</p>
              </Card>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
