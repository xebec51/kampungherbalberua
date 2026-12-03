# Redesign UI/UX Kampung Herbal Berua

Tanggal: 3 Desember 2026. Baseline lokal: `c527a04`. Branch: `design/unslop-berua`.

Arah **Botanical Editorial × Community Portal**, Lora + Poppins, disetujui pengguna sebelum perubahan source. Workflow mengikuti [Unslop oleh Damir Sokolovsky](https://heydamir.design/unslop), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Tidak ada prompt/gambar AI yang digunakan.

## Hasil desain

Portal memakai logo dan hijau resmi, permukaan netral hangat, judul editorial, label botani sederhana, serta foto katalog, papan jalan, dan peta existing. Foto referensi tanaman tidak dinyatakan sebagai dokumentasi lapangan Berua. Ilustrasi produk diberi penanda terlihat. Tidak ada fakta, program, statistik, testimoni, maupun klaim kesehatan baru.

Beranda mendapat header solid, hero dengan teks terpisah dari gambar, akses cepat berupa daftar, HerbaCode dengan angka dan divider, serta variasi komposisi tanaman/jalan/zona. Katalog menampilkan pencarian langsung; detail tanaman mempertahankan relasi dan manfaat per zona. Halaman yang ringan slop hanya dipoles pada hierarki, label, spasi, dan keadaan kosong. Peta, PEDULI, dokumen sumber, tim, serta identitas kolaborator dipertahankan.

Admin menggunakan area kerja lebih lebar, judul konteks, daftar dengan divider, angka yang mudah dipindai, serta form dengan perlakuan konsisten. Perubahan presentasi admin belum menjadi bukti validasi flow terautentikasi; lihat keterbatasan di bawah.

## Sembilan pass berurutan

| Pass | Commit lokal | Perubahan utama |
| --- | --- | --- |
| 1. Spacing | `fdd334f` | Ritme ruang, target kontrol 44px, padding dan gap |
| 2. Color | `eb0f30b` | Neutral ramp, aksen terbatas, pengurangan shadow/gradient/glass |
| 3. Icons | `43d671e` | Ikon konsisten, kontrol peta berbahasa Indonesia |
| 4. Copy | `ebf938b` | Konteks empty state, tautan sekunder, instruksi lebih jelas |
| 5. Typography | `6569581` | Lora + Poppins lokal, bobot/ukuran, urutan heading |
| 6. Layout | `1654fba` | Komposisi beranda, pencarian terlihat, detail dan daftar admin |
| 7. Details | `2a39fee` | Fokus invalid, error/loading, atribusi utuh, fallback gambar |
| 8. Visuals | `fae423d` | Label ilustrasi, crop papan, penghapusan visual pengisi |
| 9. Motion | `da12f9b` | Konten langsung terlihat, tanpa hover lift/reveal massal, reduced motion |

QA berikutnya memperbaiki race sinkronisasi pencarian awal: input yang diketik segera setelah membuka katalog tidak lagi ditimpa initial effect. Regression test membuktikan pencarian, URL, urutan, dan reset. Kredit hero dipindahkan ke disclosure native dengan keyboard; seluruh atribusi, sumber, lisensi, dan perubahan tetap tersedia tanpa JavaScript.

## Sebelum dan sesudah

Audit lengkap per halaman/source: [ui-ux-audit-2026-12-03.md](ui-ux-audit-2026-12-03.md). Token dan aturan komponen: [brand-ui-system.md](brand-ui-system.md).

Artefak lokal di `tmp/unslop-audit/` diabaikan Git agar screenshot besar dan data pengamatan publik tidak menjadi isi source:

- `comparison.html`: pemilih halaman dengan tampilan sebelum/sesudah, 390px dan 1440px.
- `local-*.png`: screenshot baseline lokal, tidak ditimpa.
- `after/*.png` dan `after/results.json`: screenshot akhir dan pemeriksaan responsif.
- `after/contact-1440.png`, `after/contact-390.png`: lembar inspeksi semua halaman sampel.
- `final-e2e.log`, `final-ui-e2e.log`: keluaran Playwright.

Baseline production dan lokal berbeda pada saat audit. Perbandingan menggunakan baseline checkout lokal yang sama; jangan menganggap perbedaan data sebagai hasil redesign atau menyatakan preview identik dengan production.

## Validasi

| Pemeriksaan | Hasil |
| --- | --- |
| npm run lint | Lulus, tanpa error/warning ESLint |
| npm run build | Lulus: Next.js 16.3.1, TypeScript, 179 halaman statis |
| npm run test:unit | 177 test lulus, 25 file |
| Playwright public + PEDULI + peta usia + responsive + UI | 37 lulus, 5 dilewati karena Supabase lokal tidak tersedia |
| Playwright UI setelah perapian kredit hero | 17/17 lulus; mencakup ulang enam viewport |
| Smoke test pada next start setelah build | 4/4 lulus: dropdown/reduced motion, filter katalog, QR, kredit hero |
| Screenshot akhir | 24 alamat × 6 viewport = 144 gambar; 48 pasangan desktop/mobile dengan baseline |

Perintah E2E memakai CLI Playwright langsung karena wrapper npm pada host ini tidak meneruskan argumen filter secara andal. Suite lengkap dijalankan dengan:

    node node_modules/@playwright/test/cli.js test tests/e2e/public.spec.ts tests/e2e/ui-redesign.spec.ts tests/e2e/peduli.spec.ts tests/e2e/age-distribution-map.spec.ts tests/e2e/responsive.spec.ts --reporter=list

Server lokal sudah berjalan; PLAYWRIGHT_SKIP_WEB_SERVER=1 digunakan untuk sesi tersebut. Hasil suite penuh dan suite UI merupakan dua run yang tumpang tindih; jumlahnya tidak boleh dijumlahkan sebagai test unik.

Build produksi lokal juga dijalankan dengan next start pada http://127.0.0.1:3000 untuk review. Ini bukan deployment. Log build dan smoke test tersimpan sebagai final-build.log dan production-smoke-e2e.log di folder artefak.

Pada 144 pengamatan akhir: seluruh respons HTTP 200, satu H1 dan satu main, tidak ada overflow halaman, gambar rusak/pending, atau pageerror yang tercatat. Pemeriksaan ini mencakup halaman tingkat pertama, login admin, dan delapan contoh detail; bukan seluruh kombinasi slug yang tersedia. Detail rute dan metrik mentah ada pada after/results.json. Tidak ada klaim sertifikasi WCAG atau audit aksesibilitas menyeluruh hanya dari hasil ini.

Regression browser meliputi navigasi desktop/mobile dan Escape/fokus, pagination, pencarian/filter/reset, relasi tanaman-zona HerbaCode, tautan WhatsApp, QR publik, form invalid, fallback gambar dengan ukuran dan kredit tetap, empty state, urutan heading, alignment dropdown, reduced motion, disclosure kredit, serta overflow enam viewport. Sebelum perbaikan, test pencarian cepat memperlihatkan kata kunci hilang; setelah perbaikan, URL dan hasil tetap konsisten.

## Batas perubahan dan keterbatasan

- Tidak ada push, deployment, merge, perubahan remote Git, migration, reset database, unggahan media, atau mutation data production.
- Route, slug, QR permanen, metadata SEO, schema, RLS, otorisasi, action mutation, dan data-access layer tidak diubah. Dependensi/framework tetap; Lora ditambahkan sebagai aset lokal beserta OFL.
- Browser menggunakan data publik remote dalam mode baca. Test kotak saran berhenti pada validasi client; tidak mengirim saran. Tautan WhatsApp diperiksa tanpa mengirim pesan.
- Docker terpasang, tetapi daemon/local Supabase tidak tersedia pada pemeriksaan awal. Database test dan flow CRUD/admin terautentikasi tidak dijalankan. Tidak memakai production sebagai pengganti database uji.
- Loading dan error boundary diperiksa dengan unit render; ini tidak mensimulasikan seluruh kemungkinan gangguan jaringan/server. Fallback gambar gagal diuji di browser dengan request gambar diblokir.
- Enam ukuran viewport adalah pemeriksaan browser emulasi, bukan pengujian perangkat fisik. QR fisik tetap membutuhkan acceptance scan manual sebelum cetak massal.
- Perubahan lokal pengguna yang sudah ada sebelum pekerjaan dipertahankan dan tidak dimasukkan ke commit redesign.
