import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { site } from "@/config/site.config";
import { display, ruled, wrap } from "@/components/shared/styles";
import { FadeUp } from "@/components/animations/FadeUp";
import {
  GalleryLoading,
  GalleryUnavailable,
} from "@/features/gallery/components/GalleryStatus";
import { GalleryWall } from "@/features/gallery/components/GalleryWall";
import { getGalleryPhotos } from "@/features/gallery/services/gallery.service";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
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
      <section className="bg-ivory">
        <div
          className={`${wrap} max-phone:grid-cols-[1fr] max-phone:gap-5.5 grid grid-cols-[1fr_1fr] items-end gap-[7%] py-[clamp(3rem,5vw,5rem)]`}
        >
          <h1 className={`${display} ${ruled} animate-rule-in`}>Photo gallery</h1>
          <p className="text-text-secondary max-w-[64ch] font-serif text-[clamp(1.3rem,1.75vw,1.8rem)] leading-[1.3] font-[420] tracking-[-0.02em] text-pretty">
            Research, field surveys, conferences and community programmes, from the
            institute’s own photographs.
          </p>
        </div>
      </section>
      <section className={`${wrap} pb-section pt-7`} aria-label="Photographs">
        <Suspense fallback={<GalleryLoading filters />}>
          <Photographs />
        </Suspense>
      </section>
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
