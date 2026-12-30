import { z } from "zod";
const email = z
  .string()
  .trim()
  .pipe(z.email("Enter an email address, such as name@example.com."));

export const emailSchema = z.object({ email });
export const loginSchema = z.object({
  email,
  password: z
    .string()
    .min(1, "Enter your password.")
    .max(200, "This password is too long."),
});
/** The backend applies the same limits. */
export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(50, "Use 50 characters or fewer."),
  email,
  password: z
    .string()
    .min(8, "Use at least 8 characters.")
    .refine(
      (value) => new TextEncoder().encode(value).length <= 72,
      "This password is too long.",
    ),
});
export const codeSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit code from the email."),
});

/* The backend's replies */
export const challengeSchema = z.object({ challengeId: z.string() });
export const tokenSchema = z.object({ accessToken: z.string() });
export const accountSchema = z.object({
  id: z.string(),
  fullName: z.string(),
  email: z.string(),
  roles: z.array(z.string()),
});
