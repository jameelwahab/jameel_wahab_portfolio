"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import type { ContactCopy } from "@/lib/types";
import {
  HONEYPOT_FIELD,
  initialContactState,
  type ContactField,
  type ContactFormState,
} from "@/lib/contact";
import { sendContact } from "@/lib/actions/sendContact";
import { cn } from "@/lib/cn";
import Button from "@/components/ui/Button";

interface ContactFormProps {
  copy: ContactCopy;
  email: string;
}

const inputBase =
  "mt-2 block w-full rounded-md border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted transition-colors focus:border-accent";

export default function ContactForm({ copy, email }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(sendContact, initialContactState);
  // Bumping the key remounts the form, resetting it after "Send another".
  const [formKey, setFormKey] = useState(0);
  // Each submission returns a new state object, so remembering the dismissed
  // one hides only that success message, not later ones.
  const [dismissed, setDismissed] = useState<ContactFormState | null>(null);

  const showSuccess = state.status === "success" && state !== dismissed;

  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Keyboard and screen-reader users lose focus when the submit button is
  // disabled mid-request, so move it somewhere meaningful once a result arrives.
  useEffect(() => {
    if (state.status === "success") {
      if (state !== dismissed) successRef.current?.focus();
      // After "Send another": back to the first field of the fresh form.
      else formRef.current?.querySelector<HTMLElement>("input, textarea")?.focus();
    } else if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>("[data-form-error], [aria-invalid='true']")?.focus();
    }
  }, [state, dismissed]);

  if (showSuccess) {
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center py-6">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent/15 text-accent">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-4 text-lg font-semibold text-foreground focus:outline-none">
          {copy.success.title}
        </h3>
        <p className="mt-1 text-muted">{copy.success.body}</p>
        <button
          type="button"
          onClick={() => {
            setDismissed(state);
            setFormKey((k) => k + 1);
          }}
          className="mt-6 text-sm text-accent hover:underline"
        >
          {copy.success.again}
        </button>
      </div>
    );
  }

  const errorFor = (field: ContactField) => state.fieldErrors?.[field]?.[0];
  const value = (field: ContactField) => (state.status === "error" ? state.values?.[field] : undefined);

  const fields: { name: ContactField; type: string; autoComplete: string }[] = [
    { name: "name", type: "text", autoComplete: "name" },
    { name: "email", type: "email", autoComplete: "email" },
  ];

  return (
    <form ref={formRef} key={formKey} action={formAction} noValidate className="space-y-5">
      {state.formError && (
        <p role="alert" data-form-error tabIndex={-1} className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2.5 text-sm text-danger">
          {copy.error}{" "}
          <a href={`mailto:${email}`} className="underline underline-offset-2">
            {email}
          </a>
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const error = errorFor(field.name);
          const id = `contact-${field.name}`;
          return (
            <div key={field.name}>
              <label htmlFor={id} className="text-sm font-medium text-foreground">
                {copy.fields[field.name]}
              </label>
              <input
                id={id}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                required
                defaultValue={value(field.name)}
                placeholder={copy.placeholders[field.name]}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                className={cn(inputBase, error ? "border-danger" : "border-muted/60")}
              />
              {error && (
                <p id={`${id}-error`} className="mt-1.5 text-xs text-danger">
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
          {copy.fields.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          defaultValue={value("message")}
          placeholder={copy.placeholders.message}
          aria-invalid={errorFor("message") ? true : undefined}
          aria-describedby={errorFor("message") ? "contact-message-error" : undefined}
          className={cn(inputBase, "resize-y", errorFor("message") ? "border-danger" : "border-muted/60")}
        />
        {errorFor("message") && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-danger">
            {errorFor("message")}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and screen readers; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`contact-${HONEYPOT_FIELD}`}>Website</label>
        <input id={`contact-${HONEYPOT_FIELD}`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? copy.sending : copy.submit}
      </Button>
    </form>
  );
}
