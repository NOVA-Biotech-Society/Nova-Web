import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nova.example.com";

const routes = [
  "",
  "/dispositif",
  "/fonctionnement",
  "/securite",
  "/ressources",
  "/connect",
  "/a-propos",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
];

const locales = ["fr", "en"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    routes.map((route) => {
      const prefix = locale === "fr" ? "" : "/en";
      return {
        url: `${siteUrl}${prefix}${route}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: route === "" ? 1 : 0.7,
      };
    }),
  );
}
