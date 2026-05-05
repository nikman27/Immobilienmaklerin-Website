import { cn } from "@/lib/utils";
import type { PropertyStatus } from "@/lib/types/property";

const STATUS_CONFIG: Record<
  PropertyStatus,
  { label: string; className: string }
> = {
  verfuegbar: {
    label: "Verfügbar",
    className:
      "bg-emerald-600/95 text-white dark:bg-emerald-500/95",
  },
  reserviert: {
    label: "Reserviert",
    className: "bg-amber-500/95 text-amber-50",
  },
  verkauft: {
    label: "Verkauft",
    className: "bg-rose-600/95 text-white",
  },
};

export function PropertyBadge({
  status,
  className,
}: {
  status: PropertyStatus;
  className?: string;
}) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] shadow-sm",
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  );
}
