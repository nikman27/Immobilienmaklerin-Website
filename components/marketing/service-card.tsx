import Image from "next/image";
import Link from "next/link";
import {
  Home,
  Calculator,
  Key,
  Banknote,
  Zap,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

const ICONS = {
  Home,
  Calculator,
  Key,
  Banknote,
  Zap,
} satisfies Record<string, LucideIcon>;

export interface ServiceCardProps {
  icon: keyof typeof ICONS | string;
  title: string;
  description: string;
  href: string;
  image?: string;
  variant?: "default" | "horizontal";
  reversed?: boolean;
  className?: string;
}

export function ServiceCard({
  icon,
  title,
  description,
  href,
  image,
  variant = "default",
  reversed = false,
  className,
}: ServiceCardProps) {
  const Icon = ICONS[icon as keyof typeof ICONS] ?? Home;

  if (variant === "horizontal") {
    return (
      <Link
        href={href}
        className={cn(
          "group grid overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg md:grid-cols-2",
          reversed && "md:[&>div:first-child]:order-2",
          className,
        )}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted md:aspect-auto">
          {image && (
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </div>
        <div className="flex flex-col gap-5 p-6 md:p-10">
          <span className="grid size-11 place-items-center rounded-md bg-primary/10 text-primary">
            <Icon className="size-5" />
          </span>
          <h3 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
          <span className="mt-auto inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-transform group-hover:translate-x-1">
            Mehr erfahren
            <ArrowRight className="size-3.5" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-300",
        "hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg",
        className,
      )}
    >
      <span className="grid size-11 place-items-center rounded-md bg-primary/10 text-primary">
        <Icon className="size-5" />
      </span>
      <div className="space-y-2">
        <h3 className="font-heading text-lg font-semibold tracking-tight md:text-xl">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      <span className="mt-auto inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-transform group-hover:translate-x-1">
        Mehr erfahren
        <ArrowRight className="size-3.5" />
      </span>
    </Link>
  );
}
