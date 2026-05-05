import { Star, ShieldCheck, Trophy, Clock } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SITE_CONFIG } from "@/lib/data/site";

const ITEMS = [
  {
    icon: ShieldCheck,
    label: "IVD-Mitglied",
    value: "Geprüfte Maklerin",
  },
  {
    icon: Trophy,
    label: `Über ${SITE_CONFIG.trust.propertiesSold}`,
    value: "verkaufte Objekte",
  },
  {
    icon: Star,
    label: `★ ${SITE_CONFIG.trust.googleRating} / 5`,
    value: `${SITE_CONFIG.trust.googleReviews} Google-Bewertungen`,
  },
  {
    icon: Clock,
    label: `${SITE_CONFIG.trust.yearsInBusiness}+ Jahre`,
    value: "Hannover-Expertise",
  },
];

export function TrustBar() {
  return (
    <div className="border-y border-border bg-muted/40">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-4">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center gap-3">
              <Icon className="size-5 shrink-0 text-foreground/70" />
              <div>
                <p className="font-mono text-sm font-semibold tracking-tight">
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground">{item.value}</p>
              </div>
            </div>
          );
        })}
      </Container>
    </div>
  );
}
