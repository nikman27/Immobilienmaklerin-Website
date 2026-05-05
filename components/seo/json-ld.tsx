import { SITE_CONFIG } from "@/lib/data/site";
import type { Property } from "@/lib/types/property";
import type { BlogPost } from "@/lib/types/blog";
import type { FAQ } from "@/lib/types/faq";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    image: SITE_CONFIG.url + SITE_CONFIG.ogImage,
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    priceRange: "€€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.contact.address.street,
      postalCode: SITE_CONFIG.contact.address.zip,
      addressLocality: SITE_CONFIG.contact.address.city,
      addressCountry: "DE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.contact.coordinates.lat,
      longitude: SITE_CONFIG.contact.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    sameAs: Object.values(SITE_CONFIG.social),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE_CONFIG.trust.googleRating,
      reviewCount: SITE_CONFIG.trust.googleReviews,
    },
  };
  return <JsonLd data={data} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_CONFIG.url}${item.url}`,
    })),
  };
  return <JsonLd data={data} />;
}

export function PropertyJsonLd({ property }: { property: Property }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: property.title,
    description: property.shortDescription,
    url: `${SITE_CONFIG.url}/immobilien/${property.slug}`,
    image: property.images.map((image) => image.src),
    address: {
      "@type": "PostalAddress",
      addressLocality: property.city,
      postalCode: property.postalCode,
      addressCountry: "DE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: property.coordinates.lat,
      longitude: property.coordinates.lng,
    },
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.livingArea,
      unitCode: "MTK",
    },
    numberOfRooms: property.rooms,
    yearBuilt: property.yearBuilt,
    ...(property.price && {
      offers: {
        "@type": "Offer",
        price: property.price,
        priceCurrency: "EUR",
        availability:
          property.status === "verkauft"
            ? "https://schema.org/SoldOut"
            : property.status === "reserviert"
              ? "https://schema.org/LimitedAvailability"
              : "https://schema.org/InStock",
      },
    }),
  };
  return <JsonLd data={data} />;
}

export function FAQJsonLd({ faqs }: { faqs: FAQ[] | { question: string; answer: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
  return <JsonLd data={data} />;
}

export function BlogPostJsonLd({ post }: { post: BlogPost }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author?.name ?? SITE_CONFIG.legal.owner,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    url: `${SITE_CONFIG.url}/ratgeber/${post.slug}`,
  };
  return <JsonLd data={data} />;
}
