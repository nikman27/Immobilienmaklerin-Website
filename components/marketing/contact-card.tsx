import Image from "next/image";
import { Phone, Mail, Calendar } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TEAM } from "@/lib/data/team";
import { SITE_CONFIG } from "@/lib/data/site";

export function ContactCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card",
        className,
      )}
    >
      <div className="relative aspect-[5/4] bg-muted">
        <Image
          src={TEAM.agent.image}
          alt={`${TEAM.agent.name} — ${TEAM.agent.role}`}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-4 p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Ihre Ansprechpartnerin
          </p>
          <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight">
            {TEAM.agent.name}
          </h3>
          <p className="text-sm text-muted-foreground">{TEAM.agent.role}</p>
        </div>
        <div className="space-y-2 text-sm">
          <a
            href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 text-foreground hover:underline underline-offset-4"
          >
            <Phone className="size-4 shrink-0" />
            <span className="font-mono">{SITE_CONFIG.contact.phoneFormatted}</span>
          </a>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <Mail className="size-4 shrink-0" />
            <span className="break-all">{SITE_CONFIG.contact.email}</span>
          </a>
        </div>
        <Button asChild className="w-full gap-2">
          <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}>
            <Calendar className="size-4" />
            Termin vereinbaren
          </a>
        </Button>
      </div>
    </div>
  );
}
