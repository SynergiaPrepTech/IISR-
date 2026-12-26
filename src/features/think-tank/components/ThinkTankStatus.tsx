import { ProfileSkeleton } from "@/components/feedback/skeletons/ProfileSkeleton";
import { prose } from "@/components/shared/styles";
import { Skeleton } from "@/components/ui/skeleton";
export function ThinkTankLoading() {
  return (
    <div role="status">
      <span className="sr-only">Loading people</span>
      {/* The group heading, then its people. */}
      <Skeleton className="text-section mb-7 h-[1.02em] w-64 max-w-full" />
      <div className="max-laptop:grid-cols-2 max-phone:grid-cols-1 grid grid-cols-3 gap-6">
        {Array.from({ length: 6 }, (_, i) => (
          <ProfileSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
export function ThinkTankUnavailable({ empty }: { empty: boolean }) {
  return empty ? (
    <p className={`${prose} text-prose`}>No members have been published yet.</p>
  ) : (
    <p role="alert" className={`${prose} text-prose`}>
      We couldn’t load the members. Refresh the page to try again.
    </p>
  );
}
