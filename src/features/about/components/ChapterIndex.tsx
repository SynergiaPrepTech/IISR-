"use client";
import { useEffect, useState } from "react";
import { quietLink } from "@/components/shared/styles";
const entry = [
  quietLink,
  "relative flex min-h-11 items-center justify-between gap-4 border-b border-rule py-2.5 font-[550]",
  "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-institute-primary after:transition-transform after:duration-[400ms] after:ease-editorial",
  "hover:after:scale-x-100 aria-[current]:font-[750] aria-[current]:after:scale-x-100",
].join(" ");
/** Links to each chapter and marks the one being read. */
export function ChapterIndex({
  chapters,
  label = "Chapters",
}: {
  chapters: { id: string; title: string; range: string }[];
  label?: string;
}) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    // The chapter crossing a line two fifths down the screen is the one being read.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setCurrent((id) => (isIntersecting ? target.id : id === target.id ? "" : id));
        }
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    for (const { id } of chapters) {
      const chapter = document.getElementById(id);
      if (chapter) observer.observe(chapter);
    }
    return () => observer.disconnect();
  }, [chapters]);
  return (
    <nav
      aria-label={label}
      className="laptop:sticky laptop:top-[calc(var(--masthead)+2.5rem)] self-start"
    >
      <ol className="max-laptop:grid max-laptop:grid-cols-2 max-laptop:gap-x-6 max-phone:grid-cols-1">
        {chapters.map(({ id, title, range }) => (
          <li key={id}>
            <a
              href={"#" + id}
              className={entry}
              aria-current={current === id ? "location" : undefined}
            >
              {title}
              <span className="text-text-muted font-serif whitespace-nowrap italic">
                {range}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
