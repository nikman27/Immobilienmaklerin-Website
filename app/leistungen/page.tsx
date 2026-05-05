import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { ServiceCard } from "@/components/marketing/service-card";
import { CtaSection } from "@/components/marketing/cta-section";
import { Reveal } from "@/components/ui-extra/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { SERVICES } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Leistungen — Verkauf, Bewertung, Vermietung & Finanzierung",
  description:
    "Vom Erstgespräch bis zur Schlüsselübergabe — meine Leistungen rund um den Immobilienverkauf, die Wertermittlung und die Vermietung in Hannover.",
  alternates: { canonical: "/leistungen" },
};

export default function LeistungenPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Leistungen", url: "/leistungen" },
        ]}
      />

      <PageHeader
        kicker="Mein Service"
        title="Leistungen aus einer Hand."
        description="Persönliche Betreuung, fundierte Marktkenntnis und ein klar strukturierter Prozess — von der ersten Bewertung bis zur Schlüsselübergabe."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Leistungen" },
        ]}
      />

      <Section spacing="default">
        <Container>
          <SectionHeader
            kicker="Übersicht"
            title="Fünf Leistungen, ein Anspruch."
            description="Was Sie bei jeder einzelnen Leistung von mir erwarten dürfen: Sorgfalt, Transparenz und persönlichen Einsatz."
          />
          <div className="space-y-6 md:space-y-8">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delayMs={index * 50}>
                <ServiceCard
                  variant="horizontal"
                  reversed={index % 2 === 1}
                  icon={service.icon}
                  title={service.title}
                  description={service.shortDescription}
                  href={`/leistungen/${service.slug}`}
                  image={service.heroImage}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaSection
        kicker="Unverbindlich starten"
        title="Lassen Sie uns Ihre Pläne besprechen."
        description="Ein kurzes Telefonat reicht, um zu klären, ob und wie ich Ihnen helfen kann."
        primaryCta={{ label: "Termin vereinbaren", href: "/kontakt" }}
        secondaryCta={{ label: "Bewertung starten", href: "/immobilie-bewerten" }}
      />
    </>
  );
}
