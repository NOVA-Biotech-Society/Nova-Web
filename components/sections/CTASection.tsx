import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { content } from "@/data/content";

type CTASectionProps = {
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string | null;
  secondaryLabel?: string | null;
  title?: string;
};

export function CTASection({
  description = content.home.finalCta.description,
  primaryHref = "/contact#formulaire-contact",
  primaryLabel = content.cta.primary,
  secondaryHref = null,
  secondaryLabel = null,
  title = content.home.finalCta.title,
}: CTASectionProps) {
  return (
    <section className="section-band-contact border-y border-primary/12 py-16 text-foreground sm:py-20">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Nous contacter
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-normal sm:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              {description}
            </p>
          </div>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={primaryHref} size="lg">
              {primaryLabel}
            </Button>
            {secondaryHref && secondaryLabel ? (
              <Button href={secondaryHref} size="lg" variant="secondary">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
