import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { PropertyMap } from "@/components/property/property-map";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Kontakt — Anna Hoffmann, Immobilienmaklerin Hannover",
  description:
    "Lassen Sie uns sprechen. Telefonisch, per E-Mail oder persönlich in der Georgstraße 36 in Hannover.",
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Kontakt", url: "/kontakt" },
        ]}
      />

      <PageHeader
        kicker="Kontakt"
        title="Lassen Sie uns sprechen."
        description="Ein Erstgespräch ist immer kostenfrei und unverbindlich. Ich melde mich binnen 24 Stunden bei Ihnen."
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Kontakt" },
        ]}
      />

      <Section spacing="default">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
                Schreiben Sie mir
              </h2>
              <p className="mt-2 text-sm text-muted-foreground md:text-base">
                Pflichtfelder sind mit * markiert.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="space-y-6 rounded-xl border border-border bg-card p-6 md:p-8">
                <h3 className="font-heading text-xl font-semibold tracking-tight">
                  Direkter Draht
                </h3>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        Telefon
                      </p>
                      <a
                        href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                        className="font-mono text-base hover:underline underline-offset-4"
                      >
                        {SITE_CONFIG.contact.phoneFormatted}
                      </a>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Mobil: {SITE_CONFIG.contact.mobileFormatted}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        E-Mail
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="break-all hover:underline underline-offset-4"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        Büro
                      </p>
                      <p>
                        {SITE_CONFIG.contact.address.street}
                        <br />
                        {SITE_CONFIG.contact.address.zip}{" "}
                        {SITE_CONFIG.contact.address.city}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        Öffnungszeiten
                      </p>
                      <ul className="space-y-1 font-mono text-xs">
                        {SITE_CONFIG.contact.hours.map((entry) => (
                          <li key={entry.day}>
                            {entry.day}: {entry.time}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-border bg-muted/40 p-6 md:p-8">
                <h3 className="font-heading text-lg font-semibold tracking-tight">
                  Termin direkt buchen
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Buchen Sie einen unverbindlichen Beratungstermin (online oder
                  persönlich). Hier wird ein Cal.com-Embed integriert.
                </p>
                <div className="mt-4 flex h-32 items-center justify-center rounded-md border border-dashed border-border text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {/* TODO: Cal.com Embed integrieren */}
                  Cal.com Embed-Slot
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <h2 className="mb-6 font-heading text-2xl font-semibold tracking-tight md:text-3xl">
            Anfahrt
          </h2>
          <PropertyMap
            lat={SITE_CONFIG.contact.coordinates.lat}
            lng={SITE_CONFIG.contact.coordinates.lng}
            label={SITE_CONFIG.name}
          />
        </Container>
      </Section>
    </>
  );
}
