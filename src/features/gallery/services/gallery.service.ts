import { cacheLife } from "next/cache";
import { apiEnvironment } from "@/config/env.config";
import { endpoints } from "@/constants/api-endpoints";
import { requestData } from "@/lib/api-client";
import { gallerySchema } from "../schemas/gallery.schema";
import type { GalleryPhoto } from "../types/gallery.types";

/** Newest first. Pass a limit for the most recent photographs only. */
export async function loadGallery(limit?: number): Promise<GalleryPhoto[]> {
  const { source, base } = apiEnvironment();
  const photos =
    source === "mock"
      ? gallerySchema.parse((await import("../data/gallery.data")).galleryData)
      : (
          await requestData(
            base + endpoints.gallery + (limit ? "?limit=" + limit : ""),
            gallerySchema,
          )
        ).data;
  return photos.slice(0, limit);
}
async function getGallery(limit?: number) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 900 });
  return loadGallery(limit);
}
/** Null means the photographs could not be loaded. An empty list means there are none. */
export async function getGalleryPhotos(limit?: number) {
  try {
    return await getGallery(limit);
  } catch (error) {
    console.error(
      "Gallery unavailable",
      error instanceof Error ? error.message : "Error",
    );
    return null;
  }
}
