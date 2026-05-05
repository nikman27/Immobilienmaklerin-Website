import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum von ${SITE_CONFIG.name} gemäß § 5 TMG.`,
  alternates: { canonical: "/impressum" },
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Impressum", url: "/impressum" },
        ]}
      />
      <PageHeader
        kicker="Rechtliches"
        title="Impressum"
        description="Angaben gemäß § 5 TMG."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Impressum" },
        ]}
      />
      <Section spacing="default">
        <Container size="sm" className="space-y-10">
          <Block title="Anbieter">
            <p>
              {SITE_CONFIG.legal.company}
              <br />
              Inhaberin: {SITE_CONFIG.legal.owner}
              <br />
              {SITE_CONFIG.contact.address.street}
              <br />
              {SITE_CONFIG.contact.address.zip} {SITE_CONFIG.contact.address.city}
              <br />
              Deutschland
            </p>
          </Block>
          <Block title="Kontakt">
            <p>
              Telefon: {SITE_CONFIG.contact.phoneFormatted}
              <br />
              Mobil: {SITE_CONFIG.contact.mobileFormatted}
              <br />
              E-Mail:{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="underline underline-offset-4"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </p>
          </Block>
          <Block title="Eintrag im Handelsregister">
            <p>
              Registergericht: {SITE_CONFIG.legal.registrationCourt}
              <br />
              Registernummer: {SITE_CONFIG.legal.hra}
            </p>
          </Block>
          <Block title="Umsatzsteuer-ID">
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:{" "}
              {SITE_CONFIG.legal.vatId}
              <br />
              Steuernummer: {SITE_CONFIG.legal.taxId}
            </p>
          </Block>
          <Block title="Aufsichtsbehörde">
            <p>
              {SITE_CONFIG.legal.license}
              <br />
              Landeshauptstadt Hannover, Trammplatz 2, 30159 Hannover
            </p>
          </Block>
          <Block title="Berufsbezeichnung & berufsrechtliche Regelungen">
            <p>
              Berufsbezeichnung: Immobilienmaklerin (verliehen in der
              Bundesrepublik Deutschland)
              <br />
              {SITE_CONFIG.legal.ivd}
              <br />
              Es gelten die Berufsregelungen der Makler- und Bauträgerverordnung
              (MaBV) sowie das Wohnungsvermittlungsgesetz (WoVermittG), abrufbar
              unter{" "}
              <a
                href="https://www.gesetze-im-internet.de"
                className="underline underline-offset-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                gesetze-im-internet.de
              </a>
              .
            </p>
          </Block>
          <Block title="Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV">
            <p>
              {SITE_CONFIG.legal.owner}
              <br />
              {SITE_CONFIG.contact.address.street}
              <br />
              {SITE_CONFIG.contact.address.zip} {SITE_CONFIG.contact.address.city}
            </p>
          </Block>
          <Block title="Streitschlichtung">
            <p>
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                className="underline underline-offset-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                ec.europa.eu/consumers/odr
              </a>
              . Wir sind nicht bereit oder verpflichtet, an
              Streitbeilegungsverfahren vor einer Verbraucher­schlichtungs­stelle
              teilzunehmen.
            </p>
          </Block>
          <Block title="Haftung für Inhalte">
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene
              Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter
              jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die
              auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
          </Block>
          <Block title="Haftung für Links">
            <p>
              Unser Angebot enthält Links zu externen Websites Dritter, auf
              deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
              diese fremden Inhalte auch keine Gewähr übernehmen. Für die
              Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich.
            </p>
          </Block>
          <Block title="Urheberrecht">
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Die
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </Block>
        </Container>
      </Section>
    </>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-heading text-xl font-semibold tracking-tight md:text-2xl">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
        {children}
      </div>
    </section>
  );
}
