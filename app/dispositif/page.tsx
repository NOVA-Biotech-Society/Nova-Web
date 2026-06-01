import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Section } from "@/components/ui/Section";
import { SpecTable } from "@/components/ui/SpecTable";
import { content } from "@/data/content";
import { productSpecs } from "@/data/specs";

export const metadata: Metadata = {
  title: "Le dispositif — Nova",
  description:
    "Présentation du prototype Nova, dispositif d’assistance au mouvement conçu pour accompagner certaines transitions de la prière.",
};

const device = content.dispositif;

export default function DispositifPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border/70 bg-[linear-gradient(135deg,#fbfdfe_0%,#edf6fa_54%,#ffffff_100%)] py-16 sm:py-20 lg:py-24">
        <div className="absolute -right-28 top-8 h-80 w-80 rounded-full bg-accent-strong/20 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-primary/8 blur-3xl" />

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="max-w-3xl">
              <Badge>{device.eyebrow}</Badge>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
                {device.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">{device.description}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg">
                  {content.cta.primary}
                </Button>
                <Button href="/fonctionnement" size="lg" variant="secondary">
                  {content.cta.secondaryFunctioning}
                </Button>
              </div>
            </div>

            <ProductVisual note={device.visual.note} title={device.visual.label} />
          </div>
        </Container>
      </section>

      <Section
        description="Une base produit claire pour expliquer l’intention, le cadre d’usage et le niveau de maturité du prototype."
        eyebrow="Présentation générale"
        title="Un dispositif externe d’assistance au mouvement"
      >
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="rounded-lg">
            <div className="space-y-5 text-base leading-8 text-muted sm:text-lg">
              {device.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Card>

          <Card className="rounded-lg bg-[linear-gradient(180deg,#ffffff_0%,#edf6fa_100%)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Principe directeur</p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">Accompagner sans remplacer</h2>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              La page présente le dispositif à un niveau volontairement général. Les détails techniques exacts restent à
              confirmer avec les prochaines itérations du prototype.
            </p>
          </Card>
        </div>
      </Section>

      <Section
        description="Le prototype se concentre sur les moments où le contrôle, la stabilité et la confiance sont particulièrement importants."
        eyebrow="Objectif du prototype"
        title="Trois intentions produit simples"
        tone="muted"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {device.objectives.map((item) => (
            <FeatureCard description={item.description} key={item.title} title={item.title} />
          ))}
        </div>
      </Section>

      <Section
        description="Les informations restent générales afin de ne pas inventer de caractéristiques techniques non confirmées."
        eyebrow="Composants principaux"
        title="Une structure expliquée avec prudence"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {device.components.map((item) => (
            <FeatureCard description={item.description} key={item.title} title={item.title} />
          ))}
        </div>
        <div className="mt-8 rounded-lg border border-primary/15 bg-primary/8 px-5 py-5 text-sm leading-7 text-muted sm:px-6 sm:text-base">
          {device.componentsNote}
        </div>
      </Section>

      <Section
        description="Une lecture simple des étapes que le prototype cherche à accompagner pendant la prière."
        eyebrow="Mouvements accompagnés"
        title="De la position debout à la remontée"
        tone="accent"
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {device.movements.map((step, index) => (
            <Card className="rounded-lg" key={step.title}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {index + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{step.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        description={device.comfort.description}
        eyebrow="Confort et ajustement"
        title="Une expérience pensée avec sobriété"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {device.comfort.points.map((point) => (
            <Card className="rounded-lg" key={point}>
              <p className="text-base font-semibold text-foreground">{point}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        description="Ces informations sont provisoires et seront complétées à mesure que le prototype évoluera."
        eyebrow="Spécifications provisoires"
        title="Un cadre clair pour la V1"
        tone="muted"
      >
        <SpecTable items={productSpecs} />
      </Section>

      <Section description={device.prototypeState.description} eyebrow="Prototype" title={device.prototypeState.title}>
        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <Card className="rounded-lg bg-[linear-gradient(180deg,#101820_0%,#2c6f8e_100%)] text-primary-foreground">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/75">Disponibilité</p>
            <p className="mt-5 text-3xl font-semibold leading-tight">{device.prototypeState.availability}</p>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            {device.prototypeState.steps.map((step, index) => (
              <Card className="rounded-lg" key={step}>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Étape {index + 1}</p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">{step}</h3>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section description={device.limits.description} eyebrow="Transparence" title={device.limits.title} tone="accent">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {device.limits.points.map((point) => (
            <Card className="rounded-lg" key={point}>
              <p className="text-sm font-semibold leading-7 text-foreground sm:text-base">{point}</p>
            </Card>
          ))}
        </div>
      </Section>

      <CTASection
        description={device.finalCta.description}
        secondaryHref={null}
        secondaryLabel={null}
        title={device.finalCta.title}
      />
    </>
  );
}
