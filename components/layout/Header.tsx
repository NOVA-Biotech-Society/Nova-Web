import Image from "next/image";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavigationLink } from "@/components/layout/NavigationLink";
import { Container } from "@/components/ui/Container";
import { navigationItems, primaryCta } from "@/data/navigation";

export function Header() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-border/70 bg-background/92 backdrop-blur-xl">
      <Container className="relative max-w-7xl">
        <div className="site-header-inner flex h-20 items-center justify-between gap-6">
          <NavigationLink className="flex min-w-fit items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30" href="/">
            <Image
              alt="Nova"
              className="site-header-logo h-14 w-14 object-contain"
              height={56}
              priority
              src="/images/logo/nova-logo-noir-transparent.png"
              width={56}
            />
            <div className="hidden sm:block">
              <span className="block text-lg font-semibold text-foreground uppercase">Nova</span>
              <span className="block text-xs text-muted">Prototype en développement</span>
            </div>
          </NavigationLink>

          <nav aria-label="Navigation principale" className="hidden flex-1 justify-center lg:flex">
            <ul className="flex items-center justify-center gap-1 xl:gap-2">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <NavigationLink
                    className="block whitespace-nowrap rounded-full px-3 py-2 text-center text-sm font-medium leading-none text-foreground/90 hover:bg-surface hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 xl:px-4"
                    href={item.href}
                  >
                    {item.label}
                  </NavigationLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden min-w-fit lg:block">
            <NavigationLink
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full border border-primary bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm hover:-translate-y-0.5 hover:bg-[#245f7a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              href={primaryCta.href}
            >
              {primaryCta.label}
            </NavigationLink>
          </div>

          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
