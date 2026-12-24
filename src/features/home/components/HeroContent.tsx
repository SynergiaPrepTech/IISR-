import { Action } from "@/components/shared/CallToAction";
import type { HeroSlide } from "../types/home.types";
export function HeroContent({
  slide,
  position,
  active,
}: {
  slide: HeroSlide;
  position: string;
  active: boolean;
}) {
  const { story } = slide;
  return (
    <div
      className="hero-story"
      role="group"
      aria-roledescription="slide"
      aria-label={position}
      aria-hidden={!active}
      inert={!active}
      data-active={active}
    >
      <div>
        <h2>{story?.title ?? slide.caption}</h2>
        {story && <p>{story.description}</p>}
      </div>
      {story && (
        <div className="hero-detail">
          <Action variant="solid" href={story.cta.href}>
            {story.cta.label}
          </Action>
        </div>
      )}
    </div>
  );
}
