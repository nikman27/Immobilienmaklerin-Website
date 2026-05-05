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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { sendContactMessage } from "@/app/actions/contact";
import { contactSchema, type ContactInput } from "@/lib/schemas/contact";

const SUBJECTS: { value: ContactInput["subject"]; label: string }[] = [
  { value: "verkauf", label: "Ich möchte verkaufen" },
  { value: "kauf", label: "Ich suche eine Immobilie" },
  { value: "vermietung", label: "Vermietung" },
  { value: "bewertung", label: "Wertermittlung" },
  { value: "finanzierung", label: "Finanzierung" },
  { value: "sonstiges", label: "Sonstiges" },
];

export function ContactForm({ defaultSubject }: { defaultSubject?: ContactInput["subject"] }) {
  const [pending, startTransition] = useTransition();
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: defaultSubject ?? "sonstiges",
      message: "",
      consent: false as unknown as true,
    },
  });

  const onSubmit = (values: ContactInput) => {
    startTransition(async () => {
      const result = await sendContactMessage(values);
      if (result.success) {
        toast.success("Nachricht erhalten", {
          description:
            "Vielen Dank für Ihre Nachricht — ich melde mich binnen 24 Stunden bei Ihnen.",
        });
        form.reset();
      } else {
        toast.error("Etwas ist schiefgelaufen", {
          description: result.error,
        });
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
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name *</FormLabel>
                <FormControl>
                  <Input autoComplete="name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>E-Mail *</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefon</FormLabel>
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
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Betreff *</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Betreff auswählen" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {SUBJECTS.map((subject) => (
                      <SelectItem key={subject.value} value={subject.value}>
                        {subject.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nachricht *</FormLabel>
              <FormControl>
                <Textarea
                  rows={6}
                  placeholder="Erzählen Sie mir kurz von Ihrem Anliegen…"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="consent"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start gap-3 rounded-md border border-border bg-muted/30 p-4">
              <FormControl>
                <Checkbox
                  checked={field.value as unknown as boolean}
                  onCheckedChange={(checked) =>
                    field.onChange(checked === true)
                  }
                  className="mt-0.5"
                />
              </FormControl>
              <div className="space-y-1 leading-tight">
                <FormLabel className="text-sm font-normal">
                  Ich habe die{" "}
                  <Link
                    href="/datenschutz"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    Datenschutzerklärung
                  </Link>{" "}
                  gelesen und stimme der Verarbeitung meiner Daten zur
                  Bearbeitung meiner Anfrage zu.
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <Button type="submit" disabled={pending} size="lg">
          {pending ? "Wird gesendet…" : "Nachricht senden"}
        </Button>
      </form>
    </Form>
  );
}
