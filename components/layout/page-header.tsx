import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";

export interface BreadcrumbEntry {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbEntry[];
  className?: string;
  align?: "left" | "center";
}

export function PageHeader({
  kicker,
  title,
  description,
  breadcrumbs,
  className,
  align = "left",
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "border-b border-border bg-muted/30 pt-28 pb-14 md:pt-36 md:pb-20",
        className,
      )}
    >
      <Container>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Brotkrumen" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
              {breadcrumbs.map((entry, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={`${entry.label}-${index}`} className="flex items-center gap-1">
                    {entry.href && !isLast ? (
                      <Link
                        href={entry.href}
                        className="transition-colors hover:text-foreground"
                      >
                        {entry.label}
                      </Link>
                    ) : (
                      <span className={cn(isLast && "text-foreground")}>
                        {entry.label}
                      </span>
                    )}
                    {!isLast && <ChevronRight className="size-3" />}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
        <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
          {kicker && (
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {kicker}
            </p>
          )}
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
              {description}
            </p>
          )}
        </div>
      </Container>
    </header>
  );
}
