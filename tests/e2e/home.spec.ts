import { test, expect } from "@playwright/test";
const activeStory = '.hero-story[data-active="true"]';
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
    await page.locator(".hero-count").hover();
    await expect(about).toHaveAttribute("aria-expanded", "false");
  }
  await page.getByRole("button", { name: "Next slide" }).click();
  await expect(page.locator(activeStory)).toContainText("Peter Doherty");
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

test.describe("hero carousel", () => {
  test("shares the first screen with the masthead", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero")).toBeVisible();
    const bottom = await page
      .locator(".hero")
      .evaluate((el) => el.getBoundingClientRect().bottom - window.innerHeight);
    expect(Math.abs(bottom)).toBeLessThanOrEqual(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });
  test("steps through all six photographs and wraps both ways", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const next = page.getByRole("button", { name: "Next slide" });
    const titles = new Set<string>();
    for (let i = 1; i <= 6; i++) {
      await expect(page.locator(activeStory)).toHaveAttribute("aria-label", `${i} of 6`);
      titles.add(await page.locator(activeStory + " h2").innerText());
      const photo = page.locator('.hero-photo[data-active="true"] .hero-frame img');
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
      await next.click();
    }
    expect(titles.size).toBe(6);
    await expect(page.locator(activeStory)).toHaveAttribute("aria-label", "1 of 6");
    await page.getByRole("button", { name: "Previous slide" }).click();
    await expect(page.locator(activeStory)).toHaveAttribute("aria-label", "6 of 6");
    await page.keyboard.press("ArrowRight");
    await expect(page.locator(activeStory)).toHaveAttribute("aria-label", "1 of 6");
    await page.getByRole("button", { name: /^Show slide 4/ }).click();
    await expect(page.locator(activeStory)).toHaveAttribute("aria-label", "4 of 6");
    await expect(page.locator(".hero-story[inert]")).toHaveCount(5);
  });
  test("advances by itself, loops, and respects pause", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /^Show slide 6/ }).click();
    await expect(page.locator(activeStory)).toHaveAttribute("aria-label", "6 of 6");
    const progress = page.locator(".hero-progress");
    // The pointer still rests on the controls, which must not stop the loop.
    await expect(progress).toHaveAttribute("data-running", "true");
    await expect(page.locator(activeStory)).toHaveAttribute("aria-label", "1 of 6", {
      timeout: 9000,
    });
    await page.getByRole("button", { name: "Pause slideshow" }).click();
    await page.mouse.move(0, 0);
    await expect(page.getByRole("button", { name: "Play slideshow" })).toBeVisible();
    await expect(progress).toHaveAttribute("data-running", "false");
  });
  test("holds the slide while its link is hovered", async ({ page, isMobile }) => {
    test.skip(isMobile, "needs a mouse");
    await page.goto("/");
    const progress = page.locator(".hero-progress");
    await expect(progress).toHaveAttribute("data-running", "true");
    await page.locator(activeStory + " .hero-detail").hover();
    await expect(progress).toHaveAttribute("data-running", "false");
    await page.mouse.move(400, 300);
    await expect(progress).toHaveAttribute("data-running", "true");
  });
  test("stays still under reduced motion until played", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const play = page.getByRole("button", { name: "Play slideshow" });
    await expect(page.locator(".hero-progress")).toHaveAttribute("data-running", "false");
    await play.click();
    await expect(page.locator(".hero-progress")).toHaveAttribute("data-running", "true");
  });
  test("follows a horizontal swipe", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero-progress")).toHaveAttribute("data-timed", "true");
    await page.locator(".hero").evaluate((el) => {
      const fire = (type: string, clientX: number) =>
        el.dispatchEvent(
          new PointerEvent(type, {
            bubbles: true,
            pointerType: "touch",
            clientX,
            clientY: 300,
          }),
        );
      fire("pointerdown", 300);
      fire("pointerup", 120);
    });
    await expect(page.locator(activeStory)).toHaveAttribute("aria-label", "2 of 6");
  });
});
test("opening sequence plays once and clears itself", async ({ page }) => {
  await page.goto("/", { waitUntil: "commit" });
  await expect(page.locator("#opening")).toBeVisible();
  await expect(page.locator("#opening")).toHaveCount(0, { timeout: 8000 });
  await page.reload();
  await expect(page.locator(".hero")).toBeVisible();
  await expect(page.locator("#opening")).toBeHidden();
});
test("held-back content appears when scrolled to", async ({ page }) => {
  await page.goto("/");
  const gallery = page.locator(".photos");
  await expect(gallery).toHaveAttribute("data-reveal", "waiting");
  await gallery.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 500);
  await expect(gallery).toHaveAttribute("data-reveal", "shown");
  await expect(gallery.locator("button").first()).toHaveCSS("opacity", "1");
});
test("subject coverage lists every group and marks the one being read", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/journal/subject-coverage");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Subject coverage");
  await expect(page.locator(".subject")).toHaveCount(41);
  const index = page.getByRole("navigation", { name: "Subject groups" });
  const social = index.getByRole("link", { name: /^Social Sciences/ });
  await social.click();
  await expect(page).toHaveURL(/#social-sciences$/);
  await expect(page.getByRole("heading", { name: "Social Sciences" })).toBeInViewport();
  await page
    .locator("#social-sciences .subject")
    .nth(4)
    .evaluate((e) => e.scrollIntoView({ block: "center" }));
  await expect(social).toHaveAttribute("aria-current", "location");
});
