import { accountEndpoints as endpoints } from "@/constants/api-endpoints";
import { accountFile, accountRequest } from "@/lib/account-client";
import { saveFile } from "@/services/download.service";
import { courseNotesSchema } from "../schemas/courses.schema";
import type { CourseNote } from "../types/courses.types";

export const getCourseNotes = (courseId: string) =>
  accountRequest(endpoints.courseNotes(courseId), courseNotesSchema);

export async function downloadCourseNote(courseId: string, { id, title }: CourseNote) {
  saveFile(await accountFile(endpoints.courseNoteFile(courseId, id)), title + ".pdf");
}
