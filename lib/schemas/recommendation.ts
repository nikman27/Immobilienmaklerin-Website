import { z } from "zod";

export const recommendationSchema = z.object({
  ownerName: z.string().min(2, "Bitte geben Sie den Namen des Eigentümers an."),
  ownerKnows: z.boolean(),
  propertyAddress: z.string().min(5, "Bitte beschreiben Sie kurz die Immobilie."),
  propertyDetails: z.string().optional().or(z.literal("")),
  recommenderName: z.string().min(2, "Bitte geben Sie Ihren Namen an."),
  recommenderEmail: z.string().email("Bitte geben Sie eine gültige E-Mail an."),
  recommenderPhone: z.string().optional().or(z.literal("")),
  consent: z.literal(true, {
    error: "Bitte stimmen Sie der Datenschutzerklärung zu.",
  }),
});

export type RecommendationInput = z.input<typeof recommendationSchema>;
export type RecommendationOutput = z.output<typeof recommendationSchema>;
