import { BrandText } from "@/components/shared/branding/BrandText";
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
        <h2>
          <BrandText>{story?.title ?? slide.caption}</BrandText>
        </h2>
        {story && (
          <p>
            <BrandText>{story.description}</BrandText>
          </p>
        )}
      </div>
      {story && (
        <div className="hero-detail">
          <Action variant="solid" href={story.cta.href}>
            <span>
              <BrandText>{story.cta.label}</BrandText>
            </span>
          </Action>
        </div>
      )}
    </div>
  );
}
