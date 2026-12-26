import type { z } from "zod";
import type { gallerySchema } from "../schemas/gallery.schema";
export type GalleryPhoto = z.infer<typeof gallerySchema>[number];
