import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export interface HeroProps {
  kicker?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image?: { src: string; alt: string };
  variant?: "fullscreen" | "split" | "compact";
  className?: string;
  children?: React.ReactNode;
}

export function Hero({
  kicker,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  image,
  variant = "fullscreen",
  className,
  children,
}: HeroProps) {
  if (variant === "split") {
    return (
      <section className={cn("relative", className)}>
        <Container className="grid gap-10 py-20 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="space-y-6 animate-fade-in-up">
            {kicker && (
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {kicker}
              </p>
            )}
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
                {subtitle}
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              {primaryCta && (
                <Button asChild size="lg">
                  <Link href={primaryCta.href}>{primaryCta.label}</Link>
                </Button>
              )}
              {secondaryCta && (
                <Button asChild size="lg" variant="outline">
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted lg:aspect-[5/6]">
            {image && (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            )}
            {children}
          </div>
        </Container>
      </section>
    );
  }

  if (variant === "compact") {
    return (
      <section
        className={cn(
          "relative overflow-hidden border-b border-border",
          className,
        )}
      >
        {image && (
          <div className="absolute inset-0">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-transparent" />
          </div>
        )}
        <Container className="relative z-10 py-24 md:py-32">
          <div className="max-w-2xl animate-fade-in-up">
            {kicker && (
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {kicker}
              </p>
            )}
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
                {subtitle}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {primaryCta && (
                <Button asChild size="lg">
                  <Link href={primaryCta.href}>{primaryCta.label}</Link>
                </Button>
              )}
              {secondaryCta && (
                <Button asChild size="lg" variant="outline">
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              )}
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      className={cn(
        "relative -mt-16 overflow-hidden bg-foreground text-background md:-mt-20",
        className,
      )}
    >
      {image && (
        <div className="absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 to-transparent" />
        </div>
      )}
      <Container className="relative z-10 flex min-h-[88vh] flex-col justify-end pb-20 pt-32 md:min-h-[90vh] md:pb-28 md:pt-44">
        <div className="max-w-3xl animate-fade-in-up">
          {kicker && (
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-white/80">
              {kicker}
            </p>
          )}
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance text-white md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-white/85 md:text-xl">
              {subtitle}
            </p>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            {primaryCta && (
              <Button asChild size="lg">
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
            )}
            {secondaryCta && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white hover:text-foreground"
              >
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </Container>
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/70">
        <ArrowDown className="size-5" aria-hidden />
      </div>
    </section>
  );
}
