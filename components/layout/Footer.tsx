import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { content } from "@/data/content";
import { navigationItems } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-surface/80 py-14">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr_0.9fr]">
          <div className="max-w-xl">
            <Image
              alt="Nova"
              className="h-20 w-20 object-contain"
              height={80}
              src="/images/logo/nova-logo-noir-transparent.png"
              width={80}
            />
            <p className="mt-4 text-base leading-7 text-muted">{content.brand.shortDescription}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">Liens principaux</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link className="hover:text-primary" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">Informations</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>Contact : {content.contact.email}</li>
              <li>Mentions légales : bientôt disponibles</li>
              <li>Politique de confidentialité : bientôt disponible</li>
              <li>
                <Link className="hover:text-primary" href="/ressources">
                  Ressources
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border/80 pt-6 text-sm text-muted">
          <p>© 2026 Nova. Prototype et informations présentés à titre de démonstration du projet.</p>
        </div>
      </Container>
    </footer>
  );
}
