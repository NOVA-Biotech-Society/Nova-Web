import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FAQItem } from "@/components/ui/FAQItem";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "Ressources — Nova",
  description:
    "Documents, supports de présentation et informations utiles pour mieux comprendre le prototype Nova et son état d’avancement.",
};

const ressources = content.ressources;

function DocumentIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

const visualIcons = [ImageIcon, ImageIcon, VideoIcon] as const;
const visualBackgrounds = [
  "bg-[linear-gradient(135deg,#f8fcfe_0%,#edf6fa_100%)]",
  "bg-[linear-gradient(135deg,#ffffff_0%,#eef5f9_100%)]",
  "bg-[linear-gradient(135deg,#f4fbfd_0%,#e7f1f6_100%)]",
] as const;

export default function RessourcesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border/70 bg-[linear-gradient(135deg,#fbfdfe_0%,#edf6fa_56%,#ffffff_100%)] py-16 sm:py-20 lg:py-28">
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-accent-strong/20 blur-3xl" />
        <div className="absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-56 w-56 rounded-full bg-accent/40 blur-3xl" />

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="max-w-3xl">
              <Badge>{ressources.eyebrow}</Badge>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {ressources.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                {ressources.description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg">
                  {content.cta.primary}
                </Button>
                <Button href="/dispositif" size="lg" variant="secondary">
                  Découvrir le dispositif
                </Button>
              </div>
            </div>

            <ProductVisual
              note={ressources.visual.note}
              title={ressources.visual.label}
            />
          </div>
        </Container>
      </section>

      <Section
        description={ressources.documents.description}
        eyebrow="Documents"
        title={ressources.documents.title}
      >
        <div className="grid gap-5 md:grid-cols-3">
          {ressources.documents.items.map((document) => (
            <Card
              className="flex h-full flex-col rounded-lg border-primary/10 bg-[linear-gradient(180deg,#ffffff_0%,#f8fcfe_100%)] transition-shadow hover:shadow-[0_22px_56px_-32px_rgba(44,111,142,0.32)]"
              key={document.title}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <DocumentIcon />
                </span>
                <Badge>{document.status}</Badge>
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                {document.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-muted sm:text-base">
                {document.description}
              </p>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-border/70 pt-5">
                <p className="text-sm leading-6 text-muted">
                  Le support sera ajouté dès qu&apos;il sera prêt à être partagé.
                </p>
                <Button disabled size="sm" variant="secondary">
                  À venir
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        description={ressources.visuals.description}
        eyebrow="Visuels"
        title={ressources.visuals.title}
        tone="muted"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {ressources.visuals.items.map((item, index) => {
            const Icon = visualIcons[index];

            return (
              <Card
                className="rounded-lg border-primary/10 transition-shadow hover:shadow-[0_22px_56px_-32px_rgba(44,111,142,0.32)]"
                key={item.title}
              >
                <div
                  className={[
                    "relative mb-5 overflow-hidden rounded-[24px] border border-border/60 p-5",
                    visualBackgrounds[index],
                  ].join(" ")}
                >
                  <div className="absolute -right-10 top-0 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
                  <div className="absolute -left-8 bottom-0 h-20 w-20 rounded-full bg-accent/60 blur-2xl" />

                  <div className="relative z-10 flex min-h-[11rem] flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-primary shadow-sm">
                        <Icon />
                      </span>
                      <Badge>{item.status}</Badge>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                        Placeholder média
                      </p>
                      <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
                        Les premiers visuels seront intégrés dès que les
                        supports définitifs seront prêts.
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        description={ressources.partners.description}
        eyebrow="Partenaires"
        title={ressources.partners.title}
        tone="accent"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ressources.partners.items.map((item, index) => (
            <Card
              className="rounded-lg border-primary/10 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbfd_100%)] transition-shadow hover:shadow-[0_22px_56px_-32px_rgba(44,111,142,0.32)]"
              key={item}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_8px_20px_-10px_rgba(44,111,142,0.55)]">
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                {item}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Un sujet de discussion possible avec l&apos;équipe Nova dans le
                cadre du développement du prototype.
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-8">
          <Button href="/contact" size="lg">
            Nous contacter
          </Button>
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Questions fréquentes sur les ressources">
        <div className="mx-auto max-w-3xl space-y-3">
          {ressources.faq.map((item) => (
            <FAQItem
              answer={item.answer}
              key={item.question}
              question={item.question}
            />
          ))}
        </div>
      </Section>

      <CTASection
        description={ressources.finalCta.description}
        primaryHref="/contact"
        primaryLabel={content.cta.primary}
        secondaryHref={null}
        secondaryLabel={null}
        title={ressources.finalCta.title}
      />
    </>
  );
}
