import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: `Informationen zur Verarbeitung personenbezogener Daten bei ${SITE_CONFIG.name}.`,
  alternates: { canonical: "/datenschutz" },
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Datenschutz", url: "/datenschutz" },
        ]}
      />

      <PageHeader
        kicker="Rechtliches"
        title="Datenschutzerklärung"
        description="Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Datenschutz" },
        ]}
      />

      <Section spacing="default">
        <Container size="sm" className="space-y-10">
          <Block title="1. Verantwortlicher">
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            </p>
            <p>
              {SITE_CONFIG.legal.company}
              <br />
              {SITE_CONFIG.legal.owner}
              <br />
              {SITE_CONFIG.contact.address.street}
              <br />
              {SITE_CONFIG.contact.address.zip} {SITE_CONFIG.contact.address.city}
              <br />
              Telefon: {SITE_CONFIG.contact.phoneFormatted}
              <br />
              E-Mail: {SITE_CONFIG.contact.email}
            </p>
          </Block>

          <Block title="2. Erhebung allgemeiner Informationen beim Besuch unserer Website">
            <p>
              Beim Aufruf unserer Website werden durch einen automatisierten
              Prozess durch den Browser allgemeine Informationen erfasst. Diese
              Informationen (Server-Logfiles) beinhalten z.B. die Art des
              Webbrowsers, das verwendete Betriebssystem, den Domainnamen Ihres
              Internet-Service-Providers, Ihre IP-Adresse und ähnliches. Die
              Verarbeitung erfolgt zur Wahrung unseres berechtigten Interesses
              an einer fehlerfreien, sicheren Bereitstellung unserer Website
              (Art. 6 Abs. 1 lit. f DSGVO).
            </p>
          </Block>

          <Block title="3. Cookies">
            <p>
              Diese Website verwendet ausschließlich technisch notwendige
              Cookies, die für den Betrieb erforderlich sind. Cookies können
              Sie über Ihre Browser-Einstellungen jederzeit löschen oder das
              Setzen von Cookies blockieren. Rechtsgrundlage ist § 25 Abs. 2
              Nr. 2 TTDSG.
            </p>
          </Block>

          <Block title="4. Kontaktformular und Anfragen">
            <p>
              Bei Anfragen über das Kontaktformular oder per E-Mail werden Ihre
              Angaben zwecks Bearbeitung der Anfrage und für den Fall von
              Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht
              ohne Ihre Einwilligung weiter. Rechtsgrundlage: Art. 6 Abs. 1 lit.
              b DSGVO (Vertragsanbahnung) bzw. lit. f DSGVO (berechtigtes
              Interesse). Die Daten werden gelöscht, sobald sie für die
              Erreichung des Zwecks ihrer Erhebung nicht mehr erforderlich
              sind, spätestens jedoch nach Ablauf gesetzlicher
              Aufbewahrungsfristen.
            </p>
          </Block>

          <Block title="5. Wertermittlungs- und Tipp-Formulare">
            <p>
              Geben Sie über das Bewertungs- oder Tipp-Formular
              personenbezogene Daten an, verarbeiten wir diese ausschließlich
              zur Bearbeitung Ihrer Anfrage und zur Vorbereitung eines möglichen
              Maklervertrags. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.
              Eine Weitergabe an Dritte erfolgt ausschließlich, wenn dies zur
              Vertragserfüllung notwendig ist.
            </p>
          </Block>

          <Block title="6. Hosting & externe Dienste">
            <p>
              Diese Website wird auf Servern eines deutschen Hosting-Anbieters
              betrieben. Eingebunden werden zudem externe Inhalte:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>OpenStreetMap</strong> (Kartenmaterial): Wird erst nach
                aktivem Klick auf den Consent-Button geladen.
              </li>
              <li>
                <strong>Unsplash</strong> (Bildmaterial): Bilder können
                temporär von Unsplash-Servern geladen werden.
              </li>
            </ul>
          </Block>

          <Block title="7. Ihre Rechte">
            <p>Sie haben das Recht:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>auf Auskunft über die Sie betreffenden Daten (Art. 15 DSGVO)</li>
              <li>auf Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
              <li>auf Löschung Ihrer Daten (Art. 17 DSGVO)</li>
              <li>
                auf Einschränkung der Verarbeitung (Art. 18 DSGVO) und
                Datenübertragbarkeit (Art. 20 DSGVO)
              </li>
              <li>auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
              <li>auf Beschwerde bei einer Aufsichtsbehörde</li>
            </ul>
            <p>
              Zuständige Aufsichtsbehörde: Die Landesbeauftragte für den
              Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover.
            </p>
          </Block>

          <Block title="8. Aktualität">
            <p>
              Diese Datenschutzerklärung ist aktuell gültig und hat den Stand
              dieser Website. Durch geänderte rechtliche oder behördliche
              Anforderungen kann es notwendig werden, diese
              Datenschutzerklärung anzupassen.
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
