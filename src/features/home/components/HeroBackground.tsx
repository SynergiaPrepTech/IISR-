"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Photo } from "../types/home.types";
export function HeroBackground({ slides }: { slides: Photo[] }) {
  const [index, set] = useState(0);
  const current = slides[index % slides.length];
  return (
    <figure>
      <div className="scene">
        <Image
          key={current.src}
          src={current.src}
          fill
          preload={index === 0}
          sizes="(max-width:700px) 89vw, (min-width:1570px) 552px, 37vw"
          alt={current.alt}
        />
      </div>
      <figcaption className="controls">
        <span aria-live="polite">
          {(index % slides.length) + 1} / {slides.length} · {current.caption}
        </span>
        {slides.length > 1 && (
          <>
            <button
              aria-label="Previous photograph"
              onClick={() => set((index + slides.length - 1) % slides.length)}
            >
              <ArrowLeft size={19} />
            </button>
            <button
              aria-label="Next photograph"
              onClick={() => set((index + 1) % slides.length)}
            >
              <ArrowRight size={19} />
            </button>
          </>
        )}
      </figcaption>
    </figure>
  );
}
