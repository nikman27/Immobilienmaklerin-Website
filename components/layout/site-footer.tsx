import Link from "next/link";
import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";
import { FOOTER_LINKS, SITE_CONFIG } from "@/lib/data/site";

const SOCIAL_ICONS = {
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
} as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <Container className="py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2"
            >
              <span
                aria-hidden
                className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground font-mono text-sm font-bold"
              >
                HI
              </span>
              <span className="text-base font-semibold tracking-tight">
                {SITE_CONFIG.shortName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {Object.entries(SITE_CONFIG.social).map(([platform, href]) => {
                const Icon = SOCIAL_ICONS[platform as keyof typeof SOCIAL_ICONS];
                return (
                  <a
                    key={platform}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform}
                    className="grid size-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <FooterColumn title="Sitemap" links={FOOTER_LINKS.sitemap} />
          <FooterColumn title="Leistungen" links={FOOTER_LINKS.services} />

          <div>
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              Kontakt
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <span>
                  {SITE_CONFIG.contact.address.street}
                  <br />
                  {SITE_CONFIG.contact.address.zip} {SITE_CONFIG.contact.address.city}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  <Phone className="size-4" />
                  <span className="font-mono">{SITE_CONFIG.contact.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  <Mail className="size-4" />
                  <span className="break-all">{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li className="pt-2 text-xs text-muted-foreground/80">
                {SITE_CONFIG.contact.hours.map((entry) => (
                  <span key={entry.day} className="block font-mono">
                    {entry.day}: {entry.time}
                  </span>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legal.company}. Alle Rechte
            vorbehalten.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
        {title}
      </h3>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
