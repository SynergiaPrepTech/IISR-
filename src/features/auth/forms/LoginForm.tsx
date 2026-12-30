"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormError } from "@/components/forms/FormError";
import { FormInput } from "@/components/forms/FormInput";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { actionStyles, link } from "@/components/shared/styles";
import { useSubmit } from "@/hooks/useSubmit";
import { emailSchema, loginSchema } from "../schemas/auth.schema";
import { login, requestLoginCode, verifyLoginCode } from "../services/auth.service";
import type { LoginValues } from "../types/auth.types";
import { withNext } from "../utils/next-path.utils";
import { CodeForm } from "./CodeForm";
export function LoginForm() {
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors } = form.formState;
  const password = useSubmit();
  const code = useSubmit();
  const [sent, setSent] = useState<{ email: string; challengeId: string } | null>(null);
  const next = useSearchParams().get("next");
  const sendCode = async (email: string) =>
    setSent({ email, ...(await requestLoginCode(email)) });
  if (sent)
    return (
      <CodeForm
        email={sent.email}
        note="If nothing arrives, check that this address has an account."
        submitLabel="Sign in"
        verify={(value) =>
          verifyLoginCode({ challengeId: sent.challengeId, code: value })
        }
        resend={() => sendCode(sent.email)}
        onBack={() => setSent(null)}
      />
    );
  function emailCode() {
    const { data, error } = emailSchema.safeParse(form.getValues());
    if (data) {
      password.clear();
      return code.submit(() => sendCode(data.email));
    }
    form.setError("email", { message: error.issues[0].message });
    form.setFocus("email");
  }
  return (
    <form
      className="grid gap-5.5"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        code.clear();
        return password.submit(() => login(values));
      })}
    >
      <FormInput
        label="Email"
        type="email"
        autoComplete="username"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <FormInput
        label="Password"
        type="password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...form.register("password")}
      />
      {password.error && (
        <FormError heading="You are not signed in" message={password.error} />
      )}
      {code.error && <FormError heading="No code was sent" message={code.error} />}
      <div className="flex flex-wrap gap-3">
        <SubmitButton pending={password.pending} pendingLabel="Signing in…">
          Sign in
        </SubmitButton>
        <button
          type="button"
          className={`${actionStyles.outline} disabled:opacity-70`}
          disabled={code.pending}
          onClick={emailCode}
        >
          {code.pending ? "Sending…" : "Email me a code"}
        </button>
      </div>
      <p>Forgot your password? Sign in with a code instead.</p>
      <p>
        No account yet?{" "}
        <a
          className={`${link} inline-block py-1.5 font-semibold underline`}
          href={withNext("/register", next)}
        >
          Create an account
        </a>
      </p>
    </form>
  );
}
