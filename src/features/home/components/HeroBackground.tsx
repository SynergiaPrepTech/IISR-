import type { CSSProperties } from "react";
import Image from "next/image";
import type { HeroSlide } from "../types/home.types";
/**
 * The archive photographs are 1120px wide. Each stays sharp at a capped size while a
 * tiny, softened copy of the same photograph extends it to the edges of the hero.
 */
export function HeroBackground({
  slide,
  active,
  first,
  onReady,
}: {
  slide: HeroSlide;
  active: boolean;
  first: boolean;
  onReady: () => void;
}) {
  const focus = {
    "--focus": slide.objectPosition ?? "50% 40%",
    "--focus-mobile": slide.mobileObjectPosition ?? slide.objectPosition ?? "50% 40%",
  } as CSSProperties;
  return (
    <div
      className="hero-photo"
      data-active={active}
      data-wide={slide.mobileWide}
      aria-hidden={!active}
      style={focus}
    >
      <Image
        className="hero-extend"
        src={slide.src}
        fill
        sizes="64px"
        alt=""
        loading="eager"
      />
      <div className="hero-frame">
        <Image
          src={slide.src}
          fill
          sizes="(max-width: 1024px) 260vw, 100vw"
          alt={slide.alt}
          preload={first}
          loading={first ? undefined : "eager"}
          onLoad={onReady}
          onError={onReady}
        />
      </div>
    </div>
  );
}
