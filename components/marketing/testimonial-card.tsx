import { Star } from "lucide-react";

import { cn, formatShortDate } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Testimonial } from "@/lib/types/testimonial";

export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex h-full flex-col gap-6 rounded-xl border border-border bg-card p-6 md:p-8",
        className,
      )}
    >
      <div className="flex items-center gap-1 text-amber-500" aria-label={`${testimonial.rating} von 5 Sternen`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={cn(
              "size-4",
              index < testimonial.rating ? "fill-current" : "text-muted/40",
            )}
          />
        ))}
      </div>
      <blockquote className="flex-1 text-base leading-relaxed text-foreground/90 md:text-lg">
        <span aria-hidden className="font-heading text-3xl text-muted-foreground">»</span>
        {testimonial.text}
        <span aria-hidden className="font-heading text-3xl text-muted-foreground">«</span>
      </blockquote>
      <footer className="flex items-center gap-3 border-t border-border pt-5">
        <Avatar>
          <AvatarFallback className="bg-foreground text-background font-mono text-xs font-semibold">
            {testimonial.initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-1 items-center justify-between">
          <div>
            <p className="text-sm font-semibold leading-tight">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">{testimonial.city}</p>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            {formatShortDate(testimonial.date)}
          </p>
        </div>
      </footer>
    </article>
  );
}
