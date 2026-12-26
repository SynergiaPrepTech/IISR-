import { row } from "@/components/shared/styles";
import { Skeleton } from "@/components/ui/skeleton";
/** A publication: subject and issue on the left, title and authors on the right. */
export function ArticleSkeleton() {
  return (
    <div
      className={`${row} border-rule max-phone:gap-3 max-phone:py-5.5 border-t py-7.5`}
    >
      <div>
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-3 h-3.5 w-44" />
      </div>
      <div>
        <Skeleton className="text-title h-[1.22em] w-4/5" />
        <Skeleton className="mt-3.5 h-4 w-2/5" />
      </div>
    </div>
  );
}
