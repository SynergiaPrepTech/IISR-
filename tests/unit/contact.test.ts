import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { sendMessage } from "@/features/contact/services/contact.service";
import { officialContactForm } from "@/constants/api-endpoints";

const values = {
  name: " A Reader ",
  email: "reader@example.org",
  subject: "",
  message: "Hello\r\nIISRR",
};
beforeEach(() => {
  vi.stubEnv("CONTACT_FORM_URL", "");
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
test("posts the institute form's own fields and clears the message once sent", async () => {
  const fetch = reply(Response.json({ status: "mail_sent", message: "Thanks" }));
  expect(await sendMessage(values)).toMatchObject({
    status: "sent",
    values: { message: "" },
  });
  const [url, init] = fetch.mock.calls[0];
  expect(url).toBe(officialContactForm);
  expect(init.method).toBe("POST");
  expect(Object.fromEntries(init.body)).toEqual({
    _wpcf7_unit_tag: "wpcf7-f103-p21-o1",
    "your-name": "A Reader",
    "your-email": "reader@example.org",
    "your-subject": "",
    "your-message": "Hello\nIISRR",
  });
});
test("honours a configured endpoint", async () => {
  vi.stubEnv("CONTACT_FORM_URL", "http://localhost:5001/feedback");
  const fetch = reply(Response.json({ status: "mail_sent" }));
  await sendMessage(values);
  expect(fetch.mock.calls[0][0]).toBe("http://localhost:5001/feedback");
});
test("invalid input is never forwarded", async () => {
  const fetch = reply(Response.json({ status: "mail_sent" }));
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
test("maps errors returned by the form to their fields", async () => {
  reply(
    Response.json({
      status: "validation_failed",
      invalid_fields: [{ field: "your-email", message: "Email address seems invalid." }],
    }),
  );
  expect(await sendMessage(values)).toEqual({
    status: "invalid",
    errors: { email: "Email address seems invalid." },
    values,
  });
});
test("only a confirmed email counts as sent, and failures keep the message", async () => {
  for (const status of ["mail_failed", "spam", "aborted"]) {
    reply(Response.json({ status }));
    expect(await sendMessage(values)).toMatchObject({ status: "failed", values });
  }
  reply(new Response(null, { status: 503 }));
  expect(await sendMessage(values)).toMatchObject({ status: "unconfirmed", values });
  reply(new Response()).mockRejectedValue(new DOMException("slow", "TimeoutError"));
  expect(await sendMessage(values)).toMatchObject({ status: "unconfirmed", values });
});
