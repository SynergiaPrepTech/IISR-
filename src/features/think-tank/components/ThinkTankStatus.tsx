import { prose } from "@/components/shared/styles";
export function ThinkTankLoading() {
  return (
    <div
      className="max-laptop:grid-cols-2 max-phone:grid-cols-1 grid grid-cols-3 gap-6"
      role="status"
    >
      <span className="sr-only">Loading people</span>
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} className="animate-placeholder bg-soft-cream aspect-4/5 rounded-2xl" />
      ))}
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
