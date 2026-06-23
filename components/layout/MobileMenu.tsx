"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { NavigationLink } from "@/components/layout/NavigationLink";
import type { SiteLocale } from "@/data/content";
import { getNavigationItems, getPrimaryCta } from "@/data/navigation";
import { localizedHref } from "@/i18n/href";

const labels: Record<SiteLocale, { open: string; close: string }> = {
  fr: { open: "Ouvrir le menu", close: "Fermer le menu" },
  en: { open: "Open menu", close: "Close menu" },
};

type MobileMenuProps = {
  locale: SiteLocale;
};

export function MobileMenu({ locale }: MobileMenuProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const navigationItems = getNavigationItems(locale);
  const primaryCta = getPrimaryCta(locale);
  const menuLabels = labels[locale] ?? labels.fr;

  return (
    <div className="lg:hidden">
      <button
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span className="sr-only">{isOpen ? menuLabels.close : menuLabels.open}</span>
        <span aria-hidden="true" className="text-lg font-semibold">
          {isOpen ? "×" : "≡"}
        </span>
      </button>

      {isOpen ? (
        <div className="absolute inset-x-0 top-[calc(100%+0.75rem)] z-40 px-4" id="mobile-navigation">
          <div className="rounded-[28px] border border-border bg-surface p-5 shadow-[0_24px_60px_-32px_rgba(18,48,71,0.36)]">
            <nav aria-label="Navigation mobile">
              <ul className="space-y-2">
                {navigationItems.map((item) => {
                  const isActive = pathname === localizedHref(item.href, locale);

                  return (
                    <li key={item.href}>
                      <NavigationLink
                        className={[
                          "block rounded-2xl px-4 py-3 text-sm font-medium",
                          isActive ? "bg-primary/8 text-primary" : "text-foreground hover:bg-surface-alt/80",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                        ].join(" ")}
                        href={item.href}
                        onNavigate={() => setIsOpen(false)}
                      >
                        {item.label}
                      </NavigationLink>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="mt-5 flex items-center justify-between gap-3">
              <NavigationLink
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-primary bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-[#245f7a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                href={primaryCta.href}
                onNavigate={() => setIsOpen(false)}
              >
                {primaryCta.label}
              </NavigationLink>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
