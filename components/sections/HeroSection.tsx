import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { content } from "@/data/content";

const movementHighlights = [
  "Descente accompagnée",
  "Position assise plus stable",
  "Transitions plus contrôlées",
  "Remontée progressive",
];

export function HeroSection() {
  return (
    <section className="border-b border-border/70 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="max-w-3xl">
            <Badge>{content.brand.status}</Badge>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {content.home.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-xl">
              {content.home.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                {content.cta.primary}
              </Button>
              <Button href="/dispositif" size="lg" variant="secondary">
                {content.cta.secondaryDevice}
              </Button>
            </div>
          </div>

          <Card className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#eef4f8_100%)]">
            <div className="absolute -right-10 top-0 h-32 w-32 rounded-full bg-accent-strong/25 blur-3xl" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Vision du prototype
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                Une base sérieuse pour présenter Nova avec clarté
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                Cette V1 structure le récit produit, l’état du prototype, les points de prudence et un chemin de
                contact simple pour la suite du projet.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {movementHighlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-border/70 bg-surface px-4 py-3 text-sm font-medium text-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-primary/12 bg-primary/8 p-4">
                <p className="text-sm font-semibold text-primary">CTA principal</p>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Le site est conçu pour orienter naturellement la prise de contact, sans surpromesse et sans langage
                  médical excessif.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
