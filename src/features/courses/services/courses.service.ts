import { cache } from "react";
import { accountBase } from "@/config/env.config";
import { accountEndpoints } from "@/constants/api-endpoints";
import { ApiError, requestData } from "@/lib/api-client";
import { courseDetailsSchema, coursesSchema } from "../schemas/courses.schema";
import type { Course, CourseDetails } from "../types/courses.types";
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
/**
 * One published course with every public detail, read once for each visit.
 * Null means it could not be loaded. Undefined means there is no such course.
 */
export const getCourse = cache(
  async (id: string): Promise<CourseDetails | null | undefined> => {
    try {
      const base = accountBase();
      if (!base) throw new Error("NEXT_PUBLIC_ACCOUNT_API_URL is not set");
      return (await requestData(base + accountEndpoints.course(id), courseDetailsSchema))
        .data;
    } catch (error) {
      // 400 is an address that cannot be the id of a course.
      if (error instanceof ApiError && (error.status === 404 || error.status === 400))
        return undefined;
      console.error(
        "Course unavailable",
        error instanceof Error ? error.message : "Error",
      );
      return null;
    }
  },
);
