import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export function LeadMagnetBanner() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, currentColor 1px, transparent 1px), radial-gradient(circle at 80% 60%, currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <Container className="relative grid gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:items-center md:py-20 lg:py-24">
        <div className="space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground/75">
            Kostenlose Bewertung
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl lg:text-5xl">
            Was ist Ihre Immobilie wert?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-primary-foreground/90 md:text-lg">
            Erhalten Sie eine fundierte, marktgerechte Einschätzung — kostenfrei
            und unverbindlich. In drei Minuten erfasst, in 48 Stunden auf dem
            Tisch.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <Button
            asChild
            size="lg"
            className="bg-background text-foreground hover:bg-background/90"
          >
            <Link href="/immobilie-bewerten" className="gap-2">
              Bewertung starten
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary-foreground/70">
            Kostenlos · Unverbindlich · DSGVO-konform
          </p>
        </div>
      </Container>
    </section>
  );
}
