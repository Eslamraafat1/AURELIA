"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, type ComponentProps, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { useI18n, useMessages } from "@/i18n";
import { checkoutMessages } from "@/i18n/messages/checkout";
import type { GuestDetails } from "@/lib/types";
import { cn } from "@/lib/utils";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Digits (Western or Arabic-Indic), spaces and common separators, optional leading +. */
const PHONE = /^\+?[0-9٠-٩][0-9٠-٩\s().-]{6,19}$/;

export const EMPTY_GUEST: GuestDetails = { firstName: "", lastName: "", email: "", phone: "", notes: "" };

function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  optional?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="eyebrow mb-2 flex items-baseline justify-between gap-3 text-muted">
        <span>{label}</span>
        {optional && <span className="meta normal-case">{optional}</span>}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="meta mt-2 text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-accent-text">
          {error}
        </p>
      )}
    </div>
  );
}

/** aria wiring shared by every control: invalid state and the ids of its hint and error. */
const describe = (id: string, hint: boolean, error: boolean): Pick<ComponentProps<"input">, "aria-invalid" | "aria-describedby"> => ({
  "aria-invalid": error,
  "aria-describedby": [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined,
});

/** Lead guest form: React Hook Form + Zod with localised messages. Nothing leaves the device. */
export function GuestForm({ defaultValues, onSubmit, onBack }: { defaultValues: GuestDetails; onSubmit: (guest: GuestDetails) => void; onBack: () => void }) {
  const { c } = useI18n();
  const m = useMessages(checkoutMessages).checkout.details;

  const schema = useMemo(() => {
    const e = m.errors;
    const nameField = z.string().trim().min(1, e.required).min(2, e.nameShort).max(60, e.nameShort);
    return z.object({
      firstName: nameField,
      lastName: nameField,
      email: z.string().trim().min(1, e.required).regex(EMAIL, e.email),
      phone: z.string().trim().min(1, e.required).regex(PHONE, e.phone),
      notes: z.string().trim().max(500, e.notesLong),
    });
  }, [m]);

  const {
    register,
    handleSubmit,
    formState: { errors, submitCount },
  } = useForm<GuestDetails>({ resolver: zodResolver(schema), defaultValues, mode: "onTouched" });

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
      <p className="max-w-xl text-muted">{m.lead}</p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="guest-first-name" label={m.firstName} error={errors.firstName?.message}>
          <input id="guest-first-name" type="text" autoComplete="given-name" className="field" {...describe("guest-first-name", false, !!errors.firstName)} {...register("firstName")} />
        </Field>
        <Field id="guest-last-name" label={m.lastName} error={errors.lastName?.message}>
          <input id="guest-last-name" type="text" autoComplete="family-name" className="field" {...describe("guest-last-name", false, !!errors.lastName)} {...register("lastName")} />
        </Field>
        <Field id="guest-email" label={m.email} error={errors.email?.message}>
          <input
            id="guest-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            dir="ltr"
            placeholder="you@example.com"
            className="field [html[dir=rtl]_&]:text-end"
            {...describe("guest-email", false, !!errors.email)}
            {...register("email")}
          />
        </Field>
        <Field id="guest-phone" label={m.phone} hint={m.phoneHint} error={errors.phone?.message}>
          <input
            id="guest-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            className="field [html[dir=rtl]_&]:text-end"
            {...describe("guest-phone", true, !!errors.phone)}
            {...register("phone")}
          />
        </Field>
        <Field id="guest-notes" label={m.notes} optional={m.notesOptional} hint={m.notesHint} error={errors.notes?.message} className="sm:col-span-2">
          <textarea id="guest-notes" rows={4} dir="auto" placeholder={m.notesPlaceholder} className="field resize-y" {...describe("guest-notes", true, !!errors.notes)} {...register("notes")} />
        </Field>
      </div>

      {hasErrors && submitCount > 0 && (
        <p role="alert" className="border-s-2 border-accent ps-3 text-sm text-accent-text">
          {m.errors.summary}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Button variant="ghost" onClick={onBack} className="min-h-11">
          {c.actions.back}
        </Button>
        <Button type="submit" size="lg" arrow>
          {c.actions.continue}
        </Button>
      </div>
    </form>
  );
}
