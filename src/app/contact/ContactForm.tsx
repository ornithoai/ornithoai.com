"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Icon } from "@/components/Icon";
import { services } from "@/lib/site";
import { submitEnquiry, type EnquiryState } from "./actions";

const initialState: EnquiryState = { status: "idle", message: "" };

const fieldClass =
  "w-full rounded-md border border-navy-950/15 bg-white px-4 py-3 text-navy-950 placeholder:text-navy-950/35 transition-colors focus:border-brand-600 focus:outline-2 focus:outline-offset-0 focus:outline-brand-600/25";

function Field({
  label,
  name,
  error,
  children,
  required,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-semibold text-navy-950">
        {label}
        {required ? <span className="ml-1 text-brand-600">*</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="brand-gradient inline-flex items-center justify-center gap-2 rounded-md px-7 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:translate-y-0 disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send enquiry"}
      {pending ? null : <Icon name="arrow" className="size-4" strokeWidth={2.2} />}
    </button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitEnquiry, initialState);
  const errors = state.errors ?? {};
  const values = state.values ?? {};

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 border border-brand-600/25 bg-brand-50 p-8">
        <span className="brand-gradient inline-flex size-12 items-center justify-center rounded-md text-white">
          <Icon name="check" className="size-6" strokeWidth={2.4} />
        </span>
        <h3 className="font-display text-xl font-semibold text-navy-950">Message received</h3>
        <p className="leading-relaxed text-navy-950/70">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      {state.status === "error" && !state.errors ? (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" error={errors.name} required>
          <input
            id="name"
            name="name"
            defaultValue={values.name ?? ""}
            autoComplete="name"
            placeholder="Priya Sharma"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClass}
          />
        </Field>

        <Field label="Email" name="email" error={errors.email} required>
          <input
            id="email"
            name="email"
            defaultValue={values.email ?? ""}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
          />
        </Field>

        <Field label="Phone" name="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            defaultValue={values.phone ?? ""}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={fieldClass}
          />
        </Field>

        <Field label="Company / institution" name="organisation" error={errors.organisation}>
          <input
            id="organisation"
            name="organisation"
            defaultValue={values.organisation ?? ""}
            autoComplete="organization"
            placeholder="Sunrise Public School"
            className={fieldClass}
          />
        </Field>
      </div>

      <Field label="What can we help with?" name="service">
        <select
          id="service"
          name="service"
          defaultValue={values.service ?? ""}
          className={fieldClass}
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </Field>

      <Field label="Tell us about your project" name="message" error={errors.message} required>
        <textarea
          id="message"
          name="message"
          defaultValue={values.message ?? ""}
          rows={5}
          placeholder="What are you trying to build, and what does success look like?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${fieldClass} resize-y`}
        />
      </Field>

      {/* Honeypot — hidden from users, catches naive bots. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton />
        <p className="text-sm text-navy-950/50">We reply within one business day.</p>
      </div>
    </form>
  );
}
