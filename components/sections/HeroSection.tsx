import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { content } from "@/data/content";

const movementHighlights = [
  "Descente",
  "Position assise",
  "Transition",
  "Remontée",
];

const confidenceSignals = [
  "Prototype en développement",
  "Communication prudente",
  "Contact direct avec l’équipe",
];

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden border-b border-border/70 bg-[linear-gradient(135deg,#f9fcfd_0%,#eef6f9_58%,#ffffff_100%)]">
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-16 z-0 h-[32rem] w-[32rem] object-contain opacity-[0.08] sm:-right-16 sm:h-[42rem] sm:w-[42rem] lg:right-4 lg:top-8 lg:opacity-[0.12]"
        height={672}
        priority
        src="/images/logo/nova-logo-noir-transparent.png"
        width={672}
      />
      <div className="absolute inset-x-0 bottom-0 z-0 h-40 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.72)_100%)]" />

      <Container className="relative z-10">
        <div className="flex min-h-[calc(100svh-5rem)] flex-col justify-center py-16 sm:py-20 lg:py-24">
          <div className="max-w-4xl">
            <Badge>{content.brand.status}</Badge>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Dispositif d’assistance au mouvement
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-normal text-foreground sm:text-5xl lg:text-6xl">
              {content.home.hero.title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
              {content.home.hero.subtitle}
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

          <div className="mt-14 grid gap-4 border-y border-border/80 py-6 sm:grid-cols-4 lg:max-w-4xl">
            {movementHighlights.map((item) => (
              <div key={item}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Mouvement</p>
                <p className="mt-2 text-base font-semibold text-foreground">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {confidenceSignals.map((item) => (
              <span
                className="rounded-full border border-border/80 bg-white/72 px-4 py-2 text-sm font-medium text-foreground shadow-sm backdrop-blur"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
