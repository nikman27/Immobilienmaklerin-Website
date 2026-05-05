import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/lib/data/site";
import { PROPERTIES } from "@/lib/data/properties";
import { SERVICES } from "@/lib/data/services";
import { BLOG_POSTS } from "@/lib/data/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const now = new Date();

  const staticRoutes = [
    "/",
    "/immobilien",
    "/referenzobjekte",
    "/leistungen",
    "/ueber-mich",
    "/ratgeber",
    "/faq",
    "/kontakt",
    "/immobilie-bewerten",
    "/immobilie-verkaufen",
    "/tipppraemie",
    "/impressum",
    "/datenschutz",
    "/agb",
  ];

  const properties = PROPERTIES.map((property) => ({
    url: `${base}/immobilien/${property.slug}`,
    lastModified: new Date(property.publishedAt),
    changeFrequency: "weekly" as const,
    priority: property.status === "verfuegbar" ? 0.8 : 0.3,
  }));

  const services = SERVICES.map((service) => ({
    url: `${base}/leistungen/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blog = BLOG_POSTS.map((post) => ({
    url: `${base}/ratgeber/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...properties,
    ...services,
    ...blog,
  ];
}
