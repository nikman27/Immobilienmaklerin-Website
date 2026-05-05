import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Allgemeine Geschäftsbedingungen",
  description: `AGB von ${SITE_CONFIG.name} für die Erbringung von Maklerleistungen.`,
  alternates: { canonical: "/agb" },
  robots: { index: false, follow: true },
};

export default function AgbPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "AGB", url: "/agb" },
        ]}
      />

      <PageHeader
        kicker="Rechtliches"
        title="Allgemeine Geschäftsbedingungen"
        description="Für die Erbringung von Maklerleistungen durch Hoffmann Immobilien Hannover."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "AGB" },
        ]}
      />

      <Section spacing="default">
        <Container size="sm" className="space-y-10">
          <Block title="§ 1 Geltungsbereich">
            <p>
              Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle
              Maklerverträge zwischen {SITE_CONFIG.legal.company} (im
              Folgenden „Makler") und dem Auftraggeber. Abweichende oder
              ergänzende Bedingungen sind nur dann verbindlich, wenn sie
              schriftlich vereinbart werden.
            </p>
          </Block>

          <Block title="§ 2 Maklertätigkeit">
            <p>
              Der Makler vermittelt den Abschluss von Verträgen über
              Immobilien (Kauf, Miete, Pacht). Der Makler weist Objekte und
              Vertragsmöglichkeiten nach. Eine bestimmte Tätigkeit (z. B.
              Häufigkeit von Inseraten) wird nicht geschuldet, sofern sie
              nicht ausdrücklich vereinbart ist.
            </p>
          </Block>

          <Block title="§ 3 Provisionsanspruch">
            <p>
              Der Provisionsanspruch entsteht mit dem Abschluss eines
              Hauptvertrags zwischen Auftraggeber und Drittem auf Nachweis oder
              Vermittlung des Maklers. Die Provision gilt als verdient und
              fällig mit der notariellen Beurkundung bzw. dem Abschluss des
              Mietvertrags.
            </p>
            <p>
              Beim Verkauf von Wohnimmobilien gilt das Gesetz zur Aufteilung
              der Maklerkosten vom 23.12.2020. Käufer- und
              Verkäuferprovision werden je hälftig erhoben (in Niedersachsen
              je 3,57 % inkl. MwSt.).
            </p>
            <p>
              Bei der Vermietung gilt das Bestellerprinzip. Provisionspflichtig
              ist derjenige, der den Makler beauftragt.
            </p>
          </Block>

          <Block title="§ 4 Mehrere Auftraggeber, Vorkenntnis">
            <p>
              Der Auftraggeber ist verpflichtet, dem Makler unverzüglich
              mitzuteilen, ob ihm das nachgewiesene Objekt bereits vor
              Erhalt des Exposés bekannt war. Die Provision wird auch
              geschuldet, wenn der Hauptvertrag nicht mit dem ursprünglichen
              Interessenten, sondern mit Personen aus dessen Familie oder
              Lebensgemeinschaft abgeschlossen wird.
            </p>
          </Block>

          <Block title="§ 5 Haftung">
            <p>
              Der Makler haftet uneingeschränkt nur für Vorsatz und grobe
              Fahrlässigkeit. Bei einfacher Fahrlässigkeit haftet der Makler
              nur, wenn eine wesentliche Vertragspflicht verletzt wird; in
              diesem Fall ist die Haftung auf den vorhersehbaren, typischen
              Schaden begrenzt. Eine Haftung für Angaben Dritter (z. B. des
              Verkäufers, Energieausweis-Aussteller) übernimmt der Makler
              nicht.
            </p>
          </Block>

          <Block title="§ 6 Datenschutz">
            <p>
              Es gilt die{" "}
              <a
                href="/datenschutz"
                className="underline underline-offset-4"
              >
                Datenschutzerklärung
              </a>{" "}
              auf dieser Website.
            </p>
          </Block>

          <Block title="§ 7 Schlussbestimmungen">
            <p>
              Es gilt deutsches Recht. Sollte eine Bestimmung dieser AGB
              unwirksam oder undurchführbar sein, bleibt die Wirksamkeit
              der übrigen Bestimmungen unberührt. Gerichtsstand ist —
              soweit gesetzlich zulässig — der Sitz des Maklers in Hannover.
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
