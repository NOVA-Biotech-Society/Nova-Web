import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ConnectPage } from "@/components/connect/ConnectPage";
import { getContent } from "@/data/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const content = getContent(locale);

  return {
    title: locale === "en" ? "Connect — Nova" : "Connexion — Nova",
    description:
      locale === "en"
        ? "Bluetooth launch screen for pairing a phone with the future Nova exoskeleton."
        : "Écran de lancement Bluetooth pour associer un téléphone au futur exosquelette Nova.",
    alternates: {
      canonical: locale === "fr" ? "/connect" : "/en/connect",
      languages: {
        fr: "/connect",
        en: "/en/connect",
      },
    },
    openGraph: {
      title: locale === "en" ? "Connect — Nova" : "Connexion — Nova",
      description: content.seo.description,
      type: "website",
    },
  };
}

export default async function ConnectRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ConnectPage locale={locale} />;
}