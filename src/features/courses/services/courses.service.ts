import { accountBase } from "@/config/env.config";
import { accountEndpoints } from "@/constants/api-endpoints";
import { requestData } from "@/lib/api-client";
import { coursesSchema } from "../schemas/courses.schema";
import type { Course } from "../types/courses.types";
export async function loadCourses(): Promise<Course[]> {
  const base = accountBase();
  // Courses take real applications, so there is no bundled sample to fall back on.
  if (!base) throw new Error("NEXT_PUBLIC_ACCOUNT_API_URL is not set");
  return (await requestData(base + accountEndpoints.courses, coursesSchema)).data;
}
/**
 * Read on every visit, so a course appears as soon as it is published.
 * Null means the courses could not be loaded. An empty list means there are none.
 */
export async function getCourses() {
  try {
    return await loadCourses();
  } catch (error) {
    console.error(
      "Courses unavailable",
      error instanceof Error ? error.message : "Error",
    );
    return null;
  }
}
