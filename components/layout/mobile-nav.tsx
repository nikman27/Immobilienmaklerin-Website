"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { NAVIGATION, SITE_CONFIG } from "@/lib/data/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Hauptnavigation öffnen"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col gap-0 sm:max-w-sm">
        <SheetHeader>
          <SheetTitle className="text-left text-base font-semibold">
            {SITE_CONFIG.shortName}
          </SheetTitle>
        </SheetHeader>
        <nav className="flex-1 overflow-y-auto px-2">
          <Accordion type="single" collapsible className="w-full">
            {NAVIGATION.map((group) =>
              group.items ? (
                <AccordionItem key={group.label} value={group.label}>
                  <AccordionTrigger className="px-3 text-base font-medium">
                    {group.label}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="flex flex-col gap-1 pl-3">
                      {group.href && (
                        <li>
                          <SheetClose asChild>
                            <Link
                              href={group.href}
                              className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
                            >
                              Übersicht
                            </Link>
                          </SheetClose>
                        </li>
                      )}
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <SheetClose asChild>
                            <Link
                              href={item.href}
                              className="block rounded-md px-3 py-2 text-sm hover:bg-muted"
                            >
                              {item.label}
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <SheetClose asChild key={group.label}>
                  <Link
                    href={group.href ?? "/"}
                    className="flex h-12 items-center px-3 text-base font-medium hover:bg-muted"
                  >
                    {group.label}
                  </Link>
                </SheetClose>
              ),
            )}
          </Accordion>
        </nav>
        <div className="border-t border-border bg-muted/40 p-4 text-sm">
          <a
            href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 py-1 font-medium"
          >
            <Phone className="size-4" />
            {SITE_CONFIG.contact.phoneFormatted}
          </a>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="flex items-center gap-2 py-1 text-muted-foreground"
          >
            <Mail className="size-4" />
            <span className="break-all">{SITE_CONFIG.contact.email}</span>
          </a>
          <SheetClose asChild>
            <Button asChild className="mt-3 w-full">
              <Link href="/immobilie-bewerten">Kostenlose Bewertung</Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
