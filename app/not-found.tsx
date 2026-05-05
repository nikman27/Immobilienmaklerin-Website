import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Fehler 404
      </p>
      <h1 className="mt-4 font-heading text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
        Seite nicht gefunden.
      </h1>
      <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
        Die gewünschte Seite ist nicht (mehr) vorhanden. Vielleicht haben Sie
        sich vertippt — oder eine Immobilie wurde bereits vermittelt.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">Zur Startseite</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/immobilien">Immobilien ansehen</Link>
        </Button>
      </div>
    </Container>
  );
}
