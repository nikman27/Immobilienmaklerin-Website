import { cn } from "@/lib/utils";
import type { EnergyClass } from "@/lib/types/property";

const CLASSES: { class: EnergyClass; range: string; color: string }[] = [
  { class: "A+", range: "< 30", color: "bg-emerald-700 text-white" },
  { class: "A", range: "< 50", color: "bg-emerald-500 text-white" },
  { class: "B", range: "< 75", color: "bg-lime-500 text-emerald-950" },
  { class: "C", range: "< 100", color: "bg-yellow-400 text-yellow-950" },
  { class: "D", range: "< 130", color: "bg-orange-400 text-orange-950" },
  { class: "E", range: "< 160", color: "bg-orange-500 text-white" },
  { class: "F", range: "< 200", color: "bg-red-500 text-white" },
  { class: "G", range: "< 250", color: "bg-red-700 text-white" },
  { class: "H", range: "≥ 250", color: "bg-red-900 text-white" },
];

export function EnergyLabel({
  current,
  value,
}: {
  current?: EnergyClass;
  value?: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Energieeffizienzklasse
          </p>
          <p className="font-heading text-2xl font-semibold tracking-tight">
            {current ?? "—"}
            {value !== undefined && (
              <span className="ml-2 font-mono text-sm font-medium text-muted-foreground">
                {value} kWh / (m² · a)
              </span>
            )}
          </p>
        </div>
      </div>
      <ul className="flex flex-col gap-1 p-3">
        {CLASSES.map((entry) => (
          <li
            key={entry.class}
            className={cn(
              "flex items-center justify-between rounded-md px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-all",
              entry.color,
              current === entry.class
                ? "ring-2 ring-foreground/80 ring-offset-2 ring-offset-background"
                : "opacity-80",
            )}
          >
            <span>{entry.class}</span>
            <span className="text-[10px] font-normal opacity-90">
              {entry.range} kWh / (m² · a)
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
