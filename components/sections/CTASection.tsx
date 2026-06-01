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
  primaryHref = "/contact",
  primaryLabel = content.cta.primary,
  secondaryHref = "/dispositif",
  secondaryLabel = content.cta.secondaryDevice,
  title = content.home.finalCta.title,
}: CTASectionProps) {
  return (
    <section className="border-y border-primary/15 bg-[linear-gradient(135deg,#101820_0%,#2c6f8e_100%)] py-12 text-primary-foreground sm:py-14">
      <Container>
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
              Nous contacter
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-normal sm:text-3xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-8 text-primary-foreground/82">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[22rem] lg:justify-end">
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
