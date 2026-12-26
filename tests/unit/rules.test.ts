import { expect, test } from "vitest";
import { ruleChapters } from "@/features/about/data/rules.data";
test("every rule keeps its official number", () => {
  const official = "i ii iii iv v vi vii viii".split(" ");
  expect(ruleChapters.map(({ clauses }) => clauses.length)).toEqual([8, 3, 4, 0]);
  for (const { clauses, text } of ruleChapters) {
    expect(clauses.map(({ numeral }) => numeral)).toEqual(
      official.slice(0, clauses.length),
    );
    expect(clauses.length > 0 || !!text).toBe(true);
  }
});
