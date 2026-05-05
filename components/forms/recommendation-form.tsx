"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { submitRecommendation } from "@/app/actions/recommendation";
import {
  recommendationSchema,
  type RecommendationInput,
} from "@/lib/schemas/recommendation";

export function RecommendationForm() {
  const [pending, startTransition] = useTransition();
  const form = useForm<RecommendationInput>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: {
      ownerName: "",
      ownerKnows: false,
      propertyAddress: "",
      propertyDetails: "",
      recommenderName: "",
      recommenderEmail: "",
      recommenderPhone: "",
      consent: false as unknown as true,
    },
  });

  const onSubmit = (values: RecommendationInput) => {
    startTransition(async () => {
      const result = await submitRecommendation(values);
      if (result.success) {
        toast.success("Vielen Dank für Ihren Tipp!", {
          description:
            "Ich nehme zeitnah Kontakt auf und melde mich bei Ihnen, sobald sich etwas ergibt.",
        });
        form.reset();
      } else {
        toast.error("Etwas ist schiefgelaufen", { description: result.error });
      }
    });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
      >
        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            control={form.control}
            name="ownerName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name des Eigentümers *</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="propertyAddress"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Adresse der Immobilie *</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Straße, Stadt" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="propertyDetails"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Weitere Hinweise</FormLabel>
              <FormControl>
                <Textarea
                  rows={3}
                  placeholder="Was sollte ich noch wissen?"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Gerne anonym — Pflichtfeld ist nur die Adresse.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="ownerKnows"
          render={({ field }) => (
            <FormItem className="flex items-start gap-3 rounded-md border border-border bg-muted/30 p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(checked) =>
                    field.onChange(checked === true)
                  }
                  className="mt-0.5"
                />
              </FormControl>
              <FormLabel className="text-sm font-normal">
                Der Eigentümer ist über meinen Tipp informiert. (Erhöht die
                Erfolgswahrscheinlichkeit deutlich.)
              </FormLabel>
            </FormItem>
          )}
        />

        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            control={form.control}
            name="recommenderName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ihr Name *</FormLabel>
                <FormControl>
                  <Input autoComplete="name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="recommenderEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ihre E-Mail *</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="recommenderPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ihre Telefonnummer</FormLabel>
              <FormControl>
                <Input type="tel" autoComplete="tel" {...field} />
              </FormControl>
              <FormDescription>Optional</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="consent"
          render={({ field }) => (
            <FormItem className="flex items-start gap-3 rounded-md border border-border bg-muted/30 p-4">
              <FormControl>
                <Checkbox
                  checked={field.value as unknown as boolean}
                  onCheckedChange={(checked) =>
                    field.onChange(checked === true)
                  }
                  className="mt-0.5"
                />
              </FormControl>
              <FormLabel className="text-sm font-normal">
                Ich habe die{" "}
                <Link
                  href="/datenschutz"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Datenschutzerklärung
                </Link>{" "}
                gelesen.
              </FormLabel>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={pending} size="lg">
          {pending ? "Wird gesendet…" : "Tipp absenden"}
        </Button>
      </form>
    </Form>
  );
}
