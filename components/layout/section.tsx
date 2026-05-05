import { cn } from "@/lib/utils";

type SectionSpacing = "sm" | "default" | "lg";
type SectionBg = "default" | "muted" | "card" | "primary";

const SPACING: Record<SectionSpacing, string> = {
  sm: "py-12 md:py-16 lg:py-20",
  default: "py-16 md:py-24 lg:py-28",
  lg: "py-20 md:py-28 lg:py-36",
};

const BG: Record<SectionBg, string> = {
  default: "",
  muted: "bg-muted/40",
  card: "bg-card",
  primary: "bg-primary text-primary-foreground",
};

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: SectionSpacing;
  bg?: SectionBg;
}

export function Section({
  spacing = "default",
  bg = "default",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(SPACING[spacing], BG[bg], className)}
      {...props}
    />
  );
}

export function SectionHeader({
  kicker,
  title,
  description,
  align = "left",
  className,
}: {
  kicker?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 max-w-3xl md:mb-14",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {kicker && (
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {kicker}
        </p>
      )}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground md:mt-6 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
