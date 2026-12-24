import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Action } from "@/components/shared/CallToAction";
import { links, site } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function AboutSection({ about }: Pick<Home, "about">) {
  return (
    <section id="about" className="about">
      <div className="wrap space split">
        <figure>
          <ImageReveal>
            <Image
              src={about.src}
              width={1221}
              height={652}
              sizes="(max-width: 700px) 89vw, 52vw"
              alt={about.alt}
            />
          </ImageReveal>
          <figcaption>{about.caption}</figcaption>
        </figure>
        <div>
          <h2>Research with a public purpose</h2>
          <p>
            Based in Kolkata, IISRR brings researchers, educators and communities together
            through scholarship and social reform.
          </p>
          <p>
            The {site.name} studies how education, culture, health and the environment
            shape everyday life in rural and urban communities.
          </p>
          <p>
            Our work aims to widen access to quality education, particularly for
            disadvantaged groups, and inform local development programmes.
          </p>
          <small>{site.registration}</small>
          <Action href={links.aims}>Our aims and objectives</Action>
        </div>
      </div>
    </section>
  );
}
