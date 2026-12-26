"use client";
import { BrandText } from "@/components/shared/branding/BrandText";
import { backdrop, button, line } from "@/components/shared/styles";
import type { RefObject } from "react";
import Image from "next/image";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import type { GalleryPhoto } from "../types/gallery.types";
export function GalleryLightbox({
  photos,
  index,
  onChange,
  dialog,
}: {
  photos: GalleryPhoto[];
  index: number;
  onChange: (index: number) => void;
  dialog: RefObject<HTMLDialogElement | null>;
}) {
  const position = index % photos.length;
  const current = photos[position];
  const move = (delta: number) =>
    onChange((position + delta + photos.length) % photos.length);
  return (
    <dialog
      aria-label="Photo gallery"
      ref={dialog}
      className={`${backdrop} bg-text-primary text-surface m-auto w-[min(1120px,94vw)] max-w-none p-3`}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      <button
        className={`${button} ml-auto grid`}
        aria-label="Close gallery"
        onClick={() => dialog.current?.close()}
      >
        <X />
      </button>
      <Image
        key={current.src}
        src={current.src}
        alt={current.alt}
        width={1000}
        height={680}
        className="animate-brighten h-[65dvh] w-full object-contain"
      />
      <div className={`${line} justify-between gap-[0.65rem] p-2.5 text-center`}>
        <button
          className={`${button} grid`}
          aria-label="Previous image"
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {position + 1} / {photos.length} · <BrandText>{current.caption}</BrandText>
        </span>
        <button
          className={`${button} grid`}
          aria-label="Next image"
          onClick={() => move(1)}
        >
          <ArrowRight />
        </button>
      </div>
    </dialog>
  );
}
