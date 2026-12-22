/**
 * Shared (client-safe) contact form constants and types.
 * The zod schema lives in contactSchema.ts so zod isn't shipped to the browser.
 */

/** Name of the hidden honeypot input. Real users never see or fill it. */
export const HONEYPOT_FIELD = "website";

export type ContactField = "name" | "email" | "message";

export interface ContactFormState {
  status: "idle" | "success" | "error";
  /** Per-field validation messages. */
  fieldErrors?: Partial<Record<ContactField, string[]>>;
  /** A general (non-field) error, e.g. the email provider failed. */
  formError?: boolean;
  /** Submitted values, returned on error so the form keeps what the user typed. */
  values?: Partial<Record<ContactField, string>>;
}

export const initialContactState: ContactFormState = { status: "idle" };
