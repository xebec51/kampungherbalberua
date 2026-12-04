import { expect, test, type Page } from "@playwright/test";
import { expectDashboard, loginAs } from "./helpers/auth";
import { hasSupabaseE2EEnv } from "./helpers/supabase";

const viewports = [
  { height: 720, name: "mobile 320", width: 320 },
  { height: 812, name: "mobile", width: 375 },
  { height: 1024, name: "tablet", width: 768 },
  { height: 900, name: "laptop", width: 1024 },
  { height: 900, name: "desktop", width: 1440 },
];

async function expectNoHorizontalOverflow(page: Page) {
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(hasOverflow).toBe(false);
}

async function expectHomeResponsive(page: Page, viewportWidth: number) {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { exact: true, name: "Kampung Herbal Harmony Berua" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Jelajahi Tanaman" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pilih arah penjelajahan" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Peta Kompleks Kampung Herbal" })).toBeVisible();
  await expectNoHorizontalOverflow(page);

  const quickAccessTop = await page
    .getByRole("heading", { name: "Pilih arah penjelajahan" })
    .evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
  const mapTop = await page
    .getByRole("heading", { name: "Peta Kompleks Kampung Herbal" })
    .evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);

  expect(quickAccessTop).toBeLessThan(mapTop);
  // A+B adds a large specimen plate and full-width map; keep a bounded content
  // budget rather than the compact horizontal-index budget of the rejected C.
  expect(pageHeight).toBeLessThanOrEqual(viewportWidth < 768 ? 18000 : 14500);
}

for (const viewport of viewports) {
  test(`beranda responsive pada ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await expectHomeResponsive(page, viewport.width);

    if (viewport.width < 1024) {
      await page.getByRole("button", { name: "Buka menu navigasi" }).click();
      await expect(page.getByRole("navigation", { name: "Navigasi mobile" })).toBeVisible();
    }
  });

  test(`layout responsive tanpa horizontal overflow pada ${viewport.name}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/zona-kesehatan");
    await expectNoHorizontalOverflow(page);

    if (viewport.width < 1024) {
      await page.getByRole("button", { name: "Buka menu navigasi" }).click();
      await expect(page.getByRole("navigation", { name: "Navigasi mobile" })).toBeVisible();
    }

    test.skip(
      !hasSupabaseE2EEnv(),
      "Supabase lokal dibutuhkan untuk responsive admin E2E.",
    );

    await loginAs(page, "admin");
    await expectDashboard(page);
    await page.goto("/admin/zona");
    await expectNoHorizontalOverflow(page);

    await page.goto("/admin/zona/baru");
    await expect(page.getByRole("heading", { name: "Tambah Zona Kesehatan" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Simpan zona" })).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });
}
