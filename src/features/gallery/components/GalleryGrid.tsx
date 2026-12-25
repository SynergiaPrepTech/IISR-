"use client";
import { BrandText } from "@/components/shared/branding/BrandText";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { useRef, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { GalleryPhoto } from "../types/gallery.types";
import { GalleryLightbox } from "./GalleryLightbox";
export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  return (
    <StaggerContainer className="photos">
      {photos.map((photo, i) => (
        <button
          key={photo.src}
          onClick={() => {
            set(i);
            dialog.current?.showModal();
          }}
          aria-label={"Enlarge " + photo.caption}
        >
          <span>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 700px) 120vw, 60vw"
            />
            <Expand size={18} />
          </span>
          <span className="photo-caption">
            <BrandText>{photo.caption}</BrandText>
          </span>
        </button>
      ))}
      <GalleryLightbox photos={photos} index={index} onChange={set} dialog={dialog} />
    </StaggerContainer>
  );
}
