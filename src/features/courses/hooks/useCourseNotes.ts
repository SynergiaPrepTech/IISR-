"use client";
import { useCallback, useEffect, useState } from "react";
import { messageOf } from "@/lib/account-client";
import { getOwnEnrollments } from "../services/enrollments.service";
import { getCourseNotes } from "../services/notes.service";
import type { CourseNote } from "../types/courses.types";
type State =
  | { status: "loading" }
  | { status: "closed" }
  | { status: "failed"; message: string }
  | { status: "open"; notes: CourseNote[] };
/** The notes of a course. They are only asked for once the person's application is approved. */
export function useCourseNotes(courseId: string) {
  const [state, setState] = useState<State>({ status: "loading" });
  const load = useCallback(async () => {
    try {
      const own = await getOwnEnrollments();
      const enrolled = own.some(
        ({ course, status }) => course.id === courseId && status === "approved",
      );
      setState(
        enrolled
          ? { status: "open", notes: await getCourseNotes(courseId) }
          : { status: "closed" },
      );
    } catch (error) {
      setState({ status: "failed", message: messageOf(error) });
    }
  }, [courseId]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- set after the answer arrives
    void load();
  }, [load]);
  return { state, load };
}
