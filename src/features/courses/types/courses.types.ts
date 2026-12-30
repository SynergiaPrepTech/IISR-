import type { z } from "zod";
import type {
  applicationSchema,
  courseDetailsSchema,
  courseNotesSchema,
  courseSchema,
  enrollmentSchema,
} from "../schemas/courses.schema";
export type Course = z.infer<typeof courseSchema>;
export type CourseDetails = z.infer<typeof courseDetailsSchema>;
export type CourseNote = z.infer<typeof courseNotesSchema>[number];
export type Enrollment = z.infer<typeof enrollmentSchema>;
export type ApplicationValues = z.infer<typeof applicationSchema>;
