import { FadeUp } from "@/components/animations/FadeUp";
import { BrandText } from "@/components/shared/branding/BrandText";
import { Action } from "@/components/shared/CallToAction";
import { prose, title } from "@/components/shared/styles";
import type { RuleChapter } from "../types/about.types";
import { chapterHeading, chapterLayout } from "./AimsObjectives";
import { ChapterIndex } from "./ChapterIndex";
const styles = {
  clauses: {
    list: "mt-4",
    item: "border-b border-rule last:border-b-0",
    row: "grid grid-cols-[clamp(4.5rem,8vw,7.5rem)_1fr] items-baseline py-7 max-phone:grid-cols-[3.25rem_1fr]",
    numeral: "text-[clamp(1.8rem,2.8vw,2.75rem)] max-phone:text-[1.5rem]",
    name: "text-title",
    text: "text-prose mt-2.5",
  },
  glossary: {
    list: "mt-4 grid grid-cols-2 gap-x-10 max-tablet:grid-cols-1",
    item: "border-b border-rule last:border-b-0 tablet:nth-last-2:border-b-0",
    row: "grid grid-cols-[3.25rem_1fr] items-baseline py-5",
    numeral: "text-[1.5rem]",
    name: "text-[1.35rem]",
    text: "mt-1 text-base",
  },
};
function Clauses({ chapter }: { chapter: RuleChapter }) {
  const look = chapter.glossary ? styles.glossary : styles.clauses;
  return (
    <ol className={look.list}>
      {chapter.clauses.map(({ numeral, title: name, text }, i) => (
        <li
          key={numeral}
          id={`${chapter.id}-${numeral}`}
          className={`clause scroll-mt-(--masthead) ${look.item}`}
        >
          <FadeUp delay={chapter.glossary ? (i % 2) * 0.08 : 0}>
            <div className={look.row}>
              <span
                className={`font-serif leading-none tracking-[-0.02em] italic ${look.numeral}`}
              >
                {numeral}
              </span>
              <div className="min-w-0">
                <h3 className={`${title} ${look.name}`}>{name}</h3>
                <p className={`${prose} ${look.text}`}>
                  <BrandText>{text}</BrandText>
                </p>
              </div>
            </div>
          </FadeUp>
        </li>
      ))}
    </ol>
  );
}
export function RulesRegulations({
  chapters,
  note,
}: {
  chapters: RuleChapter[];
  note: string;
}) {
  return (
    <div className={chapterLayout}>
      <ChapterIndex
        chapters={chapters.map(({ id, title: name, clauses }) => ({
          id,
          title: name,
          range: clauses.length ? `i–${clauses[clauses.length - 1].numeral}` : "",
        }))}
      />
      <div className="grid min-w-0 gap-[clamp(3.5rem,6vw,6rem)]">
        <div className="bg-ivory motion-screen:animate-rise-in p-[clamp(20px,2.4vw,34px)]">
          <p className={`${prose} text-prose`}>{note}</p>
        </div>
        {chapters.map((chapter) => (
          <section
            key={chapter.id}
            id={chapter.id}
            aria-labelledby={chapter.id + "-title"}
          >
            <h2 id={chapter.id + "-title"} className={chapterHeading}>
              {chapter.title}
            </h2>
            {chapter.clauses.length > 0 && <Clauses chapter={chapter} />}
            {chapter.text && (
              <FadeUp>
                <p className={`${prose} text-prose mt-6`}>
                  <BrandText>{chapter.text}</BrandText>
                </p>
              </FadeUp>
            )}
          </section>
        ))}
        <FadeUp>
          <Action variant="outline" href="/contact">
            Ask for the full rules
          </Action>
        </FadeUp>
      </div>
    </div>
  );
}
