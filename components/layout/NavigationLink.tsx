"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { localizedHref } from "@/i18n/href";

type NavigationLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "children" | "href"
> & {
  children: ReactNode;
  href: string;
  onNavigate?: () => void;
};

function normalizePath(path: string) {
  const cleanPath = path.split("#")[0].split("?")[0] || "/";

  return cleanPath.length > 1 ? cleanPath.replace(/\/$/, "") : cleanPath;
}

function getHashTarget(href: string) {
  const hashIndex = href.indexOf("#");

  if (hashIndex === -1) {
    return null;
  }

  return decodeURIComponent(href.slice(hashIndex + 1));
}

export function NavigationLink({
  children,
  href,
  onClick,
  onNavigate,
  ...props
}: NavigationLinkProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const localizedTarget = localizedHref(href, locale);

  function isCurrentPage() {
    return normalizePath(pathname) === normalizePath(localizedTarget);
  }

  function getScrollBehavior(): ScrollBehavior {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    return prefersReducedMotion ? "auto" : "smooth";
  }

  function scrollToPageTop() {
    const behavior = getScrollBehavior();

    window.scrollTo({
      behavior,
      top: 0,
    });

    if (behavior === "smooth") {
      window.setTimeout(() => {
        window.scrollTo({
          behavior: "auto",
          top: 0,
        });
      }, 650);
    }
  }

  function scrollToHashTarget(targetId: string) {
    const target = document.getElementById(targetId);

    if (!target) {
      scrollToPageTop();
      return;
    }

    const behavior = getScrollBehavior();

    window.history.pushState(null, "", `#${targetId}`);
    target.scrollIntoView({
      behavior,
      block: "start",
    });
  }

  function handleCurrentPageNavigation(event: MouseEvent<HTMLAnchorElement>) {
    if (event.currentTarget.target === "_blank") {
      return;
    }

    const hashTarget = getHashTarget(href);

    if (!isCurrentPage()) {
      if (hashTarget && href.startsWith("/")) {
        event.preventDefault();
        onNavigate?.();
        window.location.assign(localizedTarget);
      }

      return;
    }

    event.preventDefault();
    onNavigate?.();

    if (hashTarget) {
      scrollToHashTarget(hashTarget);
      return;
    }

    scrollToPageTop();
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (event.defaultPrevented) {
      return;
    }

    handleCurrentPageNavigation(event);
  }

  return (
    <Link
      {...props}
      href={localizedTarget}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
