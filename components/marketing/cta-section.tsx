import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

interface CtaSectionProps {
  kicker?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: "primary" | "muted" | "dark";
  className?: string;
}

const VARIANT_STYLES: Record<NonNullable<CtaSectionProps["variant"]>, string> = {
  primary: "bg-primary text-primary-foreground",
  muted: "bg-muted",
  dark: "bg-foreground text-background",
};

export function CtaSection({
  kicker,
  title,
  description,
  primaryCta,
  secondaryCta,
  variant = "primary",
  className,
}: CtaSectionProps) {
  return (
    <section className={cn(VARIANT_STYLES[variant], className)}>
      <Container className="py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr] md:items-center">
          <div className="space-y-4">
            {kicker && (
              <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-80">
                {kicker}
              </p>
            )}
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl lg:text-5xl">
              {title}
            </h2>
            {description && (
              <p className="max-w-2xl text-base leading-relaxed text-pretty opacity-90 md:text-lg">
                {description}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            {primaryCta && (
              <Button
                asChild
                size="lg"
                variant={variant === "muted" ? "default" : "secondary"}
              >
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
            )}
            {secondaryCta && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className={cn(
                  variant !== "muted" &&
                    "border-current/40 bg-transparent text-current hover:bg-background hover:text-foreground",
                )}
              >
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
