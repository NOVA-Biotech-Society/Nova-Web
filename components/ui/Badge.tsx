import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border border-primary/12 bg-primary/8 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-primary uppercase",
        className ?? "",
      ].join(" ").trim()}
    >
      {children}
    </span>
  );
}
