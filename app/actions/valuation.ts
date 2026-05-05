"use server";

import { valuationSchema, type ValuationInput } from "@/lib/schemas/valuation";

export type ValuationResult =
  | { success: true }
  | { success: false; error: string };

export async function submitValuation(
  input: ValuationInput,
): Promise<ValuationResult> {
  const parsed = valuationSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Ungültige Eingabe.",
    };
  }
  // TODO: integrate CRM / Resend
  console.info("[valuation] new request", parsed.data);
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { success: true };
}
