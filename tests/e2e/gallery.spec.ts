import { test, expect } from "@playwright/test";
test("homepage leads to the gallery, which filters and enlarges photographs", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".photos > button")).toHaveCount(8);
  await page.getByRole("link", { name: "Full gallery" }).click();
  await expect(page).toHaveURL(/\/gallery$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Photo gallery");
  const tiles = page.locator(".tile");
  // The photographs stream in after the heading.
  await expect(tiles.first()).toBeVisible();
  const all = await tiles.count();
  expect(all).toBeGreaterThan(8);
  const photo = await tiles.first().locator("img").boundingBox();
  expect(photo?.width).toBeGreaterThan(200);

  const filter = page.getByRole("button", { name: /^World Conference/ });
  await expect(async () => {
    await filter.click();
    await expect(filter).toHaveAttribute("aria-pressed", "true", { timeout: 1000 });
  }).toPass();
  const some = await tiles.count();
  expect(some).toBeLessThan(all);
  await expect(page.getByText(`World Conference: ${some} shown`)).toBeAttached();

  await tiles.first().click();
  const dialog = page.getByRole("dialog", { name: "Photo gallery" });
  await expect(dialog).toContainText(`1 / ${some}`);
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText(`${some} / ${some}`);
  await page.keyboard.press("Escape");
  await expect(tiles.first()).toBeFocused();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});
