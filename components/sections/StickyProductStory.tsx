import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const storyPanels = [
  {
    title: "Accompagner",
    text: "Une assistance pensée pour soutenir certaines transitions.",
  },
  {
    title: "Stabiliser",
    text: "Une approche centrée sur le contrôle et la confiance.",
  },
  {
    title: "Respecter",
    text: "Un prototype conçu autour des gestes de la prière.",
  },
];

export function StickyProductStory() {
  return (
    <section className="sticky-product-story section-band-solution scroll-mt-24 py-20 sm:py-24 lg:py-32" data-scroll-scene id="solution">
      <Container className="max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.82fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ScrollReveal>
              <Badge>Solution</Badge>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-normal text-foreground sm:text-5xl">
                Un prototype pensé pour accompagner le mouvement.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                Nova se concentre sur trois transitions exigeantes : descendre, s’asseoir, puis se relever.
              </p>
              <ProductVisual
                className="scroll-product-visual mt-10 min-h-[28rem] lg:min-h-[32rem]"
                note="Visuel provisoire en attendant les images réelles du prototype."
                title="Prototype Nova"
              />
            </ScrollReveal>
          </div>

          <div className="space-y-8 lg:pt-28">
            {storyPanels.map((panel, index) => (
              <ScrollReveal delay={index * 90} key={panel.title}>
                <article className="story-panel rounded-lg border border-border/80 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbfd_100%)] p-7 shadow-[0_24px_64px_-38px_rgba(16,24,32,0.28)] sm:p-9 lg:min-h-[18rem]">
                  <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                    0{index + 1}
                  </span>
                  <h3 className="mt-6 text-3xl font-semibold tracking-normal text-foreground sm:text-4xl">
                    {panel.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-8 text-muted sm:text-lg">{panel.text}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
