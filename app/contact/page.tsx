import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact — Nova",
  description:
    "Formulaire de contact Nova pour poser une question, partager un besoin ou discuter d’une collaboration autour du prototype.",
};

const contact = content.contact;

export default function ContactPage() {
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
                Accéder au formulaire
              </Button>
              <Button href="/#solution" size="lg" variant="secondary">
                Découvrir Nova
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
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Version V1</p>
                <h2 className="mt-4 text-2xl font-semibold tracking-normal text-foreground">Formulaire simulé</h2>
                <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                  Aucun message n’est envoyé à un service externe pour le moment.
                </p>
              </Card>

              <Card className="rounded-lg bg-[linear-gradient(180deg,#ffffff_0%,#eef6f9_100%)]">
                <Badge>Prudence</Badge>
                <p className="mt-5 text-base font-medium leading-8 text-foreground">{contact.finalNote}</p>
              </Card>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
