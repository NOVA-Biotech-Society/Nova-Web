"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const localeLabels: Record<string, string> = {
  fr: "FR",
  en: "EN",
};

type LanguageSwitcherProps = {
  className?: string;
};

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const activeLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      aria-label="Langue"
      className={[
        "inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1",
        className ?? "",
      ]
        .join(" ")
        .trim()}
      role="group"
    >
      {routing.locales.map((locale) => {
        const isActive = locale === activeLocale;

        return (
          <button
            aria-current={isActive ? "true" : undefined}
            className={[
              "rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted hover:text-primary",
            ].join(" ")}
            key={locale}
            onClick={() => router.replace(pathname, { locale })}
            type="button"
          >
            {localeLabels[locale] ?? locale.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
