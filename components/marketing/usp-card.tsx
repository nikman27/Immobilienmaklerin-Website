import { cn } from "@/lib/utils";
import { LucideIcon, MapPin, Award, Shield, Heart, Star } from "lucide-react";

const ICONS = {
  MapPin,
  Award,
  Shield,
  Heart,
  Star,
} satisfies Record<string, LucideIcon>;

export interface UspCardProps {
  icon: keyof typeof ICONS | string;
  title: string;
  description: string;
  className?: string;
}

export function UspCard({ icon, title, description, className }: UspCardProps) {
  const Icon = ICONS[icon as keyof typeof ICONS] ?? Star;
  return (
    <div
      className={cn(
        "group relative flex flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-300",
        "hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg",
        className,
      )}
    >
      <span className="grid size-12 place-items-center rounded-md bg-primary/10 text-primary transition-transform group-hover:scale-105">
        <Icon className="size-5" />
      </span>
      <div className="space-y-2">
        <h3 className="font-heading text-lg font-semibold tracking-tight">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
