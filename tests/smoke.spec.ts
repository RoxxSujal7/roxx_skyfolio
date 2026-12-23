import { expect, test } from "@playwright/test";

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

for (const route of ["/", "/resume"] as const) {
  for (const vp of viewports) {
    test(`no horizontal overflow on ${route} at ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);
    });
  }
}

test("project dialogs open and close cleanly", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const firstCard = page.locator(".postcard").first();
  await firstCard.scrollIntoViewIfNeeded();
  await firstCard.click();

  const dialog = page.locator(".project-dialog[open]");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".project-features li")).not.toHaveCount(0);

  await dialog.locator(".project-close").click();
  await expect(dialog).toHaveCount(0);
});

test("command palette keyboard navigation, wrap, focus return, and mouse hover", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  // Rest the mouse over the center of the viewport where the dialog list opens.
  await page.mouse.move(720, 360);

  const workLink = page.locator('nav.site-nav > a[href="#work"]');
  await workLink.focus();

  await page.keyboard.press("Control+k");

  const dialog = page.locator(".cmd-dialog[open]");
  await expect(dialog).toBeVisible();

  const input = dialog.locator('input[role="combobox"]');
  await expect(input).toBeFocused();

  const optionIds = await dialog.locator('[role="option"]').evaluateAll((els) => els.map((e) => e.id));
  expect(optionIds.length).toBe(15);
  expect(new Set(optionIds).size).toBe(15);

  // Row 1 must stay selected even with the mouse resting over the list.
  await expect(input).toHaveAttribute("aria-activedescendant", optionIds[0]);
  await expect(dialog.locator('[role="status"]')).toContainText("1 of 15");

  // One ArrowUp wraps 1 -> 15; one ArrowDown wraps 15 -> 1.
  await page.keyboard.press("ArrowUp");
  await expect(input).toHaveAttribute("aria-activedescendant", optionIds[14]);
  await expect(dialog.locator('[role="status"]')).toContainText("15 of 15");

  await page.keyboard.press("ArrowDown");
  await expect(input).toHaveAttribute("aria-activedescendant", optionIds[0]);
  await expect(dialog.locator('[role="status"]')).toContainText("1 of 15");

  // Escape closes and returns focus to the previously focused element.
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(workLink).toBeFocused();
});

test("resume PDF loads", async ({ request }) => {
  const response = await request.get("/Sujal-Kumar-Resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  const body = await response.body();
  expect(body.subarray(0, 5).toString("latin1")).toBe("%PDF-");
});

const caseStudies = [
  { id: "ambedkar-archive", title: "Ambedkar Archive" },
  { id: "udaan-2026", title: "UDAAN 2026" },
  { id: "technoriti-27", title: "TECHNORITI '27" },
] as const;

for (const study of caseStudies) {
  for (const vp of viewports) {
    test(`case study /work/${study.id} loads with no overflow at ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      const res = await page.goto(`/work/${study.id}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toContainText(study.title);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);
    });
  }
}

test("project dialog links to its case study and back link works", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const firstCard = page.locator(".postcard").first();
  await firstCard.scrollIntoViewIfNeeded();
  await firstCard.click();

  const dialog = page.locator(".project-dialog[open]");
  await expect(dialog).toBeVisible();
  const caseLink = dialog.getByRole("link", { name: "Read case study" });
  await expect(caseLink).toBeVisible();
  await caseLink.click();

  await expect(page).toHaveURL(/\/work\/ambedkar-archive$/);
  await expect(page.locator("h1")).toContainText("Ambedkar Archive");

  const backLink = page.getByRole("link", { name: /Selected work/i });
  await backLink.focus();
  await expect(backLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/#work$/);
});

test("sitemap includes case studies and all internal links resolve", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const xml = await res.text();
  for (const study of caseStudies) {
    expect(xml).toContain(`/work/${study.id}`);
  }
  for (const path of ["/", "/resume", "/work/ambedkar-archive", "/work/udaan-2026", "/work/technoriti-27"]) {
    const check = await request.get(path);
    expect(check.status()).toBe(200);
  }
});

test("security headers, Person JSON-LD, and 404 page", async ({ page, request }) => {
  const res = await request.get("/");
  const headers = res.headers();
  expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-frame-options"]).toBe("DENY");

  await page.goto("/");
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(raw ?? "{}")).toMatchObject({ "@type": "Person", name: "Sujal Kumar" });

  for (const vp of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(vp);
    const nf = await page.goto("/this-route-does-not-exist");
    expect(nf?.status()).toBe(404);
    await expect(page.locator('[data-testid="not-found-page"]')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  }
});
