import type { Metadata } from "next";
import { Gift, Phone, Handshake, Coins } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { RecommendationForm } from "@/components/forms/recommendation-form";
import { Reveal } from "@/components/ui-extra/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Tipp-Prämie — kennen Sie jemanden, der verkaufen möchte?",
  description:
    "Empfehlen Sie eine Immobilie weiter und sichern Sie sich eine attraktive Prämie, sobald der Tipp zu einem erfolgreichen Verkauf führt.",
  alternates: { canonical: "/tipppraemie" },
};

const STEPS = [
  {
    icon: Phone,
    title: "Tipp übermitteln",
    description:
      "Sie nennen mir das Objekt und — sofern bekannt — den Eigentümer. Auch anonym möglich.",
  },
  {
    icon: Handshake,
    title: "Ich nehme Kontakt auf",
    description:
      "Ich kontaktiere den Eigentümer diskret und biete ein unverbindliches Erstgespräch an.",
  },
  {
    icon: Coins,
    title: "Prämie kassieren",
    description:
      "Sobald der Verkauf notariell beurkundet ist, erhalten Sie Ihre Prämie überwiesen.",
  },
];

export default function TippPraemiePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Tipp-Prämie", url: "/tipppraemie" },
        ]}
      />

      <PageHeader
        kicker="Empfehlungs-Programm"
        title="Tipp-Prämie für Immobilien-Empfehlungen."
        description="Sie kennen jemanden, der eine Immobilie verkaufen möchte? Empfehlen Sie mich weiter — wenn der Tipp zu einem Verkauf führt, sichern Sie sich eine attraktive Prämie."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Tipp-Prämie" },
        ]}
      />

      <Section spacing="default">
        <Container>
          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-card to-card p-8 text-center md:p-12">
            <Gift className="mx-auto size-10 text-primary" />
            <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              Bis zu 1 % der Provision als Dankeschön.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Pro erfolgreich vermitteltem Tipp erhalten Sie eine Prämie von 0,5
              bis 1 % der Verkäuferprovision — abhängig davon, ob der Eigentümer
              vorab informiert ist.
            </p>
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader
            kicker="So einfach geht's"
            title="In drei Schritten zur Prämie."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal
                  key={step.title}
                  delayMs={index * 80}
                  className="relative rounded-xl border border-border bg-card p-6 md:p-8"
                >
                  <span className="absolute right-6 top-6 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon className="size-7" />
                  <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Bedingungen
              </p>
              <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
                Was Sie wissen müssen.
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                <li>
                  Die Immobilie ist mir bisher unbekannt und es liegt kein
                  bestehender Maklerauftrag vor.
                </li>
                <li>
                  Die Prämie wird nach erfolgreichem Notartermin und Eingang der
                  Provision ausgezahlt.
                </li>
                <li>
                  Auch eine anonyme Meldung ist möglich — Voraussetzung für die
                  Prämie ist die Angabe Ihrer Bankverbindung nach dem Erstkontakt.
                </li>
                <li>
                  Die Erfolgswahrscheinlichkeit steigt deutlich, wenn Sie den
                  Eigentümer vorab informieren.
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="font-heading text-xl font-semibold tracking-tight md:text-2xl">
                  Tipp absenden
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Pflichtfelder sind mit * markiert. Ihre Angaben werden
                  selbstverständlich vertraulich behandelt.
                </p>
                <div className="mt-6">
                  <RecommendationForm />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
