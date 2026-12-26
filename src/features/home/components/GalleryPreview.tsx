import { Suspense } from "react";
import { GalleryGrid } from "@/features/gallery/components/GalleryGrid";
import {
  GalleryLoading,
  GalleryUnavailable,
} from "@/features/gallery/components/GalleryStatus";
import { getGalleryPhotos } from "@/features/gallery/services/gallery.service";
import { Action } from "@/components/shared/CallToAction";
import { display, heading, headingSpace, wrap } from "@/components/shared/styles";
const RECENT = 8;
async function RecentPhotos() {
  const photos = await getGalleryPhotos(RECENT);
  return photos?.length ? (
    <GalleryGrid photos={photos} />
  ) : (
    <GalleryUnavailable empty={photos !== null} />
  );
}
export function GalleryPreview() {
  return (
    <section
      id="gallery"
      className={`${wrap} border-institute-primary py-section border-t`}
    >
      <div className={`${heading} ${headingSpace}`}>
        <h2 className={display}>Photo gallery</h2>
        <Action className="shrink-0" href="/gallery">
          Full gallery
        </Action>
      </div>
      <Suspense fallback={<GalleryLoading />}>
        <RecentPhotos />
      </Suspense>
    </section>
  );
}
