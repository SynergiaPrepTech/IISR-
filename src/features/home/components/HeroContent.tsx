import { BrandText } from "@/components/shared/branding/BrandText";
import { Action } from "@/components/shared/CallToAction";
import { serif } from "@/components/shared/styles";
import type { HeroSlide } from "../types/home.types";
/* A column of the story, whose children enter one after another once it is active. */
const column = [
  "opacity-0 transition-opacity duration-[250ms] ease-[ease] group-data-[active=true]/story:opacity-100",
  "*:opacity-0 *:transition-opacity *:duration-[250ms] *:ease-[ease] group-data-[active=true]/story:*:animate-hero-in group-data-[active=true]/story:*:opacity-100",
].join(" ");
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
      className="hero-story group/story max-tablet:gap-x-[4%] invisible grid grid-cols-[1fr_auto] items-end gap-x-[5%] gap-y-4 [grid-area:1/1] data-[active=true]:visible max-[641px]:grid-cols-[1fr]"
      role="group"
      aria-roledescription="slide"
      aria-label={position}
      aria-hidden={!active}
      inert={!active}
      data-active={active}
    >
      <div className={column}>
        <h2
          className={`${serif} text-title leading-[1.22] font-normal [--delay:0.2s] [--rise:20px]`}
        >
          <BrandText>{story?.title ?? slide.caption}</BrandText>
        </h2>
        {story && (
          <p className="mt-1 max-w-[64ch] text-base leading-normal text-pretty [--delay:0.35s]">
            <BrandText>{story.description}</BrandText>
          </p>
        )}
      </div>
      {story && (
        <div className={`hero-detail ${column}`}>
          <Action
            variant="solid"
            className="[--delay:0.45s] [--rise:12px]"
            href={story.cta.href}
          >
            <span>
              <BrandText>{story.cta.label}</BrandText>
            </span>
          </Action>
        </div>
      )}
    </div>
  );
}
