import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, Mail } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { Hero } from "@/components/marketing/hero";
import { TrustBar } from "@/components/marketing/trust-bar";
import { UspCard } from "@/components/marketing/usp-card";
import { ServiceCard } from "@/components/marketing/service-card";
import { ProcessStepper } from "@/components/marketing/process-stepper";
import { TestimonialSlider } from "@/components/marketing/testimonial-slider";
import { LeadMagnetBanner } from "@/components/marketing/lead-magnet-banner";
import { BlogCard } from "@/components/marketing/blog-card";
import { PropertyCard } from "@/components/property/property-card";
import { Reveal } from "@/components/ui-extra/reveal";
import { Button } from "@/components/ui/button";
import {
  getFeaturedProperties,
  getSoldProperties,
} from "@/lib/data/properties";
import { SERVICES } from "@/lib/data/services";
import { TESTIMONIALS } from "@/lib/data/testimonials";
import { USPS } from "@/lib/data/usps";
import { SALES_PROCESS } from "@/lib/data/process-steps";
import { BLOG_POSTS } from "@/lib/data/blog-posts";
import { TEAM } from "@/lib/data/team";
import { SITE_CONFIG } from "@/lib/data/site";

export default function HomePage() {
  const featured = getFeaturedProperties(3);
  const soldTeaser = getSoldProperties(3);
  const blogTeaser = BLOG_POSTS.slice(0, 3);

  return (
    <>
      <Hero
        variant="split"
        kicker={SITE_CONFIG.tagline}
        title={
          <>
            Ihre Immobilie verdient
            <br />
            mehr als ein Standardexposé.
          </>
        }
        subtitle="Persönlich, regional verwurzelt und seit über 15 Jahren am Hannoveraner Markt — ich verkaufe Ihre Immobilie zum Bestpreis. Diskret, transparent und ohne Massenmakler-Routine."
        primaryCta={{ label: "Immobilie verkaufen", href: "/immobilie-verkaufen" }}
        secondaryCta={{ label: "Aktuelle Angebote", href: "/immobilien" }}
        image={{
          src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
          alt: "Helles, modernes Wohninterieur",
        }}
      />

      <TrustBar />

      <Section spacing="default">
        <Container>
          <SectionHeader
            kicker="Warum mit mir verkaufen?"
            title="Vier Gründe, die für mich sprechen."
            description="In einem Markt, in dem Massenmakler-Plattformen das Geschehen prägen, biete ich Ihnen das, was zählt: persönliche Betreuung mit Substanz."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {USPS.map((usp, index) => (
              <Reveal key={usp.title} delayMs={index * 80}>
                <UspCard {...usp} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
            <SectionHeader
              kicker="Aktuelle Angebote"
              title="Ausgewählte Immobilien"
              description="Eine kuratierte Auswahl aus Hannover und Umgebung."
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
            {featured.map((property, index) => (
              <Reveal key={property.slug} delayMs={index * 80}>
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={TEAM.agent.portrait}
                  alt={TEAM.agent.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delayMs={140} className="lg:col-span-7 lg:pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Über mich
              </p>
              <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl lg:text-5xl">
                Persönlich. Regional. Verlässlich.
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                <p>{TEAM.agent.bio[0]}</p>
                <p>{TEAM.agent.bio[1]}</p>
              </div>
              <Button asChild variant="outline" size="lg" className="mt-8 gap-2">
                <Link href="/ueber-mich">
                  Mehr über mich
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader
            kicker="Mein Service für Sie"
            title="Alles aus einer Hand."
            description="Vom ersten Beratungsgespräch bis zur Schlüsselübergabe begleite ich Sie persönlich — strukturiert, transparent und mit der Sorgfalt, die Ihre Immobilie verdient."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delayMs={index * 60}>
                <ServiceCard
                  icon={service.icon}
                  title={service.shortTitle}
                  description={service.shortDescription}
                  href={`/leistungen/${service.slug}`}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <SectionHeader
            kicker="So verkaufen wir Ihre Immobilie"
            title="In fünf Schritten zum Bestpreis."
            description="Ein klar strukturierter Prozess, der Tempo und Sorgfalt verbindet."
          />
          <Reveal>
            <ProcessStepper steps={SALES_PROCESS} />
          </Reveal>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <SectionHeader
            kicker={`★ ${SITE_CONFIG.trust.googleRating} bei Google`}
            title="Was meine Kundinnen und Kunden sagen."
            description="Mehr als 120 öffentliche Bewertungen sind mein wichtigstes Aushängeschild."
          />
          <Reveal>
            <TestimonialSlider testimonials={TESTIMONIALS} />
          </Reveal>
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
            <SectionHeader
              kicker="Referenzen"
              title="Eine Auswahl vermittelter Objekte."
              description={`Im Schnitt ${SITE_CONFIG.trust.averageOfferAchieved} % des Angebotspreises in ${SITE_CONFIG.trust.averageMarketingDays} Tagen — bei jedem Objekt persönlich begleitet.`}
              className="mb-0"
            />
            <Button asChild variant="ghost" className="group gap-1">
              <Link href="/referenzobjekte">
                Alle Referenzen
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {soldTeaser.map((property, index) => (
              <Reveal key={property.slug} delayMs={index * 80}>
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <LeadMagnetBanner />

      <Section spacing="default">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
            <SectionHeader
              kicker="Aus dem Ratgeber"
              title="Wissen, das weiterhilft."
              description="Praxisnahe Beiträge zu Markt, Recht und Finanzierung in der Region Hannover."
              className="mb-0"
            />
            <Button asChild variant="ghost" className="group gap-1">
              <Link href="/ratgeber">
                Zum Ratgeber
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogTeaser.map((post, index) => (
              <Reveal key={post.slug} delayMs={index * 80}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="default" bg="muted">
        <Container>
          <div className="grid gap-10 rounded-2xl border border-border bg-card p-8 md:p-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-16">
            <div className="space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Kontakt
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                Lassen Sie uns sprechen.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                Ein erstes Gespräch ist immer kostenfrei und unverbindlich. Rufen Sie
                an, schreiben Sie oder vereinbaren Sie direkt einen Termin.
              </p>
              <div className="space-y-3 pt-2">
                <a
                  href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 text-lg font-medium hover:underline underline-offset-4"
                >
                  <Phone className="size-5" />
                  <span className="font-mono">{SITE_CONFIG.contact.phoneFormatted}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-3 text-base text-muted-foreground hover:text-foreground"
                >
                  <Mail className="size-5" />
                  <span className="break-all">{SITE_CONFIG.contact.email}</span>
                </a>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild>
                  <Link href="/kontakt">Termin vereinbaren</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/immobilie-bewerten">Bewertung anfordern</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
              <Image
                src={TEAM.agent.image}
                alt={TEAM.agent.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
