import { getLocale } from "next-intl/server";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { isSupportedLocale, type SiteLocale } from "@/data/content";

type LegalSection = {
  heading: string;
  paragraphs: readonly string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: readonly LegalSection[];
  updatedLabel: string;
  updatedAt: string;
};

const buttonLabels: Record<SiteLocale, { home: string; contact: string }> = {
  fr: { home: "Retour à l’accueil", contact: "Nous contacter" },
  en: { home: "Back to home", contact: "Contact us" },
};

export async function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
  updatedLabel,
  updatedAt,
}: LegalPageProps) {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const labels = buttonLabels[locale];
  return (
    <section className="short-route-page-resources min-h-[calc(100svh-5rem)] py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="max-w-3xl">
          <Badge>{eyebrow}</Badge>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-normal text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-muted">
            {updatedLabel} : {updatedAt}
          </p>
          <p className="mt-6 text-lg leading-8 text-muted">{intro}</p>

          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Button href="/" size="lg">
              {labels.home}
            </Button>
            <Button href="/contact#formulaire-contact" size="lg" variant="secondary">
              {labels.contact}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
