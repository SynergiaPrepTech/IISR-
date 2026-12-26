"use client";
import { BrandText } from "@/components/shared/branding/BrandText";
import { enlargeIcon, photoCaption, quietLink } from "@/components/shared/styles";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { useRef, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { GalleryPhoto } from "../types/gallery.types";
import { GalleryLightbox } from "./GalleryLightbox";
/* Rows alternate a wide photograph with a narrow one. Narrow screens lead with a full row. */
const tile = [
  quietLink,
  "group/photo col-span-4 flex min-h-11 min-w-0 flex-col items-start self-start text-left font-[550]",
  "tablet:nth-[4n]:col-span-8 tablet:nth-[4n+1]:col-span-8",
  "max-tablet:col-span-6 max-tablet:nth-[3n+1]:col-span-full max-tablet:[&:nth-child(3n+2):last-of-type]:col-span-full",
].join(" ");
const frame =
  "relative block h-[clamp(220px,27vw,400px)] w-full overflow-hidden max-phone:h-[40vw] max-phone:group-nth-[3n+1]/photo:h-[56vw] max-phone:group-[:nth-child(3n+2):last-of-type]/photo:h-[56vw]";
export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  return (
    <StaggerContainer className="photos max-phone:gap-x-3 max-phone:gap-y-5 grid grid-cols-[repeat(12,1fr)] gap-6">
      {photos.map((photo, i) => (
        <button
          key={photo.src}
          className={tile}
          onClick={() => {
            set(i);
            dialog.current?.showModal();
          }}
          aria-label={"Enlarge " + photo.caption}
        >
          <span className={frame}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="ease-editorial object-cover object-[50%_30%] transition-transform duration-[800ms] group-hover/photo:scale-104"
              sizes="(max-width: 700px) 120vw, 60vw"
            />
            <Expand size={18} className={enlargeIcon} />
          </span>
          <span className={`${photoCaption} pt-2.5`}>
            <BrandText>{photo.caption}</BrandText>
          </span>
        </button>
      ))}
      <GalleryLightbox photos={photos} index={index} onChange={set} dialog={dialog} />
    </StaggerContainer>
  );
}
