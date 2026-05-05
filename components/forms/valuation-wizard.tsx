"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import Link from "next/link";
import {
  Home,
  Building2,
  Trees,
  Building,
  Store,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { submitValuation } from "@/app/actions/valuation";
import { valuationSchema, type ValuationInput } from "@/lib/schemas/valuation";

const PROPERTY_TYPES = [
  { value: "haus", label: "Haus", icon: Home },
  { value: "wohnung", label: "Wohnung", icon: Building },
  { value: "grundstueck", label: "Grundstück", icon: Trees },
  { value: "mehrfamilienhaus", label: "Mehrfamilienhaus", icon: Building2 },
  { value: "gewerbe", label: "Gewerbe", icon: Store },
] as const;

const STEPS = [
  "Objekttyp",
  "Adresse",
  "Eckdaten",
  "Kontakt",
] as const;

const FIELDS_PER_STEP: Record<number, (keyof ValuationInput)[]> = {
  0: ["propertyType"],
  1: ["postalCode", "city", "street"],
  2: ["yearBuilt", "livingArea", "rooms", "condition"],
  3: [
    "salutation",
    "firstName",
    "lastName",
    "email",
    "phone",
    "occasion",
    "consent",
  ],
};

export function ValuationWizard() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  const form = useForm<ValuationInput>({
    resolver: zodResolver(valuationSchema),
    mode: "onTouched",
    defaultValues: {
      propertyType: "haus",
      postalCode: "",
      city: "Hannover",
      street: "",
      yearBuilt: 1990 as unknown as number,
      livingArea: 100 as unknown as number,
      rooms: 4 as unknown as number,
      condition: "gepflegt",
      salutation: "frau",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      occasion: "verkauf-geplant",
      consent: false as unknown as true,
    },
  });

  const next = async () => {
    const fields = FIELDS_PER_STEP[step];
    const valid = await form.trigger(fields);
    if (!valid) return;
    setStep((value) => Math.min(value + 1, STEPS.length - 1));
  };

  const prev = () => setStep((value) => Math.max(value - 1, 0));

  const onSubmit = (values: ValuationInput) => {
    startTransition(async () => {
      const result = await submitValuation(values);
      if (result.success) {
        setDone(true);
        toast.success("Anfrage erhalten");
      } else {
        toast.error("Etwas ist schiefgelaufen", { description: result.error });
      }
    });
  };

  if (done) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto size-12 text-emerald-500" />
        <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight">
          Vielen Dank!
        </h3>
        <p className="mt-3 text-muted-foreground">
          Ihre Anfrage ist bei mir eingegangen. Ich melde mich binnen 24
          Stunden bei Ihnen mit einer ersten Einschätzung und vereinbare bei
          Bedarf einen Termin vor Ort.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Zurück zur Startseite</Link>
        </Button>
      </div>
    );
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="rounded-xl border border-border bg-card p-6 md:p-8">
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono uppercase tracking-[0.16em] text-muted-foreground">
            Schritt {step + 1} / {STEPS.length}
          </span>
          <span className="font-mono uppercase tracking-[0.16em] text-muted-foreground">
            {STEPS[step]}
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6"
          noValidate
        >
          {step === 0 && (
            <FormField
              control={form.control}
              name="propertyType"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Was möchten Sie bewerten lassen?</FormLabel>
                  <FormControl>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                      className="grid grid-cols-2 gap-3 sm:grid-cols-3"
                    >
                      {PROPERTY_TYPES.map((type) => {
                        const Icon = type.icon;
                        return (
                          <label
                            key={type.value}
                            htmlFor={`pt-${type.value}`}
                            className={cn(
                              "flex cursor-pointer flex-col items-center gap-2 rounded-md border border-border bg-background p-4 text-center transition-colors hover:border-foreground/40",
                              field.value === type.value &&
                                "border-foreground bg-muted",
                            )}
                          >
                            <RadioGroupItem
                              value={type.value}
                              id={`pt-${type.value}`}
                              className="sr-only"
                            />
                            <Icon className="size-6" />
                            <span className="text-sm font-medium">
                              {type.label}
                            </span>
                          </label>
                        );
                      })}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {step === 1 && (
            <div className="grid gap-4">
              <div className="grid grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="postalCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>PLZ</FormLabel>
                      <FormControl>
                        <Input maxLength={5} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Ort</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="street"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Straße & Hausnummer</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="yearBuilt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Baujahr</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          value={field.value ?? ""}
                          onChange={(event) =>
                            field.onChange(
                              event.target.value === ""
                                ? undefined
                                : event.target.valueAsNumber,
                            )
                          }
                          onBlur={field.onBlur}
                          name={field.name}
                          ref={field.ref}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="livingArea"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Wohnfläche (m²)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          value={field.value ?? ""}
                          onChange={(event) =>
                            field.onChange(
                              event.target.value === ""
                                ? undefined
                                : event.target.valueAsNumber,
                            )
                          }
                          onBlur={field.onBlur}
                          name={field.name}
                          ref={field.ref}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="rooms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Zimmer</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.5"
                        value={field.value ?? ""}
                        onChange={(event) =>
                          field.onChange(
                            event.target.value === ""
                              ? undefined
                              : event.target.valueAsNumber,
                          )
                        }
                        onBlur={field.onBlur}
                        name={field.name}
                        ref={field.ref}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="condition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Zustand</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="neuwertig">Neuwertig / saniert</SelectItem>
                        <SelectItem value="gepflegt">Gepflegt</SelectItem>
                        <SelectItem value="renovierungsbeduerftig">
                          Renovierungsbedürftig
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-4">
              <div className="grid grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="salutation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Anrede</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="frau">Frau</SelectItem>
                          <SelectItem value="herr">Herr</SelectItem>
                          <SelectItem value="divers">Divers</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vorname</FormLabel>
                      <FormControl>
                        <Input autoComplete="given-name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nachname</FormLabel>
                      <FormControl>
                        <Input autoComplete="family-name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-Mail</FormLabel>
                      <FormControl>
                        <Input type="email" autoComplete="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefon</FormLabel>
                      <FormControl>
                        <Input type="tel" autoComplete="tel" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="occasion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Anlass der Bewertung</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="verkauf-zeitnah">Verkauf zeitnah geplant</SelectItem>
                        <SelectItem value="verkauf-geplant">Verkauf in den nächsten 12 Monaten</SelectItem>
                        <SelectItem value="erbschaft">Erbschaft / Erbauseinandersetzung</SelectItem>
                        <SelectItem value="scheidung">Scheidung</SelectItem>
                        <SelectItem value="neugier">Reine Neugier</SelectItem>
                      </SelectContent>
                    </Select>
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
                      gelesen und stimme der Verarbeitung meiner Daten zu.
                    </FormLabel>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={prev}
              disabled={step === 0}
              className="gap-1"
            >
              <ArrowLeft className="size-4" />
              Zurück
            </Button>
            {step < STEPS.length - 1 ? (
              <Button type="button" onClick={next} className="gap-1">
                Weiter
                <ArrowRight className="size-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={pending}>
                {pending ? "Wird gesendet…" : "Bewertung anfordern"}
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
