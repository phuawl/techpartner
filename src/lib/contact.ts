/**
 * Contact form schema, shared by the browser form and the API route so that
 * validation rules are identical on both sides. Kept free of content imports
 * so it stays small in the client bundle (options live in contact-options.ts).
 *
 * Required: name, email, company, message. Everything else is optional
 * context that can also be collected later in the conversation.
 */
export type ContactInput = {
  name: string;
  email: string;
  company: string;
  message: string;
  website: string;
  jobTitle: string;
  enquirerType: string;
  presence: string;
  technology: string;
};

export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const emptyContact: ContactInput = {
  name: "",
  email: "",
  company: "",
  message: "",
  website: "",
  jobTitle: "",
  enquirerType: "",
  presence: "",
  technology: "",
};

export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 5000;
/** Length limits for single-line fields, applied in the browser and on the server. */
export const FIELD_MAX = { name: 120, email: 254, company: 160, website: 300, jobTitle: 120 } as const;
/** Submissions faster than this after the form renders are treated as automated. */
export const MIN_FILL_MS = 2500;

// Deliberately strict: the address becomes the Reply-To of the notification, so
// brackets, commas, quotes and other address-list syntax are not accepted.
const EMAIL_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+\p{L}{2,}$/iu;
const DOMAIN_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i;

export function validateField(field: ContactField, data: ContactInput): string | undefined {
  switch (field) {
    case "name":
      return data.name ? undefined : "Enter your name.";
    case "email":
      if (!data.email) return "Enter your work email address.";
      return data.email.length <= FIELD_MAX.email && EMAIL_RE.test(data.email)
        ? undefined
        : "Enter a valid email address, like name@company.com.";
    case "company":
      return data.company ? undefined : "Enter your company name.";
    case "website":
      return !data.website || DOMAIN_RE.test(data.website)
        ? undefined
        : "Enter a valid website address, like company.com.";
    case "message":
      if (!data.message) return "Tell us briefly what you would like to discuss.";
      if (data.message.length < MESSAGE_MIN) return `Add a little more detail (at least ${MESSAGE_MIN} characters).`;
      if (data.message.length > MESSAGE_MAX) return `Keep your message under ${MESSAGE_MAX} characters.`;
      return undefined;
    default:
      return undefined;
  }
}

/** Fields that are validated, in the order they appear in the form. */
export const validatedFields: ContactField[] = ["name", "email", "company", "message", "website"];

export function validateContact(data: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of validatedFields) {
    const error = validateField(field, data);
    if (error) errors[field] = error;
  }
  return errors;
}

/**
 * Delivery state, decided on the server:
 *  - ready: email or webhook credentials are present; no notice is shown
 *  - development: nothing is configured on a local development server
 *  - unavailable: nothing is configured on a production build
 */
export type DeliveryStatus = "ready" | "development" | "unavailable";

/** API response contract. */
export type ContactResponse =
  | { ok: true; delivered: true; reference: string }
  | {
      ok: false;
      code: "validation" | "not_configured" | "delivery_failed" | "rate_limited" | "bad_request";
      message: string;
      errors?: ContactErrors;
    };
