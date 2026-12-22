import { z } from "zod";

// Server-only: imported by the Server Action and the Contact section, never by client code.

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long.")
    // Strip line breaks so the name is safe to use in the email subject.
    .transform((value) => value.replace(/[\r\n]+/g, " ")),
  email: z.string().trim().max(200, "Email is too long.").pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(5000, "Message is too long (5,000 characters max)."),
});

/** Whether the email provider is configured. Server-only. */
export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}
