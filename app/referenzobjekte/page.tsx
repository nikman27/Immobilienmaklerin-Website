import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { PropertyCard } from "@/components/property/property-card";
import { CtaSection } from "@/components/marketing/cta-section";
import { Reveal } from "@/components/ui-extra/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { getSoldProperties } from "@/lib/data/properties";
import { SITE_CONFIG } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Referenzen — vermittelte Immobilien",
  description:
    "Eine Auswahl erfolgreich vermittelter Immobilien aus Hannover und Umgebung — Beleg für die Qualität meiner Arbeit.",
  alternates: { canonical: "/referenzobjekte" },
};

export default function ReferenzobjektePage() {
  const properties = getSoldProperties();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Referenzen", url: "/referenzobjekte" },
        ]}
      />

      <PageHeader
        kicker="Referenzen"
        title="Eine Auswahl vermittelter Objekte"
        description="Vom Bauernhaus über die Penthouse-Wohnung bis zur Stadtvilla — diese Objekte habe ich in den letzten Monaten erfolgreich vermittelt."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Referenzen" },
        ]}
      />

      <Section spacing="sm">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            <Stat label="Vermittelte Objekte" value={`${SITE_CONFIG.trust.propertiesSold}+`} />
            <Stat label="Ø Vermarktungszeit" value={`${SITE_CONFIG.trust.averageMarketingDays} Tage`} />
            <Stat label="Ø Angebotspreis erzielt" value={`${SITE_CONFIG.trust.averageOfferAchieved} %`} />
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property, index) => (
              <Reveal key={property.slug} delayMs={(index % 6) * 60}>
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaSection
        kicker="Auch Ihr Objekt"
        title="Soll Ihre Immobilie das nächste Highlight werden?"
        description="Lassen Sie uns in einem unverbindlichen Erstgespräch über Ihre Pläne sprechen."
        primaryCta={{ label: "Kostenlose Bewertung", href: "/immobilie-bewerten" }}
        secondaryCta={{ label: "Termin vereinbaren", href: "/kontakt" }}
      />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card p-8 text-center">
      <p className="font-heading text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
        {value}
      </p>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
