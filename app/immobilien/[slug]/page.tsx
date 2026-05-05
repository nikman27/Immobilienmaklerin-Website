import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { PageHeader } from "@/components/layout/page-header";
import { PropertyGallery } from "@/components/property/property-gallery";
import { PropertyKeyFacts } from "@/components/property/property-key-facts";
import { PropertyBadge } from "@/components/property/property-badge";
import { PropertyMap } from "@/components/property/property-map";
import { PropertyCard } from "@/components/property/property-card";
import { EnergyLabel } from "@/components/property/energy-label";
import { ContactCard } from "@/components/marketing/contact-card";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/ui-extra/reveal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  PropertyJsonLd,
  BreadcrumbJsonLd,
} from "@/components/seo/json-ld";
import {
  PROPERTIES,
  getPropertyBySlug,
  getSimilarProperties,
} from "@/lib/data/properties";
import { formatPrice } from "@/lib/utils";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};

  return {
    title: property.title,
    description: property.shortDescription,
    alternates: { canonical: `/immobilien/${property.slug}` },
    openGraph: {
      title: property.title,
      description: property.shortDescription,
      type: "article",
      images: property.images.slice(0, 1).map((image) => ({
        url: image.src,
        alt: image.alt,
      })),
    },
  };
}

export default async function PropertyDetailPage({ params }: Params) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const similar = getSimilarProperties(property);

  return (
    <>
      <PropertyJsonLd property={property} />
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Immobilien", url: "/immobilien" },
          { name: property.title, url: `/immobilien/${property.slug}` },
        ]}
      />

      <PageHeader
        kicker={`${property.propertyType} · ${property.city}${property.district ? ` — ${property.district}` : ""}`}
        title={property.title}
        description={property.shortDescription}
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Immobilien", href: "/immobilien" },
          { label: property.title },
        ]}
      />

      <Section spacing="sm">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <PropertyGallery images={property.images} title={property.title} />

              <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border bg-card p-6">
                <div className="space-y-1">
                  <PropertyBadge status={property.status} />
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {property.dealType === "miete" ? "Kaltmiete" : "Kaufpreis"}
                  </p>
                  <p className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                    {property.status === "verkauft"
                      ? "Vermittelt"
                      : formatPrice(property.price, {
                          onRequest: property.priceOnRequest,
                        })}
                  </p>
                  {property.buyerCommission && (
                    <p className="text-xs text-muted-foreground">
                      Käuferprovision: {property.buyerCommission}
                    </p>
                  )}
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <p>{property.condition}</p>
                  <p className="font-mono text-xs">
                    Verfügbar: {property.availableFrom}
                  </p>
                </div>
              </div>

              <PropertyKeyFacts property={property} />

              <Tabs defaultValue="description" className="w-full">
                <TabsList className="flex flex-wrap">
                  <TabsTrigger value="description">Beschreibung</TabsTrigger>
                  <TabsTrigger value="location">Lage</TabsTrigger>
                  <TabsTrigger value="features">Ausstattung</TabsTrigger>
                  <TabsTrigger value="energy">Energie</TabsTrigger>
                </TabsList>
                <TabsContent value="description" className="pt-6">
                  <div className="prose prose-neutral dark:prose-invert max-w-none">
                    {property.description.split("\n\n").map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-base leading-relaxed text-pretty text-foreground/90"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="location" className="space-y-6 pt-6">
                  {property.locationDescription
                    .split("\n\n")
                    .map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-base leading-relaxed text-pretty text-foreground/90"
                      >
                        {paragraph}
                      </p>
                    ))}
                  <PropertyMap
                    lat={property.coordinates.lat}
                    lng={property.coordinates.lng}
                    label={property.title}
                  />
                </TabsContent>
                <TabsContent value="features" className="pt-6">
                  <ul className="grid gap-3 md:grid-cols-2">
                    {property.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-foreground/90"
                      >
                        <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </TabsContent>
                <TabsContent value="energy" className="pt-6">
                  <div className="space-y-6">
                    {property.energyCertificate && (
                      <div className="grid gap-6 md:grid-cols-2">
                        <EnergyLabel
                          current={property.energyCertificate.class}
                          value={property.energyCertificate.value}
                        />
                        <div className="space-y-3 text-sm leading-relaxed">
                          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                            Energieausweis
                          </p>
                          <ul className="space-y-2">
                            <li>
                              <span className="text-muted-foreground">Typ:</span>{" "}
                              {property.energyCertificate.type}
                            </li>
                            <li>
                              <span className="text-muted-foreground">Heizungsart:</span>{" "}
                              {property.heatingType}
                            </li>
                            <li>
                              <span className="text-muted-foreground">Energieträger:</span>{" "}
                              {property.energySource}
                            </li>
                            <li>
                              <span className="text-muted-foreground">Baujahr:</span>{" "}
                              {property.yearBuilt}
                            </li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-28">
                <ContactCard />
                <div className="rounded-xl border border-border bg-card p-6">
                  <h3 className="font-heading text-lg font-semibold tracking-tight">
                    Besichtigung anfragen
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Hinterlassen Sie eine kurze Nachricht — ich melde mich binnen
                    24 Stunden.
                  </p>
                  <div className="mt-5">
                    <ContactForm defaultSubject="kauf" />
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {similar.length > 0 && (
        <Section spacing="default" bg="muted">
          <Container>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <SectionHeader
                kicker="Ähnliche Immobilien"
                title="Vielleicht auch interessant."
                className="mb-0"
              />
              <Button asChild variant="ghost" className="group gap-1">
                <Link href="/immobilien">
                  Alle Immobilien
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {similar.map((item, index) => (
                <Reveal key={item.slug} delayMs={index * 60}>
                  <PropertyCard property={item} />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
