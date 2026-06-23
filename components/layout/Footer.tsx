import Image from "next/image";
import { getLocale } from "next-intl/server";
import { NavigationLink } from "@/components/layout/NavigationLink";
import { Container } from "@/components/ui/Container";
import { getContent, isSupportedLocale } from "@/data/content";
import { getNavigationItems } from "@/data/navigation";

const footerLabels = {
  fr: {
    mainLinks: "Liens principaux",
    information: "Informations",
    availability: "Non commercialisé pour le moment",
    copyright:
      "© 2026 Nova. Prototype et informations présentés à titre de démonstration du projet.",
  },
  en: {
    mainLinks: "Main links",
    information: "Information",
    availability: "Not commercially available at this time",
    copyright:
      "© 2026 Nova. Prototype and information presented to demonstrate the project.",
  },
} as const;

export async function Footer() {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const content = getContent(locale);
  const navigationItems = getNavigationItems(locale);
  const labels = footerLabels[locale];

  return (
    <footer className="border-t border-border/80 bg-surface/80 py-14">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr_0.9fr]">
          <div className="max-w-xl">
            <Image
              alt="Nova"
              className="h-20 w-20 object-contain"
              height={80}
              src="/images/logo/nova-logo-noir-transparent.png"
              width={80}
            />
            <p className="mt-4 text-base leading-7 text-muted">{content.brand.shortDescription}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">{labels.mainLinks}</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <NavigationLink className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30" href={item.href}>
                    {item.label}
                  </NavigationLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">{labels.information}</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>{content.brand.status}</li>
              <li>{labels.availability}</li>
              <li>
                <NavigationLink
                  className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  href="/mentions-legales"
                >
                  {content.legal.mentionsLegales.title}
                </NavigationLink>
              </li>
              <li>
                <NavigationLink
                  className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  href="/confidentialite"
                >
                  {content.legal.confidentialite.title}
                </NavigationLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border/80 pt-6 text-sm text-muted">
          <p>{labels.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
