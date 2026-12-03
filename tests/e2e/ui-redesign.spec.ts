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

test("route informasi sekunder tersedia melalui navigasi mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Buka menu navigasi" }).click();
  const nav = page.getByRole("navigation", { name: "Navigasi mobile" });
  for (const name of ["Ramuan Sehat", "Kegiatan", "Kunjungan Edukasi"]) {
    await expect(nav.getByRole("link", { name, exact: true })).toBeVisible();
  }
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Buka menu navigasi" })).toBeFocused();
});

test("halaman tanpa konten memiliki penjelasan dan navigasi lanjutan", async ({ page }) => {
  for (const [route, heading, action] of [
    ["/kegiatan", "Belum ada dokumentasi kegiatan", "Lihat program RT"],
    ["/ramuan", "Belum ada materi ramuan yang dipublikasikan", "Buka katalog tanaman"],
    ["/wisata", "Belum ada informasi kunjungan", "Lihat peta kampung"],
  ]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: action, exact: true })).toBeVisible();
  }
});

test("halaman publik memiliki satu H1 dan satu landmark utama", async ({ page }) => {
  test.setTimeout(180_000);
  for (const route of ["/", "/tanaman", "/zona-kesehatan", "/jalan", "/peta", "/produk", "/penyakit", "/peduli", "/peduli/infancy", "/ramuan", "/kegiatan", "/tentang", "/tim", "/kinerja-rt", "/kotak-saran", "/wisata"]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 }), route).toHaveCount(1);
    await expect(page.getByRole("main"), route).toHaveCount(1);
  }
});

test("pencarian katalog terlihat langsung dan tetap tersinkron dengan URL", async ({ page }) => {
  await page.goto("/tanaman");
  const search = page.getByLabel("Cari tanaman", { exact: true });
  await expect(search).toBeVisible();
  await search.fill("jahe");
  await expect(page).toHaveURL(/[?&]q=jahe/);
  await expect(page.getByRole("link", { name: "Jahe", exact: true })).toBeVisible();
  await search.fill("E2E-TIDAK-ADA-TANAMAN");
  await expect(page.getByRole("heading", { name: "Tanaman tidak ditemukan" })).toBeVisible();
  await page.getByRole("button", { name: /Atur filter/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("dialog").getByRole("button", { name: "Reset filter", exact: true }).click();
  await expect(search).toHaveValue("");
  await expect(page).toHaveURL(/\/tanaman$/);
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
