import type { Metadata } from "next";
import { Check, ShieldCheck, Clock, Award } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { ValuationWizard } from "@/components/forms/valuation-wizard";
import { ProcessStepper } from "@/components/marketing/process-stepper";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { VALUATION_PROCESS } from "@/lib/data/process-steps";
import { FAQS } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "Immobilie kostenlos bewerten lassen",
  description:
    "Erhalten Sie eine fundierte Wertermittlung Ihrer Immobilie in Hannover und Umgebung — kostenfrei, unverbindlich und in 48 Stunden.",
  alternates: { canonical: "/immobilie-bewerten" },
};

const BENEFITS = [
  "Kostenlos und unverbindlich",
  "Belastbare Marktdaten von über 200 Vergleichsobjekten",
  "Persönliche Vor-Ort-Begehung mit zertifizierter Maklerin",
  "Schriftliche Bewertung mit nachvollziehbarer Herleitung",
];

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "100 % kostenfrei",
    description: "Keine versteckten Kosten, keine Verpflichtung zur Beauftragung.",
  },
  {
    icon: Clock,
    title: "48 Stunden Reaktionszeit",
    description: "Erste Einschätzung binnen zwei Werktagen — schriftlich und persönlich.",
  },
  {
    icon: Award,
    title: "Über 200 Bewertungen",
    description: "Belastbare Datenbasis aus 15 Jahren Marktarbeit in Hannover.",
  },
];

const VALUATION_FAQS = FAQS.filter((faq) => faq.category === "Bewertung");

export default function ImmobilieBewertenPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Immobilie bewerten", url: "/immobilie-bewerten" },
        ]}
      />
      <Section spacing="default" className="pt-28 md:pt-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className="space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Kostenlose Wertermittlung
              </p>
              <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
                Was ist Ihre Immobilie heute wirklich wert?
              </h1>
              <p className="text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
                In drei Minuten Eckdaten erfassen — und in 48 Stunden eine
                fundierte, marktgerechte Einschätzung erhalten. Kostenfrei,
                unverbindlich und mit der Sorgfalt, die Ihre Immobilie verdient.
              </p>
              <ul className="space-y-3">
                {BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm md:text-base"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                      <Check className="size-3.5" />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {TRUST_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-border bg-card p-4"
                    >
                      <Icon className="size-5 text-primary" />
                      <p className="mt-3 text-sm font-medium">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
            <ValuationWizard />
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader
            kicker="So funktioniert's"
            title="In drei Schritten zu Ihrer Bewertung."
          />
          <ProcessStepper steps={VALUATION_PROCESS} />
        </Container>
      </Section>

      <Section spacing="default">
        <Container size="sm">
          <SectionHeader kicker="Häufige Fragen" title="Was Sie sonst noch wissen sollten." />
          <FaqAccordion faqs={VALUATION_FAQS} />
        </Container>
      </Section>
    </>
  );
}
