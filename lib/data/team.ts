export interface CareerEntry {
  year: string;
  title: string;
  description: string;
}

export interface Qualification {
  title: string;
  issuer: string;
}

export const TEAM = {
  agent: {
    name: "Anna Hoffmann",
    role: "Inhaberin & Immobilienmaklerin",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80",
    portrait: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=1600&q=80",
    quote:
      "Eine Immobilie ist mehr als ein Vermögenswert. Es ist Lebensraum, Familiengeschichte und oft die größte finanzielle Entscheidung eines Lebens. Diesem Vertrauen begegne ich mit der nötigen Sorgfalt — und mit dem Engagement, das Sie verdient haben.",
    bio: [
      "Geboren und aufgewachsen in Hannover-List, kenne ich diese Stadt seit über 40 Jahren — und seit 15 Jahren als Maklerin auch von der professionellen Seite. Nach meinem Studium der Betriebswirtschaftslehre an der Leibniz-Universität war ich zunächst sieben Jahre bei einem überregionalen Maklerunternehmen tätig, bevor ich 2015 mein eigenes Büro im Herzen Hannovers eröffnet habe.",
      "Mir ist wichtig, dass Sie sich nie wie eine Akte unter vielen fühlen. Deshalb betreue ich bewusst nur eine begrenzte Anzahl von Mandaten gleichzeitig — und führe jede Besichtigung persönlich. Das mag in Zeiten von Massenmaklern altmodisch klingen. Für mich ist es die einzig sinnvolle Art, mit dem Vertrauen umzugehen, das Sie mir entgegenbringen.",
      "Wenn ich nicht beruflich in Hannoveraner Wohnzimmern unterwegs bin, finden Sie mich in der Eilenriede beim Joggen, auf dem Flohmarkt am Hohen Ufer oder mit meiner Familie auf dem Rad Richtung Steinhuder Meer.",
    ],
    values: [
      {
        title: "Persönlich",
        description:
          "Sie haben einen festen Ansprechpartner — von der ersten Mail bis zur Schlüsselübergabe. Kein Callcenter, kein Bewerber-Karussell.",
      },
      {
        title: "Transparent",
        description:
          "Klare Kommunikation, nachvollziehbare Bewertungen und ehrliche Marktanalysen — auch wenn die Wahrheit manchmal unbequem ist.",
      },
      {
        title: "Engagiert",
        description:
          "Ich nehme nur Mandate an, die ich vollständig betreuen kann — und arbeite daran, bis Sie sagen: »Genauso wollte ich das.«",
      },
    ],
  },
  career: [
    {
      year: "2015",
      title: "Gründung Hoffmann Immobilien Hannover",
      description:
        "Eröffnung des Büros in der Georgstraße 36, spezialisiert auf hochwertige Wohnimmobilien in Hannover und Umgebung.",
    },
    {
      year: "2010",
      title: "Erste Maklerstation",
      description:
        "Wechsel zu einem überregionalen Maklerunternehmen mit Fokus auf Wohnimmobilien — sieben Jahre Erfahrungsaufbau.",
    },
    {
      year: "2009",
      title: "IHK-Sachkundeprüfung Immobilien",
      description:
        "Abschluss als Geprüfte Immobilienfachfrau (IHK) und Erwerb der Erlaubnis nach § 34c GewO.",
    },
    {
      year: "2007",
      title: "Diplom Betriebswirtschaftslehre",
      description: "Abschluss an der Leibniz-Universität Hannover, Schwerpunkt Immobilienwirtschaft und Marketing.",
    },
  ] satisfies CareerEntry[],
  qualifications: [
    { title: "Geprüfte Immobilienfachwirtin (IHK)", issuer: "IHK Hannover" },
    { title: "Sachverständige für Immobilienbewertung", issuer: "DESAG" },
    { title: "Mitglied im Immobilienverband Deutschland", issuer: "IVD Nord" },
    { title: "Zertifizierte Energieberaterin", issuer: "BAFA" },
  ] satisfies Qualification[],
};
