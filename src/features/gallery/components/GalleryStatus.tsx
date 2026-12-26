import { prose } from "@/components/shared/styles";
const photo =
  "h-[clamp(220px,27vw,400px)] animate-placeholder bg-soft-cream nth-of-type-1:col-span-2 nth-of-type-5:col-span-2";
export function GalleryLoading() {
  return (
    <div className="grid grid-cols-[2fr_1fr_1fr] gap-6" role="status">
      <span className="sr-only">Loading photographs</span>
      <i className={photo} />
      <i className={photo} />
      <i className={photo} />
      <i className={photo} />
      <i className={photo} />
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
