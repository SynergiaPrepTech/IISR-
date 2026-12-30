import { linkArrow, meta, quietLink, title } from "@/components/shared/styles";
import { ArrowRight } from "lucide-react";
import { formatMoney } from "@/utils/formatMoney";
import type { Course } from "../types/courses.types";
export function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul className="border-rule border-t">
      {courses.map(({ id, title: name, fee }) => (
        <li key={id} className="border-rule border-b">
          <a
            href={"/courses/" + id}
            className={`${quietLink} group/link max-phone:grid-cols-[1fr_auto] max-phone:gap-y-1 grid grid-cols-[1fr_auto_auto] items-center gap-x-8 py-6`}
          >
            <span
              className={`${title} text-title decoration-institute-primary underline-offset-[0.2em] group-hover/link:underline`}
            >
              {name}
            </span>
            <span className={`${meta} max-phone:row-start-2`}>
              <span className="sr-only">Fee </span>
              {formatMoney(fee)}
            </span>
            <ArrowRight aria-hidden className={`${linkArrow} text-accent-dark`} />
          </a>
        </li>
      ))}
    </ul>
  );
}
