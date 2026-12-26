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
      // The incoming photograph fades in above the outgoing one, which stays opaque until covered.
      className="hero-photo group/photo max-laptop:data-[wide=true]:[--photo-height:clamp(calc(var(--photo-width)/2.8),calc(100%-13rem),calc(var(--photo-width)/1.05))] short-phone:data-[wide=true]:[--photo-height:max(calc(var(--photo-width)/2.8),calc(100%-15rem))] absolute inset-0 z-0 opacity-0 [transition:opacity_0s_1s] data-[active=true]:z-1 data-[active=true]:opacity-100 data-[active=true]:[transition:opacity_1s_cubic-bezier(0.4,0,0.2,1)]"
      data-active={active}
      data-wide={slide.mobileWide}
      aria-hidden={!active}
      style={focus}
    >
      <Image
        className="scale-108 object-cover blur-[22px] brightness-[0.42]"
        src={slide.src}
        fill
        sizes="64px"
        alt=""
        loading="eager"
      />
      <div className="hero-frame absolute top-0 left-1/2 h-(--photo-height) w-(--photo-width) -translate-x-1/2 overflow-hidden mask-[linear-gradient(to_bottom,#000_80%,transparent)] min-[1681px]:mask-[linear-gradient(to_bottom,#000_80%,transparent),linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent)] min-[1681px]:mask-intersect">
        <Image
          src={slide.src}
          fill
          sizes="(max-width: 1024px) 260vw, 100vw"
          alt={slide.alt}
          preload={first}
          loading={first ? undefined : "eager"}
          className="max-laptop:object-(--focus-mobile) scale-103 object-cover object-(--focus) [transition:scale_0s_1s] group-data-[active=true]/photo:scale-100 group-data-[active=true]/photo:[transition:scale_6s_var(--ease-editorial)]"
          onLoad={onReady}
          onError={onReady}
        />
      </div>
    </div>
  );
}
