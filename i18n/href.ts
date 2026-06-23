import { defaultLocale } from "@/data/content";

/**
 * Prefixes an internal href with the active locale segment. French (the default
 * locale) stays unprefixed ("/contact"); other locales are prefixed
 * ("/en/contact"). Hash fragments and the root path are preserved.
 */
export function localizedHref(href: string, locale: string): string {
  // Leave external links, anchors and non-root paths untouched for the default.
  if (locale === defaultLocale || !href.startsWith("/")) {
    return href;
  }

  const [path, hash] = href.split("#");
  const cleanPath = path === "/" ? "" : path;
  const suffix = hash ? `#${hash}` : "";

  return `/${locale}${cleanPath}${suffix}`;
}
