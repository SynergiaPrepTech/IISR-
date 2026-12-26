import type { Person } from "../types/think-tank.types";

/** People by board, in the order boards first appear. */
export function groupPeople(people: Person[]) {
  return [...new Set(people.map(({ group }) => group))].map((name) => ({
    name,
    people: people.filter(({ group }) => group === name),
  }));
}

/** First and last initials, leaving out titles such as “Prof. (Dr.)”. */
export function initials(name: string) {
  const words = name
    .replace(/^(?:\(?(?:Prof|Dr|Mr|Mrs|Ms|Shri|Sri|Smt)\b\.?\)?\s*)+/i, "")
    .split(/[\s.]+/)
    .filter(Boolean);
  const ends = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return ends.map((word) => [...word][0].toUpperCase()).join("");
}
