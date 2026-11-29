/**
 * Contact form schema, shared by the browser form and the API route so that
 * validation rules are identical on both sides. Kept free of content imports
 * so it stays small in the client bundle (options live in contact-options.ts).
 */
export type ContactInput = {
  enquirerType: string;
  intent: string;
  name: string;
  email: string;
  company: string;
  website: string;
  jobTitle: string;
  presence: string;
  technology: string;
  services: string[];
  markets: string[];
  message: string;
};

export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const emptyContact: ContactInput = {
  enquirerType: "vendor",
  intent: "discussion",
  name: "",
  email: "",
  company: "",
  website: "",
  jobTitle: "",
  presence: "",
  technology: "",
  services: [],
  markets: [],
  message: "",
};

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 5000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DOMAIN_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i;

export function validateField(field: ContactField, data: ContactInput): string | undefined {
  switch (field) {
    case "name":
      return data.name ? undefined : "Enter your name.";
    case "email":
      if (!data.email) return "Enter your work email address.";
      return EMAIL_RE.test(data.email) ? undefined : "Enter a valid email address, like name@company.com.";
    case "company":
      return data.company ? undefined : "Enter your company name.";
    case "website":
      return !data.website || DOMAIN_RE.test(data.website)
        ? undefined
        : "Enter a valid website address, like company.com.";
    case "message":
      if (!data.message) return "Tell us briefly about your product and what you would like to discuss.";
      if (data.message.length < MESSAGE_MIN) return `Add a little more detail (at least ${MESSAGE_MIN} characters).`;
      if (data.message.length > MESSAGE_MAX) return `Keep your message under ${MESSAGE_MAX} characters.`;
      return undefined;
    default:
      return undefined;
  }
}

/** Fields that are validated, in the order they appear in the form. */
export const validatedFields: ContactField[] = ["name", "email", "company", "website", "message"];

export function validateContact(data: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of validatedFields) {
    const error = validateField(field, data);
    if (error) errors[field] = error;
  }
  return errors;
}

/** API response contract. */
export type ContactResponse =
  | { ok: true; delivered: true }
  | {
      ok: false;
      code: "validation" | "not_configured" | "delivery_failed" | "rate_limited" | "bad_request";
      message: string;
      errors?: ContactErrors;
    };
