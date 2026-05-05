export type PropertyStatus = "verfuegbar" | "reserviert" | "verkauft";
export type PropertyDealType = "kauf" | "miete";

export type PropertyType =
  | "Einfamilienhaus"
  | "Doppelhaushälfte"
  | "Reihenhaus"
  | "Mehrfamilienhaus"
  | "Eigentumswohnung"
  | "Mietwohnung"
  | "Bauernhaus"
  | "Bauplatz"
  | "Gewerbe";

export type EnergyClass = "A+" | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";

export interface PropertyImage {
  src: string;
  alt: string;
}

export interface EnergyCertificate {
  type: "Bedarfsausweis" | "Verbrauchsausweis" | "Nicht erforderlich";
  value?: number;
  class?: EnergyClass;
}

export interface Property {
  slug: string;
  status: PropertyStatus;
  dealType: PropertyDealType;
  title: string;
  shortDescription: string;
  description: string;
  locationDescription: string;
  features: string[];
  city: string;
  postalCode: string;
  district?: string;
  coordinates: { lat: number; lng: number };
  price?: number;
  priceOnRequest?: boolean;
  buyerCommission?: string;
  propertyType: PropertyType;
  yearBuilt: number;
  livingArea: number;
  usableArea?: number;
  plotArea?: number;
  rooms: number;
  bathrooms: number;
  garages?: number;
  heatingType: string;
  energySource: string;
  condition: string;
  availableFrom: string;
  energyCertificate?: EnergyCertificate;
  images: PropertyImage[];
  publishedAt: string;
  featured?: boolean;
}
