import { BrandText } from "@/components/shared/branding/BrandText";
import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { ArticleCard } from "@/features/journal/components/articles/ArticleCard";
import { FadeUp } from "@/components/animations/FadeUp";
import { Action } from "@/components/shared/CallToAction";
import { links } from "@/config/site.config";
import type { Home, Photo } from "../types/home.types";
export function LatestResearch({
  articles,
  photo,
}: Pick<Home, "articles"> & { photo?: Photo }) {
  return (
    <section id="research" className="wrap space research">
      <div className="line heading">
        <h2>Latest research</h2>
        <Action href={links.current}>All publications</Action>
      </div>
      {photo && (
        <figure>
          <ImageReveal>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={1120}
              height={400}
              sizes="(max-width: 700px) 160vw, 90vw"
            />
          </ImageReveal>
          <figcaption>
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
        <p>No articles to display. Explore the journal archive.</p>
      )}
    </section>
  );
}
