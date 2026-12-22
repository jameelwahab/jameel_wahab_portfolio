"use server";

import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/data/site";
import { HONEYPOT_FIELD, type ContactFormState } from "@/lib/contact";
import { contactSchema } from "@/lib/contactSchema";

/**
 * Server Action for the contact form (used with useActionState).
 * Validates with zod, drops honeypot submissions, and sends via Resend.
 */
export async function sendContact(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // Honeypot: bots fill every field. Pretend it worked so they don't retry.
  if (String(formData.get(HONEYPOT_FIELD) ?? "").length > 0) {
    return { status: "success" };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values: raw,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // The UI shows a mailto fallback when this is unset; this guards direct calls.
    return { status: "error", formError: true, values: raw };
  }

  const { name, email, message } = parsed.data;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  // Resend's shared sender works without a verified domain (delivers only to
  // your Resend account email). Set CONTACT_FROM_EMAIL once you verify a domain.
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      console.error("[contact] Resend error:", error.name, error.message);
      return { status: "error", formError: true, values: raw };
    }
  } catch (err) {
    console.error("[contact] Failed to send:", err);
    return { status: "error", formError: true, values: raw };
  }

  return { status: "success" };
}
