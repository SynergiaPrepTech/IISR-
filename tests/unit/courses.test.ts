import { afterEach, expect, test, vi } from "vitest";
import { nextPath, withNext } from "@/features/auth/utils/next-path.utils";
import { applicationSchema } from "@/features/courses/schemas/courses.schema";
import {
  getCourse,
  getCourses,
  loadCourses,
} from "@/features/courses/services/courses.service";
import { courseFacts } from "@/features/courses/utils/course-facts.utils";
import { formatFileSize } from "@/utils/formatFileSize";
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
test("tells a course that is gone from one that did not load", async () => {
  const course = { id: "c1", title: "Research Methods", fee: 1500, keyKnowledge: ["A"] };
  vi.stubEnv("NEXT_PUBLIC_ACCOUNT_API_URL", "http://localhost:8520/api/v1");
  const answer = (status: number, data: unknown = null) =>
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ data }, { status })),
    );
  answer(200, course);
  expect(await getCourse("c1")).toEqual(course);
  for (const status of [400, 404]) {
    answer(status);
    expect(await getCourse("c1")).toBeUndefined();
  }
  answer(503);
  expect(await getCourse("c1")).toBeNull();
});
test("names only the facts that were given", () => {
  const course = { id: "c1", title: "Ethics", fee: 1, duration: null };
  expect(courseFacts(course)).toEqual([]);
  expect(courseFacts({ ...course, mode: "offline", startDate: "2027-02-01" })).toEqual([
    ["How it is taught", "In person"],
    ["Starts", "1 February 2027"],
  ]);
});
test("writes the size of a file", () => {
  expect([10, 2048, 1.5 * 1024 * 1024].map(formatFileSize)).toEqual([
    "1 KB",
    "2 KB",
    "1.5 MB",
  ]);
});
