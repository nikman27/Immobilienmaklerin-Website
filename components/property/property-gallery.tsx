"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";

import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { PropertyImage } from "@/lib/types/property";

export function PropertyGallery({
  images,
  title,
}: {
  images: PropertyImage[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  if (images.length === 0) return null;

  const openAt = (index: number) => {
    setActive(index);
    setOpen(true);
  };

  const next = () => setActive((value) => (value + 1) % images.length);
  const prev = () =>
    setActive((value) => (value - 1 + images.length) % images.length);

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => openAt(0)}
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Galerie öffnen"
      >
        <Image
          src={images[0].src}
          alt={images[0].alt}
          fill
          sizes="(max-width: 1024px) 100vw, 70vw"
          priority
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-background/95 px-3 py-1.5 text-xs font-medium shadow-md backdrop-blur">
          <Expand className="size-3.5" />
          {images.length} Bilder
        </div>
      </button>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 md:grid-cols-5">
          {images.slice(1, 6).map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => openAt(index + 1)}
              className="group relative aspect-[4/3] overflow-hidden rounded-md bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Bild ${index + 2} öffnen`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 25vw, 14vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="max-w-6xl border-none bg-black/95 p-0 sm:rounded-lg"
        >
          <DialogTitle className="sr-only">{title} — Bildergalerie</DialogTitle>
          <div className="relative flex h-[80vh] items-center justify-center">
            <Image
              src={images[active].src}
              alt={images[active].alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 text-white hover:bg-white/10"
              aria-label="Schließen"
            >
              <X className="size-5" />
            </Button>
            {images.length > 1 && (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={prev}
                  className="absolute left-3 text-white hover:bg-white/10"
                  aria-label="Vorheriges Bild"
                >
                  <ChevronLeft className="size-6" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={next}
                  className="absolute right-3 text-white hover:bg-white/10"
                  aria-label="Nächstes Bild"
                >
                  <ChevronRight className="size-6" />
                </Button>
              </>
            )}
            <div className={cn(
              "pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2",
              "rounded-full bg-black/70 px-3 py-1 font-mono text-xs text-white",
            )}>
              {active + 1} / {images.length}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
