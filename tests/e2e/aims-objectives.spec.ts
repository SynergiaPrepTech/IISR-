import { test, expect } from "@playwright/test";
const url = "/about/aims-objectives";
test("lists every aim and links to each chapter", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Aims & objectives");
  await expect(page.locator(".objective")).toHaveCount(16);
  const index = page.getByRole("navigation", { name: "Chapters" });
  await expect(index.getByRole("link")).toHaveCount(6);
  const health = index.getByRole("link", { name: /^Health and relief/ });
  await health.click();
  await expect(page).toHaveURL(/#health-relief$/);
  const heading = page.getByRole("heading", { name: "Health and relief" });
  await expect(heading).toBeInViewport();
  // The sticky masthead must not cover the heading.
  const masthead = await page.locator("header").first().boundingBox();
  const box = await heading.boundingBox();
  expect(box!.y).toBeGreaterThanOrEqual(masthead!.y + masthead!.height - 1);
  await page
    .locator("#objective-viii")
    .evaluate((e) => e.scrollIntoView({ block: "center" }));
  await expect(health).toHaveAttribute("aria-current", "location");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});
test("aims arrive as they are reached", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(url);
  const last = page.locator(".objective [data-reveal]").last();
  await expect(last).toHaveAttribute("data-reveal", "waiting");
  await expect(last).toHaveCSS("opacity", "0");
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveAttribute("data-reveal", "shown");
  await expect(last).toHaveCSS("opacity", "1");
});
test("everything is readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(url);
  await expect(page.locator(".objective [data-reveal]").last()).toHaveCSS("opacity", "1");
  await context.close();
});
