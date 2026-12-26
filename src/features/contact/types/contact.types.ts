import type { z } from "zod";
import type { contactSchema } from "../schemas/contact.schema";
export type ContactMessage = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactMessage;
export type ContactErrors = Partial<Record<ContactField, string>>;
export type ContactState = {
  /** Unconfirmed means the connection failed, so the message may have arrived. */
  status: "idle" | "sent" | "invalid" | "failed" | "unconfirmed" | "unavailable";
  errors: ContactErrors;
  values: ContactMessage;
};
