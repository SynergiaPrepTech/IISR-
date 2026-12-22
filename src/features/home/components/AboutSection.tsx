import Image from "next/image";
import { Action } from "@/components/shared/CallToAction";
import { links, site } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function AboutSection({ about }: Pick<Home, "about">) {
  return (
    <section id="about" className="wrap space split about">
      <figure>
        <Image src={about.src} width={1221} height={652} alt={about.alt} />
        <figcaption>{about.caption}</figcaption>
      </figure>
      <div>
        <h2>About the institute</h2>
        <p>
          The {site.name} studies how education, culture, health and the environment shape
          everyday life in rural and urban communities.
        </p>
        <p>
          Our work aims to widen access to quality education, particularly for
          disadvantaged groups, and inform local development programmes.
        </p>
        <small>{site.registration}</small>
        <Action href={links.aims}>Our aims and objectives</Action>
      </div>
    </section>
  );
}
