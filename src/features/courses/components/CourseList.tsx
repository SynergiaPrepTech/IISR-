import { linkArrow, meta, note, quietLink, title } from "@/components/shared/styles";
import { ArrowRight } from "lucide-react";
import { formatMoney } from "@/utils/formatMoney";
import type { Course } from "../types/courses.types";
import { courseFacts } from "../utils/course-facts.utils";
import { CourseImage } from "./CourseImage";

export function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul className="border-rule border-t">
      {courses.map((course) => {
        const { id, title: name, fee, summary, thumbnail } = course;
        const facts = courseFacts(course).map(([, value]) => value);
        return (
          <li key={id} className="border-rule border-b">
            <a
              href={"/courses/" + id}
              className={`${quietLink} group/link max-phone:grid-cols-[1fr_auto] max-phone:gap-y-2 grid grid-cols-[1fr_auto_auto] items-center gap-x-8 py-6`}
            >
              <span className="max-phone:flex-col max-phone:items-start max-phone:gap-4 flex min-w-0 items-center gap-6">
                {thumbnail && (
                  <CourseImage
                    src={thumbnail}
                    sizes="160px"
                    className="aspect-8/5 w-40 shrink-0"
                  />
                )}
                <span className="min-w-0 wrap-break-word">
                  <span
                    className={`${title} text-title decoration-institute-primary block underline-offset-[0.2em] group-hover/link:underline`}
                  >
                    {name}
                  </span>
                  {summary && (
                    <span className="text-text-secondary mt-1 block max-w-[64ch] leading-normal">
                      {summary}
                    </span>
                  )}
                  {facts.length > 0 && (
                    <span className={`${note} mt-1.5`}>{facts.join(", ")}</span>
                  )}
                </span>
              </span>
              <span className={`${meta} max-phone:row-start-2`}>
                <span className="sr-only">Fee </span>
                {formatMoney(fee)}
              </span>
              <ArrowRight aria-hidden className={`${linkArrow} text-accent-dark`} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
