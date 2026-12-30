import { formatDate } from "@/utils/formatDate";
import type { Course } from "../types/courses.types";
const levels = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};
const modes = {
  online: "Online",
  offline: "In person",
  hybrid: "Online and in person",
};
/** What is known about how a course runs, as [name, value]. The rest is left out. */
export function courseFacts({ institute, level, mode, duration, startDate }: Course) {
  const facts: [string, string | null | undefined][] = [
    ["Offered by", institute?.name],
    ["Level", level && levels[level]],
    ["How it is taught", mode && modes[mode]],
    ["Duration", duration],
    ["Starts", startDate && formatDate(startDate)],
  ];
  return facts.filter((fact): fact is [string, string] => Boolean(fact[1]));
}
