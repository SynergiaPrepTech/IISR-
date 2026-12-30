import { CardSkeleton } from "@/components/feedback/skeletons/CardSkeleton";
import { prose } from "@/components/shared/styles";
import { Skeleton } from "@/components/ui/skeleton";

export function GalleryLoading({ filters = false }: { filters?: boolean }) {
  return (
    <div role="status">
      <span className="sr-only">Loading photographs</span>
      {filters && (
        <div className="border-rule max-phone:h-11 mb-7 flex h-13.25 items-center gap-8 border-b">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="max-phone:hidden h-4 w-28" />
        </div>
      )}
      <div className="grid grid-cols-[repeat(12,1fr)] gap-x-6 gap-y-8">
        {Array.from({ length: 5 }, (_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function GalleryUnavailable({ empty }: { empty: boolean }) {
  return empty ? (
    <p className={`${prose} text-prose`}>No photographs have been published yet.</p>
  ) : (
    <p role="alert" className={`${prose} text-prose`}>
      We couldn’t load the photographs. Refresh the page to try again.
    </p>
  );
}
