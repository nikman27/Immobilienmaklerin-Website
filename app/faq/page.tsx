import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { CtaSection } from "@/components/marketing/cta-section";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/json-ld";
import { getCategorizedFAQs, FAQS } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "FAQ — häufig gestellte Fragen",
  description:
    "Antworten auf die häufigsten Fragen rund um Verkauf, Kauf, Bewertung und Vermietung von Immobilien in Hannover.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  const categorized = getCategorizedFAQs();

  return (
    <>
      <FAQJsonLd faqs={FAQS} />
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "FAQ", url: "/faq" },
        ]}
      />

      <PageHeader
        kicker="FAQ"
        title="Häufig gestellte Fragen."
        description="Die wichtigsten Antworten kompakt zusammengefasst — von Kaufnebenkosten bis Bestellerprinzip."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "FAQ" },
        ]}
      />

      <Section spacing="default">
        <Container size="sm">
          <div className="space-y-12">
            {categorized.map(({ category, faqs }) =>
              faqs.length > 0 ? (
                <div key={category}>
                  <SectionHeader kicker="Themenbereich" title={category} />
                  <FaqAccordion faqs={faqs} withSchema={false} />
                </div>
              ) : null,
            )}
          </div>
        </Container>
      </Section>

      <CtaSection
        kicker="Frage nicht dabei?"
        title="Sprechen wir persönlich."
        description="Was hier nicht steht, klären wir gerne in einem unverbindlichen Telefonat."
        primaryCta={{ label: "Kontakt aufnehmen", href: "/kontakt" }}
        variant="muted"
      />
    </>
  );
}
