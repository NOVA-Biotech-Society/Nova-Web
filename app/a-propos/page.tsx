import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "À propos — Nova",
  description:
    "Mission, origine, valeurs, équipe et vision de la startup étudiante Nova, prototype en développement.",
};

const about = content.aPropos;

export default function AProposPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border/70 bg-[linear-gradient(135deg,#fbfdfe_0%,#edf6fa_56%,#ffffff_100%)] py-16 sm:py-20 lg:py-28">
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-accent-strong/20 blur-3xl" />
        <div className="absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute left-1/3 top-1/2 h-56 w-56 rounded-full bg-accent/40 blur-3xl" />

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="max-w-3xl">
              <Badge>{about.eyebrow}</Badge>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {about.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                {about.description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg">
                  {content.cta.primary}
                </Button>
                <Button href="/dispositif" size="lg" variant="secondary">
                  {content.cta.secondaryDevice}
                </Button>
              </div>
            </div>

            <ProductVisual
              note={about.visual.note}
              title={about.visual.label}
            />
          </div>
        </Container>
      </section>

      <Section
        description={about.mission.description}
        eyebrow="Mission"
        title={about.mission.title}
      >
        <div className="grid gap-5 md:grid-cols-3">
          {about.mission.cards.map((card, index) => (
            <Card
              className="h-full rounded-lg border-primary/10 bg-[linear-gradient(180deg,#ffffff_0%,#f8fcfe_100%)] transition-shadow hover:shadow-[0_22px_56px_-32px_rgba(44,111,142,0.32)]"
              key={card.title}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {index + 1}
              </span>
              <h2 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                {card.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                {card.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        description={about.origin.description}
        eyebrow="Origine"
        title={about.origin.title}
        tone="muted"
      >
        <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <Card className="rounded-lg border-primary/12 bg-[linear-gradient(135deg,#ffffff_0%,#eef5f9_55%,#f8fcfe_100%)]">
            <Badge>Besoin humain</Badge>
            <p className="mt-6 text-lg leading-8 text-muted sm:text-xl">
              {about.origin.description}
            </p>
            <div className="mt-8 rounded-[24px] border border-primary/10 bg-white/75 px-5 py-5 text-sm leading-7 text-muted sm:text-base">
              Nova est présenté comme un prototype en développement, avec une
              approche progressive, lisible et volontairement prudente.
            </div>
          </Card>

          <div className="grid gap-4">
            {about.origin.points.map((point, index) => (
              <Card
                className="rounded-lg border-primary/10 transition-shadow hover:shadow-[0_18px_48px_-28px_rgba(16,24,32,0.22)]"
                key={point.title}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                  Point clé {index + 1}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                  {point.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                  {point.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section
        description={about.studentStartup.description}
        eyebrow="Startup étudiante"
        title={about.studentStartup.title}
        tone="accent"
      >
        <div className="hidden lg:block">
          <div className="relative">
            <div className="absolute left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] top-5 h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20" />
            <div className="grid grid-cols-4 gap-6">
              {about.studentStartup.items.map((item, index) => (
                <div className="relative flex flex-col items-center" key={item}>
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_8px_20px_-10px_rgba(44,111,142,0.55)]">
                    {index + 1}
                  </span>
                  <Card className="mt-4 w-full rounded-lg text-center">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {item}
                    </h3>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-0 lg:hidden">
          {about.studentStartup.items.map((item, index) => (
            <div className="relative flex gap-4" key={item}>
              <div className="flex flex-col items-center">
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_8px_20px_-10px_rgba(44,111,142,0.55)]">
                  {index + 1}
                </span>
                {index < about.studentStartup.items.length - 1 ? (
                  <span className="h-full w-0.5 bg-gradient-to-b from-primary/40 to-primary/10" />
                ) : null}
              </div>

              <div className="flex-1 pb-6">
                <Card className="rounded-lg">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {item}
                  </h3>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Valeurs" title={about.valuesTitle}>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {about.values.map((value, index) => (
            <Card
              className="h-full rounded-lg border-primary/10 transition-shadow hover:shadow-[0_18px_48px_-28px_rgba(16,24,32,0.22)]"
              key={value.title}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-sm font-semibold text-primary">
                {index + 1}
              </span>
              <h2 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                {value.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        description={about.team.description}
        eyebrow="Équipe"
        title={about.team.title}
        tone="muted"
      >
        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <Card className="rounded-lg border-primary/18 bg-[linear-gradient(180deg,#101820_0%,#2c6f8e_100%)] text-primary-foreground">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/72">
              Placeholder équipe
            </p>
            <p className="mt-5 text-xl font-semibold leading-8">
              {about.team.note}
            </p>
            <p className="mt-4 text-sm leading-7 text-primary-foreground/82 sm:text-base">
              La page présente volontairement une structure générique tant que
              les profils réels ne sont pas encore prêts à être publiés.
            </p>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            {about.team.roles.map((role) => (
              <Card
                className="rounded-lg border-primary/10 bg-[linear-gradient(180deg,#ffffff_0%,#f8fcfe_100%)]"
                key={role.title}
              >
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {role.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                  {role.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section
        description={about.vision.description}
        eyebrow="Vision"
        title={about.vision.title}
      >
        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <Card className="rounded-lg border-primary/18 bg-[linear-gradient(180deg,#101820_0%,#2c6f8e_100%)] text-primary-foreground">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/75">
              Étape par étape
            </p>
            <p className="mt-5 text-2xl font-semibold leading-tight sm:text-3xl">
              Une trajectoire utile, mieux documentée et plus lisible.
            </p>
            <p className="mt-4 text-sm leading-7 text-primary-foreground/82 sm:text-base">
              La vision de Nova reste volontairement ancrée dans une progression
              réaliste, attentive aux besoins et aux limites du prototype.
            </p>
            <div className="mt-8">
              <Button href="/ressources" size="lg" variant="secondary">
                {about.vision.secondaryLabel}
              </Button>
            </div>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            {about.vision.items.map((item, index) => (
              <Card
                className="rounded-lg border-primary/10 transition-shadow hover:shadow-[0_18px_48px_-28px_rgba(16,24,32,0.22)]"
                key={item}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                  Objectif {index + 1}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                  {item}
                </h3>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        description={about.finalCta.description}
        primaryHref="/contact"
        primaryLabel={content.cta.primary}
        secondaryHref={null}
        secondaryLabel={null}
        title={about.finalCta.title}
      />
    </>
  );
}
