"use client";
import { BrandText } from "@/components/shared/branding/BrandText";
import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import type { GalleryPhoto } from "../types/gallery.types";
import { groupPhotos, wallSpans } from "../utils/gallery.utils";
import { GalleryFilters } from "./GalleryFilters";
import { GalleryLightbox } from "./GalleryLightbox";

const ALL = "All photographs";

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
      className="tile"
      style={{ "--span": span } as CSSProperties}
      aria-label={"Enlarge " + photo.caption}
      onClick={onOpen}
    >
      <span ref={ref} className="tile-photo" data-reveal={state} data-loaded={loaded}>
        <span className="image-sheet">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={`(max-width: 700px) 89vw, ${Math.round((span / 12) * 88)}vw`}
            preload={first}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
          />
        </span>
        <Expand size={18} aria-hidden />
      </span>
      <span className="photo-caption">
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
      <div className="wall">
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
