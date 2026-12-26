import { FadeUp } from "@/components/animations/FadeUp";
import { Action } from "@/components/shared/CallToAction";
import { line, prose, title } from "@/components/shared/styles";
import { links } from "@/config/site.config";
import {
  chapterHeading,
  chapterLayout,
} from "@/features/about/components/AimsObjectives";
import { ChapterIndex } from "@/features/about/components/ChapterIndex";
import type { SubjectGroup } from "../types/journal.types";
const numerals = "i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi".split(" ");
/* A gold line is drawn under each subject as the pointer reaches it. */
const entry =
  "relative grid h-full grid-cols-[3.25rem_1fr] items-baseline border-b border-rule py-5 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-institute-primary after:transition-transform after:duration-[400ms] after:ease-editorial hover:after:scale-x-100";
export function SubjectCoverage({ groups }: { groups: SubjectGroup[] }) {
  return (
    <div className={chapterLayout}>
      <ChapterIndex
        label="Subject groups"
        chapters={groups.map(({ id, title: name, subjects }) => ({
          id,
          title: name,
          range: `i–${numerals[subjects.length - 1]}`,
        }))}
      />
      <div className="grid min-w-0 gap-[clamp(3.5rem,6vw,6rem)]">
        {groups.map(({ id, title: name, subjects }) => (
          <section key={id} id={id} aria-labelledby={id + "-title"}>
            <h2 id={id + "-title"} className={chapterHeading}>
              {name}
            </h2>
            <ol className="max-tablet:grid-cols-1 mt-4 grid grid-cols-2 gap-x-10">
              {subjects.map((subject, i) => (
                <li key={subject} className="subject *:h-full">
                  <FadeUp delay={(i % 2) * 0.08}>
                    <div className={entry}>
                      <span className="font-serif text-[1.5rem] leading-none tracking-[-0.02em] italic">
                        {numerals[i]}
                      </span>
                      <span className={`${title} text-[1.35rem]`}>{subject}</span>
                    </div>
                  </FadeUp>
                </li>
              ))}
            </ol>
            <p className={`${prose} text-prose mt-6`}>And allied subjects.</p>
          </section>
        ))}
        <FadeUp>
          <div className="bg-soft-cream border-institute-primary border-t-2 p-[clamp(20px,2.4vw,34px)]">
            <h2 className={`${title} text-title`}>Writing on one of these subjects?</h2>
            <p className={`${prose} text-prose mt-2.5`}>
              The author guidelines explain how to prepare and submit a manuscript. If you
              are unsure where your work fits, ask the institute first.
            </p>
            <div className={`${line} mt-6 flex-wrap gap-x-7 gap-y-3`}>
              <Action variant="solid" href={links.guide}>
                Author guidelines
              </Action>
              <Action href="/contact">Ask about a subject</Action>
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}
