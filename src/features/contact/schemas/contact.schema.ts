import { z } from "zod";
const line = (max: number) =>
  z.string().trim().max(max, `Use ${max} characters or fewer.`);
/** The backend applies the same limits. See docs/api-integration.md. */
export const limits = { name: 400, email: 400, subject: 400, message: 2000 };
export const contactSchema = z.object({
  name: line(limits.name).min(1, "Enter your name."),
  email: line(limits.email).pipe(
    z.email("Enter an email address, such as name@example.com."),
  ),
  subject: line(limits.subject),
  // Browsers submit line breaks as two characters. Count them as one.
  message: z
    .string()
    .transform((value) => value.replaceAll("\r\n", "\n"))
    .pipe(line(limits.message).min(1, "Enter your message.")),
});
/** The backend's replies: a stored message, or errors keyed by field name. */
export const receiptSchema = z.object({ id: z.union([z.string(), z.number()]) });
export const rejectionSchema = z.object({
  error: z.object({ fields: z.record(z.string(), z.string()) }),
});
