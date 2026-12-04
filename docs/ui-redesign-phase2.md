# Lorong Kehidupan — Expressive Botanical Community Portal

Catatan: komposisi A/C pada laporan ini telah digantikan oleh [revisi A + B](ui-redesign-ab.md) sesuai arahan terbaru pengguna. Laporan ini dipertahankan sebagai catatan implementasi dan pengujian sebelumnya.

Implementasi tahap kedua, 4 Desember 2026. Fondasi: `design/unslop-berua` pada `0562853`; prototipe pembanding `5afcbe5`; branch aplikasi `design/lorong-kehidupan`.

Workflow diadaptasi dari [Unslop oleh Damir Sokolovsky](https://heydamir.design/unslop), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Arah hybrid A/C telah disetujui pengguna. Minimalisme bukan tujuan; identitas kawasan, kejelasan informasi, dan kekayaan konten menjadi acuan.

## Arah dan komposisi

- **Product:** portal edukasi tanaman, pemetaan wilayah, produk, dan informasi masyarakat Berua.
- **Character:** hangat, ekspresif, terarah.
- **World:** lorong permukiman, papan jalan tematik, tanaman keluarga, dan denah kawasan.
- **Moments:** dokumentasi lokal pada hero; data dinamis HerbaCode pada bidang hijau pekat.
- **Signature:** petunjuk kawasan serta label botani yang menghubungkan nama, foto, dan konteks zona.

| Bagian | Acuan | Implementasi akhir |
| --- | --- | --- |
| Header, hero | A | Forest green, logo resmi, headline Lora/emas, dokumentasi Digestia utuh, dua tindakan |
| Quick Access | C | Bidang emas dan empat petunjuk arah dengan ikon; dua kolom pada ponsel |
| HerbaCode | A | Angka Lora besar, divider, label jelas, perhitungan dari DAL existing |
| Jalan tematik | A | Galeri asimetris desktop; album foto besar dan keyboard pada mobile |
| Zona | C | Dua kolom pada desktop, permukaan forest, ikon tematik dan uraian edukasi |
| Tanaman | C | Foto dan label berdampingan, nama ilmiah, metadata zona, kredit expandable |
| Topik kebutuhan | A | Daftar editorial dengan ikon, jumlah relasi, penjelasan dan konteks kesehatan |
| Peta | C | Denah asli lebih dominan, lokasi dan petunjuk eksplorasi tetap tersedia |
| Produk | C | Foto ilustrasi dominan, permukaan hangat dan batas tanah; album mobile menjaga kepadatan |
| Program | A | Daftar bernomor, kategori, status dan progres; tidak menambahkan foto kegiatan yang belum ada |
| Tim dan kolaborator | C | Empat anggota sebagai cuplikan, tautan seluruh tim, empat identitas kolaborator |
| CTA, footer | A | Penutup earthy brown, tindakan emas, footer hijau dalam dan navigasi lengkap |

Layout diterjemahkan berdasarkan fungsi, bukan menyalin HTML prototipe. Seluruh section existing tetap ada, termasuk keadaan kosong kegiatan, ramuan dan wisata. Beranda bukan snapshot statis: statistik, tanaman, zona, jalan, kondisi kesehatan, dan produk memakai sumber data existing.

## Sistem visual

Sumber token: `src/app/globals.css`; komposisi dan perlakuan publik: `src/app/expressive.css`. Admin memiliki scope netral terpisah.

| Peran | Nilai/aturan |
| --- | --- |
| Hijau brand resmi | `#0c3e22`, tetap menjadi acuan brand dan kontrol existing |
| Forest / hijau dalam | `#153c2d` / `#102e23` |
| Emas brand / emas display | `#e5ba21` / `#edc766` |
| Cream / paper / sage | `#f5f1e7` / `#fffdf7` / `#dfe7d8` |
| Tanah / teks sekunder | `#6b4934` / `#526258` |
| Display | Lora 400; hero desktop hingga 72px, judul section 32–48px |
| Isi dan UI | Poppins 400/500; nama ilmiah tetap miring sesuai konvensi botani |
| Spacing | Skala 4px, gutter 20px mobile; section 56/64/80px sesuai lebar |
| Kontrol dan kartu | Radius 4px pada bahasa baru; divider sebagai struktur, bukan nested card tambahan |
| Foto | Papan dan denah memakai contain; foto tanaman memakai framing katalog; tidak diwarnai ulang |
| Elevation | Bayangan lembut pada peta/lapisan yang membutuhkan kedalaman; tanpa glow |
| Ikon | Keluarga Lucide existing, stroke 1.5; ukuran mengikuti fungsi dan hirarki |
| Motion | Hero 320ms, menu 200ms, feedback warna 160ms; reduced motion dimatikan; tanpa loop/parallax |

Pemeriksaan pasangan warna utama: teks sekunder/cream **5,73:1**; teks terang/forest **9,76:1**; teks gelap/tombol emas **7,92:1**; heading emas/forest **7,55:1**; teks CTA/tanah **6,21:1**. Ini bukan audit otomatis setiap pasangan warna pada seluruh aplikasi.

Halaman katalog mendapat pembuka forest dan emas, dengan search yang langsung terlihat. Detail tanaman, jalan, penyakit, profil, dan form mempertahankan permukaan baca yang tenang. Judul, kartu publik, breadcrumb, fokus, dan atribusi memakai bahasa yang sama. Modul PEDULI mempertahankan identitas biru serta struktur materi kolaboratornya; tidak dipaksakan menjadi duplikat beranda.

## Sembilan pass Unslop

| Urutan | Hasil |
| --- | --- |
| 1. Spacing | Gutter dan ritme section disatukan; tablet dipadatkan tanpa memotong konten. Album mobile menjaga besar foto dengan scroll di dalam region. |
| 2. Color | Forest, emas dan tanah memiliki peran jelas; halaman baca memakai cream/paper, admin tetap netral. Pasangan utama diperiksa kontrasnya. |
| 3. Icons | Lucide existing memberi orientasi jalan, zona, tanaman dan peta; tidak menambah ikon sebagai pengisi semua section. |
| 4. Copy | Heading menjelaskan fungsi konten dengan framing editorial. Tidak menambah fakta/claim; angka dan status program tetap dari sumber existing. |
| 5. Typography | Lora memimpin judul publik dan angka HerbaCode; Poppins menjaga isi/UI/admin. Nama ilmiah tetap dibedakan secara botani. |
| 6. Layout | Proporsi dokumenter A dan indeks/peta C diterjemahkan per fungsi. Urutan section serta seluruh akses route dipertahankan. |
| 7. Details | Radius, divider, active navigation, focus, reflow kontrol, disclosure kredit, dan target sentuh diperbaiki. |
| 8. Visuals | Seluruh capture memeriksa decode gambar; papan tidak berulang pada hero/galeri, program tidak diberi foto kegiatan palsu. |
| 9. Motion | Feedback warna, menu, satu entrance hero dan smooth anchor; tanpa animasi berulang dan menghormati reduced motion. |

## Penanganan temuan audit kedua

| Temuan | Perubahan dan bukti |
| --- | --- |
| Reflow 200% pagination dan CTA | Pagination dapat wrap; CTA tidak memakai min-width tetap; root `overflow-x:clip` dihapus. Test memeriksa batas elemen terlihat pada enam viewport, bukan hanya scrollWidth. |
| Heading katalog | Kartu tanaman pada katalog memakai H2. Pemeriksaan heading memakai role/accessibility visibility, sehingga H2 dialog tertutup tidak memberi false confidence. |
| Heading admin | Judul sibling pada HerbaCode, inbox, audit media, dan detail media menjadi H2. Poppins tetap dipakai pada admin. |
| Target terlalu kecil | Breadcrumb, tautan zona jalan, tanaman terkait penyakit, Instagram program, pagination admin, tombol reset, dan CTA diberi target memadai. |
| Orientasi QR | Profil tanaman mendapat panduan singkat dan pintasan Perhatian/Manfaat per Zona/Katalog. Perhatian tampil sebelum foto; manfaat per zona dipindahkan sebelum uraian teknis dan daftar zona. |
| Atribusi mendominasi | SafeImage memakai disclosure native secara default ketika kredit ditampilkan; teks atribusi, lisensi, sumber dan changes made tetap utuh dan dapat dibuka keyboard. |
| Search race | `useCatalogQuery` menjaga ketikan lokal dari acknowledgement URL lama. Dipakai katalog tanaman, produk, jalan, zona, penyakit, dan ramuan. Back/forward tetap memulihkan query URL. |
| Anchor styling | Reset dekorasi tautan dipindah ke base layer agar utility underline berlaku. Pintasan profil dan tautan konteks memiliki affordance serta fokus terlihat. |
| 404 | Sentence case, Lora, bobot normal, pesan dan navigasi pulang konsisten; perilaku status/route tidak diubah. |

Perhatian, manfaat, nama, dan seluruh kalimat kesehatan diambil dari data existing. Tidak ada penambahan klaim, dosis, testimoni, atau statistik. Tidak ada perubahan route, slug, kode QR permanen, database schema, RLS, atau server authorization.

## Investigasi gambar

Gambar tidak tampil pada prototipe/QA tidak dianggap sebagai masalah CSS secara otomatis. Pada pemeriksaan awal, satu capture beralih dari 88 ke 91 tanaman dan kehilangan empat gambar karena pembacaan data jatuh ke fallback. Timeout gabungan HerbaCode 5 detik mencakup dua request berurutan, masing-masing dengan budget transport 3 detik; hasil published yang masih sehat dapat dibuang sebelum metadata gambar selesai.

Budget gabungan sekarang 8 detik. Regression test menyimulasikan pembacaan entri 2,5 detik dan media 2,8 detik, lalu memastikan profil published, gambar, serta atribusi tetap digunakan. Tidak mengubah nilai data, hak media, query publikasi, atau menciptakan fallback foto yang tidak terverifikasi.

Capture homepage setelah perbaikan memuat 28 gambar pada desktop dan mobile, tanpa gambar rusak atau placeholder. Capture 23 halaman lain pada dua lebar juga tidak menemukan gambar rusak/fallback. Foto tanaman referensi tetap menyimpan sumber/lisensi. Foto produk tetap berlabel Ilustrasi.

Hero memakai Digestia karena dokumentasi lokal yang layak untuk hero masih paling kuat berupa papan jalan. Galeri memakai Respiria, Glycemia, Lipidia, dan Imun agar tidak mengulang Digestia. Section program tidak memakai papan sebagai pengganti foto kegiatan. Foto suasana kawasan yang terverifikasi tetap merupakan peluang peningkatan berikutnya, bukan diisi foto AI atau stok.

## Admin dan kontrak role

Refinement admin terbatas pada semantik heading, ukuran pagination, reflow action header, fokus, dan netralitas tampilan kerja. Tidak ada perubahan policy, role, session, guard, Server Action authorization, maupun RLS.

Keputusan pengguna 4 Desember: **editor mengelola draft/pending, validator hanya baca, admin mengelola publikasi**. Baseline masih admin-only pada guard dan test. Penyelarasan tersebut merupakan pekerjaan terpisah yang belum diimplementasikan pada redesign ini. Kelulusan unit/build tidak membuktikan kontrak role baru sudah tersedia.

## Bukti before–after

- Before: `tmp/unslop-audit/after/`, hasil Phase 1 pada `0562853`.
- After: `tmp/lorong-kehidupan/after/`, desktop 1440×1000 dan mobile 390×844.
- Ringkasan mesin: `home-capture.json` dan `routes-capture.json` dalam folder yang sama dengan laporan lokal.
- Contact sheet: `sheet-1440-{0,8,16}.png` dan `sheet-390-{0,8,16}.png`; seluruh pembukaan halaman diperiksa visual.
- Perbandingan interaktif lokal: `tmp/lorong-kehidupan/comparison.html`.

PNG dan snapshot audit tidak diunggah ke Git. Tidak ada .env, token, kredensial, file media import lokal pengguna, atau perubahan lokal tidak relevan yang disertakan. Commit prototipe sebelumnya hanya memuat HTML/CSS/JS dan snapshot konten publik, tanpa screenshot.

## Pengujian

Hasil final pada aplikasi lokal menggunakan build production, bukan dev server:

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run lint` | Lulus tanpa error/warning |
| `npm run build` | Lulus, termasuk pemeriksaan TypeScript dan 179 halaman statis yang dihasilkan |
| `npm run test:unit` | 178 test, 26 file lulus |
| `npm run test:e2e` | **56 lulus, 31 dilewati**, tanpa kegagalan pada run terakhir (4,3 menit) |
| `npm run test:preview` pada build lokal | 1 smoke test publik lulus; ini belum merupakan hasil server Vercel |
| `npm run test:db` | Gagal dijalankan: executable Supabase CLI tidak tersedia |
| Capture visual | Homepage dan 23 route representatif lain, desktop 1440/mobile 390; tidak ada gambar rusak, fallback, page error atau overflow dokumen pada capture tersebut |
| Responsive | 360/390/768/1024/1440/1920; tambahan 320/375 dari suite existing |
| Reflow teks | 200% pada enam viewport; bounds aktual kontrol hero, Quick Access, CTA, dan pagination diuji |
| Aksesibilitas | Heading yang terlihat, landmark, keyboard/Escape/focus, reduced motion, kredit gambar, target sentuh dan album keyboard diuji; bukan sertifikasi WCAG penuh |
| QR dan fitur publik | Redirect QR, pencarian/filter/reset/history, relasi zona, peta, katalog produk dan tautan WhatsApp lulus |

Sebanyak 31 skip terdiri dari 6 kasus login/role/session, 5 CRUD tanaman/zona, 4 kasus file admin penyakit, 7 upload/media, 4 fixture/download QR admin, dan 5 kasus responsive yang melanjutkan ke admin. Guard environment runner tidak memiliki Supabase lokal; login negatif juga ditahan agar tidak mengirim percobaan login ke production. Ini cakupan suite penuh, sehingga jumlahnya berbeda dari lima skip yang dibahas pada audit kedua sebelumnya. Tidak ada skip yang dihitung sebagai lulus.

Pada run awal ditemukan regresi logo kolaborator yang menyusut ke lebar nol di flex container; wadah single-row diberi ukuran yang jelas dan kini diuji dimensi serta visibility-nya. Ekspektasi teks/region lama diperbarui sesuai arah yang disetujui. Pemeriksaan bounds mengabaikan node SSR yang masih tersembunyi dan menunggu kontrol terlihat. Budget panjang homepage disesuaikan untuk konten/foto tambahan; padding tablet dipadatkan setelah pemeriksaan budget. Seluruh kegagalan tersebut diselesaikan sebelum run final.

Homepage final sekitar 11.332px pada 1440 dan 14.692px pada 390; mobile lebih singkat daripada prototipe A/C sekitar 17.000px, tetapi lebih kaya daripada Phase 1 yang mengandalkan rail ringkas. Konten dalam album memang dapat berada di luar viewport internal; region tersebut dapat digulir dan diuji keyboard. Ini tidak disembunyikan dengan clipping pada root.

Pemeriksaan publik dibatasi operasi baca; validasi form menggunakan input invalid dan tidak mengirim data production. Metadata, canonical, sitemap, atribusi dan disclaimer tidak dihapus. Tidak menguji submit saran valid ke production.

Database lokal tidak tersedia: Docker Desktop Linux engine tidak berjalan, dan `npm run test:db` gagal karena executable Supabase CLI tidak tersedia. Tidak dilakukan reset, migrasi, atau penggantian target ke Supabase remote. CRUD, upload, publish/archive/delete, serta login berbasis fixture lokal tetap memiliki keterbatasan validasi yang harus dilaporkan.

## Preview dan batas pengujian

Project existing yang diverifikasi: `kampungherbalberua`, team **Naldi's projects**. Production branch tetap `main`; branch kerja adalah `design/lorong-kehidupan`. Tidak menggunakan `--prod`, tidak mengganti domain, dan tidak melakukan merge.

Tiga variabel global memiliki target Preview dan Production: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`. Ada konfigurasi terpisah untuk branch lama yang tidak digunakan branch ini. Nilai bertipe sensitive disamarkan oleh API; pemeriksaan tidak mencetak nilai maupun mengubahnya. Karena konfigurasi database dipakai bersama production, smoke test Preview dibatasi GET/navigasi publik. Bukan pengujian CRUD atau login production.

Project memakai Deployment Protection. Bila URL membutuhkan autentikasi Vercel, gunakan akun pemilik atau link review sementara yang disediakan pada balasan akhir. Link tersebut tidak menonaktifkan perlindungan project dan tidak mengubah Supabase Auth/RLS. Status, URL dan commit deployment dicatat pada bukti lokal `tmp/lorong-kehidupan/preview-result.json` setelah deployment diverifikasi.

Keterbatasan yang tetap terbuka: hero belum mempunyai foto suasana kawasan yang lebih representatif daripada papan; homepage masih cukup panjang; denah asli padat pada ponsel dan perlu diperbesar; screen reader/perangkat fisik belum diuji; CRUD admin lokal dan kontrak role baru belum tervalidasi. Hasil ini layak untuk review visual Preview, bukan klaim seluruh gate production/merge sudah terpenuhi.
