import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { z } from "zod";

const base = "https://account.test/api/v1";
const reply = (status: number, body: unknown) => Response.json(body, { status });
const good = (data: unknown) => reply(200, { success: true, message: "Success", data });
const bad = (status: number, code: string, errors: unknown[] = []) =>
  reply(status, { success: false, code, message: code + " message", data: null, errors });
const schema = z.object({ name: z.string() });

let client: typeof import("@/lib/account-client");
let fetch: ReturnType<
  typeof vi.fn<(url: string, init: RequestInit) => Promise<Response>>
>;
const paths = () => fetch.mock.calls.map(([url]) => url.replace(base, ""));
beforeEach(async () => {
  vi.stubEnv("NEXT_PUBLIC_ACCOUNT_API_URL", base + "/");
  vi.resetModules(); // The token is module state.
  fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  client = await import("@/lib/account-client");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("renews an expired token once and repeats the request", async () => {
  client.setAccessToken("old");
  fetch
    .mockResolvedValueOnce(bad(401, "UNAUTHENTICATED"))
    .mockResolvedValueOnce(good({ accessToken: "new" }))
    .mockResolvedValueOnce(good({ name: "A" }));
  expect(await client.accountRequest("/x", schema)).toEqual({ name: "A" });
  expect(paths()).toEqual(["/x", "/auth/refresh", "/x"]);
  expect(fetch.mock.calls[1][1].credentials).toBe("include");
  expect(fetch.mock.calls[2][1]).toMatchObject({
    credentials: "omit",
    headers: { Authorization: "Bearer new" },
  });
});
test("shares one renewal, and tries again when another tab was first", async () => {
  fetch.mockResolvedValueOnce(bad(401, "TOKEN_ALREADY_ROTATED"));
  fetch.mockImplementation(async (url) =>
    url.endsWith("/auth/refresh") ? good({ accessToken: "t" }) : good({ name: "A" }),
  );
  await Promise.all(["/1", "/2"].map((path) => client.accountRequest(path, schema)));
  expect(paths()).toEqual(["/auth/refresh", "/auth/refresh", "/1", "/2"]);
});
test("a refused session ends it, but a dropped connection does not", async () => {
  const ended = vi.fn();
  client.onSessionEnd(ended);
  fetch.mockRejectedValueOnce(new TypeError("offline"));
  await expect(client.accountRequest("/x", schema)).rejects.toThrow(/did not answer/);
  expect(ended).not.toHaveBeenCalled();
  fetch.mockResolvedValueOnce(bad(401, "INVALID_REFRESH_TOKEN"));
  await expect(client.accountRequest("/x", schema)).rejects.toMatchObject({
    status: 401,
  });
  expect(ended).toHaveBeenCalledOnce();
});
test("a form is sent without a content type, and field errors come back", async () => {
  client.setAccessToken("t");
  fetch.mockResolvedValueOnce(
    bad(400, "VALIDATION_FAILED", [{ field: "receipt", message: "Too large" }]),
  );
  const body = new FormData();
  await expect(client.accountRequest("/x", schema, { body })).rejects.toMatchObject({
    message: "VALIDATION_FAILED message",
    fields: { receipt: "Too large" },
  });
  const init = fetch.mock.calls[0][1];
  expect(init.body).toBe(body);
  expect(init.headers).not.toHaveProperty("Content-Type");
});
