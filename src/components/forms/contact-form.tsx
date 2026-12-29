"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  FIELD_LIMITS,
  validateLead,
  type LeadErrors,
  type LeadValues,
} from "@/lib/validation";
import { siteCopy, type ContactFieldCopy } from "@/content/site";

type FormStatus = "idle" | "submitting" | "success" | "error";

type FieldProps = {
  field: ContactFieldCopy;
  error?: string;
  onEdit: (id: string) => void;
};

function Field({ field, error, onEdit }: FieldProps) {
  const errorId = `${field.id}-error`;
  const limit = FIELD_LIMITS[field.id as keyof typeof FIELD_LIMITS];
  const baseClass =
    "mt-2 w-full rounded-2xl border bg-surface px-4 py-3 text-base text-primary outline-none transition-colors placeholder:text-text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent";
  const fieldClass = `${baseClass} ${
    error ? "border-accent ring-1 ring-accent/25" : "border-border"
  }`;
  const sharedProps = {
    id: field.id,
    name: field.id,
    required: field.required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    placeholder: field.placeholder,
    onChange: () => onEdit(field.id),
  };

  return (
    <div className={field.type === "textarea" ? "sm:col-span-2" : ""}>
      <label htmlFor={field.id} className="text-sm font-medium text-primary">
        {field.label}
        {field.required ? (
          <>
            <span aria-hidden="true" className="text-accent"> *</span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </label>

      {field.type === "textarea" ? (
        <textarea {...sharedProps} rows={5} maxLength={limit} className={fieldClass} />
      ) : field.type === "select" ? (
        <select {...sharedProps} defaultValue="" className={fieldClass}>
          <option value="" disabled>
            {field.placeholder ?? "Select an option"}
          </option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...sharedProps}
          type={field.type}
          maxLength={limit}
          autoComplete={field.autoComplete}
          className={fieldClass}
        />
      )}

      {error ? (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-xs font-medium text-accent">
          <svg
            aria-hidden="true"
            className="mt-0.5 h-3.5 w-3.5 shrink-0"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <circle cx="10" cy="10" r="7.5" />
            <path d="M10 6v4.5M10 13.5h.01" />
          </svg>
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const copy = siteCopy.pages.contact;
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  function focusField(id: string) {
    window.requestAnimationFrame(() => {
      formRef.current?.querySelector<HTMLElement>(`[name="${id}"]`)?.focus();
    });
  }

  function focusMessage() {
    window.requestAnimationFrame(() => {
      messageRef.current?.focus();
    });
  }

  function handleFieldEdit(id: string) {
    setErrors((current) => {
      if (!current[id]) return current;
      const next = { ...current };
      delete next[id];
      return next;
    });

    if (status === "error" && message === copy.validation.summary) {
      setStatus("idle");
      setMessage("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "submitting") {
      return;
    }

    const form = formRef.current ?? event.currentTarget;
    const formData = new FormData(form);
    const values: LeadValues = {};

    for (const field of copy.fields) {
      values[field.id] = String(formData.get(field.id) ?? "");
    }
    values[copy.honeypotName] = String(formData.get(copy.honeypotName) ?? "");

    if (values[copy.honeypotName]?.trim()) {
      setErrors({});
      setStatus("success");
      setMessage(copy.success);
      formRef.current?.reset();
      focusMessage();
      return;
    }

    const clientErrors = validateLead(values);

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      setMessage(copy.validation.summary);
      const firstInvalid = copy.fields.find((field) => clientErrors[field.id]);
      if (firstInvalid) {
        focusField(firstInvalid.id);
      }
      return;
    }

    setErrors({});
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: LeadErrors;
      };

      if (response.ok && data.ok) {
        setErrors({});
        setStatus("success");
        setMessage(copy.success);
        formRef.current?.reset();
        focusMessage();
        return;
      }

      const serverErrors = data.errors ?? {};
      setErrors(serverErrors);
      setStatus("error");
      setMessage(data.message ?? copy.error);
      const firstInvalid = copy.fields.find((field) => serverErrors[field.id]);
      if (firstInvalid) {
        focusField(firstInvalid.id);
      } else {
        focusMessage();
      }
    } catch {
      setErrors({});
      setStatus("error");
      setMessage(copy.error);
      focusMessage();
    }
  }

  return (
    <form
      ref={formRef}
      className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2"
      noValidate
      aria-busy={status === "submitting"}
      onSubmit={handleSubmit}
    >
      {copy.fields.map((field) => (
        <Field key={field.id} field={field} error={errors[field.id]} onEdit={handleFieldEdit} />
      ))}

      <input
        aria-hidden="true"
        autoComplete="off"
        className="hidden"
        name={copy.honeypotName}
        tabIndex={-1}
        type="text"
      />

      <div className="sm:col-span-2">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <Spinner
              label={copy.sendingLabel}
              reducedLabel={copy.sendingLabel}
              tone="dark"
            />
          ) : (
            copy.submitLabel
          )}
        </Button>

        <div
          ref={messageRef}
          tabIndex={-1}
          role={status === "error" ? "alert" : "status"}
          aria-live={status === "error" ? "assertive" : "polite"}
          aria-atomic="true"
          className={`mt-5 min-h-6 text-sm outline-none ${
            status === "error" ? "font-medium text-accent" : "text-primary/80"
          }`}
        >
          {message}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-primary/70">
          {copy.privacyNote}{" "}
          <Link
            href={copy.privacyHref}
            className="inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            {copy.privacyLinkLabel}
          </Link>
        </p>
      </div>
    </form>
  );
}
