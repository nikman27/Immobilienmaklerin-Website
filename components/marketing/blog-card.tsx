import Image from "next/image";
import Link from "next/link";

import { cn, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/lib/types/blog";

export function BlogCard({
  post,
  variant = "default",
  className,
}: {
  post: BlogPost;
  variant?: "default" | "featured";
  className?: string;
}) {
  if (variant === "featured") {
    return (
      <Link
        href={`/ratgeber/${post.slug}`}
        className={cn(
          "group grid overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg lg:grid-cols-2",
          className,
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-muted lg:aspect-auto">
          <Image
            src={post.coverImage}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col gap-4 p-6 md:p-10">
          <Badge variant="outline">{post.category}</Badge>
          <h3 className="font-heading text-2xl font-semibold tracking-tight text-balance md:text-3xl">
            {post.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {post.excerpt}
          </p>
          <div className="mt-auto flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <span>{formatDate(post.publishedAt)}</span>
            <span aria-hidden>·</span>
            <span>{post.readingTime} Min Lesezeit</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/ratgeber/${post.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={post.coverImage}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <Badge variant="outline" className="self-start">
          {post.category}
        </Badge>
        <h3 className="font-heading text-lg font-semibold tracking-tight text-balance md:text-xl">
          {post.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>{formatDate(post.publishedAt)}</span>
          <span aria-hidden>·</span>
          <span>{post.readingTime} Min</span>
        </div>
      </div>
    </Link>
  );
}
