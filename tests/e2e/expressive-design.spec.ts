import {expect, test} from "@playwright/test";

test("homepage mempertahankan identitas lokal dan semua gambar yang tersedia termuat", async ({page}) => {
  await page.goto("/");
  await expect(page.getByRole("heading",{level:1})).toHaveText("Kampung Herbal Harmony Berua");
  await page.evaluate(() => document.querySelectorAll("img").forEach(image => image.loading = "eager"));
  await expect.poll(() => page.locator("main img").evaluateAll(images => images.filter(image => !(image as HTMLImageElement).complete || !(image as HTMLImageElement).naturalWidth).length)).toBe(0);
  const streets = await page.locator(".home-street-gallery img").evaluateAll(images => images.map(image => image.getAttribute("src")));
  expect(streets).toHaveLength(4);
  expect(new Set(streets).size).toBe(4);
  await expect(page.locator(".home-hero img")).toHaveAttribute("src",/kampung-herbal-hero/);
  await expect(page.locator(".home-hero img")).toHaveAttribute("alt","");
  await expect(page.getByText("Visual latar ilustratif",{exact:true})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Pilih arah penjelajahan"})).toBeVisible();
  const partners = page.locator(".home-collaborators img");
  await expect(partners).toHaveCount(4);
  for (const partner of await partners.all()) {
    await expect(partner).toBeVisible();
    const box = await partner.boundingBox();
    expect(box?.width).toBeGreaterThan(8);
    expect(box?.height).toBeGreaterThan(8);
  }
});

for (const width of [360,390,768,1024,1440,1920]) {
  test(`teks 200% tetap reflow pada homepage dan pagination ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:1000});
    for (const path of ["/", "/tanaman"]) {
      await page.goto(path);
      await page.evaluate(() => document.documentElement.style.fontSize = "200%");
      const selector = path === "/" ? ".home-hero a, .home-wayfinding, .home-suggestion a" : ".catalog-pagination button";
      await expect(page.locator(selector).first()).toBeVisible();
      const bounds = await page.locator(selector).evaluateAll(elements => elements.filter(element => element.checkVisibility()).map(element => {
        const rect = element.getBoundingClientRect();
        return {left:rect.left,right:rect.right,viewport:innerWidth,width:rect.width,height:rect.height};
      }));
      expect(bounds.length).toBeGreaterThan(0);
      for (const box of bounds) {
        expect(box.left).toBeGreaterThanOrEqual(-1);
        expect(box.right).toBeLessThanOrEqual(box.viewport + 1);
        expect(box.height).toBeGreaterThanOrEqual(44);
      }
    }
  });
}

test("acknowledgement pencarian lama tidak mengembalikan input", async ({page}) => {
  await page.goto("/tanaman");
  await page.route("**/tanaman?**", async route => {
    if (route.request().headers()["rsc"] === "1") await new Promise(resolve => setTimeout(resolve,1000));
    await route.continue();
  });
  const input = page.getByLabel("Cari tanaman",{exact:true});
  await input.fill("ja");
  await page.waitForTimeout(350);
  await input.fill("jahe");
  for (let sample=0;sample<12;sample++) {
    await page.waitForTimeout(150);
    await expect(input).toHaveValue("jahe");
  }
  await expect(page).toHaveURL(/[?&]q=jahe/);
  await page.goto("/tanaman?q=kelor");
  await expect(input).toHaveValue("kelor");
  await page.goBack();
  await expect(input).toHaveValue("jahe");
});

test("profil QR menyediakan perhatian, manfaat per zona dan kredit tanpa menghalangi orientasi", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/tanaman/pegagan");
  await expect(page.getByRole("navigation",{name:"Panduan profil HerbaCode"})).toBeVisible();
  const attention = page.locator("#perhatian-tanaman");
  await expect(attention.getByRole("heading",{name:"Perhatian",exact:true})).toBeVisible();
  const beforeImage = await attention.evaluate(element => Boolean(element.compareDocumentPosition(document.querySelector("main img")!) & Node.DOCUMENT_POSITION_FOLLOWING));
  expect(beforeImage).toBe(true);
  await page.getByRole("link",{name:"Manfaat per zona",exact:true}).click();
  await expect(page.locator("#manfaat-per-zona")).toBeInViewport();
  await expect(page.locator("main figcaption summary").first()).toBeVisible();
});

test("heading katalog yang terlihat dan underline tautan tersedia", async ({page}) => {
  await page.goto("/tanaman");
  const headings = await page.getByRole("main").getByRole("heading").evaluateAll(elements => elements.map(element => Number(element.tagName.slice(1))));
  for (let index=1;index<headings.length;index++) expect(headings[index]).toBeLessThanOrEqual(headings[index-1]+1);
  await page.goto("/tanaman/pegagan");
  const link = page.getByRole("link",{name:"Baca perhatian",exact:true});
  expect(await link.evaluate(element => getComputedStyle(element).textDecorationLine)).toContain("underline");
});

test("album dokumentasi mobile dapat digulir dengan keyboard", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  const gallery=page.getByRole("region",{name:"Dokumentasi jalan tematik",exact:true});
  await gallery.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => gallery.evaluate(element=>element.scrollLeft)).toBeGreaterThan(0);
  await gallery.getByRole("article").last().scrollIntoViewIfNeeded();
  await expect(gallery.getByRole("article").last()).toBeInViewport();
});

test("tautan kategori dan kolaborator memiliki target sentuh yang layak", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  for (const [path,selector] of [
    ["/penyakit/hiperkolesterolemia",'main a[href^="/tanaman/"]'],
    ["/jalan/imun",'main a[href^="/zona-kesehatan/"]'],
    ["/tentang",'main a[href*="instagram.com"]'],
  ]) {
    await page.goto(path);
    const links=page.locator(selector);
    await expect(links.first()).toBeVisible();
    for (const link of await links.all()) {
      const box=await link.boundingBox();
      expect(box?.height,path).toBeGreaterThanOrEqual(44);
    }
  }
});

test("hero tetap terbaca dan navigasinya berfungsi ketika gambar background gagal", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.route("**/*",route=>route.request().url().includes("kampung-herbal-hero")?route.abort():route.continue());
  await page.goto("/");
  const hero=page.locator(".home-hero");
  await expect(hero.getByRole("heading",{level:1})).toBeVisible();
  await expect(hero.getByRole("link",{name:"Jelajahi Tanaman"})).toBeVisible();
  await hero.getByRole("link",{name:"Lihat Jalan Tematik"}).click();
  await expect(page).toHaveURL(/\/jalan$/);
});
