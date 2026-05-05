import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { BlogCard } from "@/components/marketing/blog-card";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Reveal } from "@/components/ui-extra/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { BLOG_POSTS } from "@/lib/data/blog-posts";

export const metadata: Metadata = {
  title: "Ratgeber — Wissen rund um Immobilien in Hannover",
  description:
    "Praxisnahe Beiträge zu Verkauf, Kauf, Markt, Recht und Finanzierung — speziell zugeschnitten auf den Hannoveraner Immobilienmarkt.",
  alternates: { canonical: "/ratgeber" },
};

export default function RatgeberPage() {
  const [featured, ...posts] = BLOG_POSTS;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Ratgeber", url: "/ratgeber" },
        ]}
      />

      <PageHeader
        kicker="Ratgeber"
        title="Wissen, das weiterhilft."
        description="Aktuelle Marktanalysen, Praxis-Checklisten und juristische Updates — für Ihre Entscheidungen rund um Immobilien in Hannover."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Ratgeber" },
        ]}
      />

      {featured && (
        <Section spacing="default">
          <Container>
            <BlogCard post={featured} variant="featured" />
          </Container>
        </Section>
      )}

      <Section spacing="default" bg="muted">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delayMs={(index % 6) * 60}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container size="sm">
          <div className="rounded-2xl border border-border bg-card p-8 text-center md:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Newsletter
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight md:text-3xl">
              Marktupdates direkt ins Postfach.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Einmal pro Quartal: Marktanalyse Hannover, neue Beiträge und
              ausgewählte Off-Market-Angebote. Kein Spam, jederzeit kündbar.
            </p>
            <div className="mx-auto mt-6 max-w-md">
              <NewsletterForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
