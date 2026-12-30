import { afterEach, expect, test, vi } from "vitest";
import { loadGallery } from "@/features/gallery/services/gallery.service";
import { galleryData } from "@/features/gallery/data/gallery.data";
import { groupPhotos, wallSpans } from "@/features/gallery/utils/gallery.utils";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
const photo = (src: string) => ({ src, alt: "Alt", caption: "Caption" });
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
  expect(await loadGallery()).toEqual(galleryData);
  expect(await loadGallery(8)).toHaveLength(8);
  expect(fetch).not.toHaveBeenCalled();
});
test("can use the backend while the rest of the site stays on fixtures", async () => {
  const fetch = api([]);
  vi.stubEnv("HOME_DATA_SOURCE", "mock");
  vi.stubEnv("GALLERY_DATA_SOURCE", "api");
  expect(await loadGallery()).toEqual([]);
  expect(fetch).toHaveBeenCalledOnce();
});
test("reads photographs from the backend in its order", async () => {
  const data = [
    { ...photo("http://localhost:5000/uploads/new.jpg"), category: "Workshops" },
    photo("/images/workshops/017.webp"),
  ];
  const fetch = api(data);
  expect(await loadGallery()).toEqual(data);
  expect(await loadGallery(1)).toEqual(data.slice(0, 1));
  expect(fetch.mock.calls.map(([url]) => url)).toEqual([
    "http://localhost:5000/api/v1/gallery",
    "http://localhost:5000/api/v1/gallery?limit=1",
  ]);
});
test("accepts photographs only from the media address", async () => {
  api([photo("https://media.example.org/iisrr/a.jpg")]);
  await expect(loadGallery()).rejects.toThrow("Invalid response");
  vi.stubEnv("MEDIA_BASE_URL", "https://media.example.org/iisrr/");
  expect(await loadGallery()).toHaveLength(1);
  for (const src of [
    "https://media.example.org/iisrr/../a.jpg",
    "https://media.example.org.evil.test/iisrr/a.jpg",
    "javascript:alert(1)",
  ]) {
    api([photo(src)]);
    await expect(loadGallery()).rejects.toThrow("Invalid response");
  }
});
test("failures never return fixtures", async () => {
  api([], 503);
  await expect(loadGallery()).rejects.toThrow("HTTP 503");
});
test("every wall row is filled", () => {
  for (let count = 2; count < 60; count++) {
    const spans = wallSpans(count);
    expect(spans).toHaveLength(count);
    let row = 0;
    for (const span of spans) {
      row += span;
      expect(row).toBeLessThanOrEqual(12);
      if (row === 12) row = 0;
    }
    expect(row).toBe(0);
  }
});
test("groups by category once there is a choice", () => {
  expect(groupPhotos(galleryData).map((group) => group.name)).toEqual([
    "World Conference",
    "Workshops",
    "Field research",
    "Community programmes",
  ]);
  expect(groupPhotos([{ ...photo("/a"), category: "One" }, photo("/b")])).toEqual([]);
});
