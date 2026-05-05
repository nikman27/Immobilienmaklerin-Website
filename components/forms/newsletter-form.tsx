"use client";

import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const schema = z.object({ email: z.string().email() });

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const result = schema.safeParse({ email });
    if (!result.success) {
      toast.error("Bitte geben Sie eine gültige E-Mail-Adresse an.");
      return;
    }
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setPending(false);
    setEmail("");
    toast.success("Vielen Dank für Ihre Anmeldung!", {
      description:
        "Sie erhalten in Kürze eine Bestätigungsmail (Double-Opt-In).",
    });
  };

  return (
    <form
      onSubmit={submit}
      className={`flex flex-col gap-2 sm:flex-row ${className ?? ""}`}
      noValidate
    >
      <Input
        type="email"
        placeholder="ihre@email.de"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
        className="flex-1"
      />
      <Button type="submit" disabled={pending}>
        {pending ? "Wird gesendet…" : "Abonnieren"}
      </Button>
    </form>
  );
}
