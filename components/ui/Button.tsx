"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { localizedHref } from "@/i18n/href";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type BaseButtonProps = {
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

type LinkButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children"> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: never;
    external?: never;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

function getButtonClasses({
  className,
  fullWidth,
  size = "md",
  variant = "primary",
}: Pick<BaseButtonProps, "className" | "fullWidth" | "size" | "variant">) {
  const base =
    "inline-flex items-center justify-center rounded-full border font-semibold shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-60";

  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-11 px-5 text-sm sm:text-base",
    lg: "h-12 px-6 text-base",
  };

  const variants = {
    primary:
      "border-primary bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-[#245f7a]",
    secondary:
      "border-border bg-surface text-foreground hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary",
    ghost:
      "border-transparent bg-transparent text-primary shadow-none hover:bg-primary/8",
  };

  return [
    base,
    sizes[size],
    variants[variant],
    fullWidth ? "w-full" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: ButtonProps) {
  const classes = getButtonClasses(props);
  const locale = useLocale();

  if ("href" in props && props.href) {
    const { children, external, href, ...rest } = props;

    if (external) {
      return (
        <a
          {...rest}
          className={classes}
          href={href}
          rel="noreferrer noopener"
          target="_blank"
        >
          {children}
        </a>
      );
    }

    return (
      <Link {...rest} className={classes} href={localizedHref(href, locale)}>
        {children}
      </Link>
    );
  }

  const { children, type, ...rest } = props as NativeButtonProps;

  return (
    <button {...rest} className={classes} type={type ?? "button"}>
      {children}
    </button>
  );
}
