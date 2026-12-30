import { contactEnvironment } from "@/config/env.config";
import { endpoints } from "@/constants/api-endpoints";
import { ApiError, requestData } from "@/lib/api-client";
import { receiptSchema, rejectionSchema } from "../schemas/contact.schema";
import type { ContactErrors, ContactMessage, ContactState } from "../types/contact.types";
import { emptyMessage, fields, validateMessage } from "../utils/contact.utils";

function fieldErrors(body: unknown): ContactErrors {
  const result = rejectionSchema.safeParse(body);
  const errors: ContactErrors = {};
  if (result.success)
    for (const field of fields) {
      const message = result.data.error.fields[field];
      if (message) errors[field] = message;
    }
  return errors;
}

export async function sendMessage(values: ContactMessage): Promise<ContactState> {
  const { data, errors } = validateMessage(values);
  if (!data) return { status: "invalid", errors, values };
  try {
    const { source, base } = contactEnvironment();
    // Without a backend nothing can be delivered, so never pretend that it was.
    if (source === "mock") return { status: "unavailable", errors: {}, values };
    await requestData(base + endpoints.contact, receiptSchema, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      timeout: 10000,
    });
    return { status: "sent", errors: {}, values: emptyMessage };
  } catch (error) {
    // Never log the message itself.
    console.error(
      "Contact message not confirmed",
      error instanceof ApiError ? error.message : "Configuration error",
    );
    if (!(error instanceof ApiError)) return { status: "failed", errors: {}, values };
    const rejected = fieldErrors(error.body);
    if (error.status === 422 && Object.keys(rejected).length)
      return { status: "invalid", errors: rejected, values };
    // A 4xx reply means it was refused. Anything else may have been stored first.
    const refused = error.status !== undefined && error.status < 500;
    return { status: refused ? "failed" : "unconfirmed", errors: {}, values };
  }
}
