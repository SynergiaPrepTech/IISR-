import { GalleryGrid } from "@/features/gallery/components/GalleryGrid";
import { Action } from "@/components/shared/CallToAction";
import { links } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function GalleryPreview({ gallery }: Pick<Home, "gallery">) {
  return (
    <section id="gallery" className="wrap space gallery">
      <div className="line heading">
        <h2>Photo gallery</h2>
        <Action href={links.gallery}>Full gallery</Action>
      </div>
      {gallery.length > 0 && <GalleryGrid photos={gallery} />}
    </section>
  );
}
