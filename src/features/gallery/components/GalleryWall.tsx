"use client";
import { BrandText } from "@/components/shared/branding/BrandText";
import { enlargeIcon, photoCaption, quietLink } from "@/components/shared/styles";
import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import type { GalleryPhoto } from "../types/gallery.types";
import { groupPhotos, wallSpans } from "../utils/gallery.utils";
import { GalleryFilters } from "./GalleryFilters";
import { GalleryLightbox } from "./GalleryLightbox";

const ALL = "All photographs";

const tile = [
  quietLink,
  "group/photo col-[span_var(--span)] block min-h-11 min-w-0 self-start text-left font-[550]",
  "max-laptop:col-span-6 max-laptop:first:col-span-full max-laptop:last:even:col-span-full max-[521px]:col-span-full",
].join(" ");
const frame =
  "group/frame relative block h-[clamp(230px,31vw,480px)] w-full bg-soft-cream max-laptop:h-[clamp(210px,38vw,400px)] max-[521px]:h-[62vw]";
/* Every photograph is uncovered like a sheet being drawn back, wherever it sits on the page.
   It is held until it arrives, but never for good if it is slow or scripts fail. */
const sheet = [
  "absolute inset-0 block overflow-hidden motion-screen:animate-uncover motion-screen:[clip-path:inset(0)]",
  "motion-screen:group-data-[loaded=false]/frame:animate-uncover-late motion-screen:group-data-[reveal=waiting]/frame:animate-none motion-screen:group-data-[reveal=waiting]/frame:[clip-path:inset(0_0_100%_0)]",
].join(" ");

function Tile({
  photo,
  span,
  first,
  onOpen,
}: {
  photo: GalleryPhoto;
  span: number;
  first: boolean;
  onOpen: () => void;
}) {
  const { ref, state } = useReveal<HTMLSpanElement>();
  // The photograph is uncovered once it has arrived, so the effect is never spent on a blank.
  const [loaded, setLoaded] = useState(false);
  return (
    <button
      className={`tile ${tile}`}
      style={{ "--span": span } as CSSProperties}
      aria-label={"Enlarge " + photo.caption}
      onClick={onOpen}
    >
      <span ref={ref} className={frame} data-reveal={state} data-loaded={loaded}>
        <span className={`image-sheet ${sheet}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="ease-editorial scroll-driven:animate-photo-drift scroll-driven:[animation-timeline:view()] object-cover object-[50%_30%] transition-[scale] duration-[800ms] group-hover/photo:scale-104"
            sizes={`(max-width: 700px) 89vw, ${Math.round((span / 12) * 88)}vw`}
            preload={first}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
          />
        </span>
        <Expand size={18} aria-hidden className={enlargeIcon} />
      </span>
      <span className={`${photoCaption} mt-2.5 line-clamp-3`}>
        <BrandText>{photo.caption}</BrandText>
      </span>
    </button>
  );
}

export function GalleryWall({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [subject, setSubject] = useState(ALL);
  const [filtered, setFiltered] = useState(false);
  const groups = [{ name: ALL, photos }, ...groupPhotos(photos)];
  const shown = groups.find((group) => group.name === subject)?.photos ?? photos;
  const spans = wallSpans(shown.length);
  return (
    <>
      {groups.length > 1 && (
        <GalleryFilters
          options={groups.map((group) => ({
            name: group.name,
            count: group.photos.length,
          }))}
          selected={subject}
          onSelect={(name) => {
            setFiltered(true);
            setIndex(0);
            setSubject(name);
          }}
        />
      )}
      <p className="sr-only" role="status">
        {filtered && `${subject}: ${shown.length} shown`}
      </p>
      <div className="grid grid-cols-[repeat(12,1fr)] gap-x-6 gap-y-8">
        {shown.map((photo, i) => (
          <Tile
            // A new subject starts every tile afresh, so each photograph is uncovered again.
            key={subject + photo.src}
            photo={photo}
            span={spans[i]}
            first={i === 0 && !filtered}
            onOpen={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          />
        ))}
      </div>
      <GalleryLightbox photos={shown} index={index} onChange={setIndex} dialog={dialog} />
    </>
  );
}
