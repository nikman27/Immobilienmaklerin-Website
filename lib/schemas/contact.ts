import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Bitte nennen Sie uns Ihren Namen."),
  email: z.string().email("Bitte geben Sie eine gültige E-Mail-Adresse an."),
  phone: z.string().optional().or(z.literal("")),
  subject: z.enum([
    "verkauf",
    "kauf",
    "vermietung",
    "bewertung",
    "finanzierung",
    "sonstiges",
  ]),
  message: z.string().min(10, "Bitte beschreiben Sie kurz Ihr Anliegen."),
  consent: z.literal(true, {
    error: "Bitte stimmen Sie der Datenschutzerklärung zu.",
  }),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactOutput = z.output<typeof contactSchema>;
