import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "Fonctionnement — Nova",
  description:
    "Explication pédagogique du fonctionnement général du prototype Nova et des transitions de la prière qu'il cherche à accompagner.",
};

const fonctionnement = content.fonctionnement;

export default function FonctionnementPage() {
  return (
    <>
      {/* ─── 1. Hero explicatif ─── */}
      <section className="relative isolate overflow-hidden border-b border-border/70 bg-[linear-gradient(135deg,#fbfdfe_0%,#edf6fa_56%,#ffffff_100%)] py-16 sm:py-20 lg:py-28">
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-accent-strong/20 blur-3xl" />
        <div className="absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute right-1/3 top-1/2 h-56 w-56 rounded-full bg-accent/40 blur-3xl" />

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="max-w-3xl">
              <Badge>{fonctionnement.eyebrow}</Badge>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {fonctionnement.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                {fonctionnement.description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg">
                  {content.cta.primary}
                </Button>
                <Button href="/dispositif" size="lg" variant="secondary">
                  Voir le dispositif
                </Button>
              </div>
            </div>

            <ProductVisual
              note={fonctionnement.visual.note}
              title={fonctionnement.visual.label}
            />
          </div>
        </Container>
      </section>

      {/* ─── 2. Principe général ─── */}
      <Section
        description={fonctionnement.principle.description}
        eyebrow="Principe général"
        title={fonctionnement.principle.title}
      >
        <div className="grid gap-5 md:grid-cols-3">
          {fonctionnement.principle.cards.map((card) => (
            <FeatureCard
              description={card.description}
              key={card.title}
              title={card.title}
            />
          ))}
        </div>
      </Section>

      {/* ─── 3. Parcours du mouvement — Timeline premium ─── */}
      <Section
        description={fonctionnement.movementPath.description}
        eyebrow="Parcours du mouvement"
        title={fonctionnement.movementPath.title}
        tone="muted"
      >
        {/* Desktop: horizontal timeline with connecting line */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] top-5 h-0.5 bg-gradient-to-r from-primary/30 via-primary/50 to-primary/30" />

            <div className="grid grid-cols-4 gap-6">
              {fonctionnement.movementPath.steps.map((step, index) => (
                <div className="relative flex flex-col items-center" key={step.title}>
                  {/* Step number circle */}
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_8px_20px_-10px_rgba(44,111,142,0.55)]">
                    {index + 1}
                  </span>

                  {/* Arrow indicator */}
                  <span className="mt-2 flex h-4 w-4 items-center justify-center text-primary/50">
                    <svg
                      fill="none"
                      height="12"
                      viewBox="0 0 12 12"
                      width="12"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6 2L6 10M6 10L2 6M6 10L10 6"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>

                  {/* Card */}
                  <Card className="mt-2 w-full rounded-lg text-center">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {step.description}
                    </p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile / Tablet: vertical stacked cards with lateral line */}
        <div className="lg:hidden">
          <div className="relative space-y-0">
            {fonctionnement.movementPath.steps.map((step, index) => (
              <div className="relative flex gap-4" key={step.title}>
                {/* Vertical line + circle */}
                <div className="flex flex-col items-center">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_8px_20px_-10px_rgba(44,111,142,0.55)]">
                    {index + 1}
                  </span>
                  {index < fonctionnement.movementPath.steps.length - 1 && (
                    <span className="my-0 h-full w-0.5 bg-gradient-to-b from-primary/40 to-primary/10" />
                  )}
                </div>

                {/* Card */}
                <div className="pb-6 flex-1">
                  <Card className="rounded-lg">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {step.description}
                    </p>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── 4. Schéma simplifié ─── */}
      <Section
        description={fonctionnement.diagram.description}
        eyebrow="Schéma simplifié"
        title={fonctionnement.diagram.title}
      >
        <Card className="overflow-hidden rounded-lg bg-[linear-gradient(135deg,#ffffff_0%,#edf6fa_100%)]">
          {/* Desktop: horizontal flow */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-4 gap-0">
              {fonctionnement.diagram.steps.map((step, index) => (
                <div className="relative flex items-stretch" key={step}>
                  <div className="flex flex-1 flex-col rounded-2xl border border-border/80 bg-white/82 px-5 py-6 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                      Étape {index + 1}
                    </p>
                    <p className="mt-3 text-lg font-semibold leading-snug text-foreground">
                      {step}
                    </p>
                  </div>
                  {index < fonctionnement.diagram.steps.length - 1 && (
                    <span className="absolute -right-4 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border/80 bg-surface text-primary shadow-sm">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: vertical flow */}
          <div className="space-y-0 lg:hidden">
            {fonctionnement.diagram.steps.map((step, index) => (
              <div className="relative" key={step}>
                <div className="rounded-2xl border border-border/80 bg-white/82 px-5 py-5 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    Étape {index + 1}
                  </p>
                  <p className="mt-3 text-lg font-semibold leading-snug text-foreground">
                    {step}
                  </p>
                </div>
                {index < fonctionnement.diagram.steps.length - 1 && (
                  <span className="mx-auto my-3 flex h-8 w-8 items-center justify-center rounded-full border border-border/80 bg-surface text-primary">
                    ↓
                  </span>
                )}
              </div>
            ))}
          </div>
        </Card>
      </Section>

      {/* ─── 5. Ce que Nova cherche à accompagner ─── */}
      <Section
        description={fonctionnement.targetedTransitions.description}
        eyebrow="Ce que Nova cherche à accompagner"
        title={fonctionnement.targetedTransitions.title}
        tone="accent"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {fonctionnement.targetedTransitions.items.map((item, index) => (
            <Card className="group rounded-lg transition-shadow hover:shadow-[0_22px_56px_-32px_rgba(44,111,142,0.32)]" key={item}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold leading-7 text-foreground">
                {item}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Un moment de transition exigeant, abordé avec prudence autour du contrôle et de l&apos;effort ressenti.
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ─── 6. Ce que Nova ne fait pas ─── */}
      <Section
        description={fonctionnement.exclusions.description}
        eyebrow="Transparence"
        title={fonctionnement.exclusions.title}
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {fonctionnement.exclusions.points.map((point) => (
            <Card className="group rounded-lg border-primary/10 bg-[linear-gradient(180deg,#ffffff_0%,#f8fcfe_100%)] transition-shadow hover:shadow-[0_18px_48px_-28px_rgba(16,24,32,0.22)]" key={point}>
              {/* X icon */}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/8 text-primary">
                <svg
                  fill="none"
                  height="18"
                  viewBox="0 0 24 24"
                  width="18"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 6L6 18M6 6l12 12"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <p className="mt-4 text-sm font-semibold leading-7 text-foreground sm:text-base">
                {point}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ─── 7. Prototype en évolution ─── */}
      <Section
        description={fonctionnement.evolution.description}
        eyebrow="Prototype en évolution"
        title={fonctionnement.evolution.title}
        tone="muted"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr]">
          <div className="grid gap-4 md:grid-cols-3">
            {fonctionnement.evolution.steps.map((step, index) => (
              <Card className="rounded-lg" key={step}>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                  Phase {index + 1}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                  {step}
                </h3>
              </Card>
            ))}
          </div>

          <Card className="rounded-lg bg-[linear-gradient(180deg,#101820_0%,#2c6f8e_100%)] text-primary-foreground">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/75">
              Cadre de prudence
            </p>
            <p className="mt-4 text-base leading-8 text-primary-foreground/84">
              Les conditions d&apos;usage, les limites et les validations à
              prévoir sont détaillées dans la page Sécurité.
            </p>
            <div className="mt-6">
              <Button href="/securite" variant="secondary">
                Voir la sécurité du projet
              </Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* ─── 8. CTA final ─── */}
      <CTASection
        description={fonctionnement.finalCta.description}
        secondaryHref={null}
        secondaryLabel={null}
        title={fonctionnement.finalCta.title}
      />
    </>
  );
}
