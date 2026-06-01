import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={[
        "scroll-reactive-card rounded-[28px] border border-border/80 bg-surface p-6 shadow-[0_18px_48px_-28px_rgba(18,48,71,0.28)]",
        className ?? "",
      ].join(" ").trim()}
    >
      {children}
    </div>
  );
}
