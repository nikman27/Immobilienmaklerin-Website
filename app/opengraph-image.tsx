import { ImageResponse } from "next/og";

import { SITE_CONFIG } from "@/lib/data/site";

export const runtime = "edge";
export const alt = SITE_CONFIG.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #0a0a0a 0%, #1f1f1f 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#c2410c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 24,
            }}
          >
            HI
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 0.4,
              textTransform: "uppercase",
              opacity: 0.85,
            }}
          >
            {SITE_CONFIG.shortName}
          </div>
        </div>
        <div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 500,
              opacity: 0.8,
              marginBottom: 24,
              textTransform: "uppercase",
              letterSpacing: 4,
            }}
          >
            {SITE_CONFIG.tagline}
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 950,
              letterSpacing: -1.5,
            }}
          >
            Persönliche Immobilienvermittlung in Hannover & Umgebung.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            opacity: 0.7,
            borderTop: "1px solid rgba(255,255,255,.15)",
            paddingTop: 24,
          }}
        >
          <span>{SITE_CONFIG.url.replace("https://", "")}</span>
          <span>★ {SITE_CONFIG.trust.googleRating} / 5 · {SITE_CONFIG.trust.propertiesSold}+ Objekte</span>
        </div>
      </div>
    ),
    size,
  );
}
