import { z } from "zod";
import { contactSchema } from "../schemas/contact.schema";
import type { ContactErrors, ContactField, ContactMessage } from "../types/contact.types";

export const fields: ContactField[] = ["name", "email", "subject", "message"];
export const emptyMessage: ContactMessage = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function readMessage(form: FormData): ContactMessage {
  const read = (field: ContactField) => {
    const value = form.get(field);
    return typeof value === "string" ? value : "";
  };
  return {
    name: read("name"),
    email: read("email"),
    subject: read("subject"),
    message: read("message"),
  };
}
export function validateMessage(values: ContactMessage) {
  const result = contactSchema.safeParse(values);
  if (result.success) return { data: result.data, errors: {} };
  const found = z.flattenError(result.error).fieldErrors;
  const errors: ContactErrors = {};
  for (const field of fields) if (found[field]) errors[field] = found[field][0];
  return { data: null, errors };
}
