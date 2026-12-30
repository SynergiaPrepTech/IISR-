"use client";
import { useCallback, useEffect, useState } from "react";
import { messageOf } from "@/lib/account-client";
import { getOwnEnrollments } from "../services/enrollments.service";
import type { Enrollment } from "../types/courses.types";
type State = { items: Enrollment[] | null; error: string | null };
/** The signed-in person's applications, newest first. Items are null until they load. */
export function useOwnEnrollments() {
  const [state, setState] = useState<State>({ items: null, error: null });
  const load = useCallback(
    () =>
      getOwnEnrollments().then(
        (items) => setState({ items, error: null }),
        (error: unknown) => setState({ items: null, error: messageOf(error) }),
      ),
    [],
  );
  useEffect(() => {
    void load();
  }, [load]);
  return { ...state, load };
}
