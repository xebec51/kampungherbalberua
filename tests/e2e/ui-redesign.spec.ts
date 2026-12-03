import { expect, test } from "@playwright/test";

test("kontrol katalog dan peta memiliki target sentuh minimal 44px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 844 });
  await page.goto("/tanaman");
  const pagination = page.getByRole("button", { name: "Halaman berikutnya" });
  await expect(pagination).toBeVisible();
  const paginationBox = await pagination.boundingBox();
  expect(paginationBox?.width).toBeGreaterThanOrEqual(44);
  expect(paginationBox?.height).toBeGreaterThanOrEqual(44);

  await page.goto("/peta");
  const zoom = page.getByRole("button", { name: "Perbesar peta", exact: true });
  await expect(zoom).toBeVisible();
  const zoomBox = await zoom.boundingBox();
  expect(zoomBox?.width).toBeGreaterThanOrEqual(44);
  expect(zoomBox?.height).toBeGreaterThanOrEqual(44);
  await expect(page.getByRole("button", { name: "Temukan lokasi saya" })).toBeVisible();
});
