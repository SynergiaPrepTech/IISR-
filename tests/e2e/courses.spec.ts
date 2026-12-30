import { expect, test, type Page } from "@playwright/test";
const api = "http://localhost:4010/api/v1";
const receipt = {
  name: "r.pdf",
  mimeType: "application/pdf",
  buffer: Buffer.from("%PDF"),
};
/** Answers for the browser, as the backend gives them. */
async function backend(page: Page, signedIn: boolean, status?: "pending" | "approved") {
  const sent: string[] = [];
  const application = {
    id: "e1",
    status: status ?? "pending",
    course: { id: "c1", title: "Research Methods" },
    payment: { amountPaid: 1500, transactionReference: "UTR-1" },
    rejectionReason: null,
    createdAt: "2026-01-16T10:00:00.000Z",
  };
  let items: object[] = status ? [application] : [];
  await page.route(api + "/**", async (route) => {
    const request = route.request();
    const headers = {
      "Access-Control-Allow-Origin": "http://localhost:3000",
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Headers": "authorization,content-type",
    };
    const good = (data: unknown) =>
      route.fulfill({ headers, json: { success: true, message: "Success", data } });
    if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
    const path = request.url().replace(api, "");
    if (path === "/auth/refresh" && !signedIn)
      return route.fulfill({
        status: 401,
        headers,
        json: { success: false, code: "UNAUTHENTICATED", message: "Sign in", data: null },
      });
    if (path === "/auth/register") return good({ challengeId: "ch1" });
    if (path === "/auth/register/verify") signedIn = true;
    if (path === "/auth/logout") {
      signedIn = false;
      return good(null);
    }
    if (path === "/auth/me")
      return good({
        id: "u1",
        fullName: "Asha Test",
        email: "asha@example.test",
        roles: [],
      });
    if (path === "/enrollments/me") return good(items);
    if (path.startsWith("/courses/c1/notes")) sent.push(path);
    if (path === "/courses/c1/notes")
      return good([{ id: "n1", title: "Week 1", size: 2048 }]);
    if (path === "/courses/c1/notes/n1/file")
      return route.fulfill({ headers, contentType: "application/pdf", body: "%PDF" });
    if (path === "/enrollments") {
      sent.push(request.headers()["content-type"]);
      items = [application];
      return good(application);
    }
    return good({ accessToken: "t" });
  });
  return sent;
}
const fits = async (page: Page) =>
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(0);

test("a visitor registers and returns to the course", async ({ page }) => {
  await backend(page, false);
  await page.goto("/courses");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Courses");
  await fits(page);
  await page.getByRole("link", { name: /Research Methods/ }).click();
  await page.getByRole("link", { name: "Create an account" }).click();
  await page.getByLabel("Full name").fill("Asha Test");
  await page.getByLabel("Email").fill("asha@example.test");
  await page.getByLabel("Password").fill("long enough");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("6-digit code").fill("123456");
  await page.getByRole("button", { name: "Create the account" }).click();
  await expect(page).toHaveURL(/\/courses\/c1$/);
  await expect(page.getByText("Applying as asha@example.test")).toBeVisible();
});
test("an application needs a receipt, then appears in the account", async ({ page }) => {
  const sent = await backend(page, true);
  await page.goto("/courses/c1");
  const send = page.getByRole("button", { name: "Send application" });
  await send.click();
  await expect(page.getByText("Choose the receipt file.")).toBeVisible();
  await fits(page);
  expect(sent).toEqual([]);
  await page.getByLabel("Amount paid").fill("1500");
  await page.getByLabel("Transaction reference").fill("UTR-1");
  await page.getByLabel("Date of payment").fill("2026-01-15");
  await page.getByLabel("Payment receipt").setInputFiles(receipt);
  await send.click();
  await expect(page.getByText("Your application has been sent")).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0]).toContain("multipart/form-data; boundary=");
  await page.getByRole("link", { name: "See my applications" }).click();
  await expect(page.getByText("Waiting for a decision")).toBeVisible();
  await fits(page);
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByText("Sign in to see your course applications.")).toBeVisible();
});
test("a visitor reads every detail, but has to sign in for the notes", async ({
  page,
}) => {
  const sent = await backend(page, false);
  await page.goto("/courses");
  await expect(page.getByText("Design a study and write it up.")).toBeVisible();
  await page.goto("/courses/c1");
  await expect(page).toHaveTitle(/^Research Methods/);
  for (const text of [
    "Week 1: sampling.",
    "Design a survey",
    "Bring a laptop",
    "Graduates in any subject.",
    "Asha Rao",
    "Dr Guest",
    "Test Institute",
    "8 weeks",
    "1 February 2027",
    "Language",
  ])
    await expect(page.getByText(text).first()).toBeVisible();
  await fits(page);
  await expect(page.getByText("Week 1", { exact: true })).toHaveCount(0);
  await page.getByRole("link", { name: "Sign in to see the notes" }).click();
  await expect(page).toHaveURL(/\/login\?next=%2Fcourses%2Fc1%23course-notes$/);
  expect(sent).toEqual([]);
});
test("the notes stay closed until the application is approved", async ({ page }) => {
  const sent = await backend(page, true, "pending");
  await page.goto("/courses/c1");
  await expect(page.getByText("once the institute has approved")).toBeVisible();
  expect(sent).toEqual([]);
});
test("an enrolled person downloads the notes", async ({ page }) => {
  await backend(page, true, "approved");
  await page.goto("/account");
  await page.getByRole("link", { name: "Open the course notes" }).click();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download Week 1" }).click();
  expect((await download).suggestedFilename()).toBe("Week 1.pdf");
  await fits(page);
});
test("a course that does not exist is not found", async ({ page }) => {
  await backend(page, false);
  await page.goto("/courses/c404");
  await expect(page.getByText("Research Methods")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Send application" })).toHaveCount(0);
});
