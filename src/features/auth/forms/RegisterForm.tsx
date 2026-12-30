"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormError } from "@/components/forms/FormError";
import { FormInput } from "@/components/forms/FormInput";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { link } from "@/components/shared/styles";
import { useSubmit } from "@/hooks/useSubmit";
import { registerSchema } from "../schemas/auth.schema";
import { requestRegistration, verifyRegistration } from "../services/auth.service";
import type { RegisterValues } from "../types/auth.types";
import { withNext } from "../utils/next-path.utils";
import { CodeForm } from "./CodeForm";
export function RegisterForm() {
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "" },
  });
  const { errors } = form.formState;
  const { pending, error, submit } = useSubmit();
  const [sent, setSent] = useState<{
    values: RegisterValues;
    challengeId: string;
  } | null>(null);
  const next = useSearchParams().get("next");
  const sendCode = async (values: RegisterValues) =>
    setSent({ values, ...(await requestRegistration(values)) });
  if (sent)
    return (
      <CodeForm
        email={sent.values.email}
        note="If you already have an account, the email says so and you can sign in instead."
        submitLabel="Create the account"
        verify={(code) => verifyRegistration({ challengeId: sent.challengeId, code })}
        resend={() => sendCode(sent.values)}
        onBack={() => setSent(null)}
      />
    );
  return (
    <form
      className="grid gap-5.5"
      noValidate
      onSubmit={form.handleSubmit((values) =>
        submit(
          () => sendCode(values),
          (fields) => {
            for (const name of ["fullName", "email", "password"] as const)
              if (fields[name]) form.setError(name, { message: fields[name] });
          },
        ),
      )}
    >
      <FormInput
        label="Full name"
        autoComplete="name"
        error={errors.fullName?.message}
        {...form.register("fullName")}
      />
      <FormInput
        label="Email"
        hint="We send a code to this address."
        type="email"
        autoComplete="username"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <FormInput
        label="Password"
        hint="At least 8 characters."
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...form.register("password")}
      />
      {error && <FormError heading="The account was not created" message={error} />}
      <SubmitButton pending={pending} pendingLabel="Sending the code…">
        Continue
      </SubmitButton>
      <p>
        Already have an account?{" "}
        <a
          className={`${link} inline-block py-1.5 font-semibold underline`}
          href={withNext("/login", next)}
        >
          Sign in
        </a>
      </p>
    </form>
  );
}
