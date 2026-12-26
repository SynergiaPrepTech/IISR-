import { Skeleton } from "@/components/ui/skeleton";
/** Dated rows, such as announcements. */
export function TableSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div>
      {Array.from({ length: rows }, (_, i) => (
        <div
          key={i}
          className="border-rule max-phone:grid-cols-[1fr] max-phone:gap-2.5 grid grid-cols-[132px_1fr] items-center gap-4.5 border-b py-6"
        >
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-5 w-4/5" />
        </div>
      ))}
    </div>
  );
}
