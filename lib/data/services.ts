import type { Service } from "@/lib/types/service";

export const SERVICES: Service[] = [
  {
    slug: "verkauf",
    icon: "Home",
    title: "Verkauf Ihrer Immobilie",
    shortTitle: "Verkauf",
    shortDescription:
      "Diskreter, professioneller Verkauf zum Bestpreis — vom Erstkontakt bis zur notariellen Beurkundung.",
    description:
      "Beim Verkauf Ihrer Immobilie geht es um mehr als nur einen Inseratstext. Es geht um Vertrauen, um den richtigen Preis und um die richtigen Käufer. Ich begleite Sie persönlich durch jede Phase — diskret, transparent und mit über 200 vermittelten Objekten Erfahrung.",
    heroImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80",
    includes: [
      "Marktgerechte Wertermittlung Ihrer Immobilie",
      "Professionelle Foto- und Videoproduktion vor Ort",
      "Aussagekräftiges Exposé mit Grundrissen und Energieausweis",
      "Veröffentlichung auf ImmoScout24, Immowelt und unserer Website",
      "Vorqualifizierung aller Interessenten inkl. Bonitätsprüfung",
      "Persönliche Durchführung aller Besichtigungstermine",
      "Verhandlungsführung im Sinne Ihrer Preisvorstellung",
      "Begleitung zum Notartermin und zur Schlüsselübergabe",
    ],
    steps: [
      {
        number: 1,
        title: "Erstgespräch & Wertermittlung",
        description:
          "In einem unverbindlichen Termin vor Ort lernen wir uns kennen und ich nehme Ihre Immobilie auf. Innerhalb von zwei Werktagen erhalten Sie eine fundierte Markteinschätzung.",
      },
      {
        number: 2,
        title: "Vermarktungs-Strategie",
        description:
          "Wir definieren gemeinsam Zielgruppe, Vermarktungskanäle und Preisstrategie. Auf Wunsch auch diskret im Off-Market-Verfahren.",
      },
      {
        number: 3,
        title: "Vermarktung & Besichtigungen",
        description:
          "Ich übernehme alle Anfragen, qualifiziere Interessenten und führe persönlich durch jede Besichtigung — auch abends und am Wochenende.",
      },
      {
        number: 4,
        title: "Verhandlung & Reservierung",
        description:
          "Bei mehreren Interessenten führe ich ein strukturiertes Bieterverfahren. Sobald Käufer und Konditionen passen, übernehme ich die Reservierungs-Koordination.",
      },
      {
        number: 5,
        title: "Notartermin & Übergabe",
        description:
          "Ich begleite Sie zur notariellen Beurkundung und organisiere die Schlüsselübergabe inkl. Protokoll und Zählerständen.",
      },
    ],
    benefits: [
      {
        title: "Bestpreis statt Schnellverkauf",
        description:
          "Im Schnitt erziele ich 98 % des Angebotspreises — durch sorgfältige Marktanalyse und strukturierte Verhandlung.",
      },
      {
        title: "Kein Aufwand für Sie",
        description:
          "Von der Foto-Produktion bis zur Schlüsselübergabe übernehme ich alle Termine. Sie müssen nicht einmal in der Stadt sein.",
      },
      {
        title: "Diskretion garantiert",
        description:
          "Auf Wunsch vermarkte ich Ihre Immobilie ausschließlich im qualifizierten Käufernetzwerk — ohne öffentliches Inserat.",
      },
    ],
    faqs: [
      {
        question: "Wie lange dauert ein Immobilienverkauf in Hannover?",
        answer:
          "Im Hannoveraner Markt liegt die durchschnittliche Vermarktungszeit aktuell bei rund 90 Tagen — von der Aufnahme bis zur notariellen Beurkundung. In der Praxis schwankt das je nach Objekt, Lage und Preisstrategie zwischen 4 Wochen und 6 Monaten.",
      },
      {
        question: "Was kostet die Maklerprovision beim Verkauf?",
        answer:
          "Seit Dezember 2020 gilt das Gesetz zur Aufteilung der Maklerprovision: Käufer und Verkäufer tragen je 3,57 % inkl. MwSt. Die Provision wird ausschließlich erfolgsabhängig fällig — bei der notariellen Beurkundung.",
      },
      {
        question: "Welche Unterlagen benötige ich für den Verkauf?",
        answer:
          "Für ein vollständiges Exposé benötigen wir Grundbuchauszug, Flurkarte, Grundrisse, Wohnflächenberechnung, Energieausweis und je nach Objekt Teilungserklärung oder Protokoll der Eigentümerversammlung. Ich helfe Ihnen, fehlende Unterlagen zu beschaffen.",
      },
      {
        question: "Können Sie meine Immobilie auch diskret vermarkten?",
        answer:
          "Ja. Auf Wunsch vermarkte ich Ihr Objekt ausschließlich in unserem Käufernetzwerk — ohne öffentliches Inserat, ohne Schild im Garten. Diese Off-Market-Vermarktung ist besonders bei Premium-Objekten und bei Eigentümerwechseln in laufenden Mietverhältnissen sinnvoll.",
      },
    ],
  },
  {
    slug: "wertermittlung",
    icon: "Calculator",
    title: "Marktgerechte Wertermittlung",
    shortTitle: "Wertermittlung",
    shortDescription:
      "Fundierte Bewertung Ihrer Immobilie auf Basis aktueller Marktdaten — kostenfrei und unverbindlich.",
    description:
      "Was ist Ihre Immobilie heute wirklich wert? Eine seriöse Bewertung berücksichtigt nicht nur Quadratmeterpreise, sondern auch Lage, Zustand, Mikromarkt und aktuelle Nachfragesituation. Mit Zugriff auf VDP-Vergleichsdaten und 15 Jahren regionaler Erfahrung erhalten Sie eine belastbare Einschätzung.",
    heroImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80",
    includes: [
      "Persönliche Objektaufnahme vor Ort",
      "Auswertung aktueller Vergleichswerte (VDP-Datenbank)",
      "Berücksichtigung von Lage, Zustand und Mikromarkt",
      "Schriftliche Bewertung mit nachvollziehbarer Herleitung",
      "Empfehlung zur optimalen Vermarktungsstrategie",
      "Hinweise zu wertsteigernden Maßnahmen",
      "Kostenlos und unverbindlich",
    ],
    steps: [
      {
        number: 1,
        title: "Online-Anfrage",
        description: "Sie übermitteln die Eckdaten Ihrer Immobilie über unser Bewertungsformular — drei Minuten Aufwand.",
      },
      {
        number: 2,
        title: "Vor-Ort-Termin",
        description: "Innerhalb von 5 Werktagen vereinbaren wir einen Termin für die Objektaufnahme.",
      },
      {
        number: 3,
        title: "Marktanalyse",
        description: "Ich gleiche die Eckdaten mit Vergleichsobjekten ab und analysiere den aktuellen Mikromarkt.",
      },
      {
        number: 4,
        title: "Schriftliche Bewertung",
        description: "Sie erhalten Ihre Bewertung schriftlich und besprechen das Ergebnis persönlich mit mir.",
      },
    ],
    benefits: [
      {
        title: "Kostenlos & unverbindlich",
        description:
          "Eine Wertermittlung ist für Eigentümer, die einen Verkauf in Erwägung ziehen, dauerhaft kostenfrei — ganz ohne Verpflichtung.",
      },
      {
        title: "Belastbare Datenbasis",
        description:
          "Ich nutze die VDP-Vergleichsdatenbank und kombiniere sie mit meinem regionalen Marktwissen aus über 200 Verkäufen.",
      },
      {
        title: "Klare Handlungsempfehlung",
        description:
          "Sie wissen am Ende nicht nur, was Ihre Immobilie wert ist, sondern auch, ob ein Verkauf jetzt oder später sinnvoller ist.",
      },
    ],
    faqs: [
      {
        question: "Ist die Wertermittlung wirklich kostenlos?",
        answer:
          "Ja. Wenn Sie einen Verkauf in absehbarer Zeit in Erwägung ziehen, erstelle ich die Bewertung kostenfrei und unverbindlich. Eine Beauftragung des Verkaufs ist nicht Voraussetzung.",
      },
      {
        question: "Wie unterscheidet sich Ihre Bewertung von einem Online-Rechner?",
        answer:
          "Online-Rechner liefern eine grobe Spanne auf Basis statistischer Mittelwerte. Eine seriöse Bewertung berücksichtigt zusätzlich Zustand, Mikromarkt, aktuelle Nachfragesituation und individuelle Besonderheiten Ihres Objekts — das macht in Hannover schnell 10–15 % Unterschied aus.",
      },
      {
        question: "Wie lange ist die Bewertung gültig?",
        answer:
          "Eine marktgerechte Bewertung sollte alle 6–12 Monate aktualisiert werden, da sich Zinslage, Nachfrage und Vergleichswerte regelmäßig verändern.",
      },
    ],
  },
  {
    slug: "vermietung",
    icon: "Key",
    title: "Vermietung Ihrer Immobilie",
    shortTitle: "Vermietung",
    shortDescription:
      "Solvente Mieter, vollständige Übergabe-Dokumentation und rechtssichere Mietverträge.",
    description:
      "Eine gute Vermietung bedeutet nicht nur, schnell einen Mieter zu finden, sondern den richtigen. Mit strukturierter Mieterauswahl und sauberer Vertragsführung legen wir den Grundstein für ein langes, störungsfreies Mietverhältnis.",
    heroImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80",
    includes: [
      "Marktgerechte Mietpreis-Empfehlung",
      "Erstellung eines aussagekräftigen Inserats",
      "Vorqualifizierung aller Interessenten (SCHUFA, Selbstauskunft, Einkommensnachweise)",
      "Persönliche Besichtigungen mit Bewerber-Bewertung",
      "Erstellung des rechtssicheren Mietvertrags",
      "Übergabeprotokoll mit Foto-Dokumentation",
      "Übergabe der Schlüssel inkl. Zählerstände",
    ],
    steps: [
      {
        number: 1,
        title: "Mietpreis-Analyse",
        description: "Ich analysiere die aktuelle Marktmiete für vergleichbare Objekte in Ihrer Mikrolage und empfehle eine optimierte Kaltmiete.",
      },
      {
        number: 2,
        title: "Inserat & Bewerbung",
        description: "Veröffentlichung auf ImmoScout24, Immowelt und Kleinanzeigen mit professionellen Fotos und Grundriss.",
      },
      {
        number: 3,
        title: "Mieterauswahl",
        description: "Ich qualifiziere alle Interessenten vor und stelle Ihnen die Top 3 Bewerber mit kompletten Unterlagen vor.",
      },
      {
        number: 4,
        title: "Vertrag & Übergabe",
        description: "Mietvertragserstellung, Bonitätsprüfung, Wohnungsübergabe inkl. Übergabeprotokoll.",
      },
    ],
    benefits: [
      {
        title: "Mieter mit Bonität",
        description:
          "SCHUFA-Auskunft, Einkommensnachweise und Vormieter-Referenzen sind Pflicht — keine bösen Überraschungen.",
      },
      {
        title: "Bestellerprinzip seit 2015",
        description:
          "Die Maklerprovision zahlt der Auftraggeber. Für Ihre Mieter entstehen keine Provisionskosten.",
      },
      {
        title: "Rechtssicherer Mietvertrag",
        description:
          "Aktuelle BGH-Rechtsprechung wird in jedem Vertrag berücksichtigt — von Schönheitsreparaturen bis Indexmiete.",
      },
    ],
    faqs: [
      {
        question: "Was kostet die Vermietung über einen Makler?",
        answer:
          "Seit Juni 2015 gilt das Bestellerprinzip: Die Maklerprovision zahlt derjenige, der den Makler beauftragt — in der Regel also der Vermieter. Üblich sind 2 Nettokaltmieten zzgl. MwSt.",
      },
      {
        question: "Wie lange dauert eine Vermietung in Hannover?",
        answer:
          "In durchschnittlichen Lagen vergehen 3–6 Wochen zwischen Inseratschaltung und Mietbeginn. In sehr gefragten Lagen wie List, Oststadt oder Linden sind 1–2 Wochen realistisch.",
      },
      {
        question: "Wer übernimmt die Wohnungsübergabe?",
        answer:
          "Ich führe die Wohnungsübergabe persönlich durch — inklusive Übergabeprotokoll, Foto-Dokumentation und Zählerstand-Aufnahme. Sie müssen nicht anwesend sein.",
      },
    ],
  },
  {
    slug: "finanzierung",
    icon: "Banknote",
    title: "Unabhängige Finanzierungs-Beratung",
    shortTitle: "Finanzierung",
    shortDescription:
      "Zugang zu über 400 Bankpartnern — wir finden die optimale Finanzierung für Ihren Immobilienkauf.",
    description:
      "Die richtige Finanzierung kann über die Lebenszeit eines Darlehens 50.000 € und mehr ausmachen. Über unseren langjährigen Finanzierungspartner haben Sie Zugriff auf die Konditionen von über 400 Banken und Sparkassen — ohne, dass Sie sich selbst durch zehn Hausbanken arbeiten müssen.",
    heroImage: "https://images.unsplash.com/photo-1593672715438-d88a70629abe?w=1600&q=80",
    includes: [
      "Persönliches Beratungsgespräch",
      "Vergleich von über 400 Bankpartnern",
      "Optimierung von Zinsbindung und Tilgung",
      "Einbindung von KfW-Förderprogrammen",
      "Prüfung von Sondertilgungsoptionen",
      "Begleitung bis zur Auszahlung",
      "Kostenlose Beratung",
    ],
    steps: [
      {
        number: 1,
        title: "Bedarfsanalyse",
        description: "Wir erfassen Ihre finanzielle Situation, Ihre Wünsche und das Zielobjekt.",
      },
      {
        number: 2,
        title: "Konditionsvergleich",
        description: "Sie erhalten innerhalb von 48 Stunden bis zu 5 vergleichbare Angebote — vom Förderkredit bis zum klassischen Annuitätendarlehen.",
      },
      {
        number: 3,
        title: "Antrag & Zusage",
        description: "Wir bereiten alle Unterlagen vor und reichen den Antrag bei der gewählten Bank ein.",
      },
      {
        number: 4,
        title: "Auszahlung",
        description: "Wir koordinieren die Auszahlung passend zum Notartermin.",
      },
    ],
    benefits: [
      {
        title: "Bessere Konditionen",
        description:
          "Im Schnitt erzielen wir Zinsen, die 0,2–0,4 Prozentpunkte unter dem Hausbank-Angebot liegen — über 30 Jahre summiert sich das beträchtlich.",
      },
      {
        title: "Volle Förder-Ausschöpfung",
        description:
          "KfW-Effizienzhaus-Förderung, BAFA, Wohn-Riester — wir prüfen alle relevanten Programme.",
      },
      {
        title: "Sicherheit durch Erfahrung",
        description:
          "Unser Finanzierungspartner ist seit 2009 im Markt und hat über 8.000 Finanzierungen vermittelt.",
      },
    ],
    faqs: [
      {
        question: "Wie viel Eigenkapital brauche ich?",
        answer:
          "Idealerweise 20–30 % Eigenkapital plus Kaufnebenkosten (in Niedersachsen ca. 10–13 % des Kaufpreises). Vollfinanzierungen sind möglich, aber zu deutlich schlechteren Konditionen.",
      },
      {
        question: "Was kostet die Finanzierungs-Beratung?",
        answer:
          "Die Beratung ist für Sie kostenfrei. Vergütet wird unser Partner ausschließlich von der finanzierenden Bank — Ihr Zinssatz bleibt davon unberührt.",
      },
      {
        question: "Wie lange dauert eine Finanzierungs-Zusage?",
        answer:
          "Eine vorläufige Zusage liegt typischerweise nach 5–10 Werktagen vor, die finale Darlehenszusage nach 3–4 Wochen. Bei Vollständigkeit aller Unterlagen geht es deutlich schneller.",
      },
    ],
  },
  {
    slug: "energieausweis",
    icon: "Zap",
    title: "Energieausweis erstellen",
    shortTitle: "Energieausweis",
    shortDescription:
      "Bedarfs- und Verbrauchsausweise nach GEG — gesetzeskonform und schnell verfügbar.",
    description:
      "Beim Verkauf oder bei der Vermietung einer Immobilie ist ein gültiger Energieausweis Pflicht (§ 80 GEG). Wir erstellen Ihren Ausweis als Bedarfs- oder Verbrauchsausweis — je nach Objekt und gesetzlicher Vorgabe.",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80",
    includes: [
      "Vor-Ort-Begehung durch zertifizierten Energieberater",
      "Erstellung als Bedarfs- oder Verbrauchsausweis nach GEG",
      "10 Jahre Gültigkeit",
      "Empfehlungen zu energetischen Modernisierungen",
      "Digitaler Versand und Druckexemplar",
    ],
    steps: [
      {
        number: 1,
        title: "Auftragsannahme",
        description: "Sie übermitteln uns die Eckdaten Ihrer Immobilie. Wir prüfen, welcher Ausweistyp gesetzlich erforderlich ist.",
      },
      {
        number: 2,
        title: "Datenaufnahme",
        description:
          "Beim Bedarfsausweis erfolgt eine Vor-Ort-Begehung. Beim Verbrauchsausweis genügt die Übermittlung der Heizkostenabrechnungen der letzten 3 Jahre.",
      },
      {
        number: 3,
        title: "Ausstellung",
        description: "Innerhalb von 5–10 Werktagen erhalten Sie Ihren Energieausweis — digital und postalisch.",
      },
    ],
    benefits: [
      {
        title: "Gesetzeskonform",
        description:
          "Erstellt nach GEG (Gebäudeenergiegesetz) durch zertifizierte Energieberater — bei Behörden anerkannt.",
      },
      {
        title: "Schnell verfügbar",
        description:
          "Verbrauchsausweis in 5 Werktagen, Bedarfsausweis in 10 Werktagen.",
      },
      {
        title: "Faire Preise",
        description:
          "Verbrauchsausweis ab 89 €, Bedarfsausweis ab 299 € — inkl. Vor-Ort-Begehung.",
      },
    ],
    faqs: [
      {
        question: "Bedarfs- oder Verbrauchsausweis — was ist der Unterschied?",
        answer:
          "Der Verbrauchsausweis basiert auf den tatsächlichen Heizkosten der letzten 3 Jahre. Der Bedarfsausweis wird auf Basis der Bauphysik berechnet — Pflicht für Wohngebäude mit weniger als 5 Wohneinheiten und Bauantrag vor dem 1.11.1977 (sofern nicht auf WSchVO 1977 saniert).",
      },
      {
        question: "Wie lange ist ein Energieausweis gültig?",
        answer:
          "Energieausweise sind 10 Jahre lang gültig. Eine Erneuerung ist nur erforderlich, wenn sich Daten zur Energetik wesentlich verändern (z. B. nach einer Sanierung).",
      },
      {
        question: "Was kostet ein Energieausweis bei Ihnen?",
        answer:
          "Verbrauchsausweise erstellen wir ab 89 € inkl. MwSt. Bedarfsausweise ab 299 € inkl. Vor-Ort-Begehung. Der genaue Preis hängt von Größe und Komplexität der Immobilie ab.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}
