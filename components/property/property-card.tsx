import Image from "next/image";
import Link from "next/link";
import { BedDouble, MapPin, Maximize, Calendar } from "lucide-react";

import { cn, formatArea, formatPrice } from "@/lib/utils";
import { PropertyBadge } from "@/components/property/property-badge";
import type { Property } from "@/lib/types/property";

type Variant = "default" | "featured" | "compact";

export function PropertyCard({
  property,
  variant = "default",
  className,
}: {
  property: Property;
  variant?: Variant;
  className?: string;
}) {
  const isCompact = variant === "compact";
  const isFeatured = variant === "featured";

  return (
    <Link
      href={`/immobilien/${property.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300",
        "hover:-translate-y-1 hover:border-foreground/30 hover:shadow-xl",
        isFeatured && "lg:flex-row",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-muted",
          isFeatured ? "aspect-[16/10] lg:aspect-auto lg:w-1/2" : "aspect-[16/10]",
          isCompact && "aspect-[3/2]",
        )}
      >
        {property.images[0] && (
          <Image
            src={property.images[0].src}
            alt={property.images[0].alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <PropertyBadge status={property.status} />
          {property.featured && (
            <span className="rounded-full bg-background/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground shadow-sm backdrop-blur">
              Highlight
            </span>
          )}
        </div>
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col gap-4 p-5 md:p-6",
          isFeatured && "lg:p-8",
        )}
      >
        <div className="space-y-2">
          <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <MapPin className="size-3" />
            {property.district ? `${property.district}, ${property.city}` : property.city}
          </p>
          <h3
            className={cn(
              "font-heading font-semibold tracking-tight text-balance",
              isCompact ? "text-lg" : "text-xl md:text-2xl",
            )}
          >
            {property.title}
          </h3>
          {!isCompact && (
            <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {property.shortDescription}
            </p>
          )}
        </div>

        <div className="mt-auto space-y-4">
          <dl className="grid grid-cols-3 gap-3 border-y border-border py-3 text-xs">
            <PropertyStat
              icon={<Maximize className="size-3.5" />}
              label="Wohnfläche"
              value={formatArea(property.livingArea)}
            />
            <PropertyStat
              icon={<BedDouble className="size-3.5" />}
              label="Zimmer"
              value={property.rooms.toString()}
            />
            <PropertyStat
              icon={<Calendar className="size-3.5" />}
              label="Baujahr"
              value={property.yearBuilt.toString()}
            />
          </dl>

          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {property.dealType === "miete" ? "Kaltmiete" : "Kaufpreis"}
              </p>
              <p className="font-mono text-lg font-semibold tracking-tight text-foreground md:text-xl">
                {property.status === "verkauft"
                  ? "Vermittelt"
                  : formatPrice(property.price, {
                      onRequest: property.priceOnRequest,
                    })}
              </p>
            </div>
            <span className="text-xs font-medium text-foreground/80 transition-transform group-hover:translate-x-1">
              Details →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function PropertyStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <dt className="flex items-center gap-1 text-muted-foreground">
        {icon}
        <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
          {label}
        </span>
      </dt>
      <dd className="mt-1 font-mono text-sm font-semibold text-foreground">
        {value}
      </dd>
    </div>
  );
}
