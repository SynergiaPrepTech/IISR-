import { BrandText } from "@/components/shared/branding/BrandText";
import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { ArticleCard } from "@/features/journal/components/articles/ArticleCard";
import { FadeUp } from "@/components/animations/FadeUp";
import { Action } from "@/components/shared/CallToAction";
import {
  display,
  heading,
  headingSpace,
  note,
  prose,
  wrap,
} from "@/components/shared/styles";
import { links } from "@/config/site.config";
import type { Home, Photo } from "../types/home.types";
export function LatestResearch({
  articles,
  photo,
}: Pick<Home, "articles"> & { photo?: Photo }) {
  return (
    <section id="research" className={`${wrap} py-section`}>
      <div className={`${heading} ${headingSpace}`}>
        <h2 className={display}>Latest research</h2>
        <Action className="shrink-0" href={links.current}>
          All publications
        </Action>
      </div>
      {photo && (
        <figure className="mb-5">
          <ImageReveal>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={1120}
              height={400}
              className="max-phone:aspect-[1.5] max-phone:object-[24%_50%] aspect-[2.8]"
              sizes="(max-width: 700px) 160vw, 90vw"
            />
          </ImageReveal>
          <figcaption className={`${note} mt-2.5 text-balance`}>
            <BrandText>{photo.caption}</BrandText>
          </figcaption>
        </figure>
      )}
      {articles.length ? (
        articles.slice(0, 5).map((a, i) => (
          <FadeUp key={a.title} delay={i * 0.07}>
            <ArticleCard article={a} />
          </FadeUp>
        ))
      ) : (
        <p className={`${prose} text-prose`}>
          No articles to display. Explore the journal archive.
        </p>
      )}
    </section>
  );
}
