import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  // French stays at "/" (no prefix); English is served under "/en".
  localePrefix: "as-needed",
});
