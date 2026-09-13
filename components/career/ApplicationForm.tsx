"use client";

import { useState, type FormEvent } from "react";
import { Upload } from "lucide-react";

export type ApplicationFormVariant = "job" | "talent-pool" | "enumerator-pool";

export interface ApplicationFormStrings {
  fullNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  areaOfInterestLabel: string;
  highestDegreeLabel: string;
  experienceLevelLabel: string;
  cvLabel: string;
  portfolioLabel: string;
  messageLabel: string;
  submitLabel: string;
  stubbedNotice: string;
  requiredError: string;
  emailError: string;
}

interface Fields {
  fullName: string;
  email: string;
  phone: string;
  areaOfInterest: string;
  highestDegree: string;
  experienceLevel: string;
  portfolioUrl: string;
  message: string;
}

const EMPTY: Fields = {
  fullName: "",
  email: "",
  phone: "",
  areaOfInterest: "",
  highestDegree: "",
  experienceLevel: "",
  portfolioUrl: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ApplicationFormProps {
  variant: ApplicationFormVariant;
  strings: ApplicationFormStrings;
  /** Job title this application is for, shown as read-only context (variant "job" only). */
  jobTitle?: string;
}

/**
 * Shared form for job applications, the Talent Pool, and the Enumerator
 * Pool. Front-end-only phase: fully built and validated, but submission is
 * stubbed — no backend exists yet (see docs/superpowers/specs/
 * 2026-07-01-career-section-design.md §8). Doesn't use the mailto: pattern
 * like ContactForm, since these submissions need a CV file attachment,
 * which mailto: links can't carry.
 */
export function ApplicationForm({ variant, strings, jobTitle }: ApplicationFormProps) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [cvError, setCvError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  const showAreaAndDegree = variant !== "job";

  function validate(f: Fields): Partial<Record<keyof Fields, string>> {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (!f.fullName.trim()) e.fullName = strings.requiredError;
    if (!f.email.trim()) e.email = strings.requiredError;
    else if (!EMAIL_RE.test(f.email)) e.email = strings.emailError;
    if (!f.phone.trim()) e.phone = strings.requiredError;
    if (showAreaAndDegree) {
      if (!f.areaOfInterest.trim()) e.areaOfInterest = strings.requiredError;
      if (!f.highestDegree.trim()) e.highestDegree = strings.requiredError;
      if (!f.experienceLevel.trim()) e.experienceLevel = strings.requiredError;
    }
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(fields);
    setErrors(e);
    const missingCv = !cvFile;
    setCvError(missingCv ? strings.requiredError : undefined);
    if (Object.keys(e).length > 0 || missingCv) return;
    setSubmitted(true);
  }

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-8">
        <p className="font-body-lg text-on-surface text-pretty">{strings.stubbedNotice}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {jobTitle && (
        <p className="font-data-label text-on-surface-variant">{jobTitle}</p>
      )}
      <Field
        id={`${variant}-fullName`}
        label={strings.fullNameLabel}
        value={fields.fullName}
        onChange={(v) => set("fullName", v)}
        error={errors.fullName}
        required
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={`${variant}-email`}
          label={strings.emailLabel}
          type="email"
          value={fields.email}
          onChange={(v) => set("email", v)}
          error={errors.email}
          required
        />
        <Field
          id={`${variant}-phone`}
          label={strings.phoneLabel}
          type="tel"
          value={fields.phone}
          onChange={(v) => set("phone", v)}
          error={errors.phone}
          required
        />
      </div>
      {showAreaAndDegree && (
        <div className="grid gap-5 sm:grid-cols-3">
          <Field
            id={`${variant}-area`}
            label={strings.areaOfInterestLabel}
            value={fields.areaOfInterest}
            onChange={(v) => set("areaOfInterest", v)}
            error={errors.areaOfInterest}
            required
          />
          <Field
            id={`${variant}-degree`}
            label={strings.highestDegreeLabel}
            value={fields.highestDegree}
            onChange={(v) => set("highestDegree", v)}
            error={errors.highestDegree}
            required
          />
          <Field
            id={`${variant}-experience`}
            label={strings.experienceLevelLabel}
            value={fields.experienceLevel}
            onChange={(v) => set("experienceLevel", v)}
            error={errors.experienceLevel}
            required
          />
        </div>
      )}
      <div>
        <label htmlFor={`${variant}-cv`} className="font-data-label text-on-surface">
          {strings.cvLabel} <span className="text-error">*</span>
        </label>
        <label
          htmlFor={`${variant}-cv`}
          className="mt-2 flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface-variant hover:border-primary"
        >
          <Upload className="size-5 shrink-0" aria-hidden />
          {cvFile ? cvFile.name : strings.cvLabel}
        </label>
        <input
          id={`${variant}-cv`}
          type="file"
          accept=".pdf,.doc,.docx"
          className="sr-only"
          onChange={(e) => setCvFile(e.target.files?.[0] ?? null)}
        />
        {cvError && <p className="font-body-sm text-error mt-1.5">{cvError}</p>}
      </div>
      <Field
        id={`${variant}-portfolio`}
        label={strings.portfolioLabel}
        value={fields.portfolioUrl}
        onChange={(v) => set("portfolioUrl", v)}
      />
      <div>
        <label htmlFor={`${variant}-message`} className="font-data-label text-on-surface">
          {strings.messageLabel}
        </label>
        <textarea
          id={`${variant}-message`}
          rows={4}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          className="mt-2 w-full rounded-md border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus-visible:border-primary"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-canopy-gradient px-7 py-3.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
      >
        {strings.submitLabel}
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
