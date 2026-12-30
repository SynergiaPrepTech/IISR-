import { z } from "zod";

/* The backend's replies */
export const courseSchema = z.object({
  id: z.string(),
  title: z.string(),
  fee: z.number(),
});
export const coursesSchema = z.array(courseSchema);
export const enrollmentSchema = z.object({
  id: z.string(),
  status: z.enum(["pending", "approved", "rejected"]),
  course: z.object({ id: z.string(), title: z.string() }),
  payment: z.object({
    amountPaid: z.number(),
    transactionReference: z.string(),
  }),
  rejectionReason: z.string().nullable(),
  createdAt: z.string(),
});
export const enrollmentsSchema = z.array(enrollmentSchema);

/** The backend applies the same limits, and checks the file's contents as well. */
export const receiptTypes = ["application/pdf", "image/jpeg", "image/png"];
const receiptBytes = 5 * 1024 * 1024;
export const paymentMethods: [string, string][] = [
  ["upi", "UPI"],
  ["bank_transfer", "Bank transfer"],
  ["cash", "Cash"],
  ["cheque", "Cheque"],
  ["other", "Other"],
];
export const applicationSchema = z.object({
  amountPaid: z
    .string()
    .trim()
    .regex(/^\d{1,8}(\.\d{1,2})?$/, "Enter the amount in rupees, such as 1500.")
    .refine((value) => Number(value) > 0, "Enter the amount you paid."),
  paymentMethod: z.string(),
  transactionReference: z
    .string()
    .trim()
    .min(1, "Enter the reference shown on the receipt.")
    .max(100, "Use 100 characters or fewer."),
  paidOn: z.iso
    .date("Enter the date of the payment.")
    // One day of slack, for people whose clock is ahead of UTC.
    .refine(
      (value) => Date.parse(value) <= Date.now() + 86_400_000,
      "This date is in the future.",
    ),
  receipt: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, "Choose the receipt file.")
    .refine(
      (files) => !files?.[0] || receiptTypes.includes(files[0].type),
      "Choose a PDF, JPG or PNG file.",
    )
    .refine(
      (files) => !files?.[0] || files[0].size <= receiptBytes,
      "Choose a file of 5 MB or less.",
    ),
});
