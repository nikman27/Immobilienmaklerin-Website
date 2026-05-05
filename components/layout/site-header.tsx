"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NAVIGATION, SITE_CONFIG } from "@/lib/data/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled
          ? "bg-background/85 supports-[backdrop-filter]:bg-background/70 backdrop-blur-md border-b border-border"
          : "bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
        <Link
          href="/"
          className="group flex items-center gap-2 transition-transform hover:scale-[1.02]"
        >
          <span
            aria-hidden
            className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground font-mono text-sm font-bold"
          >
            HI
          </span>
          <span className="hidden text-base font-semibold tracking-tight sm:inline-block">
            {SITE_CONFIG.shortName}
          </span>
        </Link>

        <NavigationMenu className="hidden lg:flex" viewport={false}>
          <NavigationMenuList>
            {NAVIGATION.map((group) =>
              group.items ? (
                <NavigationMenuItem key={group.label}>
                  <NavigationMenuTrigger className="bg-transparent">
                    {group.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[420px] gap-1 p-3">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="block rounded-md p-3 transition-colors hover:bg-accent/10 focus:bg-accent/10"
                            >
                              <div className="text-sm font-medium leading-none">
                                {item.label}
                              </div>
                              {item.description && (
                                <p className="mt-1 text-xs leading-snug text-muted-foreground">
                                  {item.description}
                                </p>
                              )}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={group.label}>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href={group.href ?? "/"}>{group.label}</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
            className="hidden items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
          >
            <Phone className="size-4" />
            <span className="font-mono">{SITE_CONFIG.contact.phoneFormatted}</span>
          </a>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/immobilie-bewerten">Kostenlose Bewertung</Link>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
