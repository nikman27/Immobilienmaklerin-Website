export type FAQCategory =
  | "Verkaufen"
  | "Kaufen"
  | "Mieten"
  | "Bewertung"
  | "Allgemein";

export interface FAQ {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
}
