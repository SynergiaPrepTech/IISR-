import { connection } from "next/server";
import { galleryEnvironment } from "@/config/env.config";
import { endpoints } from "@/constants/api-endpoints";
import { requestData } from "@/lib/api-client";
import { gallerySchema } from "../schemas/gallery.schema";
import type { GalleryPhoto } from "../types/gallery.types";

/** Newest first. Pass a limit for the most recent photographs only. */
export async function loadGallery(limit?: number): Promise<GalleryPhoto[]> {
  const { source, base } = galleryEnvironment();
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
/** Read on every visit, so that an upload appears at once.
    Null means the photographs could not be loaded. An empty list means there are none. */
export async function getGalleryPhotos(limit?: number) {
  await connection();
  try {
    return await loadGallery(limit);
  } catch (error) {
    console.error(
      "Gallery unavailable",
      error instanceof Error ? error.message : "Error",
    );
    return null;
  }
}
