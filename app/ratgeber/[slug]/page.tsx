import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { BlogCard } from "@/components/marketing/blog-card";
import { CtaSection } from "@/components/marketing/cta-section";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui-extra/reveal";
import {
  BreadcrumbJsonLd,
  BlogPostJsonLd,
} from "@/components/seo/json-ld";
import {
  BLOG_POSTS,
  getBlogPostBySlug,
  getRelatedPosts,
} from "@/lib/data/blog-posts";
import { formatDate } from "@/lib/utils";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/ratgeber/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      images: [{ url: post.coverImage }],
    },
  };
}

export default async function RatgeberDetailPage({ params }: Params) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);

  return (
    <>
      <BlogPostJsonLd post={post} />
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Ratgeber", url: "/ratgeber" },
          { name: post.title, url: `/ratgeber/${post.slug}` },
        ]}
      />

      <article>
        <Container className="pt-28 md:pt-36" size="sm">
          <Link
            href="/ratgeber"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Zurück zum Ratgeber
          </Link>
          <div className="mt-6 space-y-5">
            <Badge variant="outline">{post.category}</Badge>
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-5xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="size-3.5" />
                {formatDate(post.publishedAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5" />
                {post.readingTime} Min Lesezeit
              </span>
              {post.author && (
                <span className="flex items-center gap-2">
                  <Avatar className="size-5">
                    <AvatarFallback className="text-[9px]">
                      {post.author.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {post.author.name}
                </span>
              )}
            </div>
          </div>
        </Container>

        <Container className="my-10" size="sm">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
            <Image
              src={post.coverImage}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        </Container>

        <Container size="sm" className="pb-16 md:pb-24">
          <div
            className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-heading prose-headings:tracking-tight prose-h2:text-2xl prose-h2:mt-10 prose-p:text-base prose-p:leading-relaxed prose-li:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.body }}
          />
        </Container>
      </article>

      {related.length > 0 && (
        <Section spacing="default" bg="muted">
          <Container>
            <SectionHeader
              kicker="Verwandte Beiträge"
              title="Vielleicht auch interessant."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((entry, index) => (
                <Reveal key={entry.slug} delayMs={index * 60}>
                  <BlogCard post={entry} />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <CtaSection
        kicker="Sie haben Fragen?"
        title="Sprechen wir über Ihren Fall."
        description="Persönliche Beratung ist immer kostenfrei und unverbindlich — schreiben Sie mir oder rufen Sie an."
        primaryCta={{ label: "Termin vereinbaren", href: "/kontakt" }}
        variant="muted"
      />
    </>
  );
}
