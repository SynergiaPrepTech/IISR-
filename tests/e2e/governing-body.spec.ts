import { test, expect } from "@playwright/test";
test("lists the governing body and opens each member's details", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about/governing-body");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Governing body");
  await expect(page.locator(".person")).toHaveCount(7);
  await expect(page.locator(".person").first()).toContainText("President-cum-Director");
  await expect(page.locator(".person").nth(2)).toContainText("AD");
  const card = page.getByRole("button", { name: "Prof. (Dr.) Asit Kumar Das" });
  const dialog = page.getByRole("dialog", { name: "Prof. (Dr.) Asit Kumar Das" });
  await expect(async () => {
    // A slow first click may still have opened it.
    if (!(await dialog.isVisible())) await card.click({ timeout: 1000 });
    await expect(dialog).toBeVisible({ timeout: 1000 });
  }).toPass();
  const portrait = dialog.getByRole("img", { name: "Prof. (Dr.) Asit Kumar Das" });
  await expect
    .poll(() => portrait.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  await expect(dialog).toContainText("Former Dean (SW), University of Kalyani");
  await expect(dialog.getByRole("link", { name: "Personal website" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});
