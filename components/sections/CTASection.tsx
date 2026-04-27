import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { content } from "@/data/content";

type CTASectionProps = {
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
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
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-[32px] border border-border/80 bg-[linear-gradient(135deg,#123047_0%,#0f5f7b_100%)] px-6 py-10 text-primary-foreground shadow-[0_22px_60px_-30px_rgba(18,48,71,0.45)] sm:px-10 sm:py-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/75">Nous contacter</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-8 text-primary-foreground/82 sm:text-lg">{description}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={primaryHref} size="lg">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} size="lg" variant="secondary">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
