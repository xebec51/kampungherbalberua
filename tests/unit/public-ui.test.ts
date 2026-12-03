import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SafeImage } from "@/components/ui/SafeImage";
import PublicError from "@/app/error";
import Loading from "@/app/loading";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import type { PublicMediaAsset } from "@/types";
import { ProductImage } from "@/components/products/ProductImage";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { products } from "@/data/products";
import { programs } from "@/data/programs";

const media: PublicMediaAsset = {
  id: "E2E-media-credit",
  title: "Tanaman referensi",
  altText: "Daun tanaman referensi",
  caption: null,
  imageType: "leaf",
  publicUrl: "/images/plants/jahe.webp",
  width: 1200,
  height: 900,
  creatorName: "Kreator E2E",
  licenseCode: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  attributionText: "Kredit gambar E2E lengkap yang tetap terbaca bersama informasi lisensi dan sumber aslinya.",
  changesMade: "Pemotongan gambar",
  sourcePageUrl: "https://example.org/E2E-source",
};

describe("media dan keadaan antarmuka publik", () => {
  it("menyimpan seluruh atribusi hero di disclosure native tanpa JavaScript", () => {
    const html = renderToStaticMarkup(createElement(SafeImage, {
      media, alt: "Tanaman", fallbackLabel: "Tanaman E2E", showAttribution: true, attributionDisplay: "disclosure",
    }));
    expect(html).toContain("<details>");
    expect(html).toContain("Kredit gambar · CC BY-SA 4.0");
    expect(html).toContain(media.attributionText);
    expect(html).toContain('href="https://example.org/E2E-source"');
    expect(html).toContain("Pemotongan gambar");
  });

  it("mempertahankan kredit, sumber, dan lisensi tanpa memasukkannya ke alt", () => {
    const html = renderToStaticMarkup(createElement(SafeImage, {
      media, alt: "Alternatif", fallbackLabel: "Tanaman E2E", showAttribution: true,
    }));
    expect(html).toContain(media.attributionText);
    expect(html).toContain('href="https://example.org/E2E-source"');
    expect(html).toContain('href="https://creativecommons.org/licenses/by-sa/4.0/"');
    expect(html).toContain('alt="Daun tanaman referensi"');
    expect(html).toContain("Pemotongan gambar");
    expect(html).not.toContain('alt="Kredit gambar');
  });

  it("menyediakan fallback untuk sumber kosong tanpa kehilangan kredit", () => {
    const html = renderToStaticMarkup(createElement(SafeImage, {
      media: { ...media, publicUrl: "" }, alt: "Tanaman", fallbackLabel: "Tanaman E2E", showAttribution: true,
    }));
    expect(html).toContain("data-image-fallback");
    expect(html).toContain(media.attributionText);
    expect(html).not.toContain("<img");
  });

  it("tidak menjadikan sumber atau lisensi non-HTTP sebagai tautan", () => {
    const html = renderToStaticMarkup(createElement(SafeImage, {
      media: { ...media, sourcePageUrl: "javascript:alert(1)", licenseUrl: "data:text/html,invalid" },
      alt: "Tanaman", fallbackLabel: "Tanaman E2E", showAttribution: true,
    }));
    expect(html).not.toContain("javascript:");
    expect(html).not.toContain("data:text/html");
    expect(html).toContain(media.attributionText);
  });

  it("tidak membocorkan detail error internal", () => {
    const html = renderToStaticMarkup(createElement(PublicError, {
      error: Object.assign(new Error("E2E-private-database-error"), { digest: "E2E-internal-digest" }), retry: () => undefined,
    }));
    expect(html).toContain("Halaman belum dapat dimuat");
    expect(html).toContain("Coba lagi");
    expect(html).not.toContain("E2E-private-database-error");
    expect(html).not.toContain("E2E-internal-digest");
  });

  it("mengumumkan keadaan loading dan judul konteks admin", () => {
    const loading = renderToStaticMarkup(createElement(Loading));
    expect(loading).toContain('role="status"');
    expect(loading).toContain('aria-busy="true"');
    const header = renderToStaticMarkup(createElement(AdminPageHeader, { eyebrow: "Admin", title: "Daftar tanaman E2E" }));
    expect(header).toMatch(/<h1[^>]*>Daftar tanaman E2E<\/h1>/);
  });

  it("memberi label terlihat pada ilustrasi produk", () => {
    const html = renderToStaticMarkup(createElement(ProductImage, {
      product: { ...products[0], id: "E2E-product", name: "Produk E2E", benefits: [] },
    }));
    expect(html).toMatch(/data-illustration-label[^>]*>Ilustrasi<\/span>/);
    expect(html).toContain('alt="Ilustrasi produk Produk E2E"');
  });

  it("hanya menampilkan bar progres bila nilai progres tersedia", () => {
    const fixture = { ...programs[0], id: "E2E-program", title: "Program E2E" };
    const unknown = renderToStaticMarkup(createElement(ProgramCard, { program: { ...fixture, progress: null } }));
    expect(unknown).toContain("Pendataan");
    expect(unknown).not.toContain('role="progressbar"');
    const known = renderToStaticMarkup(createElement(ProgramCard, { program: { ...fixture, progress: 40 } }));
    expect(known).toContain('role="progressbar"');
    expect(known).toContain('aria-valuenow="40"');
    expect(known).toContain("40%");
  });
});
