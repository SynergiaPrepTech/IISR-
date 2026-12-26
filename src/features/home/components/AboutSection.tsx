import { BrandText } from "@/components/shared/branding/BrandText";
import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Action } from "@/components/shared/CallToAction";
import {
  bleedLeft,
  bleedText,
  display,
  lede,
  note,
  prose,
  ruled,
  split,
} from "@/components/shared/styles";
import { InstituteName, ShortName } from "@/components/shared/branding/InstituteName";
import { links, site } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function AboutSection({ about }: Pick<Home, "about">) {
  return (
    <section id="about" className="bg-ivory">
      <div className={`${split} ${bleedLeft} py-section grid-cols-[1.1fr_1fr]`}>
        <figure>
          <ImageReveal>
            <Image
              src={about.src}
              width={1221}
              height={652}
              sizes="(max-width: 700px) 89vw, 52vw"
              alt={about.alt}
              className="aspect-[1.36]"
            />
          </ImageReveal>
          <figcaption className={`${note} mt-2.5 pl-6 text-balance`}>
            <BrandText>{about.caption}</BrandText>
          </figcaption>
        </figure>
        <div className={bleedText}>
          <h2
            className={`${display} ${ruled} scroll-driven:animate-draw-rule scroll-driven:[animation-range:entry_100%_cover_45%] scroll-driven:[animation-timeline:view()] mb-6`}
          >
            Research with a public purpose
          </h2>
          <p className={lede}>
            Based in Kolkata, <ShortName /> brings researchers, educators and communities
            together through scholarship and social reform.
          </p>
          <p className={`${prose} text-prose mt-3.5`}>
            The <InstituteName /> studies how education, culture, health and the
            environment shape everyday life in rural and urban communities.
          </p>
          <p className={`${prose} text-prose mt-3.5`}>
            Our work aims to widen access to quality education, particularly for
            disadvantaged groups, and inform local development programmes.
          </p>
          <small className={`${note} my-[18px]`}>{site.registration}</small>
          <Action href={links.aims}>Our aims and objectives</Action>
        </div>
      </div>
    </section>
  );
}
