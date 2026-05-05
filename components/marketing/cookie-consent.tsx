"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const STORAGE_KEY = "hi-cookie-consent";

export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        const timer = setTimeout(() => setOpen(true), 800);
        return () => clearTimeout(timer);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  const decide = (value: "accept" | "necessary") => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ value, at: new Date().toISOString() }),
      );
    } catch {
      // ignore
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6">
      <div className="mx-auto max-w-4xl rounded-xl border border-border bg-background/95 p-5 shadow-2xl backdrop-blur-md md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5 text-sm">
            <p className="font-medium text-foreground">Diese Website nutzt Cookies</p>
            <p className="leading-relaxed text-muted-foreground">
              Wir verwenden technisch notwendige Cookies, um den Betrieb dieser
              Website zu ermöglichen, sowie optional Analyse-Cookies, um unser
              Angebot zu verbessern. Mehr in der{" "}
              <Link
                href="/datenschutz"
                className="underline underline-offset-4 hover:text-foreground"
              >
                Datenschutzerklärung
              </Link>
              .
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <Button
              variant="outline"
              size="sm"
              onClick={() => decide("necessary")}
            >
              Nur notwendige
            </Button>
            <Button size="sm" onClick={() => decide("accept")}>
              Alle akzeptieren
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
