"use client";
import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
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
  entering,
  onOpen,
}: {
  photo: GalleryPhoto;
  span: number;
  first: boolean;
  entering: boolean;
  onOpen: () => void;
}) {
  const { ref, state } = useReveal<HTMLSpanElement>();
  return (
    <motion.button
      layout="position"
      initial={entering ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      className="tile"
      style={{ "--span": span } as CSSProperties}
      aria-label={"Enlarge " + photo.caption}
      onClick={onOpen}
    >
      <span ref={ref} className="tile-photo" data-reveal={state}>
        <span className="image-sheet">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={`(max-width: 700px) 89vw, ${Math.round((span / 12) * 88)}vw`}
            preload={first}
          />
        </span>
        <Expand size={18} aria-hidden />
      </span>
      <span className="photo-caption">{photo.caption}</span>
    </motion.button>
  );
}

export function GalleryWall({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [subject, setSubject] = useState(ALL);
  // Photographs are in place on arrival. They fade in only after a filter is used.
  const [filtered, setFiltered] = useState(false);
  const groups = [{ name: ALL, photos }, ...groupPhotos(photos)];
  const shown = groups.find((group) => group.name === subject)?.photos ?? photos;
  const spans = wallSpans(shown.length);
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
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
            key={photo.src}
            photo={photo}
            span={spans[i]}
            first={i === 0 && !filtered}
            entering={filtered}
            onOpen={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          />
        ))}
      </div>
      <GalleryLightbox photos={shown} index={index} onChange={setIndex} dialog={dialog} />
    </MotionConfig>
  );
}
