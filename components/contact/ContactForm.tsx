"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { CONTACT } from "@/lib/content";

interface Fields {
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  message: string;
}

const EMPTY: Fields = { name: "", email: "", phone: "", whatsapp: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form. Validates client-side, then composes a prefilled email to SRCL
 * (no backend / no secrets, and no silent failure: the user's mail client opens
 * with everything filled in). Direct email/phone are also shown on the page.
 */
export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});

  function validate(f: Fields): Partial<Record<keyof Fields, string>> {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (!f.name.trim()) e.name = "Please enter your name.";
    if (!f.email.trim()) e.email = "Please enter your email.";
    else if (!EMAIL_RE.test(f.email)) e.email = "Please enter a valid email.";
    if (f.message.trim().length < 10) e.message = "Please add a little more detail (10+ characters).";
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(fields);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    const body = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      fields.phone && `Phone: ${fields.phone}`,
      fields.whatsapp && `WhatsApp: ${fields.whatsapp}`,
      "",
      fields.message,
    ]
      .filter(Boolean)
      .join("\n");

    const subject = `Project enquiry from ${fields.name}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field
        id="name"
        label="Name"
        value={fields.name}
        onChange={(v) => set("name", v)}
        error={errors.name}
        required
      />
      <Field
        id="email"
        label="Business email"
        type="email"
        value={fields.email}
        onChange={(v) => set("email", v)}
        error={errors.email}
        required
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="phone" label="Phone" type="tel" value={fields.phone} onChange={(v) => set("phone", v)} />
        <Field
          id="whatsapp"
          label="WhatsApp"
          type="tel"
          value={fields.whatsapp}
          onChange={(v) => set("whatsapp", v)}
        />
      </div>
      <div>
        <label htmlFor="message" className="font-data-label text-on-surface">
          Message <span className="text-error">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="mt-2 w-full rounded-md border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus-visible:border-primary"
          placeholder="Tell us about your project, sector, and timeline."
        />
        {errors.message && (
          <p id="message-error" className="font-body-sm text-error mt-1.5">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-canopy-gradient px-7 py-3.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
      >
        Send message <Send className="size-4" aria-hidden />
      </button>
      <p className="font-body-sm text-on-surface-variant/70">
        This opens your email app, addressed to {CONTACT.email}. You can also email or call us
        directly.
      </p>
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
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 w-full rounded-md border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus-visible:border-primary"
      />
      {error && (
        <p id={`${id}-error`} className="font-body-sm text-error mt-1.5">
          {error}
        </p>
      )}
    </div>
  );
}
