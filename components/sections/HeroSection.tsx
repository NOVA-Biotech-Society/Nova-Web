import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { content } from "@/data/content";

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden border-b border-border/70 bg-[linear-gradient(135deg,#fbfdfe_0%,#eef6f9_56%,#ffffff_100%)]">
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 z-0 h-[26rem] w-[26rem] object-contain opacity-[0.05] sm:h-[38rem] sm:w-[38rem] lg:right-8 lg:top-6 lg:opacity-[0.08]"
        height={672}
        priority
        src="/images/logo/nova-logo-noir-transparent.png"
        width={672}
      />

      <Container className="relative z-10 max-w-7xl">
        <div className="flex min-h-[calc(100svh-5rem)] items-center py-14 sm:py-20 lg:py-20">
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
                  Découvrir Nova
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block">
            <span className="block h-10 w-px bg-primary/40" aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}
