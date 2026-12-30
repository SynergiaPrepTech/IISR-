import { accountEndpoints as endpoints } from "@/constants/api-endpoints";
import { accountRequest } from "@/lib/account-client";
import { enrollmentSchema, enrollmentsSchema } from "../schemas/courses.schema";
import type { ApplicationValues } from "../types/courses.types";
export const getOwnEnrollments = () =>
  accountRequest(endpoints.ownEnrollments, enrollmentsSchema);

export function applyForCourse(
  courseId: string,
  { receipt, ...details }: ApplicationValues,
) {
  const form = new FormData();
  form.set("courseId", courseId);
  for (const [name, value] of Object.entries(details)) form.set(name, value);
  form.set("receipt", receipt[0]);
  // Long enough for 5 MB on a slow connection.
  return accountRequest(endpoints.enrollments, enrollmentSchema, {
    body: form,
    timeout: 120000,
  });
}
