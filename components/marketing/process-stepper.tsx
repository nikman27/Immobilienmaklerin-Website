import {
  Handshake,
  Target,
  Eye,
  FileSignature,
  Key,
  ClipboardList,
  MapPin,
  FileText,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

const ICONS = {
  Handshake,
  Target,
  Eye,
  FileSignature,
  Key,
  ClipboardList,
  MapPin,
  FileText,
} satisfies Record<string, LucideIcon>;

export interface ProcessStepperStep {
  number: number;
  title: string;
  description: string;
  icon?: string;
}

export function ProcessStepper({
  steps,
  className,
}: {
  steps: ProcessStepperStep[];
  className?: string;
}) {
  return (
    <ol
      className={cn(
        "relative grid gap-8",
        "md:gap-12",
        "lg:grid-cols-" + steps.length,
        className,
      )}
      style={{
        gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
      }}
    >
      {steps.map((step, index) => {
        const Icon = step.icon
          ? (ICONS[step.icon as keyof typeof ICONS] ?? Handshake)
          : Handshake;
        const isLast = index === steps.length - 1;
        return (
          <li key={step.number} className="relative">
            {!isLast && (
              <span
                aria-hidden
                className="absolute left-6 top-12 hidden h-px w-[calc(100%-3rem)] bg-border lg:block"
                style={{ left: "calc(50% + 1.5rem)", width: "calc(100% - 3rem)" }}
              />
            )}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                <span className="grid size-12 place-items-center rounded-full border border-border bg-card font-mono text-sm font-semibold tracking-tight">
                  <Icon className="size-5" />
                </span>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Schritt {String(step.number).padStart(2, "0")}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-heading text-lg font-semibold tracking-tight md:text-xl">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function ProcessStepperVertical({
  steps,
  className,
}: {
  steps: ProcessStepperStep[];
  className?: string;
}) {
  return (
    <ol className={cn("relative space-y-8 border-l border-border pl-8", className)}>
      {steps.map((step) => {
        const Icon = step.icon
          ? (ICONS[step.icon as keyof typeof ICONS] ?? Handshake)
          : Handshake;
        return (
          <li key={step.number} className="relative">
            <span className="absolute -left-[2.6rem] grid size-10 place-items-center rounded-full border border-border bg-background">
              <Icon className="size-4" />
            </span>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Schritt {String(step.number).padStart(2, "0")}
            </p>
            <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
