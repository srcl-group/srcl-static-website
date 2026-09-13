"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { CONTACT } from "@/lib/content";

export interface PartnershipFormStrings {
  nameLabel: string;
  organisationLabel: string;
  emailLabel: string;
  messageLabel: string;
  submitLabel: string;
  requiredError: string;
  emailError: string;
}

interface Fields {
  name: string;
  organisation: string;
  email: string;
  message: string;
}

const EMPTY: Fields = { name: "", organisation: "", email: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface PartnershipFormProps {
  strings: PartnershipFormStrings;
}

/**
 * CSR & ESG Partnership inquiry form. No file upload involved (unlike the
 * Career forms), so — like ContactForm — this composes a prefilled email
 * rather than needing a backend.
 */
export function PartnershipForm({ strings }: PartnershipFormProps) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});

  function validate(f: Fields): Partial<Record<keyof Fields, string>> {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (!f.name.trim()) e.name = strings.requiredError;
    if (!f.email.trim()) e.email = strings.requiredError;
    else if (!EMAIL_RE.test(f.email)) e.email = strings.emailError;
    if (!f.message.trim()) e.message = strings.requiredError;
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(fields);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    const body = [
      `Name: ${fields.name}`,
      fields.organisation && `Organisation: ${fields.organisation}`,
      `Email: ${fields.email}`,
      "",
      fields.message,
    ]
      .filter(Boolean)
      .join("\n");

    const subject = `CSR & ESG Partnership inquiry from ${fields.name}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field id="partner-name" label={strings.nameLabel} value={fields.name} onChange={(v) => set("name", v)} error={errors.name} required />
      <Field id="partner-org" label={strings.organisationLabel} value={fields.organisation} onChange={(v) => set("organisation", v)} />
      <Field id="partner-email" label={strings.emailLabel} type="email" value={fields.email} onChange={(v) => set("email", v)} error={errors.email} required />
      <div>
        <label htmlFor="partner-message" className="font-data-label text-on-surface">
          {strings.messageLabel} <span className="text-error">*</span>
        </label>
        <textarea
          id="partner-message"
          rows={5}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className="mt-2 w-full rounded-md border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus-visible:border-primary"
        />
        {errors.message && <p className="font-body-sm text-error mt-1.5">{errors.message}</p>}
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-canopy-gradient px-7 py-3.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
      >
        {strings.submitLabel} <Send className="size-4" aria-hidden />
      </button>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
  required?: boolean;
}

function Field({ id, label, value, onChange, type = "text", error, required }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-data-label text-on-surface">
        {label} {required && <span className="text-error">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className="mt-2 w-full rounded-md border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus-visible:border-primary"
      />
      {error && <p className="font-body-sm text-error mt-1.5">{error}</p>}
    </div>
  );
}
