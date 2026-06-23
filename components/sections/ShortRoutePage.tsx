import { getLocale } from "next-intl/server";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { isSupportedLocale, type SiteLocale } from "@/data/content";

type ShortRoutePageProps = {
  description: string;
  label: string;
  title: string;
  tone?: "about" | "device" | "functioning" | "resources" | "safety";
};

const buttonLabels: Record<SiteLocale, { home: string; contact: string }> = {
  fr: { home: "Retour à l’accueil", contact: "Nous contacter" },
  en: { home: "Back to home", contact: "Contact us" },
};

export async function ShortRoutePage({ description, label, title, tone = "device" }: ShortRoutePageProps) {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const labels = buttonLabels[locale];
  return (
    <section className={`short-route-page short-route-page-${tone} min-h-[calc(100svh-5rem)] py-20 sm:py-24 lg:py-32`}>
      <Container>
        <div className="max-w-3xl">
          <Badge>{label}</Badge>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-normal text-foreground sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
