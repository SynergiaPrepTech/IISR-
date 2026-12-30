"use client";
import { useState } from "react";
import { Download, FileText, LockKeyhole } from "lucide-react";
import { FormError } from "@/components/forms/FormError";
import { actionStyles, note as small, prose, title } from "@/components/shared/styles";
import { SessionScope } from "@/features/auth/components/SessionGate";
import { withNext } from "@/features/auth/utils/next-path.utils";
import { messageOf } from "@/lib/account-client";
import { formatFileSize } from "@/utils/formatFileSize";
import { useCourseNotes } from "../hooks/useCourseNotes";
import { downloadCourseNote } from "../services/notes.service";
import type { CourseNote } from "../types/courses.types";

/** Visitors learn only that notes need an account. The backend checks every request again. */
export function CourseNotes({ courseId }: { courseId: string }) {
  return (
    <section id="course-notes" className="scroll-mt-24">
      <h2 className={`${title} text-title mb-3`}>Course notes</h2>
      <SessionScope>
        {(account) =>
          account ? (
            <Notes key={account.email} courseId={courseId} />
          ) : (
            <Locked>
              <p>Notes are for people enrolled in this course. Sign in to open them.</p>
              <a
                className={`${actionStyles.outline} mt-3`}
                href={withNext("/login", `/courses/${courseId}#course-notes`)}
              >
                Sign in to see the notes
              </a>
            </Locked>
          )
        }
      </SessionScope>
    </section>
  );
}

function Locked({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-rule bg-ivory flex gap-4 border p-5">
      <LockKeyhole aria-hidden size={22} className="mt-0.5 shrink-0" />
      <div className={`${prose} min-w-0`}>{children}</div>
    </div>
  );
}

function Notes({ courseId }: { courseId: string }) {
  const { state, load } = useCourseNotes(courseId);
  if (state.status === "loading")
    return (
      <p role="status" className={prose}>
        Loading the notes…
      </p>
    );
  if (state.status === "failed")
    return (
      <div className="grid gap-4">
        <FormError heading="The notes did not load" message={state.message} />
        <button className={actionStyles.outline} onClick={() => void load()}>
          Try again
        </button>
      </div>
    );
  if (state.status === "closed")
    return (
      <Locked>
        <p>
          Notes are for people enrolled in this course. They open here once the institute
          has approved your application.
        </p>
      </Locked>
    );
  if (!state.notes.length)
    return <p className={prose}>No notes have been added to this course yet.</p>;
  return (
    <ul className="border-rule border-t">
      {state.notes.map((note) => (
        <Note key={note.id} courseId={courseId} note={note} />
      ))}
    </ul>
  );
}

function Note({ courseId, note }: { courseId: string; note: CourseNote }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function download() {
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      await downloadCourseNote(courseId, note);
    } catch (failure) {
      setError(messageOf(failure));
    } finally {
      setPending(false);
    }
  }
  return (
    <li className="border-rule border-b py-3">
      <div className="flex items-center gap-4">
        <FileText aria-hidden size={22} className="shrink-0" />
        <div className="min-w-0 grow">
          <p className="font-semibold wrap-anywhere">{note.title}</p>
          <p className={small}>PDF, {formatFileSize(note.size)}</p>
        </div>
        <button
          className={actionStyles.plain}
          aria-disabled={pending}
          aria-label={`Download ${note.title}`}
          onClick={() => void download()}
        >
          <Download aria-hidden size={18} />
          <span className="max-phone:sr-only">
            {pending ? "Downloading…" : "Download"}
          </span>
        </button>
      </div>
      {error && (
        <p role="alert" className="text-error mt-1 text-sm">
          {error}
        </p>
      )}
    </li>
  );
}
