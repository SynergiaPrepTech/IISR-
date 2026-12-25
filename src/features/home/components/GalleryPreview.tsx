import { Suspense } from "react";
import { GalleryGrid } from "@/features/gallery/components/GalleryGrid";
import {
  GalleryLoading,
  GalleryUnavailable,
} from "@/features/gallery/components/GalleryStatus";
import { getGalleryPhotos } from "@/features/gallery/services/gallery.service";
import { Action } from "@/components/shared/CallToAction";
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
    <section id="gallery" className="wrap space gallery">
      <div className="line heading">
        <h2>Photo gallery</h2>
        <Action href="/gallery">Full gallery</Action>
      </div>
      <Suspense fallback={<GalleryLoading />}>
        <RecentPhotos />
      </Suspense>
    </section>
  );
}
