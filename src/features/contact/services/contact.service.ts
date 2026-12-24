import { contactEndpoint } from "@/config/env.config";
import { requestJson } from "@/lib/api-client";
import { feedbackSchema } from "../schemas/contact.schema";
import type { ContactErrors, ContactMessage, ContactState } from "../types/contact.types";
import { emptyMessage, fields, validateMessage } from "../utils/contact.utils";

export async function sendMessage(values: ContactMessage): Promise<ContactState> {
  const { data, errors } = validateMessage(values);
  if (!data) return { status: "invalid", errors, values };
  const body = new FormData();
  body.set("_wpcf7_unit_tag", "wpcf7-f103-p21-o1");
  for (const field of fields) body.set("your-" + field, data[field]);
  try {
    // The reply arrives only after the institute's server has sent its email.
    const reply = await requestJson(contactEndpoint(), feedbackSchema, {
      method: "POST",
      body,
      timeout: 15000,
    });
    if (reply.status === "mail_sent")
      return { status: "sent", errors: {}, values: emptyMessage };
    if (reply.status === "validation_failed") {
      const rejected: ContactErrors = {};
      for (const { field, message } of reply.invalid_fields) {
        const name = fields.find((item) => "your-" + item === field);
        if (name) rejected[name] = message;
      }
      if (Object.keys(rejected).length)
        return { status: "invalid", errors: rejected, values };
    }
    console.error("Contact message rejected", reply.status);
    return { status: "failed", errors: {}, values };
  } catch (error) {
    // Never log the message itself.
    console.error(
      "Contact message unconfirmed",
      error instanceof Error ? error.message : "Error",
    );
    return { status: "unconfirmed", errors: {}, values };
  }
}
