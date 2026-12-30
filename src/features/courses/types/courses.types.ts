import type { z } from "zod";
import type {
  applicationSchema,
  courseSchema,
  enrollmentSchema,
} from "../schemas/courses.schema";
export type Course = z.infer<typeof courseSchema>;
export type Enrollment = z.infer<typeof enrollmentSchema>;
export type ApplicationValues = z.infer<typeof applicationSchema>;
