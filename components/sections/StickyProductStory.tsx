import { getLocale } from "next-intl/server";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { isSupportedLocale, type SiteLocale } from "@/data/content";

type StoryCopy = {
  badge: string;
  title: string;
  subtitle: string;
  visualNote: string;
  panels: { title: string; text: string }[];
};

const copyByLocale: Record<SiteLocale, StoryCopy> = {
  fr: {
    badge: "Solution",
    title: "Un prototype pensé pour accompagner le mouvement.",
    subtitle:
      "Nova se concentre sur trois transitions exigeantes : descendre, s’asseoir, puis se relever.",
    visualNote: "Visuel provisoire en attendant les images réelles du prototype.",
    panels: [
      { title: "Accompagner", text: "Une assistance pensée pour soutenir certaines transitions." },
      { title: "Stabiliser", text: "Une approche centrée sur le contrôle et la confiance." },
      { title: "Respecter", text: "Un prototype conçu autour des gestes de la prière." },
    ],
  },
  en: {
    badge: "Solution",
    title: "A prototype designed to support movement.",
    subtitle:
      "Nova focuses on three demanding transitions: going down, sitting, then rising again.",
    visualNote: "Placeholder visual while we await real images of the prototype.",
    panels: [
      { title: "Support", text: "Assistance designed to support certain transitions." },
      { title: "Stabilize", text: "An approach centered on control and confidence." },
      { title: "Respect", text: "A prototype designed around the movements of prayer." },
    ],
  },
};

export async function StickyProductStory() {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const copy = copyByLocale[locale];

  return (
    <section className="sticky-product-story section-band-solution scroll-mt-24 py-20 sm:py-24 lg:py-32" data-scroll-scene id="solution">
      <Container className="max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.82fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ScrollReveal>
              <Badge>{copy.badge}</Badge>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-normal text-foreground sm:text-5xl">
                {copy.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                {copy.subtitle}
              </p>
              <ProductVisual
                className="scroll-product-visual mt-10 min-h-[28rem] lg:min-h-[32rem]"
                note={copy.visualNote}
                title="Nova"
              />
            </ScrollReveal>
          </div>

          <div className="space-y-8 lg:pt-28">
            {copy.panels.map((panel, index) => (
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
