import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type SectionTone = "default" | "muted" | "accent";

type SectionProps = {
  children: ReactNode;
  className?: string;
  description?: string;
  eyebrow?: string;
  id?: string;
  title?: string;
  tone?: SectionTone;
};

const toneClasses: Record<SectionTone, string> = {
  default: "bg-transparent",
  muted: "bg-surface/80",
  accent: "bg-surface-alt/80",
};

export function Section({
  children,
  className,
  description,
  eyebrow,
  id,
  title,
  tone = "default",
}: SectionProps) {
  return (
    <section className={["scroll-mt-24 py-16 sm:py-20", toneClasses[tone], className ?? ""].join(" ").trim()} id={id}>
      <Container>
        {(eyebrow || title || description) && (
          <div className="mb-10 max-w-3xl sm:mb-12">
            {eyebrow ? (
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                {eyebrow}
              </p>
            ) : null}
            {title ? <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2> : null}
            {description ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{description}</p> : null}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
