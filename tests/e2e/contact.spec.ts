import { test, expect } from "@playwright/test";
// Never submit a valid message here: the default endpoint emails the institute.
test("contact page validates before sending and links back to the homepage", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const posts: string[] = [];
  page.on("request", (r) => {
    if (r.method() === "POST" && new URL(r.url()).pathname === "/contact")
      posts.push(r.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/contact");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Contact the institute",
  );
  const name = page.getByLabel("Your name");
  // Retried because a click before hydration has nothing to handle it.
  await expect(async () => {
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(name).toBeFocused({ timeout: 1000 });
  }).toPass();
  await expect(name).toHaveAccessibleDescription("Enter your name.");
  await name.fill("A Reader");
  await page.getByLabel("Your email").fill("not-an-address");
  await page.getByLabel("Your message").fill("Hello");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByLabel("Your email")).toBeFocused();
  await expect(name).toHaveValue("A Reader");
  await expect(name).not.toHaveAttribute("aria-invalid");
  expect(posts).toEqual([]);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(0);

  const open = page.getByRole("button", { name: "Open menu" });
  if (await open.isVisible()) await open.click();
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link", { name: "Contact" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await nav.getByRole("link", { name: "Gallery", exact: true }).click();
  await expect(page).toHaveURL(/\/#gallery$/);
  await expect(page.locator("#gallery")).toBeInViewport();
  expect(errors).toEqual([]);
});
