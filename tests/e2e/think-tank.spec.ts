import { test, expect } from "@playwright/test";
test("cards open each person's details, with links where provided", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/think-tank");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Think Tank");
  await expect(page.locator(".person")).toHaveCount(24);

  const withLink = page.getByRole("button", { name: "Prof. (Dr.) T. V. Gopal" });
  const dialog = page.getByRole("dialog", { name: "Prof. (Dr.) T. V. Gopal" });
  await expect(async () => {
    // A slow first click may still have opened it.
    if (!(await dialog.isVisible())) await withLink.click({ timeout: 1000 });
    await expect(dialog).toBeVisible({ timeout: 1000 });
  }).toPass();
  await expect(dialog).toContainText("Coordinator, Centre for Applied Research");
  await expect(dialog.getByRole("link", { name: "Vidwan profile" })).toHaveAttribute(
    "href",
    "https://vidwan.inflibnet.ac.in/profile/57545",
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(withLink).toBeFocused();

  await page.getByRole("button", { name: "Mr. Asoke Motayed" }).press("Enter");
  const plain = page.getByRole("dialog", { name: "Mr. Asoke Motayed" });
  await expect(plain).toContainText("CEO of NexGen Systems Corporation, USA");
  await expect(plain.getByRole("link")).toHaveCount(0);
  await plain.getByRole("button", { name: "Close details" }).click();
  await expect(plain).toBeHidden();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});
test("cards arrive as they are reached", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/think-tank");
  const last = page.locator(".person").last();
  await expect(last).toHaveAttribute("data-reveal", "waiting");
  await expect(last).toHaveCSS("opacity", "0");
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveAttribute("data-reveal", "shown");
  await expect(last).toHaveCSS("opacity", "1");
});
