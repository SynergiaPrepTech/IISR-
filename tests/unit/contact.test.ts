import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { sendMessage } from "@/features/contact/services/contact.service";

const values = {
  name: " A Reader ",
  email: "reader@example.org",
  subject: "",
  message: "Hello\r\nIISRR",
};
beforeEach(() => {
  vi.stubEnv("HOME_DATA_SOURCE", "api");
  vi.stubEnv("API_BASE_URL", "http://localhost:5000/api/v1/");
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
function reply(response: Response) {
  const fetch = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetch);
  return fetch;
}
test("posts JSON to the backend and clears the message once stored", async () => {
  const fetch = reply(Response.json({ data: { id: "m1" } }, { status: 201 }));
  expect(await sendMessage(values)).toMatchObject({
    status: "sent",
    values: { message: "" },
  });
  const [url, init] = fetch.mock.calls[0];
  expect(url).toBe("http://localhost:5000/api/v1/contact");
  expect(init.method).toBe("POST");
  expect(init.headers).toEqual({
    Accept: "application/json",
    "Content-Type": "application/json",
  });
  expect(JSON.parse(init.body)).toEqual({
    name: "A Reader",
    email: "reader@example.org",
    subject: "",
    message: "Hello\nIISRR",
  });
});
test("without a backend nothing is sent or reported as sent", async () => {
  vi.stubEnv("HOME_DATA_SOURCE", "mock");
  const fetch = reply(Response.json({ data: { id: 1 } }));
  expect(await sendMessage(values)).toMatchObject({ status: "unavailable", values });
  expect(fetch).not.toHaveBeenCalled();
});
test("can use the backend while the rest of the site stays on fixtures", async () => {
  vi.stubEnv("HOME_DATA_SOURCE", "mock");
  vi.stubEnv("CONTACT_DATA_SOURCE", "api");
  const fetch = reply(Response.json({ data: { id: "m1" } }, { status: 201 }));
  expect(await sendMessage(values)).toMatchObject({ status: "sent" });
  expect(fetch).toHaveBeenCalledOnce();
});
test("invalid input is never forwarded", async () => {
  const fetch = reply(Response.json({ data: { id: 1 } }));
  const state = await sendMessage({
    name: " ",
    email: "nope",
    subject: "",
    message: "x".repeat(2001),
  });
  expect(state.status).toBe("invalid");
  expect(Object.keys(state.errors)).toEqual(["name", "email", "message"]);
  expect(fetch).not.toHaveBeenCalled();
});
test("shows the backend's field errors", async () => {
  reply(
    Response.json(
      {
        error: { message: "Invalid", fields: { email: "Address rejected.", other: "x" } },
      },
      { status: 422 },
    ),
  );
  expect(await sendMessage(values)).toEqual({
    status: "invalid",
    errors: { email: "Address rejected." },
    values,
  });
});
test("only a stored message counts as sent, and failures keep the message", async () => {
  for (const status of [400, 422, 429]) {
    reply(Response.json({ error: { message: "No" } }, { status }));
    expect(await sendMessage(values)).toMatchObject({ status: "failed", values });
  }
  for (const response of [new Response(null, { status: 503 }), Response.json({})]) {
    reply(response);
    expect(await sendMessage(values)).toMatchObject({ status: "unconfirmed", values });
  }
  reply(new Response()).mockRejectedValue(new DOMException("slow", "TimeoutError"));
  expect(await sendMessage(values)).toMatchObject({ status: "unconfirmed", values });
});
