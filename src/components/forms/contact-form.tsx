"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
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

function Field({ field, error }: { field: ContactFieldCopy; error?: string }) {
  const errorId = `${field.id}-error`;
  const limit = FIELD_LIMITS[field.id as keyof typeof FIELD_LIMITS];
  const baseClass =
    "mt-2 w-full rounded-2xl border bg-cream-100 px-4 py-3 text-sm text-green-950 outline-none focus:border-green-900 focus:ring-1 focus:ring-green-900";
  const fieldClass = `${baseClass} ${error ? "border-green-900" : "border-green-950/20"}`;
  const describedBy = error ? errorId : undefined;

  return (
    <div className={field.type === "textarea" ? "sm:col-span-2" : ""}>
      <label htmlFor={field.id} className="text-sm font-medium text-green-950">
        {field.label}
        {field.required ? <span aria-hidden="true"> *</span> : null}
      </label>

      {field.type === "textarea" ? (
        <textarea
          id={field.id}
          name={field.id}
          required={field.required}
          maxLength={limit}
          rows={5}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={fieldClass}
        />
      ) : field.type === "select" ? (
        <select
          id={field.id}
          name={field.id}
          required={field.required}
          defaultValue=""
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={fieldClass}
        >
          <option value="" disabled />
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={field.id}
          name={field.id}
          type={field.type}
          required={field.required}
          maxLength={limit}
          autoComplete={field.autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={fieldClass}
        />
      )}

      {error ? (
        <p id={errorId} className="mt-2 text-xs text-green-900">
          {error}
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

  useEffect(() => {
    if (status === "success" || status === "error") {
      messageRef.current?.focus();
    }
  }, [status, message]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "submitting") {
      return;
    }

    const formData = new FormData(formRef.current ?? event.currentTarget);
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
      return;
    }

    const clientErrors = validateLead(values);

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      setMessage(copy.error);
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
        setStatus("success");
        setMessage(copy.success);
        formRef.current?.reset();
        return;
      }

      setErrors(data.errors ?? {});
      setStatus("error");
      setMessage(data.message ?? copy.error);
    } catch {
      setStatus("error");
      setMessage(copy.error);
    }
  }

  return (
    <form
      ref={formRef}
      className="mt-12 grid gap-6 sm:grid-cols-2"
      noValidate
      aria-busy={status === "submitting"}
      onSubmit={handleSubmit}
    >
      {copy.fields.map((field) => (
        <Field key={field.id} field={field} error={errors[field.id]} />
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
              tone="cream"
            />
          ) : (
            copy.submitLabel
          )}
        </Button>

        <div
          ref={messageRef}
          tabIndex={-1}
          role={status === "error" ? "alert" : "status"}
          aria-live="polite"
          aria-atomic="true"
          className="mt-6 min-h-6 text-sm text-green-900 outline-none"
        >
          {message}
        </div>

        <p className="mt-6 text-sm text-green-950/70">
          {copy.privacyNote}{" "}
          <Link href={copy.privacyHref} className="underline underline-offset-4 hover:text-green-900">
            {copy.privacyLinkLabel}
          </Link>
        </p>
      </div>
    </form>
  );
}
