import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { aimsPhoto, objectiveChapters } from "@/features/about/data/about.data";
test("all sixteen aims keep their official order", () => {
  expect(
    objectiveChapters.flatMap(({ objectives }) => objectives.map((o) => o.numeral)),
  ).toEqual("i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi".split(" "));
  expect(new Set(objectiveChapters.map(({ id }) => id)).size).toBe(
    objectiveChapters.length,
  );
});
test("photographs are bundled", () => {
  const photos = [aimsPhoto, ...objectiveChapters.flatMap(({ photo }) => photo ?? [])];
  for (const { src } of photos) expect(existsSync("public" + src)).toBe(true);
});
