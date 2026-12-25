import { BrandText } from "@/components/shared/branding/BrandText";
import { ShortName } from "@/components/shared/branding/InstituteName";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Action } from "@/components/shared/CallToAction";
import { official } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function CommunitySection({ activities }: Pick<Home, "activities">) {
  return (
    <section id="activities" className="community">
      <div className="wrap space">
        <div className="line heading">
          <h2>In the community</h2>
          <Action href={official("activites")}>All activities</Action>
        </div>
        <p>
          From low-cost teaching aids for science teachers to environmental awareness
          programmes for students, <ShortName /> connects classroom learning with local
          concerns.
        </p>
        <StaggerContainer className="stories">
          {activities.map((a) => (
            <figure key={a.src}>
              <ImageReveal>
                <Image
                  src={a.src}
                  alt={a.alt}
                  width={1120}
                  height={400}
                  sizes="(max-width: 700px) 160vw, 90vw"
                />
              </ImageReveal>
              <figcaption>
                <BrandText>{a.caption}</BrandText>
              </figcaption>
            </figure>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
