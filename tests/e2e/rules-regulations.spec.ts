import { test, expect } from "@playwright/test";
const url = "/about/rules-regulations";
test("lists the rules and links to each chapter", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rules & regulations");
  await expect(page.locator(".clause")).toHaveCount(15);
  const index = page.getByRole("navigation", { name: "Chapters" });
  await expect(index.getByRole("link")).toHaveCount(4);
  const types = index.getByRole("link", { name: /^Types of membership/ });
  await types.click();
  await expect(page).toHaveURL(/#types-of-membership$/);
  await expect(
    page.getByRole("heading", { name: "Types of membership" }),
  ).toBeInViewport();
  await page
    .locator("#types-of-membership-ii")
    .evaluate((e) => e.scrollIntoView({ block: "center" }));
  await expect(types).toHaveAttribute("aria-current", "location");
  await expect(
    page.getByRole("link", { name: "Ask for the full rules" }),
  ).toHaveAttribute("href", "/contact");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});
test("rules arrive as they are reached", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(url);
  const last = page.locator(".clause [data-reveal]").last();
  await expect(last).toHaveAttribute("data-reveal", "waiting");
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveAttribute("data-reveal", "shown");
  await expect(last).toHaveCSS("opacity", "1");
});
