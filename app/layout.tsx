import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollInteractions } from "@/components/ui/ScrollInteractions";
import { content } from "@/data/content";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nova — Assistance au mouvement pour la prière",
  description: content.seo.description,
  applicationName: "Nova",
  keywords: [
    "Nova",
    "assistance au mouvement",
    "prière",
    "prototype",
    "confort",
    "stabilité",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    languages: {
      fr: "/",
    },
  },
  icons: {
    icon: [
      {
        url: "/images/logo/nova-favicon.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    shortcut: "/images/logo/nova-favicon.png",
    apple: "/images/logo/nova-favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f8fb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Aller au contenu principal
        </a>
        <div className="relative flex min-h-full flex-col">
          <ScrollInteractions />
          <Header />
          <main id="contenu-principal" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
