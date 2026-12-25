import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { site } from "@/config/site.config";
import { FadeUp } from "@/components/animations/FadeUp";
import {
  GalleryLoading,
  GalleryUnavailable,
} from "@/features/gallery/components/GalleryStatus";
import { GalleryWall } from "@/features/gallery/components/GalleryWall";
import { getGalleryPhotos } from "@/features/gallery/services/gallery.service";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
import "./gallery.css";
const title = "Photo gallery | " + site.name + " (IISRR)";
const description =
  "Photographs of IISRR’s research, field surveys, conferences and community programmes.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};
async function Photographs() {
  await connection();
  const photos = await getGalleryPhotos();
  return photos?.length ? (
    <GalleryWall photos={photos} />
  ) : (
    <GalleryUnavailable empty={photos !== null} />
  );
}
export default function Gallery() {
  return (
    <>
      <section className="gallery-intro">
        <div className="wrap">
          <h1>Photo gallery</h1>
          <p>
            Research, field surveys, conferences and community programmes, from the
            institute’s own photographs.
          </p>
        </div>
      </section>
      <section className="wrap gallery-main" aria-label="Photographs">
        <Suspense fallback={<GalleryLoading />}>
          <Photographs />
        </Suspense>
      </section>
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
