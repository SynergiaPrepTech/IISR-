import { afterEach, expect, test, vi } from "vitest";
import { thinkTankData } from "@/features/think-tank/data/think-tank.data";
import { loadEditorialBoard } from "@/features/journal/services/journal.service";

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
  expect(await loadEditorialBoard()).toEqual(thinkTankData);
  expect(fetch).not.toHaveBeenCalled();
});
test("can use the backend while the rest of the site stays on fixtures", async () => {
  const fetch = api([]);
  vi.stubEnv("HOME_DATA_SOURCE", "mock");
  vi.stubEnv("MEMBERS_DATA_SOURCE", "api");
  expect(await loadEditorialBoard()).toEqual([]);
  expect(fetch).toHaveBeenCalledOnce();
});
test("reads members from the backend and never falls back to fixtures", async () => {
  const data = [{ id: 1, name: "A", group: "Members", role: "Member", positions: [] }];
  const fetch = api(data);
  expect(await loadEditorialBoard()).toEqual(data);
  expect(fetch.mock.calls[0][0]).toBe("http://localhost:5000/api/v1/editorial-board");
  api([], 503);
  await expect(loadEditorialBoard()).rejects.toThrow("HTTP 503");
});
