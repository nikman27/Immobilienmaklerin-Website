export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  items?: NavItem[];
}

export const SITE_CONFIG = {
  name: "Hoffmann Immobilien Hannover",
  shortName: "Hoffmann Immobilien",
  tagline: "Persönlich. Regional. Verlässlich.",
  description:
    "Persönliche Immobilienvermittlung in Hannover und Umgebung. Verkauf, Vermietung, Wertermittlung und Finanzierung aus einer Hand — mit über 15 Jahren Erfahrung im Hannoveraner Markt.",
  url: "https://hoffmann-immobilien-hannover.de",
  ogImage: "/og-image.jpg",
  contact: {
    phone: "+49 511 123 456 78",
    phoneFormatted: "0511 / 123 456 78",
    mobile: "+49 170 123 45 67",
    mobileFormatted: "0170 / 123 45 67",
    email: "kontakt@hoffmann-immobilien-hannover.de",
    address: {
      street: "Georgstraße 36",
      zip: "30159",
      city: "Hannover",
      country: "Deutschland",
    },
    coordinates: { lat: 52.3744, lng: 9.7385 },
    hours: [
      { day: "Mo – Fr", time: "9:00 – 18:00 Uhr" },
      { day: "Sa", time: "nach Vereinbarung" },
      { day: "So", time: "geschlossen" },
    ],
  },
  social: {
    instagram: "https://instagram.com/hoffmann_immobilien_hannover",
    linkedin: "https://linkedin.com/in/anna-hoffmann-immobilien",
    facebook: "https://facebook.com/hoffmannimmobilienhannover",
  },
  legal: {
    owner: "Anna Hoffmann",
    company: "Hoffmann Immobilien Hannover e.K.",
    registrationCourt: "Amtsgericht Hannover",
    hra: "HRA XXXXX",
    vatId: "DE XXXXXXXXX",
    taxId: "XX/XXX/XXXXX",
    ivd: "IVD-Mitglied Nr. XXXXX",
    license: "§ 34c GewO erteilt durch Landeshauptstadt Hannover",
  },
  trust: {
    yearsInBusiness: 15,
    propertiesSold: 200,
    averageMarketingDays: 87,
    averageOfferAchieved: 98,
    googleRating: 4.9,
    googleReviews: 127,
  },
} as const;

export const NAVIGATION: NavGroup[] = [
  { label: "Immobilien", href: "/immobilien" },
  {
    label: "Leistungen",
    href: "/leistungen",
    items: [
      {
        label: "Verkauf",
        href: "/leistungen/verkauf",
        description: "Diskreter, professioneller Verkauf zum Bestpreis.",
      },
      {
        label: "Wertermittlung",
        href: "/leistungen/wertermittlung",
        description: "Marktgerechte Bewertung Ihrer Immobilie — kostenfrei.",
      },
      {
        label: "Vermietung",
        href: "/leistungen/vermietung",
        description: "Solvente Mieter, vollständige Übergabe-Dokumentation.",
      },
      {
        label: "Finanzierung",
        href: "/leistungen/finanzierung",
        description: "Unabhängige Beratung mit über 400 Bankpartnern.",
      },
      {
        label: "Energieausweis",
        href: "/leistungen/energieausweis",
        description: "Bedarfs- und Verbrauchsausweise gesetzeskonform.",
      },
    ],
  },
  { label: "Referenzen", href: "/referenzobjekte" },
  { label: "Über mich", href: "/ueber-mich" },
  { label: "Ratgeber", href: "/ratgeber" },
  { label: "Kontakt", href: "/kontakt" },
];

export const FOOTER_LINKS = {
  sitemap: [
    { label: "Startseite", href: "/" },
    { label: "Immobilien", href: "/immobilien" },
    { label: "Referenzen", href: "/referenzobjekte" },
    { label: "Über mich", href: "/ueber-mich" },
    { label: "Ratgeber", href: "/ratgeber" },
    { label: "FAQ", href: "/faq" },
  ],
  services: [
    { label: "Verkauf", href: "/leistungen/verkauf" },
    { label: "Wertermittlung", href: "/leistungen/wertermittlung" },
    { label: "Vermietung", href: "/leistungen/vermietung" },
    { label: "Finanzierung", href: "/leistungen/finanzierung" },
    { label: "Energieausweis", href: "/leistungen/energieausweis" },
    { label: "Tipp-Prämie", href: "/tipppraemie" },
  ],
  legal: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
    { label: "AGB", href: "/agb" },
    { label: "Kontakt", href: "/kontakt" },
  ],
};
