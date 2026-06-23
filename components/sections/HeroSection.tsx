import { getLocale } from "next-intl/server";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getContent, isSupportedLocale } from "@/data/content";

export async function HeroSection() {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const content = getContent(locale);

  return (
    <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden border-b border-border/70 bg-[linear-gradient(135deg,#fbfdfe_0%,#eef6f9_56%,#ffffff_100%)]">
      <Container className="relative z-10 max-w-7xl">
        <div className="grid min-h-[calc(100svh-5rem)] items-center gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.85fr)] lg:gap-16 lg:py-20">
          <ScrollReveal>
            <div className="max-w-4xl">
              <Badge>{content.brand.status}</Badge>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.02] tracking-normal text-foreground sm:text-6xl lg:text-7xl">
                {content.home.hero.title}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                {content.home.hero.subtitle}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact#formulaire-contact" size="lg">
                  {content.cta.primary}
                </Button>
                <Button href="#solution" size="lg" variant="secondary">
                  {content.cta.secondaryDevice}
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <div className="hidden lg:block">
            <ProductVisual
              className="min-h-[30rem]"
              note={content.brand.shortDescription}
              title="Nova"
            />
          </div>

          <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block">
            <span className="block h-10 w-px bg-primary/40" aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}
