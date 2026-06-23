import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollInteractions } from "@/components/ui/ScrollInteractions";
import { getContent, isSupportedLocale } from "@/data/content";
import { routing } from "@/i18n/routing";
import "../globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nova.example.com";

const skipLinkLabel: Record<string, string> = {
  fr: "Aller au contenu principal",
  en: "Skip to main content",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const content = getContent(locale);
  const siteTitle = content.seo.homeTitle;
  const ogLocale = locale === "fr" ? "fr_FR" : "en_US";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: siteTitle,
      template: "%s",
    },
    description: content.seo.description,
    applicationName: "Nova",
    robots: { index: true, follow: true },
    alternates: {
      canonical: locale === "fr" ? "/" : "/en",
      languages: {
        fr: "/",
        en: "/en",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale,
      url: locale === "fr" ? siteUrl : `${siteUrl}/en`,
      siteName: "Nova",
      title: siteTitle,
      description: content.seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: content.seo.description,
    },
    icons: {
      icon: [
        { url: "/images/logo/nova-favicon.png", type: "image/png", sizes: "512x512" },
      ],
      shortcut: "/images/logo/nova-favicon.png",
      apple: "/images/logo/nova-favicon.png",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f8fb",
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <NextIntlClientProvider>
          <a
            href="#contenu-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
          >
            {skipLinkLabel[locale] ?? skipLinkLabel.fr}
          </a>
          <div className="relative flex min-h-full flex-col">
            <ScrollInteractions />
            <Header />
            <main id="contenu-principal" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
