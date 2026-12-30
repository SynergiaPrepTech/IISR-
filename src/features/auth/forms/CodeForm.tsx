"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormError } from "@/components/forms/FormError";
import { FormInput } from "@/components/forms/FormInput";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { actionStyles, prose } from "@/components/shared/styles";
import { useSubmit } from "@/hooks/useSubmit";
import { codeSchema } from "../schemas/auth.schema";
export function CodeForm({
  email,
  note,
  submitLabel,
  verify,
  resend,
  onBack,
}: {
  email: string;
  note: string;
  submitLabel: string;
  verify: (code: string) => Promise<unknown>;
  resend: () => Promise<unknown>;
  onBack: () => void;
}) {
  const form = useForm({
    resolver: zodResolver(codeSchema),
    defaultValues: { code: "" },
  });
  const check = useSubmit();
  const again = useSubmit();
  const [resent, setResent] = useState(false);
  useEffect(() => form.setFocus("code"), [form]);
  const sendAgain = () =>
    again.submit(async () => {
      await resend();
      setResent(true);
      check.clear();
      form.reset();
    });
  return (
    <form
      className="grid gap-5.5"
      noValidate
      onSubmit={form.handleSubmit(({ code }) => check.submit(() => verify(code)))}
    >
      <p role="status" className={`${prose} text-prose`}>
        {resent ? "A new code was sent to " : "We sent a code to "}
        <strong>{email}</strong>. It works for 5 minutes. {note}
      </p>
      <FormInput
        label="6-digit code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        error={form.formState.errors.code?.message}
        {...form.register("code")}
      />
      {check.error && (
        <FormError heading="The code was not accepted" message={check.error} />
      )}
      {again.error && <FormError heading="No new code was sent" message={again.error} />}
      <div className="flex flex-wrap gap-3">
        <SubmitButton pending={check.pending} pendingLabel="Checking…">
          {submitLabel}
        </SubmitButton>
        <button
          type="button"
          className={`${actionStyles.outline} disabled:opacity-70`}
          disabled={again.pending}
          onClick={sendAgain}
        >
          {again.pending ? "Sending…" : "Send a new code"}
        </button>
      </div>
      <button type="button" className={actionStyles.plain} onClick={onBack}>
        Use another email address
      </button>
    </form>
  );
}
