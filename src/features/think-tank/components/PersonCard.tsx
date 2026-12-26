"use client";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { linkArrow, quietLink, title } from "@/components/shared/styles";
import { useReveal } from "@/hooks/useReveal";
import type { Person } from "../types/think-tank.types";
import { Portrait } from "./Portrait";
/* Each card rises into place as it is reached. The photograph fills it, and the words sit
   on a dark fade along the bottom, clear of the face. */
const card = [
  "group/person group/link relative flex aspect-4/5 min-w-0 flex-col justify-end overflow-hidden rounded-2xl bg-soft-cream text-surface",
  "[--focus-gap:var(--color-text-primary)] [--focus-ring:var(--color-surface)]",
  "motion-screen:animate-rise-in motion-screen:[animation-delay:var(--card-delay)]",
  "motion-screen:data-[reveal=waiting]:animate-none motion-screen:data-[reveal=waiting]:opacity-0",
].join(" ");
/* The fade is nearly solid behind the first line of text, even over a pale photograph. */
const words =
  "relative bg-linear-to-t from-text-primary from-25% via-text-primary/80 via-65% to-transparent px-[clamp(18px,1.8vw,26px)] pt-28 pb-[clamp(18px,1.8vw,26px)]";
const details =
  "mt-4 flex min-h-11 w-fit items-center gap-2 rounded-lg bg-institute-primary px-4 text-[0.9375rem] font-[650] text-text-primary transition-[background-color] duration-200 group-hover/person:bg-accent-orange";
export function PersonCard({
  person,
  column,
  onOpen,
}: {
  person: Person;
  /** Position in the widest row, which staggers the arrival. */
  column: number;
  onOpen: () => void;
}) {
  const { ref, state } = useReveal<HTMLLIElement>();
  const summary = person.role ?? person.positions[0];
  return (
    <li
      ref={ref}
      className={`person ${card}`}
      data-reveal={state}
      style={{ "--card-delay": `${column * 0.09}s` } as CSSProperties}
    >
      <span className="absolute inset-0">
        <Portrait
          person={person}
          sizes="(max-width: 700px) 89vw, (max-width: 1024px) 43vw, 30vw"
          className="text-text-primary size-full pb-[60%] text-[clamp(4rem,6.5vw,6rem)]"
        />
      </span>
      <div className={words}>
        <h3 className={`${title} text-[1.4rem]`}>
          {/* The button covers the whole card. */}
          <button
            className={`${quietLink} text-left after:absolute after:inset-0`}
            aria-haspopup="dialog"
            onClick={onOpen}
          >
            {person.name}
          </button>
        </h3>
        {summary && (
          <p className="mt-1.5 line-clamp-2 text-[0.94rem] leading-normal">{summary}</p>
        )}
        <span aria-hidden className={details}>
          View details
          <ArrowRight size={18} className={linkArrow} />
        </span>
      </div>
    </li>
  );
}
