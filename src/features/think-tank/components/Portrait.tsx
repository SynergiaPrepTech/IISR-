import Image from "next/image";
import type { Person } from "../types/think-tank.types";
import { initials } from "../utils/think-tank.utils";
/** The person's photograph, or their initials when none is provided. */
export function Portrait({
  person,
  className,
  sizes,
}: {
  person: Person;
  /** Size, type size and any hover state. */
  className: string;
  sizes: string;
}) {
  return (
    <span
      className={`bg-soft-cream relative grid shrink-0 place-items-center overflow-hidden font-serif tracking-[-0.02em] ${className}`}
    >
      {person.photo ? (
        <Image
          src={person.photo.src}
          alt={person.photo.alt}
          fill
          sizes={sizes}
          className="ease-editorial object-cover object-[50%_25%] transition-[scale] duration-[800ms] group-hover/person:scale-104"
        />
      ) : (
        <span aria-hidden>{initials(person.name)}</span>
      )}
    </span>
  );
}
