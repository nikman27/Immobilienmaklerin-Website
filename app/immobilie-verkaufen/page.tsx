import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { Hero } from "@/components/marketing/hero";
import { ProcessStepper } from "@/components/marketing/process-stepper";
import { TestimonialSlider } from "@/components/marketing/testimonial-slider";
import { CtaSection } from "@/components/marketing/cta-section";
import { ContactCard } from "@/components/marketing/contact-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui-extra/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { SALES_PROCESS } from "@/lib/data/process-steps";
import { TESTIMONIALS } from "@/lib/data/testimonials";
import { SITE_CONFIG } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Immobilie verkaufen in Hannover — persönlich & zum Bestpreis",
  description:
    "Diskreter, professioneller Verkauf Ihrer Immobilie in Hannover und Umgebung. Über 200 erfolgreiche Vermittlungen, Ø 98 % des Angebotspreises erzielt.",
  alternates: { canonical: "/immobilie-verkaufen" },
};

const ADVANTAGES = [
  {
    title: "Bestpreis statt Schnellverkauf",
    description: `Im Schnitt ${SITE_CONFIG.trust.averageOfferAchieved} % des Angebotspreises erzielt — durch fundierte Marktanalyse und strukturierte Verhandlung.`,
  },
  {
    title: "Vermarktung in 90 Tagen",
    description: `Im Schnitt ${SITE_CONFIG.trust.averageMarketingDays} Tage Vermarktungszeit. Professionelle Foto-Produktion, Inserate auf allen relevanten Plattformen.`,
  },
  {
    title: "Kein Aufwand für Sie",
    description:
      "Ich übernehme Foto-Termin, Inserate, Anfragen, Bonitätsprüfung, Notartermin und Schlüsselübergabe — Sie müssen nicht einmal in der Stadt sein.",
  },
  {
    title: "Diskretion auf Wunsch",
    description:
      "Off-Market-Vermarktung ausschließlich im qualifizierten Käufernetzwerk — ohne öffentliches Inserat, ohne Schild im Garten.",
  },
];

const MARKET_FACTS = [
  {
    label: "Ø Vermarktungszeit",
    value: `${SITE_CONFIG.trust.averageMarketingDays} Tage`,
  },
  {
    label: "Ø Angebotspreis erzielt",
    value: `${SITE_CONFIG.trust.averageOfferAchieved} %`,
  },
  {
    label: "Vermittelte Objekte",
    value: `${SITE_CONFIG.trust.propertiesSold}+`,
  },
  {
    label: "Google-Bewertung",
    value: `★ ${SITE_CONFIG.trust.googleRating}`,
  },
];

export default function ImmobilieVerkaufenPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Immobilie verkaufen", url: "/immobilie-verkaufen" },
        ]}
      />

      <Hero
        variant="compact"
        kicker="Immobilie verkaufen"
        title="Bestpreis. Persönlich. Diskret."
        subtitle="Mit Hoffmann Immobilien Hannover verkaufen Sie Ihre Immobilie nicht über ein Callcenter, sondern persönlich — von der ersten Bewertung bis zur Schlüsselübergabe."
        primaryCta={{ label: "Kostenlose Bewertung starten", href: "/immobilie-bewerten" }}
        secondaryCta={{ label: "Direkt anrufen", href: `tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}` }}
        image={{
          src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=2200&q=80",
          alt: "Hannover Innenstadt",
        }}
      />

      <Section spacing="sm" bg="muted">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
            {MARKET_FACTS.map((fact) => (
              <div key={fact.label} className="bg-card p-6 text-center">
                <p className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
                  {fact.value}
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <SectionHeader
            kicker="Marktlage Hannover"
            title="Ist jetzt der richtige Zeitpunkt?"
            description="Nach zwei Jahren Konsolidierung zeigt der Hannoveraner Markt 2026 erste Anzeichen einer Stabilisierung — vor allem in begehrten Innenstadtlagen."
          />
          <div className="grid gap-6 md:grid-cols-3">
            <Reveal className="rounded-xl border border-border bg-card p-6 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Zinsen
              </p>
              <p className="mt-3 font-heading text-2xl font-semibold tracking-tight">
                3,4 % — und fallend
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Bauzinsen liegen aktuell rund 1,1 Prozentpunkte unter dem
                Höchststand 2023. Das aktiviert wieder Käufer.
              </p>
            </Reveal>
            <Reveal delayMs={80} className="rounded-xl border border-border bg-card p-6 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Angebot
              </p>
              <p className="mt-3 font-heading text-2xl font-semibold tracking-tight">
                Knapp wie selten
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                In Hannover wurden 2025 nur 1.840 Wohnungen fertiggestellt — bei
                einem Bedarf von rund 3.500 Einheiten pro Jahr.
              </p>
            </Reveal>
            <Reveal delayMs={160} className="rounded-xl border border-border bg-card p-6 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Nachfrage
              </p>
              <p className="mt-3 font-heading text-2xl font-semibold tracking-tight">
                Anziehend
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Premium-Lagen wie List, Oststadt und Calenberger Neustadt
                verzeichnen wieder leichte Preissteigerungen.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader
            kicker="Verkaufsprozess"
            title="In fünf Schritten zum Bestpreis."
          />
          <ProcessStepper steps={SALES_PROCESS} />
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <SectionHeader
            kicker="Vier Vorteile"
            title="Was Sie konkret von der Zusammenarbeit haben."
          />
          <ul className="grid gap-5 md:grid-cols-2">
            {ADVANTAGES.map((advantage, index) => (
              <Reveal
                key={advantage.title}
                delayMs={(index % 4) * 60}
                className="rounded-xl border border-border bg-card p-6 md:p-8"
              >
                <span className="grid size-9 place-items-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-4" />
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight md:text-2xl">
                  {advantage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {advantage.description}
                </p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/immobilie-bewerten">Kostenlose Bewertung starten</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/kontakt">Beratungstermin vereinbaren</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader
            kicker="Stimmen"
            title="Was meine Verkäufer sagen."
          />
          <TestimonialSlider testimonials={TESTIMONIALS} />
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                Sprechen wir über Ihre Immobilie.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Ein erstes Gespräch ist immer kostenfrei und unverbindlich. Sie
                erfahren, was Ihre Immobilie aktuell wert ist und welche
                Strategie Sinn macht.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/immobilie-bewerten">
                    Kostenlose Bewertung starten
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/kontakt">Termin vereinbaren</Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <ContactCard />
            </div>
          </div>
        </Container>
      </Section>

      <CtaSection
        kicker="Tipp-Prämie"
        title="Sie kennen jemanden, der verkaufen möchte?"
        description="Empfehlen Sie mich weiter — und kassieren Sie eine attraktive Prämie, sobald der Tipp zu einem Verkaufsabschluss führt."
        primaryCta={{ label: "Mehr zur Tipp-Prämie", href: "/tipppraemie" }}
        variant="muted"
      />
    </>
  );
}
