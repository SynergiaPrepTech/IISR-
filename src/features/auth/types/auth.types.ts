import type { z } from "zod";
import type { accountSchema, loginSchema, registerSchema } from "../schemas/auth.schema";
export type Account = z.infer<typeof accountSchema>;
export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type CodeValues = { challengeId: string; code: string };
export type Session =
  | { status: "loading" }
  | { status: "guest" }
  | { status: "failed"; message: string }
  | { status: "user"; account: Account };
