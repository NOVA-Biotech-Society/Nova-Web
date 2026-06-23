import { getLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getContent, isSupportedLocale, type SiteLocale } from "@/data/content";

type CTASectionProps = {
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string | null;
  secondaryLabel?: string | null;
  title?: string;
};

const eyebrowByLocale: Record<SiteLocale, string> = {
  fr: "Nous contacter",
  en: "Contact us",
};

export async function CTASection({
  description,
  primaryHref = "/contact#formulaire-contact",
  primaryLabel,
  secondaryHref = null,
  secondaryLabel = null,
  title,
}: CTASectionProps) {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const content = getContent(locale);

  const resolvedTitle = title ?? content.home.finalCta.title;
  const resolvedDescription = description ?? content.home.finalCta.description;
  const resolvedPrimaryLabel = primaryLabel ?? content.cta.primary;

  return (
    <section className="section-band-contact border-y border-primary/12 py-16 text-foreground sm:py-20">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {eyebrowByLocale[locale]}
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-normal sm:text-5xl">
              {resolvedTitle}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              {resolvedDescription}
            </p>
          </div>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={primaryHref} size="lg">
              {resolvedPrimaryLabel}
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
