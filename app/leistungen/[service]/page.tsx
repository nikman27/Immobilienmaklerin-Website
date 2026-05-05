import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { ProcessStepper } from "@/components/marketing/process-stepper";
import { CtaSection } from "@/components/marketing/cta-section";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui-extra/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { SERVICES, getServiceBySlug } from "@/lib/data/services";

interface Params {
  params: Promise<{ service: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: `/leistungen/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Leistungen", url: "/leistungen" },
          { name: service.title, url: `/leistungen/${service.slug}` },
        ]}
      />

      <PageHeader
        kicker={service.shortTitle}
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Leistungen", href: "/leistungen" },
          { label: service.shortTitle },
        ]}
      />

      <Section spacing="default">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Worum es geht
              </p>
              <p className="text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
                {service.description}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={service.heroImage}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader
            kicker="Was ist enthalten"
            title="Mein Leistungsumfang."
            description="Konkret und im Detail — damit Sie wissen, was Sie bekommen."
          />
          <ul className="grid gap-3 md:grid-cols-2">
            {service.includes.map((item, index) => (
              <Reveal
                key={item}
                delayMs={(index % 6) * 40}
                className="flex items-start gap-3 rounded-md border border-border bg-card p-4 md:p-5"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-4" />
                </span>
                <span className="text-sm md:text-base">{item}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <SectionHeader
            kicker="Ablauf"
            title="So gehen wir gemeinsam vor."
          />
          <Reveal>
            <ProcessStepper steps={service.steps} />
          </Reveal>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader kicker="Ihre Vorteile" title="Was für Sie dabei herausspringt." />
          <div className="grid gap-5 md:grid-cols-3">
            {service.benefits.map((benefit, index) => (
              <Reveal
                key={benefit.title}
                delayMs={index * 60}
                className="rounded-xl border border-border bg-card p-6 md:p-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Vorteil {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight md:text-2xl">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {benefit.description}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container size="sm">
          <SectionHeader kicker="Häufige Fragen" title="Was Sie sonst noch wissen sollten." />
          <FaqAccordion faqs={service.faqs} />
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link href="/kontakt" className="gap-2">
                Frage stellen
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/faq">Alle FAQs</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <CtaSection
        kicker={service.shortTitle}
        title={`Bereit für ${service.shortTitle.toLowerCase()}?`}
        description="Lassen Sie uns in einem unverbindlichen Erstgespräch über Ihre Pläne sprechen."
        primaryCta={{ label: "Kostenloses Erstgespräch", href: "/kontakt" }}
        secondaryCta={{
          label: "Bewertung anfordern",
          href: "/immobilie-bewerten",
        }}
      />
    </>
  );
}
