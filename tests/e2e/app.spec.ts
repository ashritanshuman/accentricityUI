import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "tablet-1024", width: 1024, height: 768 },
  { name: "tablet-768", width: 768, height: 900 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-360", width: 360, height: 800 },
];

test.describe("Open UI Library End-to-End & Responsive Verification", () => {
  test("core routes render with zero console or page errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    for (const route of [
      "/",
      "/components",
      "/categories/buttons",
      "/categories/hero-section",
      "/components/add-to-cart-button",
      "/components/marketing-hero-section",
      "/components/otp-boxed-input",
      "/components/phone",
      "/templates",
      "/templates/saasly",
      "/templates/buildify",
      "/devices",
      "/playground",
      "/about",
    ]) {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test("AddToCartButton interactive cycle & PlaygroundStage surface switch work", async ({ page }) => {
    await page.goto("/components/add-to-cart-button", { waitUntil: "networkidle" });
    const cartBtn = page.locator('[data-slot="add-to-cart-button"]');
    await expect(cartBtn).toBeVisible();
    await cartBtn.click();
    await expect(cartBtn).toHaveAttribute("data-phase", "loading");
    await expect(cartBtn).toHaveAttribute("data-phase", "added", { timeout: 3000 });

    await page.getByRole("button", { name: "dark" }).click();
    await page.getByRole("tab", { name: "utils.ts" }).click();
    await expect(page.getByText(/twMerge/).first()).toBeVisible();
  });

  test("soft-ui-button playground accentColor emits zero React console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/components/soft-ui-button", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Set accent color Teal" }).click();
    await page.getByLabel("Border radius").selectOption("full");
    await expect(page.getByRole("button", { name: "Neumorphic" })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("Ctrl+K global search blurs full viewport and navigates to a component", async ({ page }) => {
    await page.goto("/components");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "Search components" });
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    const vp = page.viewportSize()!;
    expect(box?.width).toBeGreaterThanOrEqual(vp.width);
    expect(box?.height).toBeGreaterThanOrEqual(vp.height);
    const backdropFilter = await dialog.evaluate((el) => getComputedStyle(el).backdropFilter);
    expect(backdropFilter).toContain("blur(");

    const input = page.getByLabel("Search components query");
    await expect(input).toBeVisible();
    await input.fill("pomodoro");
    await page.getByRole("option", { name: /Pomodoro/i }).first().click();
    await expect(page).toHaveURL(/\/components\/pomodoro/);
  });

  test("homepage hero section fills 100vh on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const hero = page.getByRole("region", { name: "Hero" });
    await expect(hero).toBeVisible();
    const box = await hero.boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(900);
  });

  test("GSAP ScrollSmoother and reveal animations work across page", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("#smooth-wrapper")).toBeVisible();
    await expect(page.locator("#smooth-content")).toBeVisible();

    await page.mouse.wheel(0, 2200);
    await page.waitForTimeout(600);
    const transform = await page
      .locator("#smooth-content")
      .evaluate((el) => getComputedStyle(el).transform);
    expect(transform).not.toBe("none");

    const faq = page.getByText("Common questions");
    await faq.scrollIntoViewIfNeeded();
    await expect(faq.locator("xpath=ancestor::*[@data-reveal][1]")).toHaveAttribute(
      "data-reveal",
      "visible",
    );
  });

  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow at ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of ["/", "/components", "/components/add-to-cart-button", "/templates", "/templates/saasly", "/devices"]) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow, `Overflow detected on ${route} at ${vp.width}px`).toBe(false);
      }
    });
  }

  test("templates directory filters and /templates/saasly preview + code viewer work", async ({ page }) => {
    await page.goto("/templates");
    await expect(page.getByText(/42 \/ 42 shown/)).toBeVisible();
    await page.getByRole("button", { name: "E-Commerce" }).click();
    await expect(page.getByText("Maison — Luxury E-Commerce Boutique")).toBeVisible();

    await page.goto("/templates/saasly", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: "SaaSly — Modern SaaS App" })).toBeVisible();
    await page.getByRole("tab", { name: "Source Code" }).click();
    await page.getByRole("tab", { name: "saasly.jsx" }).click();
    await expect(page.getByText(/WebsiteTemplateShell/).first()).toBeVisible();
  });

  test("new PrebuiltUI component dynamic variant switching & category live previews work cleanly", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/categories/buttons", { waitUntil: "networkidle" });
    await expect(page.getByText("Flat Edge Buttons").first()).toBeVisible();
    await expect(page.getByText("Glowing Button with Hover effect").first()).toBeVisible();

    await page.goto("/categories/card", { waitUntil: "networkidle" });
    await expect(page.getByText("Flip Hover Card").first()).toBeVisible();

    await page.goto("/components/marketing-hero-section", { waitUntil: "networkidle" });
    await page.getByLabel("variant").selectOption("dark-orbital-ai");
    await expect(page.getByPlaceholder(/Describe a SaaS dashboard/i)).toBeVisible();

    await page.goto("/components/pb-card-flip-hover-card", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: "Flip Hover Card", level: 1 })).toBeVisible();
    await page.getByRole("button", { name: /Flip Hover Card/i }).click();
    await expect(page.getByText("SPECIFICATION BACK")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("/components PrebuiltUI sidebar filter and View/Code (HTML single-file & React JSX) work", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/components", { waitUntil: "networkidle" });

    // PrebuiltUI-style sidebar category search
    const sidebarSearch = page.getByLabel("Search sidebar categories");
    await expect(sidebarSearch).toBeVisible();
    await sidebarSearch.fill("Alerts");
    await expect(page.getByRole("link", { name: /Alerts/i }).first()).toBeVisible();

    // Section card View / Code toggle & HTML (CSS & JS) vs React (JSX)
    const firstCodeTab = page.getByRole("tab", { name: /^Code$/i }).first();
    await firstCodeTab.click();
    await expect(page.getByText(/<!DOCTYPE html>/).first()).toBeVisible();

    const formatSelect = page.locator('select[aria-label^="Code format for"]').first();
    await formatSelect.selectOption("jsx");
    await expect(page.getByText(/\.jsx \(React JS\)/).first()).toBeVisible();
    await expect(page.getByText(/export (?:function|const)/).first()).toBeVisible();
  });
});
