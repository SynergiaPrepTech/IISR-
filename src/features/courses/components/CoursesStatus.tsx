import { TableSkeleton } from "@/components/feedback/skeletons/TableSkeleton";
import { prose } from "@/components/shared/styles";
export function CoursesLoading() {
  return (
    <div role="status">
      <span className="sr-only">Loading courses</span>
      <TableSkeleton />
    </div>
  );
}
export function CoursesUnavailable({ empty }: { empty: boolean }) {
  return empty ? (
    <p className={`${prose} text-prose`}>No courses are open for applications yet.</p>
  ) : (
    <p role="alert" className={`${prose} text-prose`}>
      We couldn’t load the courses. Refresh the page to try again.
    </p>
  );
}
