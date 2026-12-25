import { z } from "zod";
import { mediaBase } from "@/config/env.config";
const text = z.string().trim().min(1);
const bundled = /^\/images\/(?:[\w-]+\/)*[\w-]+\.(jpg|webp|png)$/;
/** Bundled files, or files under the media address that next.config.ts allows. */
function allowed(src: string) {
  if (bundled.test(src)) return true;
  const base = mediaBase();
  return (
    base !== null &&
    URL.canParse(src) &&
    new URL(src).href === src &&
    !new URL(src).search &&
    src.startsWith(base + "/")
  );
}
export const photoSchema = z.object({
  src: z.string().refine(allowed, "Photograph is outside the media address"),
  alt: text,
  caption: text,
});
