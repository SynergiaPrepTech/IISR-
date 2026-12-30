import { afterEach, expect, test, vi } from "vitest";
import { governingBodyData } from "@/features/about/data/governing-body.data";
import { loadGoverningBody } from "@/features/about/services/about.service";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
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
  expect(await loadGoverningBody()).toEqual(governingBodyData);
  expect(fetch).not.toHaveBeenCalled();
});
test("can use the backend while the rest of the site stays on fixtures", async () => {
  const fetch = api([]);
  vi.stubEnv("HOME_DATA_SOURCE", "mock");
  vi.stubEnv("MEMBERS_DATA_SOURCE", "api");
  expect(await loadGoverningBody()).toEqual([]);
  expect(fetch).toHaveBeenCalledOnce();
});
test("reads members from the backend and never falls back to fixtures", async () => {
  const data = [{ id: 1, name: "A", group: "Members", role: "Member", positions: [] }];
  const fetch = api(data);
  expect(await loadGoverningBody()).toEqual(data);
  expect(fetch.mock.calls[0][0]).toBe("http://localhost:5000/api/v1/governing-body");
  api([], 503);
  await expect(loadGoverningBody()).rejects.toThrow("HTTP 503");
});
