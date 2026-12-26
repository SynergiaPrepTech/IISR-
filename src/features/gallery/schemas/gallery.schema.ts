import { z } from "zod";
import { photoSchema } from "@/lib/photo.schema";
/** The backend returns photographs newest upload first. That order is kept. */
export const gallerySchema = z.array(
  photoSchema.extend({ category: z.string().trim().min(1).optional() }),
);
