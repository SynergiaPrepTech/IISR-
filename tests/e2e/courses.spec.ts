import { expect, test, type Page } from "@playwright/test";
const api = "http://localhost:4010/api/v1";
const receipt = {
  name: "r.pdf",
  mimeType: "application/pdf",
  buffer: Buffer.from("%PDF"),
};
/** Answers for the browser, as the backend gives them. */
async function backend(page: Page, signedIn: boolean) {
  const sent: string[] = [];
  let items: object[] = [];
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
    if (path === "/enrollments") {
      sent.push(request.headers()["content-type"]);
      const item = {
        id: "e1",
        status: "pending",
        course: { id: "c1", title: "Research Methods" },
        payment: { amountPaid: 1500, transactionReference: "UTR-1" },
        rejectionReason: null,
        createdAt: "2026-01-16T10:00:00.000Z",
      };
      items = [item];
      return good(item);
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
