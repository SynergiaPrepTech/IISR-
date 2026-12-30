import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/headings/PageHeader";
import { link, prose, serif, wrap } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import {
  CoursesLoading,
  CoursesUnavailable,
} from "@/features/courses/components/CoursesStatus";
import { EnrollmentForm } from "@/features/courses/forms/EnrollmentForm";
import { getCourses } from "@/features/courses/services/courses.service";
import { formatMoney } from "@/utils/formatMoney";
export const metadata: Metadata = {
  title: "Apply for a course | " + site.name + " (IISRR)",
  icons: { icon: site.logo },
};
const subheading = `${serif} mb-7 text-section leading-[1.02] font-normal`;
const inline = `${link} font-semibold underline`;
async function Course({ params }: Pick<PageProps<"/courses/[courseId]">, "params">) {
  await connection();
  const { courseId } = await params;
  const courses = await getCourses();
  if (!courses)
    return (
      <div className={`${wrap} py-section`}>
        <h1 className={subheading}>Course unavailable</h1>
        <CoursesUnavailable empty={false} />
      </div>
    );
  const course = courses.find(({ id }) => id === courseId);
  if (!course) notFound();
  return (
    <>
      <PageHeader heading={course.title}>
        Course fee: {formatMoney(course.fee)}
      </PageHeader>
      <section
        className={`${wrap} py-section max-tablet:grid-cols-[1fr] max-tablet:gap-12 grid grid-cols-[1fr_1.5fr] gap-[7%]`}
      >
        <div>
          <h2 className={subheading}>How to enrol</h2>
          <ol className={`${prose} text-prose list-decimal space-y-3 pl-5`}>
            <li>
              Ask the institute how to pay the fee, at{" "}
              <a className={inline} href={"mailto:" + site.email}>
                {site.email}
              </a>{" "}
              or{" "}
              <a className={inline} href={"tel:" + site.phone.replaceAll(" ", "")}>
                {site.phone}
              </a>
              .
            </li>
            <li>Pay, and keep the receipt.</li>
            <li>Fill in this form and attach the receipt.</li>
            <li>The institute checks the payment, then approves or refuses.</li>
          </ol>
        </div>
        <div>
          <h2 id="enrollment-form-title" className={subheading}>
            Send your receipt
          </h2>
          <EnrollmentForm course={course} />
        </div>
      </section>
    </>
  );
}
export default function CoursePage({ params }: PageProps<"/courses/[courseId]">) {
  return (
    <Suspense
      fallback={
        <div className={`${wrap} py-section`}>
          <CoursesLoading />
        </div>
      }
    >
      <Course params={params} />
    </Suspense>
  );
}
