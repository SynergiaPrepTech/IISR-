import Image from "next/image";
import { FadeUp } from "@/components/animations/FadeUp";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { BrandText } from "@/components/shared/branding/BrandText";
import { note, prose, serif, title, wrap } from "@/components/shared/styles";
import type { ObjectiveChapter } from "../types/about.types";
import { ChapterIndex } from "./ChapterIndex";
/** A chapter index beside its chapters, or above them on narrow screens. */
export const chapterLayout = `${wrap} py-section laptop:grid laptop:grid-cols-[minmax(250px,1fr)_2.6fr] laptop:gap-[7%] max-laptop:space-y-14`;
/* The gold rule above each chapter is drawn as the chapter scrolls into view. */
export const chapterHeading = `${serif} text-section leading-[1.05] font-normal bg-[linear-gradient(var(--color-institute-primary),var(--color-institute-primary))] bg-size-[100%_2px] bg-top-left bg-no-repeat pt-6 scroll-driven:animate-draw-rule scroll-driven:[animation-range:entry_0%_cover_35%] scroll-driven:[animation-timeline:view()]`;
function range({ objectives }: ObjectiveChapter) {
  return `${objectives[0].numeral}–${objectives[objectives.length - 1].numeral}`;
}
export function AimsObjectives({ chapters }: { chapters: ObjectiveChapter[] }) {
  return (
    <div className={chapterLayout}>
      <ChapterIndex
        chapters={chapters.map((chapter) => ({
          id: chapter.id,
          title: chapter.title,
          range: range(chapter),
        }))}
      />
      <div className="grid min-w-0 gap-[clamp(3.5rem,6vw,6rem)]">
        {chapters.map((chapter, c) => (
          <section
            key={chapter.id}
            id={chapter.id}
            aria-labelledby={chapter.id + "-title"}
          >
            <h2 id={chapter.id + "-title"} className={chapterHeading}>
              {chapter.title}
            </h2>
            {chapter.photo && (
              // Never shown wider than the original, so the archive photographs stay sharp.
              <figure className="mt-8" style={{ maxWidth: chapter.photo.width }}>
                <ImageReveal>
                  <Image
                    src={chapter.photo.src}
                    alt={chapter.photo.alt}
                    width={chapter.photo.width}
                    height={chapter.photo.height}
                    sizes="(max-width: 700px) 140vw, (max-width: 1024px) 88vw, 62vw"
                    className="max-phone:aspect-[1.5] aspect-[2.1]"
                  />
                </ImageReveal>
                <figcaption className={`${note} mt-2.5 text-balance`}>
                  <BrandText>{chapter.photo.caption}</BrandText>
                </figcaption>
              </figure>
            )}
            <ol
              className="mt-4"
              start={
                1 +
                chapters
                  .slice(0, c)
                  .reduce((n, { objectives }) => n + objectives.length, 0)
              }
            >
              {chapter.objectives.map(({ numeral, title: name, text }) => (
                <li
                  key={numeral}
                  id={"objective-" + numeral}
                  className="objective border-rule scroll-mt-(--masthead) border-b last:border-b-0"
                >
                  <FadeUp>
                    <div className="max-phone:grid-cols-[3.25rem_1fr] grid grid-cols-[clamp(4.5rem,8vw,7.5rem)_1fr] items-baseline py-7">
                      <span className="max-phone:text-[1.5rem] font-serif text-[clamp(1.8rem,2.8vw,2.75rem)] leading-none tracking-[-0.02em] italic">
                        {numeral}
                      </span>
                      <div className="min-w-0">
                        <h3 className={`${title} text-title`}>{name}</h3>
                        <p className={`${prose} text-prose mt-2.5`}>
                          <BrandText>{text}</BrandText>
                        </p>
                      </div>
                    </div>
                  </FadeUp>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
