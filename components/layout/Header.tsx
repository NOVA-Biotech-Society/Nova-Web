import Link from "next/link";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navigationItems, primaryCta } from "@/data/navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/92 backdrop-blur-xl">
      <Container className="relative">
        <div className="flex h-18 items-center justify-between gap-4 py-4">
          <Link className="flex items-center gap-3" href="/">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              N
            </span>
            <div>
              <span className="block text-lg font-semibold tracking-[0.08em] text-foreground uppercase">Nova</span>
              <span className="block text-xs text-muted">Prototype en développement</span>
            </div>
          </Link>

          <nav aria-label="Navigation principale" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    className="rounded-full px-4 py-2 text-sm font-medium text-foreground/90 hover:bg-surface hover:text-primary"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden md:block">
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
          </div>

          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
