import { afterEach, expect, test, vi } from "vitest";
import { loadThinkTank } from "@/features/think-tank/services/think-tank.service";
import { thinkTankData } from "@/features/think-tank/data/think-tank.data";
import { groupPeople, initials } from "@/features/think-tank/utils/think-tank.utils";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
const person = {
  id: 1,
  name: "Dr. A. Person",
  group: "Editors",
  positions: ["Professor"],
};
function api(data: unknown, status = 200) {
  vi.stubEnv("HOME_DATA_SOURCE", "api");
  vi.stubEnv("API_BASE_URL", "http://localhost:5000/api/v1");
  const fetch = vi.fn(async (url: string) => {
    void url;
    return Response.json({ data }, { status });
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}
test("mock mode makes no request", async () => {
  vi.stubEnv("HOME_DATA_SOURCE", "mock");
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  expect(await loadThinkTank()).toEqual(thinkTankData);
  expect(new Set(thinkTankData.map(({ id }) => id)).size).toBe(thinkTankData.length);
  expect(fetch).not.toHaveBeenCalled();
});
test("reads people from the backend, with or without the optional details", async () => {
  const data = [
    {
      ...person,
      role: "Convener",
      biography: "Biography",
      photo: { src: "http://localhost:5000/uploads/a.jpg", alt: "Dr. A. Person" },
      links: [{ label: "Website", url: "https://example.org/" }],
    },
    { ...person, id: "b", photo: null, links: null, biography: null, role: null },
    person,
  ];
  const fetch = api(data);
  expect(await loadThinkTank()).toEqual(data);
  expect(fetch.mock.calls[0][0]).toBe("http://localhost:5000/api/v1/think-tank");
});
test("rejects unsafe links and photographs", async () => {
  api([{ ...person, links: [{ label: "Bad", url: "javascript:alert(1)" }] }]);
  await expect(loadThinkTank()).rejects.toThrow("Invalid response");
  api([{ ...person, photo: { src: "https://evil.test/a.jpg", alt: "A" } }]);
  await expect(loadThinkTank()).rejects.toThrow("Invalid response");
});
test("failures never return fixtures", async () => {
  api([], 503);
  await expect(loadThinkTank()).rejects.toThrow("HTTP 503");
});
test("groups people in the order received", () => {
  expect(groupPeople(thinkTankData).map((g) => [g.name, g.people.length])).toEqual([
    ["Editor-in-Chief", 1],
    ["Advisory board", 10],
    ["Editors", 13],
  ]);
});
test("initials leave out titles", () => {
  expect(initials("Prof. (Dr.) Asit Kumar Das")).toBe("AD");
  expect(initials("Prof. (Dr.) S.N. Pathan")).toBe("SP");
  expect(initials("Dr. Drew")).toBe("D");
  expect(initials("Mr. Asoke Motayed")).toBe("AM");
  expect(initials("Sri Amitava Das")).toBe("AD");
  expect(initials("Mrs Paramita Chakraborty")).toBe("PC");
});
