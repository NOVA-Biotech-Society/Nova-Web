import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type ShortRoutePageProps = {
  description: string;
  label: string;
  title: string;
  tone?: "about" | "device" | "functioning" | "resources" | "safety";
};

export function ShortRoutePage({ description, label, title, tone = "device" }: ShortRoutePageProps) {
  return (
    <section className={`short-route-page short-route-page-${tone} min-h-[calc(100svh-5rem)] py-20 sm:py-24 lg:py-32`}>
      <Container>
        <div className="max-w-3xl">
          <Badge>{label}</Badge>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-normal text-foreground sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/" size="lg">
              Retour à l’accueil
            </Button>
            <Button href="/contact#formulaire-contact" size="lg" variant="secondary">
              Nous contacter
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
