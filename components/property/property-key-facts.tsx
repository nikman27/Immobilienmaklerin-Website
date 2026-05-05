import {
  BedDouble,
  Bath,
  Calendar,
  Car,
  Flame,
  Maximize,
  Trees,
  Zap,
} from "lucide-react";

import { formatArea } from "@/lib/utils";
import type { Property } from "@/lib/types/property";

interface KeyFact {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export function PropertyKeyFacts({ property }: { property: Property }) {
  const facts: KeyFact[] = [
    {
      icon: <Maximize className="size-4" />,
      label: "Wohnfläche",
      value: formatArea(property.livingArea),
    },
    {
      icon: <BedDouble className="size-4" />,
      label: "Zimmer",
      value: property.rooms.toString(),
    },
    {
      icon: <Calendar className="size-4" />,
      label: "Baujahr",
      value: property.yearBuilt.toString(),
    },
    {
      icon: <Trees className="size-4" />,
      label: "Grundstück",
      value: property.plotArea ? formatArea(property.plotArea) : "—",
    },
    {
      icon: <Bath className="size-4" />,
      label: "Bäder",
      value: property.bathrooms.toString(),
    },
    {
      icon: <Car className="size-4" />,
      label: "Garage / Stellplatz",
      value: property.garages ? property.garages.toString() : "—",
    },
    {
      icon: <Flame className="size-4" />,
      label: "Heizung",
      value: property.heatingType,
    },
    {
      icon: <Zap className="size-4" />,
      label: "Verfügbar ab",
      value: property.availableFrom,
    },
  ];

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label} className="bg-card p-4 md:p-5">
          <dt className="flex items-center gap-2 text-muted-foreground">
            {fact.icon}
            <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
              {fact.label}
            </span>
          </dt>
          <dd className="mt-2 font-heading text-base font-semibold tracking-tight text-foreground md:text-lg">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
