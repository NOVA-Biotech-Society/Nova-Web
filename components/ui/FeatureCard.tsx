import { Card } from "@/components/ui/Card";

type FeatureCardProps = {
  description: string;
  eyebrow?: string;
  title: string;
};

export function FeatureCard({ description, eyebrow, title }: FeatureCardProps) {
  return (
    <Card className="h-full rounded-lg">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow}</p> : null}
      <h3 className="mt-3 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{description}</p>
    </Card>
  );
}
