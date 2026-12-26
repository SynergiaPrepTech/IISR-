import { BrandText } from "@/components/shared/branding/BrandText";
import { ShortName } from "@/components/shared/branding/InstituteName";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Action } from "@/components/shared/CallToAction";
import { display, heading, prose, wrap } from "@/components/shared/styles";
import { official } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function CommunitySection({ activities }: Pick<Home, "activities">) {
  return (
    <section id="activities" className="bg-surface">
      <div className={`${wrap} py-section`}>
        <div className={`${heading} mb-3.5`}>
          <h2 className={display}>In the community</h2>
          <Action className="shrink-0" href={official("activites")}>
            All activities
          </Action>
        </div>
        <p className={`${prose} text-prose`}>
          From low-cost teaching aids for science teachers to environmental awareness
          programmes for students, <ShortName /> connects classroom learning with local
          concerns.
        </p>
        <StaggerContainer className="mt-9 grid grid-cols-[repeat(12,1fr)] gap-x-6 gap-y-7">
          {activities.map((a) => (
            <figure
              key={a.src}
              className="group/story max-phone:col-span-full max-phone:even:col-span-full col-[1/9] even:col-[9/13] even:self-end"
            >
              <ImageReveal>
                <Image
                  src={a.src}
                  alt={a.alt}
                  width={1120}
                  height={400}
                  className="max-phone:h-[62vw] max-phone:group-even/story:h-[62vw] h-[clamp(260px,36vw,540px)] object-[36%_50%] group-even/story:h-[clamp(220px,25vw,380px)] group-even/story:object-[28%_50%]"
                  sizes="(max-width: 700px) 160vw, 90vw"
                />
              </ImageReveal>
              <figcaption className="text-text-primary mt-2.5 block font-serif text-[1.2rem] leading-normal text-balance">
                <BrandText>{a.caption}</BrandText>
              </figcaption>
            </figure>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
