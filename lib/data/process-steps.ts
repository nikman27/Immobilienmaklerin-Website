export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  icon: string;
}

export const SALES_PROCESS: ProcessStep[] = [
  {
    number: 1,
    title: "Erstgespräch & Wertermittlung",
    description:
      "Wir lernen uns kennen, ich nehme Ihre Immobilie auf und Sie erhalten innerhalb von 48 Stunden eine fundierte Markteinschätzung.",
    icon: "Handshake",
  },
  {
    number: 2,
    title: "Vermarktungs-Strategie",
    description:
      "Gemeinsam definieren wir Zielgruppe, Vermarktungskanäle und Preisstrategie — auf Wunsch auch diskret im Off-Market-Verfahren.",
    icon: "Target",
  },
  {
    number: 3,
    title: "Vermarktung & Besichtigungen",
    description:
      "Ich übernehme alle Anfragen, qualifiziere Interessenten und führe persönlich durch jede Besichtigung — auch abends und am Wochenende.",
    icon: "Eye",
  },
  {
    number: 4,
    title: "Verhandlung & Reservierung",
    description:
      "Bei mehreren Interessenten führe ich ein strukturiertes Bieterverfahren. Sobald Käufer und Konditionen passen, übernehme ich die Reservierung.",
    icon: "FileSignature",
  },
  {
    number: 5,
    title: "Notartermin & Übergabe",
    description:
      "Ich begleite Sie zur notariellen Beurkundung und organisiere die Schlüsselübergabe inklusive Protokoll und Zählerständen.",
    icon: "Key",
  },
];

export const VALUATION_PROCESS: ProcessStep[] = [
  {
    number: 1,
    title: "Eckdaten erfassen",
    description: "Sie übermitteln in drei Minuten die wichtigsten Eckdaten Ihrer Immobilie über das Online-Formular.",
    icon: "ClipboardList",
  },
  {
    number: 2,
    title: "Vor-Ort-Termin",
    description: "Innerhalb von 5 Werktagen vereinbaren wir einen Termin zur Objektaufnahme.",
    icon: "MapPin",
  },
  {
    number: 3,
    title: "Bewertung erhalten",
    description: "Sie erhalten Ihre fundierte Marktwert-Einschätzung schriftlich und besprechen das Ergebnis persönlich mit mir.",
    icon: "FileText",
  },
];
