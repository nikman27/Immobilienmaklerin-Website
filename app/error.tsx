"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Ein Fehler ist aufgetreten
      </p>
      <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight md:text-5xl">
        Da ist etwas schiefgelaufen.
      </h1>
      <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
        Bitte versuchen Sie es erneut. Wenn das Problem bestehen bleibt, melden
        Sie sich gerne direkt bei mir.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Erneut versuchen</Button>
        <Button asChild variant="outline">
          <Link href="/">Zur Startseite</Link>
        </Button>
      </div>
    </Container>
  );
}
