import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { PageHeader } from "@/components/shared/headings/PageHeader";
import { wrap } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import { CourseList } from "@/features/courses/components/CourseList";
import {
  CoursesLoading,
  CoursesUnavailable,
} from "@/features/courses/components/CoursesStatus";
import { getCourses } from "@/features/courses/services/courses.service";
const title = "Courses | " + site.name + " (IISRR)";
const description = "Courses offered by IISRR, with their fees and an application form.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};

async function Courses() {
  await connection();
  const courses = await getCourses();
  return courses?.length ? (
    <CourseList courses={courses} />
  ) : (
    <CoursesUnavailable empty={courses !== null} />
  );
}

export default function CoursesPage() {
  return (
    <>
      <PageHeader heading="Courses">
        Choose a course, pay its fee, and send us the receipt to enrol.
      </PageHeader>
      <div className={`${wrap} pb-section pt-[clamp(2.5rem,4vw,4rem)]`}>
        <Suspense fallback={<CoursesLoading />}>
          <Courses />
        </Suspense>
      </div>
    </>
  );
}
