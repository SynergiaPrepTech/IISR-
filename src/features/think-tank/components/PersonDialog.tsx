"use client";
import type { RefObject } from "react";
import { X } from "lucide-react";
import { Action } from "@/components/shared/CallToAction";
import { backdrop, button, meta, prose, serif } from "@/components/shared/styles";
import type { Person } from "../types/think-tank.types";
import { Portrait } from "./Portrait";
const sheet = [
  backdrop,
  "m-auto max-h-[90dvh] w-[min(760px,94vw)] max-w-none translate-y-7 overflow-y-auto overscroll-contain border-t-4 border-institute-primary bg-surface text-inherit opacity-0",
  "[transition:opacity_0.3s_var(--ease-editorial),translate_0.3s_var(--ease-editorial),display_0.3s_allow-discrete,overlay_0.3s_allow-discrete]",
  "open:translate-y-0 open:opacity-100 starting:open:translate-y-7 starting:open:opacity-0",
  "backdrop:opacity-0 backdrop:transition-opacity backdrop:duration-300 open:backdrop:opacity-100 starting:open:backdrop:opacity-0",
].join(" ");
export function PersonDialog({
  person,
  dialog,
}: {
  person: Person;
  dialog: RefObject<HTMLDialogElement | null>;
}) {
  return (
    <dialog
      ref={dialog}
      aria-labelledby="person-name"
      className={sheet}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close();
      }}
    >
      <div className="px-[clamp(20px,4vw,44px)] pt-3.5 pb-[clamp(28px,4vw,44px)]">
        <button
          className={`${button} -mr-2.5 ml-auto grid`}
          aria-label="Close details"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <div className="max-phone:flex-col max-phone:gap-5 mt-1 flex items-start gap-8">
          <Portrait
            person={person}
            sizes="168px"
            className="max-phone:size-[112px] max-phone:text-[2.4rem] size-[168px] text-[3.5rem]"
          />
          <div className="min-w-0 flex-1">
            <p className={meta}>{person.group}</p>
            <h2
              id="person-name"
              className={`${serif} mt-1.5 text-[clamp(1.65rem,2.6vw,2.3rem)] leading-[1.12] font-normal`}
            >
              {person.name}
            </h2>
            {person.role && <p className="mt-2 font-[550]">{person.role}</p>}
            {person.positions.length > 0 && (
              <ul className="mt-5">
                {person.positions.map((position) => (
                  <li
                    key={position}
                    className={`${prose} border-rule border-t py-3 text-base`}
                  >
                    {position}
                  </li>
                ))}
              </ul>
            )}
            {person.biography && (
              <p className={`${prose} mt-4 text-base whitespace-pre-line`}>
                {person.biography}
              </p>
            )}
            {!!person.links?.length && (
              <ul
                aria-label="Links"
                className="border-rule flex flex-wrap gap-x-8 gap-y-1 border-t pt-3"
              >
                {person.links.map(({ label, url }) => (
                  <li key={url}>
                    <Action href={url}>{label}</Action>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
