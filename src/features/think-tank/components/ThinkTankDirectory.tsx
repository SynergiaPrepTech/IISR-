"use client";
import { useRef, useState } from "react";
import { FadeUp } from "@/components/animations/FadeUp";
import { serif } from "@/components/shared/styles";
import type { Person } from "../types/think-tank.types";
import { groupPeople } from "../utils/think-tank.utils";
import { PersonCard } from "./PersonCard";
import { PersonDialog } from "./PersonDialog";
export function ThinkTankDirectory({ people }: { people: Person[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // The last person stays in place while the dialog closes.
  const [selected, setSelected] = useState(people[0]);
  return (
    <>
      <div className="grid gap-[clamp(3rem,5vw,5rem)]">
        {groupPeople(people).map((group) => (
          <section key={group.name} aria-label={group.name}>
            <FadeUp>
              <h2 className={`${serif} text-section mb-7 leading-[1.02] font-normal`}>
                {group.name}
              </h2>
            </FadeUp>
            <ul className="max-laptop:grid-cols-2 max-phone:grid-cols-1 grid grid-cols-3 gap-6">
              {group.people.map((person, i) => (
                <PersonCard
                  key={person.id}
                  person={person}
                  column={i % 3}
                  onOpen={() => {
                    setSelected(person);
                    dialog.current?.showModal();
                  }}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <PersonDialog person={selected} dialog={dialog} />
    </>
  );
}
