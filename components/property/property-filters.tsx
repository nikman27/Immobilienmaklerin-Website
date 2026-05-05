"use client";

import { useTransition } from "react";
import { useQueryStates, parseAsString, parseAsInteger } from "nuqs";
import { Search, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import type { PropertyType } from "@/lib/types/property";

const PROPERTY_TYPES: PropertyType[] = [
  "Einfamilienhaus",
  "Doppelhaushälfte",
  "Reihenhaus",
  "Mehrfamilienhaus",
  "Eigentumswohnung",
  "Mietwohnung",
  "Bauernhaus",
  "Bauplatz",
  "Gewerbe",
];

const SORT_OPTIONS = [
  { value: "newest", label: "Neueste zuerst" },
  { value: "price-asc", label: "Preis aufsteigend" },
  { value: "price-desc", label: "Preis absteigend" },
  { value: "size-desc", label: "Größte zuerst" },
];

export function PropertyFilters() {
  const [, startTransition] = useTransition();
  const [filters, setFilters] = useQueryStates(
    {
      deal: parseAsString.withDefault("alle"),
      type: parseAsString.withDefault("alle"),
      maxPrice: parseAsInteger,
      minRooms: parseAsInteger,
      city: parseAsString.withDefault(""),
      sort: parseAsString.withDefault("newest"),
    },
    { startTransition, shallow: false },
  );

  const activeBadges: { key: string; label: string; reset: () => void }[] = [];
  if (filters.deal !== "alle") {
    activeBadges.push({
      key: "deal",
      label: filters.deal === "kauf" ? "Kauf" : "Miete",
      reset: () => setFilters({ deal: "alle" }),
    });
  }
  if (filters.type !== "alle") {
    activeBadges.push({
      key: "type",
      label: filters.type,
      reset: () => setFilters({ type: "alle" }),
    });
  }
  if (filters.maxPrice) {
    activeBadges.push({
      key: "maxPrice",
      label: `bis ${filters.maxPrice.toLocaleString("de-DE")} €`,
      reset: () => setFilters({ maxPrice: null }),
    });
  }
  if (filters.minRooms) {
    activeBadges.push({
      key: "minRooms",
      label: `ab ${filters.minRooms} Zimmer`,
      reset: () => setFilters({ minRooms: null }),
    });
  }
  if (filters.city) {
    activeBadges.push({
      key: "city",
      label: `Ort: ${filters.city}`,
      reset: () => setFilters({ city: "" }),
    });
  }

  const reset = () =>
    setFilters({
      deal: "alle",
      type: "alle",
      maxPrice: null,
      minRooms: null,
      city: "",
      sort: "newest",
    });

  return (
    <div className="sticky top-16 z-30 border-y border-border bg-background/85 backdrop-blur md:top-20">
      <div className="space-y-3 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs
            value={filters.deal}
            onValueChange={(value) => setFilters({ deal: value })}
          >
            <TabsList>
              <TabsTrigger value="alle">Alle</TabsTrigger>
              <TabsTrigger value="kauf">Kauf</TabsTrigger>
              <TabsTrigger value="miete">Miete</TabsTrigger>
            </TabsList>
          </Tabs>
          <Select
            value={filters.sort}
            onValueChange={(value) => setFilters({ sort: value })}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sortierung" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <Select
            value={filters.type}
            onValueChange={(value) => setFilters({ type: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Objekttyp" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="alle">Alle Objekttypen</SelectItem>
              {PROPERTY_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            type="number"
            placeholder="Max. Preis (€)"
            value={filters.maxPrice ?? ""}
            min={0}
            onChange={(event) =>
              setFilters({
                maxPrice: event.target.value
                  ? Number(event.target.value)
                  : null,
              })
            }
          />

          <Select
            value={filters.minRooms ? String(filters.minRooms) : "alle"}
            onValueChange={(value) =>
              setFilters({ minRooms: value === "alle" ? null : Number(value) })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Mindestzimmer" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="alle">Beliebige Zimmerzahl</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
              <SelectItem value="5">5+</SelectItem>
            </SelectContent>
          </Select>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Stadt oder PLZ"
              value={filters.city}
              onChange={(event) => setFilters({ city: event.target.value })}
              className="pl-9"
            />
          </div>
        </div>

        {activeBadges.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Aktive Filter:
            </span>
            {activeBadges.map((badge) => (
              <Badge
                key={badge.key}
                variant="outline"
                className="cursor-pointer gap-1 hover:bg-muted"
                onClick={badge.reset}
              >
                {badge.label}
                <span aria-hidden>×</span>
              </Badge>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={reset}
              className="h-7 gap-1 text-xs"
            >
              <RotateCcw className="size-3" />
              Zurücksetzen
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export interface FilterValues {
  deal: string;
  type: string;
  maxPrice: number | null;
  minRooms: number | null;
  city: string;
  sort: string;
}
