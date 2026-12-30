import { test, expect } from "@playwright/test";
test("lists the editorial board in its groups", async ({ page }) => {
  await page.goto("/journal/editorial-board");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Editorial board");
  await expect(page.locator(".person")).toHaveCount(24);
  await expect(page.getByRole("heading", { level: 2 }).first()).toHaveText(
    "Editor-in-Chief",
  );
});
