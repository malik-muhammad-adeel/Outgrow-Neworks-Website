"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { siteCopy, type ContactFieldCopy } from "@/content/site";

function Field({ field }: { field: ContactFieldCopy }) {
  const fieldClass =
    "mt-2 w-full rounded-2xl border border-green-950/20 bg-cream-100 px-4 py-3 text-sm text-green-950 outline-none focus:border-green-900 focus:ring-1 focus:ring-green-900";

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
          rows={5}
          className={fieldClass}
        />
      ) : field.type === "select" ? (
        <select
          id={field.id}
          name={field.id}
          required={field.required}
          defaultValue=""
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
          autoComplete={field.autoComplete}
          className={fieldClass}
        />
      )}
    </div>
  );
}

export function ContactForm({ pending = false }: { pending?: boolean }) {
  const copy = siteCopy.pages.contact;

  return (
    <form
      className="mt-12 grid gap-6 sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      {copy.fields.map((field) => (
        <Field key={field.id} field={field} />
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
        <Button type="submit" disabled={pending}>
          {pending ? (
            <Spinner
              label={copy.sendingLabel}
              reducedLabel={copy.sendingLabel}
              tone="cream"
            />
          ) : (
            copy.submitLabel
          )}
        </Button>
        <p role="status" className="mt-6 hidden text-sm text-green-900">
          {copy.success}
        </p>
        <p role="alert" className="mt-6 hidden text-sm text-green-900">
          {copy.error}
        </p>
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
