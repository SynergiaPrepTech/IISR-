"use client";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { useRef, useState } from "react";
import Image from "next/image";
import { X, ArrowLeft, ArrowRight, Expand } from "lucide-react";
import type { Photo } from "@/features/home/types/home.types";
export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  const move = (delta: number) => set((i) => (i + delta + photos.length) % photos.length);
  const current = photos[index % photos.length];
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
          <span className="photo-caption">{photo.caption}</span>
        </button>
      ))}
      <dialog
        aria-label="Photo gallery"
        ref={dialog}
        className="viewer"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <button aria-label="Close gallery" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={1000}
          height={680}
        />
        <div className="line">
          <button aria-label="Previous image" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            {index + 1} / {photos.length} · {current.caption}
          </span>
          <button aria-label="Next image" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </StaggerContainer>
  );
}
