import { z } from "zod";

export const valuationSchema = z.object({
  propertyType: z.enum([
    "haus",
    "wohnung",
    "grundstueck",
    "mehrfamilienhaus",
    "gewerbe",
  ]),
  postalCode: z
    .string()
    .regex(/^\d{5}$/, "Bitte geben Sie eine gültige Postleitzahl an."),
  city: z.string().min(2, "Bitte geben Sie einen Ort an."),
  street: z.string().min(2, "Bitte geben Sie eine Straße an."),
  yearBuilt: z
    .number()
    .min(1800, "Baujahr unrealistisch.")
    .max(new Date().getFullYear() + 1, "Baujahr unrealistisch."),
  livingArea: z
    .number()
    .min(10, "Mindestens 10 m².")
    .max(2000, "Wohnfläche unrealistisch."),
  rooms: z.number().min(1).max(20),
  condition: z.enum(["neuwertig", "gepflegt", "renovierungsbeduerftig"]),
  salutation: z.enum(["frau", "herr", "divers"]),
  firstName: z.string().min(2, "Bitte geben Sie Ihren Vornamen an."),
  lastName: z.string().min(2, "Bitte geben Sie Ihren Nachnamen an."),
  email: z.string().email("Bitte geben Sie eine gültige E-Mail an."),
  phone: z.string().min(5, "Bitte geben Sie eine Telefonnummer an."),
  occasion: z.enum([
    "verkauf-geplant",
    "verkauf-zeitnah",
    "scheidung",
    "erbschaft",
    "neugier",
  ]),
  consent: z.literal(true, {
    error: "Bitte stimmen Sie der Datenschutzerklärung zu.",
  }),
});

export type ValuationInput = z.input<typeof valuationSchema>;
export type ValuationOutput = z.output<typeof valuationSchema>;
