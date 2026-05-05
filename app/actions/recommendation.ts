"use server";

import {
  recommendationSchema,
  type RecommendationInput,
} from "@/lib/schemas/recommendation";

export type RecommendationResult =
  | { success: true }
  | { success: false; error: string };

export async function submitRecommendation(
  input: RecommendationInput,
): Promise<RecommendationResult> {
  const parsed = recommendationSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Ungültige Eingabe.",
    };
  }
  // TODO: integrate CRM
  console.info("[recommendation] new tip", parsed.data);
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { success: true };
}
