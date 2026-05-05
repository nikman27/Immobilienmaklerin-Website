import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        404
      </p>
      <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight md:text-5xl">
        Diese Immobilie ist nicht mehr verfügbar.
      </h1>
      <p className="mt-4 max-w-xl text-base text-muted-foreground">
        Möglicherweise wurde sie bereits vermittelt. Werfen Sie gerne einen Blick
        auf unsere aktuellen Angebote oder hinterlegen Sie ein Suchprofil.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/immobilien">Aktuelle Immobilien</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/kontakt">Suchprofil hinterlegen</Link>
        </Button>
      </div>
    </Container>
  );
}
