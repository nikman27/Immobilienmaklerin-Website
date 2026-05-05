"use server";

import { contactSchema, type ContactInput } from "@/lib/schemas/contact";

export type ContactResult =
  | { success: true }
  | { success: false; error: string };

export async function sendContactMessage(
  input: ContactInput,
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Ungültige Eingabe.",
    };
  }
  // TODO: integrate Resend / Nodemailer
  console.info("[contact] new lead", parsed.data);
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { success: true };
}
