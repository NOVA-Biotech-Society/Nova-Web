"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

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

export function NavigationLink({
  children,
  href,
  onClick,
  onNavigate,
  ...props
}: NavigationLinkProps) {
  const pathname = usePathname();

  function isCurrentPage() {
    return normalizePath(pathname) === normalizePath(href);
  }

  function scrollToPageTop() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      top: 0,
    });

    if (!prefersReducedMotion) {
      window.setTimeout(() => {
        window.scrollTo({
          behavior: "auto",
          top: 0,
        });
      }, 650);
    }
  }

  function handleCurrentPageNavigation(event: MouseEvent<HTMLAnchorElement>) {
    if (event.currentTarget.target === "_blank" || !isCurrentPage()) {
      return;
    }

    event.preventDefault();
    onNavigate?.();
    scrollToPageTop();
  }

  function handleMouseDown(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button === 0) {
      handleCurrentPageNavigation(event);
    }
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
      href={href}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
    >
      {children}
    </Link>
  );
}
