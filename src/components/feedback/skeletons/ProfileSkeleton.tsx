import { Skeleton } from "@/components/ui/skeleton";
/** A person's card: name, post and details button along the bottom edge. */
export function ProfileSkeleton() {
  return (
    <Skeleton className="flex aspect-4/5 flex-col justify-end rounded-2xl p-[clamp(18px,1.8vw,26px)]">
      <span className="bg-surface h-6 w-3/5" />
      <span className="bg-surface mt-3 h-4 w-4/5" />
      <span className="bg-surface mt-5 h-11 w-32 rounded-lg" />
    </Skeleton>
  );
}
