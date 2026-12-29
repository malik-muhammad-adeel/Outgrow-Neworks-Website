import { siteCopy } from "@/content/site";

export const FIELD_LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  role: 120,
  website: 500,
  serviceInterest: 120,
  budget: 120,
  goal: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const requiredFields = siteCopy.pages.contact.fields
  .filter((field) => "required" in field && Boolean((field as { required?: boolean }).required))
  .map((field) => field.id);

export type LeadValues = Record<string, string>;
export type LeadErrors = Record<string, string>;

export function validateLead(values: LeadValues): LeadErrors {
  const errors: LeadErrors = {};

  for (const field of siteCopy.pages.contact.fields) {
    const value = values[field.id]?.trim() ?? "";
    const limit = FIELD_LIMITS[field.id as keyof typeof FIELD_LIMITS];

    if (requiredFields.includes(field.id) && !value) {
      errors[field.id] = siteCopy.pages.contact.validation.required;
      continue;
    }

    if (limit && value.length > limit) {
      errors[field.id] = siteCopy.pages.contact.validation.tooLong;
      continue;
    }

    if (field.id === "email" && value && !EMAIL_PATTERN.test(value)) {
      errors[field.id] = siteCopy.pages.contact.validation.email;
      continue;
    }

    const options: readonly string[] | undefined =
      "options" in field ? field.options : undefined;

    if (options && value && !options.includes(value)) {
      errors[field.id] = siteCopy.pages.contact.validation.option;
    }
  }

  return errors;
}
