import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { FilterableProperties } from "@/components/property/property-grid";
import { CtaSection } from "@/components/marketing/cta-section";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PROPERTIES } from "@/lib/data/properties";

export const metadata: Metadata = {
  title: "Aktuelle Immobilien in Hannover & Umgebung",
  description:
    "Entdecken Sie aktuelle Verkaufs- und Mietobjekte in Hannover und Umgebung — kuratiert, persönlich vermittelt und mit transparenten Energieausweisen.",
  alternates: { canonical: "/immobilien" },
};

export default function ImmobilienPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Immobilien", url: "/immobilien" },
        ]}
      />
      <PageHeader
        kicker="Aktuelles Angebot"
        title="Immobilien in Hannover & Umgebung"
        description="Eine kuratierte Auswahl aus dem Hannoveraner Markt — vom sanierten Altbau bis zum Neubau im Umland. Filtern Sie nach Ihren Kriterien."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Immobilien" },
        ]}
      />
      <Section spacing="sm">
        <Container>
          <FilterableProperties properties={PROPERTIES} />
        </Container>
      </Section>
      <CtaSection
        kicker="Sie suchen etwas Bestimmtes?"
        title="Hinterlegen Sie ein Suchprofil."
        description="Sobald ein passendes Objekt eintrifft, informiere ich Sie persönlich — oft schon vor dem Inserat."
        primaryCta={{ label: "Suchprofil hinterlegen", href: "/kontakt" }}
        variant="muted"
      />
    </>
  );
}
