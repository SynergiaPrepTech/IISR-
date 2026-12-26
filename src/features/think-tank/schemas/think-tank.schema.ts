import { z } from "zod";
import { photoSchema } from "@/lib/photo.schema";
const text = z.string().trim().min(1);
/** The backend returns people in display order. Boards appear in the order they first occur. */
export const thinkTankSchema = z.array(
  z.object({
    id: z.union([text, z.number()]),
    name: text,
    /** The board or panel this person is listed under. */
    group: text,
    role: text.nullish(),
    /** Posts held, most important first. The first one is shown on the card. */
    positions: z.array(text).default([]),
    biography: text.nullish(),
    photo: photoSchema.pick({ src: true, alt: true }).nullish(),
    links: z
      .array(z.object({ label: text, url: z.url({ protocol: /^https?$/ }) }))
      .nullish(),
  }),
);
