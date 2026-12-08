"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { contactSchema, fieldErrors } from "@/lib/contact";
import { budgetOptions, site } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import type { Dictionary } from "@/lib/i18n/types";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; message: string }
  | { state: "unconfigured" };

const initial = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
  companyWebsite: "",
};

export function ContactForm({
  copy,
  serviceLabels,
}: {
  copy: Dictionary["contact"];
  serviceLabels: Record<string, string>;
}) {
  const requestedService = useSearchParams().get("service") ?? "";
  const serviceIsKnown = services.some((service) => service.slug === requestedService);
  const [values, setValues] = useState({
    ...initial,
    service: serviceIsKnown ? requestedService : "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  function update(field: keyof typeof initial, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const raw = fieldErrors(parsed.error);
      const mapped: Record<string, string> = {};
      for (const [key, message] of Object.entries(raw)) {
        const translated = copy.errors[key as keyof typeof copy.errors];
        mapped[key] = translated ?? message;
      }
      setErrors(mapped);
      setStatus({ state: "idle" });
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload = (await response.json()) as { ok?: boolean; code?: string; message?: string };

      if (response.status === 503 || payload.code === "not_configured") {
        setStatus({ state: "unconfigured" });
        return;
      }

      if (!response.ok || !payload.ok) {
        setStatus({
          state: "error",
          message: payload.message ?? "The message could not be sent. Please try again.",
        });
        return;
      }

      setValues(initial);
      setStatus({ state: "success" });
    } catch {
      setStatus({
        state: "error",
        message: "The message could not be sent. Check your connection and try again.",
      });
    }
  }

  if (status.state === "success") {
    return (
      <div className="rounded-[28px] border border-line bg-paper p-8" role="status">
        <h2 className="text-2xl tracking-tight">{copy.successTitle}</h2>
        <p className="mt-3 text-sm leading-6 text-muted">{copy.successBody}</p>
        <button
          type="button"
          className="mt-6 text-sm font-medium text-accent"
          onClick={() => setStatus({ state: "idle" })}
        >
          {copy.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={values.companyWebsite}
            onChange={(event) => update("companyWebsite", event.target.value)}
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="fullName"
          label={copy.fullName}
          value={values.fullName}
          error={errors.fullName}
          autoComplete="name"
          onChange={(value) => update("fullName", value)}
        />
        <Field
          id="email"
          label={copy.email}
          type="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          onChange={(value) => update("email", value)}
        />
        <Field
          id="company"
          label={copy.company}
          value={values.company}
          error={errors.company}
          autoComplete="organization"
          onChange={(value) => update("company", value)}
        />
        <Field
          id="phone"
          label={copy.phone}
          type="tel"
          value={values.phone}
          error={errors.phone}
          autoComplete="tel"
          onChange={(value) => update("phone", value)}
        />
        <SelectField
          id="service"
          label={copy.service}
          value={values.service}
          error={errors.service}
          placeholder={copy.servicePlaceholder}
          options={services.map((service) => ({ id: service.slug, label: serviceLabels[service.slug] ?? service.title }))}
          onChange={(value) => update("service", value)}
        />
        <SelectField
          id="budget"
          label={copy.budget}
          value={values.budget}
          error={errors.budget}
          placeholder={copy.budgetPlaceholder}
          options={budgetOptions.map((option) => ({
            id: option.id,
            label:
              option.id === "undefined"
                ? copy.budgetUndefined
                : option.id === "under-10k"
                  ? `${copy.budgetUnder} €10,000`
                  : option.id === "above-80k"
                    ? `${copy.budgetAbove} €80,000`
                    : option.label,
          }))}
          onChange={(value) => update("budget", value)}
        />
      </div>
      <label className="grid gap-2 text-sm" htmlFor="message">
        {copy.message}
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={(event) => update("message", event.target.value)}
          className="resize-y border border-line bg-white px-4 py-3 text-base outline-none focus:border-accent"
        />
        {errors.message ? (
          <span id="message-error" className="text-sm text-accent-deep">
            {errors.message}
          </span>
        ) : (
          <span className="text-xs text-faint">{copy.hint}</span>
        )}
      </label>
      {status.state === "error" ? (
        <p role="alert" className="text-sm text-accent-deep">
          {status.message} You can also email {site.email}.
        </p>
      ) : null}
      {status.state === "unconfigured" ? (
        <p role="alert" className="rounded-2xl bg-paper px-4 py-3 text-sm leading-6 text-muted">
          {copy.notConfigured}{" "}
          <a className="font-medium text-foreground underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      ) : null}
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button type="submit" disabled={status.state === "submitting"}>
          {status.state === "submitting" ? copy.sending : copy.send}
        </Button>
        <p className="text-sm text-faint">
          {copy.orEmail}{" "}
          <a className="text-foreground underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-2 text-sm" htmlFor={id}>
      {label}
      <input
        id={id}
        name={id}
        type={type}
        required
        value={value}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 border border-line bg-white px-4 text-base outline-none focus:border-accent"
      />
      {error ? (
        <span id={`${id}-error`} className="text-sm text-accent-deep">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function SelectField({
  id,
  label,
  value,
  error,
  placeholder,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  placeholder: string;
  options: { id: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2 text-sm" htmlFor={id}>
      {label}
      <select
        id={id}
        name={id}
        required
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 border border-line bg-white px-4 text-base outline-none focus:border-accent"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <span id={`${id}-error`} className="text-sm text-accent-deep">
          {error}
        </span>
      ) : null}
    </label>
  );
}
