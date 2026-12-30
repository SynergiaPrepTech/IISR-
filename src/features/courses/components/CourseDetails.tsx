import { Check, UserRound } from "lucide-react";
import { actionStyles, note, prose, title, wrap } from "@/components/shared/styles";
import { formatMoney } from "@/utils/formatMoney";
import type { CourseDetails as Details } from "../types/courses.types";
import { courseFacts } from "../utils/course-facts.utils";
import { CourseImage } from "./CourseImage";

function Part({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className={`${title} text-title mb-3`}>{heading}</h2>
      {children}
    </section>
  );
}

/** Everything public about a course. What was not given is left out. Children follow the text. */
export function CourseDetails({
  course,
  children,
}: {
  course: Details;
  children?: React.ReactNode;
}) {
  const { banner, description, eligibility, instructor } = course;
  const learn = course.keyKnowledge ?? [];
  const important = course.importantNotes ?? [];
  const more = course.additionalDetails ?? [];
  const teachers = [
    ...(course.instructors ?? []),
    ...(instructor
      ? [{ id: "guest", name: instructor, designation: null, photo: null }]
      : []),
  ];
  const facts = [["Course fee", formatMoney(course.fee)], ...courseFacts(course)];
  return (
    <div className={`${wrap} pt-[clamp(2.5rem,4vw,4rem)]`}>
      {banner && (
        <CourseImage
          src={banner}
          sizes="(max-width: 700px) 89vw, 88vw"
          eager
          className="mb-[clamp(2.5rem,4vw,4rem)] aspect-8/3 max-h-120 w-full"
        />
      )}
      <div className="max-tablet:grid-cols-[1fr] max-tablet:gap-12 grid grid-cols-[1fr_22rem] items-start gap-[7%]">
        <aside
          aria-label="Course facts"
          className="border-institute-primary tablet:order-2 bg-ivory border-t-2 p-6"
        >
          <dl className="grid gap-4">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt className={note}>{name}</dt>
                <dd className="font-semibold wrap-break-word">{value}</dd>
              </div>
            ))}
          </dl>
          <a className={`${actionStyles.solid} mt-6`} href="#apply">
            Apply for this course
          </a>
        </aside>
        <div className="min-w-0 space-y-10 wrap-break-word">
          {description && (
            <Part heading="About the course">
              <p className={`${prose} text-prose whitespace-pre-line`}>{description}</p>
            </Part>
          )}
          {learn.length > 0 && (
            <Part heading="What you will learn">
              <ul className={`${prose} text-prose space-y-2.5`}>
                {learn.map((text, i) => (
                  <li key={i} className="flex gap-3">
                    <Check aria-hidden size={19} className="mt-1 shrink-0" />
                    <span className="min-w-0">{text}</span>
                  </li>
                ))}
              </ul>
            </Part>
          )}
          {important.length > 0 && (
            <div className="border-institute-primary bg-soft-cream border px-5.5 py-5">
              <Part heading="Before you apply">
                <ul className={`${prose} text-prose list-disc space-y-2 pl-5`}>
                  {important.map((text, i) => (
                    <li key={i}>{text}</li>
                  ))}
                </ul>
              </Part>
            </div>
          )}
          {eligibility && (
            <Part heading="Who can apply">
              <p className={`${prose} text-prose whitespace-pre-line`}>{eligibility}</p>
            </Part>
          )}
          {teachers.length > 0 && (
            <Part heading={teachers.length === 1 ? "Instructor" : "Instructors"}>
              <ul className="phone:grid-cols-2 grid gap-6">
                {teachers.map(({ id, name, designation, photo }) => (
                  <li key={id} className="flex items-center gap-4">
                    {photo ? (
                      <CourseImage
                        src={photo.src}
                        sizes="72px"
                        className="size-18 shrink-0"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="bg-soft-cream grid size-18 shrink-0 place-items-center"
                      >
                        <UserRound size={26} />
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold">{name}</p>
                      {designation && <p className={note}>{designation}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </Part>
          )}
          {more.length > 0 && (
            <Part heading="More details">
              <dl className="border-rule border-t">
                {more.map(({ label, value }, i) => (
                  <div
                    key={i}
                    className="border-rule phone:grid-cols-[1fr_2fr] grid gap-x-6 border-b py-3"
                  >
                    <dt className="text-text-secondary">{label}</dt>
                    <dd className="min-w-0 font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </Part>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
