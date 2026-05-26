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
  title: "Sécurité — Nova",
  description:
    "Cadre de prudence, limites actuelles et transparence autour du prototype Nova, dispositif d\u0027assistance au mouvement en développement.",
};

const securite = content.securite;

export default function SecuritePage() {
  return (
    <>
      {/* ─── 1. Hero sécurité ─── */}
      <section className="relative isolate overflow-hidden border-b border-border/70 bg-[linear-gradient(135deg,#fbfdfe_0%,#edf6fa_56%,#ffffff_100%)] py-16 sm:py-20 lg:py-28">
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-accent-strong/20 blur-3xl" />
        <div className="absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute left-1/3 top-1/2 h-56 w-56 rounded-full bg-accent/40 blur-3xl" />

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="max-w-3xl">
              <Badge>{securite.eyebrow}</Badge>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {securite.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                {securite.description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg">
                  {content.cta.primary}
                </Button>
                <Button href="/fonctionnement" size="lg" variant="secondary">
                  Voir le fonctionnement
                </Button>
              </div>
            </div>

            <ProductVisual
              note={securite.visual.note}
              title={securite.visual.label}
            />
          </div>
        </Container>
      </section>

      {/* ─── 2. Approche de sécurité ─── */}
      <Section
        description={securite.approach.description}
        eyebrow="Approche de sécurité"
        title={securite.approach.title}
      >
        <div className="grid gap-5 md:grid-cols-3">
          {securite.approach.cards.map((card) => (
            <FeatureCard
              description={card.description}
              key={card.title}
              title={card.title}
            />
          ))}
        </div>
      </Section>

      {/* ─── 3. Prototype en développement ─── */}
      <Section
        description={securite.prototypeStatus.description}
        eyebrow="État du prototype"
        title={securite.prototypeStatus.title}
        tone="muted"
      >
        <div className="grid gap-6 lg:grid-cols-[0.65fr_1.35fr]">
          <Card className="rounded-lg bg-[linear-gradient(180deg,#101820_0%,#2c6f8e_100%)] text-primary-foreground">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/75">
              Disponibilité
            </p>
            <p className="mt-5 text-2xl font-semibold leading-tight sm:text-3xl">
              Non commercialisé
            </p>
            <div className="mt-5">
              <Badge className="border-primary-foreground/20 bg-primary-foreground/12 text-primary-foreground">
                Prototype
              </Badge>
            </div>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            {securite.prototypeStatus.points.map((point) => (
              <Card className="rounded-lg" key={point}>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <svg
                    fill="none"
                    height="16"
                    viewBox="0 0 24 24"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </span>
                <p className="mt-3 text-sm font-semibold leading-7 text-foreground sm:text-base">
                  {point}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── 4. Ce qui est testé progressivement ─── */}
      <Section
        description={securite.testing.description}
        eyebrow="Tests progressifs"
        title={securite.testing.title}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {securite.testing.items.map((item) => (
            <Card
              className="group rounded-lg transition-shadow hover:shadow-[0_22px_56px_-32px_rgba(44,111,142,0.32)]"
              key={item}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-primary">
                <svg
                  fill="none"
                  height="16"
                  viewBox="0 0 24 24"
                  width="16"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </svg>
              </span>
              <p className="mt-4 text-base font-semibold leading-7 text-foreground">
                {item}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                À évaluer et améliorer progressivement.
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ─── 5. Limites actuelles ─── */}
      <Section
        description={securite.limits.description}
        eyebrow="Limites"
        title={securite.limits.title}
        tone="accent"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {securite.limits.points.map((point) => (
            <Card
              className="group rounded-lg border-primary/10 transition-shadow hover:shadow-[0_18px_48px_-28px_rgba(16,24,32,0.22)]"
              key={point}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/8 text-primary">
                <svg
                  fill="none"
                  height="18"
                  viewBox="0 0 24 24"
                  width="18"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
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

      {/* ─── 6. Avertissement important ─── */}
      <Section eyebrow="Avertissement" title={securite.warning.title}>
        <Card className="rounded-lg border-primary/20 bg-[linear-gradient(135deg,#edf6fa_0%,#ffffff_50%,#e2f0f6_100%)]">
          <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
            {/* Shield icon */}
            <div className="shrink-0">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/12 text-primary shadow-sm">
                <svg
                  fill="none"
                  height="28"
                  viewBox="0 0 24 24"
                  width="28"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M12 8v4m0 4h.01"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </svg>
              </span>
            </div>

            <div className="space-y-4">
              <Badge>Prudence</Badge>
              <p className="text-base font-medium leading-8 text-foreground sm:text-lg">
                {securite.warning.text}
              </p>
              <p className="text-sm leading-7 text-muted sm:text-base">
                {securite.warning.extra}
              </p>
            </div>
          </div>
        </Card>
      </Section>

      {/* ─── 7. Transparence et prochaines étapes ─── */}
      <Section
        description={securite.transparency.description}
        eyebrow="Prochaines étapes"
        title={securite.transparency.title}
        tone="muted"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_0.6fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {securite.transparency.steps.map((step, index) => (
              <Card className="rounded-lg" key={step}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_8px_20px_-10px_rgba(44,111,142,0.55)]">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                  {step}
                </h3>
              </Card>
            ))}
          </div>

          <Card className="flex flex-col justify-between rounded-lg bg-[linear-gradient(180deg,#ffffff_0%,#edf6fa_100%)]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Ressources
              </p>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                Les documents, visuels et démonstrations seront ajoutés
                progressivement à mesure que le projet avance.
              </p>
            </div>
            <div className="mt-6">
              <Button href="/ressources" variant="secondary">
                Voir les ressources
              </Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* ─── 8. CTA final ─── */}
      <CTASection
        description={securite.finalCta.description}
        secondaryHref={null}
        secondaryLabel={null}
        title={securite.finalCta.title}
      />
    </>
  );
}
