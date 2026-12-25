"use client";
import { ShortName } from "@/components/shared/branding/InstituteName";
import { useActionState, useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/config/site.config";
import { submitContact } from "../actions/contact.action";
import { limits } from "../schemas/contact.schema";
import type { ContactErrors, ContactField, ContactState } from "../types/contact.types";
import { emptyMessage, readMessage, validateMessage } from "../utils/contact.utils";

const initial: ContactState = { status: "idle", errors: {}, values: emptyMessage };

function Field({
  name,
  label,
  error,
  value,
  type = "text",
  autoComplete,
  optional = false,
}: {
  name: ContactField;
  label: string;
  error?: string;
  value: string;
  type?: "text" | "email" | "textarea";
  autoComplete?: string;
  optional?: boolean;
}) {
  const id = "contact-" + name;
  const shared = {
    id,
    name,
    autoComplete,
    defaultValue: value,
    maxLength: limits[name],
    required: !optional,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? id + "-error" : undefined,
  };
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {optional && <span>(optional)</span>}
      </label>
      {type === "textarea" ? (
        <textarea rows={7} {...shared} />
      ) : (
        <input type={type} {...shared} />
      )}
      {error && (
        <p className="field-error" id={id + "-error"}>
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  // Errors found in the browser. Null shows the latest reply from the server.
  const [local, setLocal] = useState<ContactErrors | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const errors = local ?? state.errors;
  const status = local || pending ? "idle" : state.status;

  useEffect(() => {
    if (Object.keys(errors).length)
      form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [errors]);
  useEffect(() => {
    if (state.status !== "idle" && state.status !== "invalid") result.current?.focus();
  }, [state]);

  const field = (name: ContactField) => ({
    name,
    error: errors[name],
    value: state.values[name],
  });
  return (
    <form
      ref={form}
      action={action}
      className="contact-form"
      aria-labelledby="contact-form-title"
      noValidate
      onSubmit={(e) => {
        if (pending) return e.preventDefault();
        const found = validateMessage(readMessage(new FormData(e.currentTarget)));
        if (!found.data) e.preventDefault();
        setLocal(found.data ? null : found.errors);
      }}
    >
      <div ref={result} tabIndex={-1} className="form-result" role="status">
        {status === "sent" && (
          <>
            <h3>Your message has been sent</h3>
            <p>
              Thank you for writing to <ShortName />.
            </p>
          </>
        )}
        {status === "unavailable" && (
          <>
            <h3>Messages can’t be sent from this page yet</h3>
            <p>
              Your words are still below. Please email them to{" "}
              <a href={"mailto:" + site.email}>{site.email}</a>.
            </p>
          </>
        )}
        {(status === "failed" || status === "unconfirmed") && (
          <>
            <h3>
              {status === "failed"
                ? "Your message was not sent"
                : "We couldn’t confirm your message was sent"}
            </h3>
            <p>
              {status === "failed"
                ? "Your words are still below. Try again, or email "
                : "It may have reached us before the connection failed. Your words are still below. Try again, or email "}
              <a href={"mailto:" + site.email}>{site.email}</a>.
            </p>
          </>
        )}
      </div>
      <Field {...field("name")} label="Your name" autoComplete="name" />
      <Field {...field("email")} label="Your email" type="email" autoComplete="email" />
      <Field {...field("subject")} label="Subject" optional />
      <Field {...field("message")} label="Your message" type="textarea" />
      <button className="action solid" type="submit" aria-disabled={pending}>
        {pending ? "Sending…" : "Send message"}
        <Send aria-hidden size={18} />
      </button>
    </form>
  );
}
