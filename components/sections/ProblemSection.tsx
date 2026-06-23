import { getLocale } from "next-intl/server";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getContent, isSupportedLocale, type SiteLocale } from "@/data/content";

const labels: Record<SiteLocale, { eyebrow: string; points: string[] }> = {
  fr: { eyebrow: "Constat", points: ["Descendre", "S’asseoir", "Se relever"] },
  en: { eyebrow: "The challenge", points: ["Going down", "Sitting", "Rising"] },
};

export async function ProblemSection() {
  const rawLocale = await getLocale();
  const locale = isSupportedLocale(rawLocale) ? rawLocale : "fr";
  const content = getContent(locale);
  const { eyebrow, points } = labels[locale];

  return (
    <section className="section-band-problem py-20 sm:py-28" id="probleme">
      <Container>
        <ScrollReveal>
          <div className="mx-auto max-w-4xl text-center">
            <Badge>{eyebrow}</Badge>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-normal text-foreground sm:text-5xl">
              {content.home.problem.title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted">
              {content.home.problem.paragraphs[0]}
            </p>
          </div>
        </ScrollReveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
          {points.map((item, index) => (
            <ScrollReveal delay={index * 80} key={item}>
              <div className="rounded-lg border border-border/80 bg-surface px-6 py-7 text-center shadow-[0_18px_48px_-34px_rgba(16,24,32,0.28)]">
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">0{index + 1}</span>
                <p className="mt-3 text-xl font-semibold text-foreground">{item}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
