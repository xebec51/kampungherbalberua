# Revisi A + B — Lorong Kehidupan × Herbarium Terbuka

4 Desember 2026. Revisi atas arahan pengguna untuk meninggalkan C. Basis `a4fd847`, branch `design/lorong-herbarium`. Pedoman craft: [Unslop oleh Damir Sokolovsky](https://heydamir.design/unslop), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Arah

- Product: portal informasi warga dan edukasi tanaman Kampung Herbal Berua.
- Character: dokumenter, kuratorial, hangat.
- World: lorong Berua, herbarium, label identifikasi, dokumentasi lokal dan denah PWK.
- Moments: hero dokumentasi A dan koleksi spesimen berukuran besar dari B.
- Signature: label botani serta divider editorial yang menghubungkan foto dengan konteksnya.

## Perubahan

| Area | Arah implementasi |
| --- | --- |
| Header/hero | A dipertahankan: logo resmi, forest, emas, dokumentasi Digestia utuh |
| Quick Access | A/B: permukaan paper, divider, ikon dan judul serif; strip emas C dihapus |
| HerbaCode/jalan | A dipertahankan, termasuk data dinamis dan dokumentasi papan berbeda |
| Zona | Indeks editorial B pada permukaan hangat; panel gelap C dihapus |
| Koleksi tanaman | Komposisi herbarium B: satu spesimen utama, dua pendamping, satu lembar lebar; indeks horizontal C dihapus |
| Peta | Lembar denah besar B dengan informasi lokasi di bawah; komposisi atlas/samping C dihapus |
| Produk | Framing lengkung B dan katalog vertikal; dua kolom pada ponsel, seluruh empat produk tetap tersedia |
| Tim/kolaborator | Portrait dan label editorial B, divider netral; aksen garis emas C dihapus |
| CTA/footer/topik/program | A dipertahankan |
| Header katalog/halaman | Pembukaan paper dengan judul forest dan garis tipis, mengikuti bahasa herbarium B |

CSS komposisi C diganti pada sumbernya, bukan ditutupi dengan satu skin warna. Prototipe C tetap merupakan arsip pembanding; tidak menjadi acuan aplikasi final. Section dan konten tidak dipindahkan/dihapus. Tidak membuat prototipe baru.

Semua perbaikan sebelumnya tetap dipertahankan: reflow 200%, target sentuh, heading, search race, caption expandable, orientasi QR dan timeout media. Tidak mengubah data, route, slug, QR, SEO, schema, RLS, authorization atau framework. Media tetap dari sumber existing dengan atribusi dan label ilustrasi. Tidak ada gambar baru maupun foto AI.

## Verifikasi

Capture homepage desktop 1440 dan mobile 390 tersedia di `tmp/lorong-herbarium/after/`: masing-masing 28 gambar termuat, tidak ada gambar rusak/fallback maupun page error. Tinggi sekitar 12.209px dan 15.783px; mobile tetap memakai hero ringkas A, sedangkan koleksi dirancang ulang menjadi satu spesimen utama dan pasangan pendamping.

Budget tinggi test diperbarui untuk komposisi spesimen besar dan lembar peta B. Pemeriksaan overflow, keyboard, target sentuh dan reflow tetap menjadi gate terpisah. Ini bukan menyembunyikan overflow dengan clipping.

Hasil pengujian revisi: build dan lint lulus; 178 unit test lulus; suite E2E penuh **56 lulus dan 31 dilewati**, tanpa kegagalan. Smoke test publik lokal juga lulus. Dua belas screenshot tambahan pada enam katalog/halaman utama di desktop dan mobile tidak menunjukkan gambar rusak, page error, heading skip, maupun overflow dokumen. Ruang kredit pada dua spesimen pendamping disamakan agar label sejajar tanpa menghapus lisensi.

Database/CRUD admin lokal tetap belum tervalidasi karena environment lokal tidak tersedia; authorization tidak diubah. Nilai sensitive Preview tidak dicetak atau diganti. Preview memakai project existing dan branch terpisah; smoke test deployment hanya menggunakan operasi baca. Tidak melakukan merge atau deployment production.
