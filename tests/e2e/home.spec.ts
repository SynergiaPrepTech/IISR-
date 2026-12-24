import { test, expect } from "@playwright/test";
test("navigation, focus and gallery", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCSS("animation-name", "none");
  const open = page.getByRole("button", { name: "Open menu" });
  const mobile = await open.isVisible();
  if (mobile) await open.click();
  const about = page.getByRole("button", { name: "About", exact: true });
  await about.press("Enter");
  await expect(about).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "The institute", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(about).toBeFocused();
  if (mobile) {
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
  } else {
    await about.hover();
    await expect(about).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("link", { name: "The institute", exact: true }).hover();
    await expect(about).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("heading", { level: 1 }).hover({ position: { x: 10, y: 10 } });
    await expect(about).toHaveAttribute("aria-expanded", "false");
  }
  await page.getByRole("button", { name: "Next photograph" }).click();
  await expect(page.locator(".controls")).toContainText("Purulia");
  const photo = page.getByRole("button", { name: /Enlarge/ }).first();
  await photo.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("2 /");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("1 /");
  await page.keyboard.press("Escape");
  await expect(photo).toBeFocused();
  expect(
    await page.evaluate(() =>
      [...document.links]
        .filter((a) => a.hash && !document.getElementById(a.hash.slice(1)))
        .map((a) => a.href),
    ),
  ).toEqual([]);
  expect(errors).toEqual([]);
});
