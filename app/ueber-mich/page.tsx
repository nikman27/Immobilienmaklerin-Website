import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui-extra/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { TEAM } from "@/lib/data/team";

export const metadata: Metadata = {
  title: "Über mich — Anna Hoffmann, Immobilienmaklerin Hannover",
  description: TEAM.agent.bio[0].slice(0, 160),
  alternates: { canonical: "/ueber-mich" },
};

export default function UeberMichPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Über mich", url: "/ueber-mich" },
        ]}
      />

      <PageHeader
        kicker="Über mich"
        title={`${TEAM.agent.name} — Ihre Maklerin in Hannover`}
        description="Geboren in Hannover-List, seit 2010 in der Immobilienbranche tätig — und seit 2015 mit eigenem Büro. Ich glaube an persönliche Beratung statt Massenmakler-Routine."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Über mich" },
        ]}
      />

      <Section spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={TEAM.agent.portrait}
                  alt={TEAM.agent.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <div className="space-y-5 lg:col-span-7 lg:pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Persönlich
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                Eine Stadt, eine Maklerin, viele Geschichten.
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                {TEAM.agent.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader
            kicker="Werte"
            title="Wofür ich stehe."
            description="Drei Prinzipien, die meine Arbeit prägen — und an denen Sie mich messen können."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {TEAM.agent.values.map((value, index) => (
              <Reveal key={value.title} delayMs={index * 80}>
                <div className="h-full rounded-xl border border-border bg-card p-6 md:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    Prinzip {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                kicker="Werdegang"
                title="Mein Weg in den Immobilienmarkt."
                className="mb-6"
              />
              <p className="text-base leading-relaxed text-muted-foreground">
                15 Jahre Branchenerfahrung, davon zehn in Hannover und Umgebung
                — vom ersten Kaufvertrag bis zum eigenen Büro.
              </p>
            </div>
            <ol className="lg:col-span-7 relative space-y-10 border-l border-border pl-8">
              {TEAM.career.map((entry) => (
                <li key={entry.year} className="relative">
                  <span className="absolute -left-[2.4rem] grid size-7 place-items-center rounded-full border border-border bg-background font-mono text-xs">
                    ●
                  </span>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {entry.year}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader
            kicker="Qualifikationen"
            title="Wissen, das hält."
          />
          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2">
            {TEAM.qualifications.map((qualification) => (
              <li
                key={qualification.title}
                className="bg-card p-5 md:p-6"
              >
                <p className="font-heading text-base font-semibold tracking-tight md:text-lg">
                  {qualification.title}
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {qualification.issuer}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="default">
        <Container size="sm" className="text-center">
          <Quote className="mx-auto size-10 text-muted-foreground" />
          <blockquote className="mt-6 font-heading text-2xl leading-relaxed text-balance md:text-3xl lg:text-4xl">
            {TEAM.agent.quote}
          </blockquote>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            — {TEAM.agent.name}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/kontakt">Lernen wir uns kennen</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/immobilie-bewerten">Bewertung anfordern</Link>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
