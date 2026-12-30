"use client";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormError } from "@/components/forms/FormError";
import { FormFileUpload } from "@/components/forms/FormFileUpload";
import { FormInput } from "@/components/forms/FormInput";
import { FormSelect } from "@/components/forms/FormSelect";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { SuccessMessage } from "@/components/feedback/SuccessMessage";
import { TableSkeleton } from "@/components/feedback/skeletons/TableSkeleton";
import { actionStyles } from "@/components/shared/styles";
import { SessionGate } from "@/features/auth/components/SessionGate";
import { useSubmit } from "@/hooks/useSubmit";
import { useOwnEnrollments } from "../hooks/useOwnEnrollments";
import {
  applicationSchema,
  paymentMethods,
  receiptTypes,
} from "../schemas/courses.schema";
import { applyForCourse } from "../services/enrollments.service";
import type { ApplicationValues, Course } from "../types/courses.types";

const names = [
  "amountPaid",
  "paymentMethod",
  "transactionReference",
  "paidOn",
  "receipt",
] as const;

export function EnrollmentForm({ course }: { course: Course }) {
  return (
    <SessionGate
      next={"/courses/" + course.id}
      prompt="Sign in to apply. You can then follow your application from your account."
    >
      {(account) => <Application course={course} email={account.email} />}
    </SessionGate>
  );
}

function Application({ course, email }: { course: Course; email: string }) {
  const own = useOwnEnrollments();
  const form = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      amountPaid: "",
      paymentMethod: "upi",
      transactionReference: "",
      paidOn: "",
    },
  });
  const { errors } = form.formState;
  const { pending, error, submit } = useSubmit();
  const [sent, setSent] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (sent) result.current?.focus();
  }, [sent]);

  const open = own.items?.find(
    (item) => item.course.id === course.id && item.status !== "rejected",
  );
  if (sent || open)
    return (
      <div ref={result} tabIndex={-1} role="status">
        <SuccessMessage
          heading={
            open?.status === "approved"
              ? "You are enrolled in this course"
              : sent
                ? "Your application has been sent"
                : "Your application is waiting for a decision"
          }
        >
          {open?.status !== "approved" && (
            <p>
              The institute checks each receipt by hand. The decision appears in your
              account.
            </p>
          )}
          <a className={`${actionStyles.plain} mt-2`} href="/account">
            See my applications
          </a>
        </SuccessMessage>
      </div>
    );
  // If the list fails, the form still works: the backend refuses a second application.
  if (!own.items && !own.error)
    return (
      <div role="status">
        <span className="sr-only">Loading the form</span>
        <TableSkeleton />
      </div>
    );
  return (
    <form
      className="border-institute-primary grid gap-5.5 border-t-2 pt-6.5"
      aria-labelledby="enrollment-form-title"
      noValidate
      onSubmit={form.handleSubmit((values) =>
        submit(
          async () => {
            await applyForCourse(course.id, values);
            setSent(true);
          },
          (fields) => {
            for (const name of names)
              if (fields[name]) form.setError(name, { message: fields[name] });
          },
        ),
      )}
    >
      <p>
        Applying as <strong>{email}</strong>
      </p>
      <FormInput
        label="Amount paid, in rupees"
        inputMode="decimal"
        autoComplete="off"
        error={errors.amountPaid?.message}
        {...form.register("amountPaid")}
      />
      <FormSelect
        label="How you paid"
        options={paymentMethods}
        error={errors.paymentMethod?.message}
        {...form.register("paymentMethod")}
      />
      <FormInput
        label="Transaction reference"
        hint="The UTR, transaction ID, cheque or receipt number."
        autoComplete="off"
        error={errors.transactionReference?.message}
        {...form.register("transactionReference")}
      />
      <FormInput
        label="Date of payment"
        type="date"
        error={errors.paidOn?.message}
        {...form.register("paidOn")}
      />
      <FormFileUpload
        label="Payment receipt"
        hint="A PDF, JPG or PNG file, up to 5 MB."
        accept={receiptTypes.join(",")}
        error={errors.receipt?.message}
        {...form.register("receipt")}
      />
      {error && <FormError heading="Your application was not sent" message={error} />}
      <SubmitButton pending={pending} pendingLabel="Sending…">
        Send application
      </SubmitButton>
    </form>
  );
}
