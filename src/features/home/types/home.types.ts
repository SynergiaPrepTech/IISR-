import { z } from "zod";
const text = z.string().trim().min(1);
const url = z.url({ protocol: /^https$/ });
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const photo = z.object({
  src: z.string().regex(/^\/images\/(?:[\w-]+\/)*[\w-]+\.(jpg|webp|png)$/),
  caption: text,
  alt: text,
});
const edition = z.object({ volume: text, issue: text, date: month, url });
const event = z
  .object({
    title: text,
    category: text,
    start: z.iso.date(),
    end: z.iso.date(),
    location: text,
    url,
    registration: z.enum(["Open", "Closed", "Not announced"]),
  })
  .refine((e) => e.end >= e.start);
export const homeSchema = z.object({
  journal: edition
    .extend({
      name: text,
      description: text,
      print: text,
      online: text,
      cover: photo.nullable(),
      archive: url,
      guide: url,
    })
    .nullable(),
  articles: z.array(
    edition.extend({
      title: text,
      authors: z.array(text).min(1),
      discipline: text,
      doi: z
        .string()
        .regex(/^10\.\d{4,9}\/\S+$/)
        .optional(),
      pdf: url.optional(),
    }),
  ),
  events: z.array(event),
  announcements: z.array(
    z.object({ title: text, date: z.union([month, z.iso.date()]), url }),
  ),
  gallery: z.array(photo),
  slides: z.array(photo).min(1),
  about: photo,
  activities: z.array(photo),
});
export type Home = z.infer<typeof homeSchema>;
export type Article = Home["articles"][number];
export type Photo = Home["gallery"][number];
