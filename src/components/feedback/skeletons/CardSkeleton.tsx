import { Skeleton } from "@/components/ui/skeleton";
/** A photograph and its caption. Sits in a twelve-column grid, laid out as the gallery is. */
export function CardSkeleton() {
  return (
    <div className="max-laptop:col-span-6 max-laptop:first:col-span-full col-span-4 first:col-span-8 max-[521px]:col-span-full">
      <Skeleton className="max-laptop:h-[clamp(210px,38vw,400px)] h-[clamp(230px,31vw,480px)] max-[521px]:h-[62vw]" />
      <Skeleton className="mt-3.5 h-4 w-3/5" />
    </div>
  );
}
