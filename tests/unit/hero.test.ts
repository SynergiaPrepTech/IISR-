import { afterEach, expect, test, vi } from "vitest";
import { homeData } from "@/features/home/data/home.data";
import { getHeroSlides, loadHeroSlides } from "@/features/home/services/hero.service";

vi.mock("next/server", () => ({ connection: async () => {} }));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
function api(data: unknown, status = 200) {
  vi.stubEnv("HERO_DATA_SOURCE", "api");
  vi.stubEnv("API_BASE_URL", "http://localhost:5000/api/v1");
  const fetch = vi.fn(async (url: string) => {
    void url;
    return Response.json({ data }, { status });
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}
const { slides } = homeData;
const uploaded = {
  ...slides[0],
  src: "http://localhost:5000/api/v1/hero-slides/photos/a.webp",
  mobileWide: false,
};

test("the homepage keeps its own slides until the switch is set", async () => {
  const fetch = api([uploaded]);
  vi.stubEnv("HERO_DATA_SOURCE", "");
  vi.stubEnv("HOME_DATA_SOURCE", "api");
  expect(await getHeroSlides(slides)).toBe(slides);
  expect(fetch).not.toHaveBeenCalled();
});
test("reads the slides from the backend in its order", async () => {
  const fetch = api([{ id: "1", ...uploaded }, slides[1]]);
  expect(await getHeroSlides(slides)).toEqual([uploaded, slides[1]]);
  expect(fetch.mock.calls[0][0]).toBe("http://localhost:5000/api/v1/hero-slides");
});
test("a failure or an unusable answer leaves the homepage's own slides", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  for (const [data, status] of [
    [[uploaded], 503],
    [[], 200],
    [[{ ...uploaded, src: "https://evil.test/a.webp" }], 200],
  ] as const) {
    api(data, status);
    await expect(loadHeroSlides()).rejects.toThrow();
    expect(await getHeroSlides(slides)).toBe(slides);
  }
  expect(log).toHaveBeenCalledTimes(3);
});
