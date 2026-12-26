import { afterEach, expect, test, vi } from "vitest";
import { loadHome } from "@/features/home/services/home.service";
import { homeData } from "@/features/home/data/home.data";
import { homeSchema } from "@/features/home/types/home.types";
import { kolkataDate } from "@/utils/formatDate";
import { subjectGroups } from "@/features/journal/data/journal.data";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
test("mock validates without a network request", async () => {
  vi.stubEnv("HOME_DATA_SOURCE", "mock");
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  expect(await loadHome()).toEqual(homeData);
  expect(fetch).not.toHaveBeenCalled();
});
function api(response: Response) {
  vi.stubEnv("HOME_DATA_SOURCE", "api");
  vi.stubEnv("API_BASE_URL", "https://example.org/v1/");
  const fetch = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetch);
  return fetch;
}
test("requests the homepage and normalises chronology", async () => {
  const fetch = api(
    Response.json({
      data: { ...homeData, announcements: homeData.announcements.slice().reverse() },
    }),
  );
  expect(await loadHome()).toEqual(homeData);
  expect(fetch).toHaveBeenCalledWith(
    "https://example.org/v1/homepage",
    expect.objectContaining({ signal: expect.anything() }),
  );
});
test("invalid API payloads and failures never return fixtures", async () => {
  api(Response.json({ data: { ...homeData, slides: [] } }));
  await expect(loadHome()).rejects.toThrow("Invalid response");
  api(new Response(null, { status: 503 }));
  await expect(loadHome()).rejects.toThrow("HTTP 503");
  api(new Response()).mockRejectedValue(new DOMException("slow", "TimeoutError"));
  await expect(loadHome()).rejects.toThrow("timed out");
});
test("rejects unsafe navigation and invalid event durations", () => {
  for (const patch of [{ url: "javascript:alert(1)" }, { end: "2000-01-01" }])
    expect(
      homeSchema.safeParse({ ...homeData, events: [{ ...homeData.events[0], ...patch }] })
        .success,
    ).toBe(false);
  expect(kolkataDate(new Date("2026-06-01T18:30Z"))).toBe("2026-06-02");
});
test("subject coverage keeps all 41 published subjects", () => {
  expect(subjectGroups.map(({ subjects }) => subjects.length)).toEqual([14, 7, 8, 8, 4]);
  expect(new Set(subjectGroups.map(({ id }) => id)).size).toBe(subjectGroups.length);
});
