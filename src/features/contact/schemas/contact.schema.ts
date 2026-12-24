import { z } from "zod";
const line = (max: number) =>
  z.string().trim().max(max, `Use ${max} characters or fewer.`);
/** Limits match the rules published by the institute's form. */
export const limits = { name: 400, email: 400, subject: 400, message: 2000 };
export const contactSchema = z.object({
  name: line(limits.name).min(1, "Enter your name."),
  email: line(limits.email).pipe(
    z.email("Enter an email address, such as name@example.com."),
  ),
  subject: line(limits.subject),
  // Browsers submit line breaks as two characters. The form counts them as one.
  message: z
    .string()
    .transform((value) => value.replaceAll("\r\n", "\n"))
    .pipe(line(limits.message).min(1, "Enter your message.")),
});
/** The form's reply. It uses HTTP 200 for rejected submissions too. */
export const feedbackSchema = z.object({
  status: z.string(),
  invalid_fields: z
    .array(z.object({ field: z.string(), message: z.string() }))
    .default([]),
});
