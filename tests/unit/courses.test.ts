import { afterEach, expect, test, vi } from "vitest";
import { nextPath, withNext } from "@/features/auth/utils/next-path.utils";
import { applicationSchema } from "@/features/courses/schemas/courses.schema";
import { getCourses, loadCourses } from "@/features/courses/services/courses.service";
import { formatMoney } from "@/utils/formatMoney";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
test("reads courses from the backend and never invents them", async () => {
  const course = { id: "c1", title: "Research Methods", fee: 1500 };
  const fetch = vi
    .fn()
    .mockResolvedValue(Response.json({ success: true, data: [course] }));
  vi.stubGlobal("fetch", fetch);
  vi.stubEnv("NEXT_PUBLIC_ACCOUNT_API_URL", "");
  await expect(loadCourses()).rejects.toThrow();
  expect(fetch).not.toHaveBeenCalled();
  vi.stubEnv("NEXT_PUBLIC_ACCOUNT_API_URL", "http://localhost:8520/api/v1/");
  expect(await loadCourses()).toEqual([course]);
  expect(fetch.mock.calls[0][0]).toBe("http://localhost:8520/api/v1/courses");
});
test("shows a newly published course on the next visit", async () => {
  const first = { id: "c1", title: "Research Methods", fee: 1500 };
  const second = { id: "c2", title: "Statistics", fee: 999.5 };
  const reply = (data: object[]) => Response.json({ success: true, data });
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValueOnce(reply([first]))
      .mockResolvedValueOnce(reply([first, second])),
  );
  vi.stubEnv("NEXT_PUBLIC_ACCOUNT_API_URL", "http://localhost:8520/api/v1");
  expect(await getCourses()).toEqual([first]);
  expect(await getCourses()).toEqual([first, second]);
});
test("checks an application before it is sent", () => {
  const check = (change: object, type = "application/pdf", size = 10) => {
    const file = new File([new Uint8Array(size)], "r", { type });
    const result = applicationSchema.safeParse({
      amountPaid: "1500.50",
      paymentMethod: "upi",
      transactionReference: "UTR1",
      paidOn: "2026-01-15",
      receipt: [file],
      ...change,
    });
    return [...new Set(result.error?.issues.map((issue) => issue.path[0]))];
  };
  expect(check({})).toEqual([]);
  expect(check({ amountPaid: "0" })).toEqual(["amountPaid"]);
  expect(check({ amountPaid: "1,500" })).toEqual(["amountPaid"]);
  expect(check({ paidOn: "" })).toEqual(["paidOn"]);
  expect(check({ paidOn: "2999-01-01" })).toEqual(["paidOn"]);
  expect(check({ receipt: [] })).toEqual(["receipt"]);
  expect(check({}, "text/html")).toEqual(["receipt"]);
  expect(check({}, "image/png", 5 * 1024 * 1024 + 1)).toEqual(["receipt"]);
});
test("signing in only returns to pages on this site", () => {
  expect(withNext("/login", "/courses/c1")).toBe("/login?next=%2Fcourses%2Fc1");
  for (const value of [null, "https://evil.example", "//evil.example", "/\\evil.example"])
    expect(nextPath(value)).toBe("/account");
});
test("shows paise only when there are some", () => {
  expect(formatMoney(150000)).toBe("₹1,50,000");
  expect(formatMoney(999.5)).toBe("₹999.50");
});
