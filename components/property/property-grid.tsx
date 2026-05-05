"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useQueryStates, parseAsString, parseAsInteger } from "nuqs";

import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/property/property-card";
import { PropertyFilters } from "@/components/property/property-filters";
import { Reveal } from "@/components/ui-extra/reveal";
import type { Property } from "@/lib/types/property";

export function FilterableProperties({
  properties,
}: {
  properties: Property[];
}) {
  const [filters] = useQueryStates({
    deal: parseAsString.withDefault("alle"),
    type: parseAsString.withDefault("alle"),
    maxPrice: parseAsInteger,
    minRooms: parseAsInteger,
    city: parseAsString.withDefault(""),
    sort: parseAsString.withDefault("newest"),
  });

  const filtered = useMemo(() => {
    let list = properties.filter((property) => property.status !== "verkauft");

    if (filters.deal !== "alle") {
      list = list.filter((p) => p.dealType === filters.deal);
    }
    if (filters.type !== "alle") {
      list = list.filter((p) => p.propertyType === filters.type);
    }
    if (filters.maxPrice) {
      list = list.filter(
        (p) => p.price !== undefined && p.price <= (filters.maxPrice as number),
      );
    }
    if (filters.minRooms) {
      list = list.filter((p) => p.rooms >= (filters.minRooms as number));
    }
    if (filters.city.trim()) {
      const term = filters.city.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.city.toLowerCase().includes(term) ||
          p.postalCode.includes(term) ||
          (p.district?.toLowerCase().includes(term) ?? false),
      );
    }

    switch (filters.sort) {
      case "price-asc":
        list = [...list].sort(
          (a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER),
        );
        break;
      case "price-desc":
        list = [...list].sort(
          (a, b) => (b.price ?? 0) - (a.price ?? 0),
        );
        break;
      case "size-desc":
        list = [...list].sort((a, b) => b.livingArea - a.livingArea);
        break;
      case "newest":
      default:
        list = [...list].sort(
          (a, b) =>
            new Date(b.publishedAt).getTime() -
            new Date(a.publishedAt).getTime(),
        );
    }
    return list;
  }, [properties, filters]);

  return (
    <>
      <PropertyFilters />
      <div className="py-8 md:py-10">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          {filtered.length === 0
            ? "Keine Treffer"
            : `${filtered.length} ${filtered.length === 1 ? "Objekt" : "Objekte"} gefunden`}
        </p>
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-10 text-center">
            <h3 className="font-heading text-xl font-semibold tracking-tight">
              Aktuell kein Treffer
            </h3>
            <p className="mt-3 max-w-md mx-auto text-sm text-muted-foreground">
              Lassen Sie sich kostenfrei vormerken — sobald ein passendes Objekt
              eintrifft, melde ich mich vor der öffentlichen Vermarktung bei Ihnen.
            </p>
            <Button asChild className="mt-6">
              <Link href="/kontakt">Suchprofil hinterlegen</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property, index) => (
              <Reveal key={property.slug} delayMs={(index % 6) * 60}>
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
