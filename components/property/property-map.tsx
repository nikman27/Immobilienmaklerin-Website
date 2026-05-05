"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";

const LeafletMap = dynamic(
  () => import("./leaflet-map").then((mod) => mod.LeafletMap),
  { ssr: false, loading: () => <MapSkeleton /> },
);

function MapSkeleton() {
  return (
    <div className="h-[400px] w-full animate-pulse rounded-xl bg-muted" />
  );
}

export interface PropertyMapProps {
  lat: number;
  lng: number;
  label?: string;
}

export function PropertyMap({ lat, lng, label }: PropertyMapProps) {
  const [consent, setConsent] = useState(false);

  if (!consent) {
    return (
      <div className="flex h-[400px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-border bg-muted/40 p-8 text-center">
        <MapPin className="size-8 text-muted-foreground" />
        <div className="max-w-md space-y-2">
          <h3 className="font-heading text-lg font-semibold">Karte laden</h3>
          <p className="text-sm text-muted-foreground">
            Beim Anzeigen der Karte werden externe Inhalte von OpenStreetMap geladen.
            Damit erklären Sie sich einverstanden, dass Ihre IP-Adresse an
            OpenStreetMap übermittelt wird.
          </p>
        </div>
        <Button onClick={() => setConsent(true)}>Karte aktivieren</Button>
      </div>
    );
  }

  return <LeafletMap lat={lat} lng={lng} label={label} />;
}
