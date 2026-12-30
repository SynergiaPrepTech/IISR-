import Image from "next/image";
import { accountBase } from "@/config/env.config";
/** Next.js only resizes pictures from the address that next.config.ts allows, and never local ones. */
function resizable(src: string) {
  const base = accountBase();
  if (!base || !URL.canParse(src)) return false;
  const { origin, hostname } = new URL(src);
  return (
    origin === new URL(base).origin && !["localhost", "127.0.0.1"].includes(hostname)
  );
}
/** An uploaded picture. It fills its container, which sets the shape. */
export function CourseImage({
  src,
  sizes,
  className,
  eager = false,
}: {
  src: string;
  sizes: string;
  className: string;
  eager?: boolean;
}) {
  return (
    <span className={`bg-soft-cream relative block overflow-hidden ${className}`}>
      {/* Decorative: the title or name stands beside it. */}
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        unoptimized={!resizable(src)}
        className="object-cover"
      />
    </span>
  );
}
