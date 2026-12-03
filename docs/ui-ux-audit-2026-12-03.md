# Audit Unslop dan usulan arah desain Kampung Herbal Berua

Tanggal: 3 Desember 2026. Checkout: `main`, commit `c527a04`.

Metode mengikuti **Unslop oleh Damir Sokolovsky (@heydamir), CC BY 4.0**: [skill asli](https://heydamir.design/unslop). Kredit ini berlaku untuk adaptasi workflow dalam laporan ini.

**Status historis: audit sebelum implementasi. Arah Lora + Poppins telah disetujui pengguna; hasil implementasi dicatat pada docs/ui-redesign.md.** Artefak audit tersimpan di `tmp/unslop-audit/`, yang diabaikan Git. Tidak ada push, deployment, migration, reset database, login staf, atau mutation data production.

## 1. Bukti dan cakupan

- Membaca AGENTS.md, README, package.json, konfigurasi, panduan brand, testing, admin, peta, QR dan media; menginventarisasi 241 file sumber, 41 template halaman dan 12 route handler. Inventaris bukan klaim bahwa semua fungsi bisnis telah diuji.
- Menjalankan Next.js lokal dengan konfigurasi yang tersedia. Environment publik terhubung ke Supabase remote. Pemeriksaan browser dibatasi pada baca; skrip audit menolak request selain GET/HEAD/OPTIONS. Tidak membaca atau mencetak secret media import.
- Mengambil **48 screenshot lokal** pada 24 alamat: desktop 1440px dan mobile 390px. Alamat mencakup 15 halaman publik tingkat pertama, login admin, dan delapan contoh detail. Semua halaman yang diambil berhasil merespons HTTP 200; tidak ada pageerror yang tercatat dalam traversal ini.
- Mengambil **24 screenshot tambahan** pada 360, 768, 1024 dan 1920px untuk beranda, katalog tanaman, peta, kotak saran, produk, dan detail Pegagan. Gabungan dengan 390/1440 memenuhi enam ukuran pada halaman inti ini. Halaman lain baru diperiksa pada 390/1440, bukan seluruh kombinasi route × viewport.
- Mengambil **6 screenshot production**: beranda, katalog tanaman, peta pada 390/1440px. Production dan checkout lokal berbeda: hero, urutan beranda, copy, dan beberapa komponen. Source attribution dalam laporan mengacu ke checkout lokal, bukan dugaan source production.
- Memeriksa keyboard menu, dialog filter, pencarian tanpa hasil, pagination, validasi form kosong, redirect QR lama, proteksi anonim admin, reduced motion, serta kegagalan request gambar.
- Dashboard terlindungi dan CRUD admin belum diperiksa secara visual: tidak ada sesi staf atau Supabase lokal aktif. Penilaian admin di bawah bersifat **sementara berdasarkan source**. Tidak melewati autentikasi untuk mengambil screenshot.
- `/ramuan/[slug]` tidak memiliki contoh data aktif karena `recipes` kosong. Tidak mengarang entri untuk audit. `/qr/*`, `/z/*` dan `/sumber-gambar` adalah handler/redirect, bukan halaman yang perlu tema editorial sendiri.

Bukti: [ringkasan JSON](summary.json), [hasil traversal lokal](local-results.json), [hasil production](production-results.json), [pemeriksaan interaksi](checks.json), [inventaris source](source-inventory.json), [contact sheet desktop](overview-desktop.png).

Catatan pengukuran: field `brokenImages` pada traversal awal mencampur gambar belum selesai memuat dengan gambar gagal; **angka itu tidak dipakai sebagai jumlah gambar rusak production**. Temuan fallback di bawah berasal dari pemeriksaan terpisah yang sengaja menggagalkan request gambar. Konten reveal perlu discroll sebelum menilai screenshot penuh. Overflow anak dalam rail atau area gulir peta bukan otomatis overflow halaman.

## 2. Kesimpulan audit

Slop paling berat berada pada **chrome dan komponen bersama**, terutama beranda. Konten botani, dokumentasi papan, logo resmi, serta peta merupakan fondasi identitas yang layak dipertahankan. Masalahnya bukan ketiadaan warna atau dekorasi, melainkan banyak elemen yang sama-sama ditekankan: header gelap, bayangan besar, badge berwarna, judul tebal, blok ikon, dan tombol penuh pada hampir setiap kartu.

Tidak ditemukan alasan untuk mengganti seluruh layout halaman. Detail zona dan jalan sudah memiliki urutan informasi yang masuk akal. Form saran dan login relatif tertib. Halaman-halaman itu membutuhkan polish terarah, bukan komposisi baru yang seragam.

### Tingkat per halaman

“Berat” = banyak lapisan perlu diperbaiki; “ringan” = polish dari brand sekarang. “Sedang” adalah prioritas di antara keduanya, bukan kategori tambahan dari skill. Penilaian visual bersifat editorial, bukan skor objektif.

| Halaman/komponen | Tingkat | Temuan dan batas perubahan | Source utama |
|---|---|---|---|
| Header/footer seluruh publik | Sedang | Shadow dan blur header; background bertitik footer; menu mobile berlapis panel. Pertahankan lima top-level dan dukungan keyboard | `src/components/layout/{Header,Footer,MobileNavigation,NavigationDropdown}.tsx`, `src/data/navigation.ts` |
| `/` hero dan akses cepat | Berat | Foto tenggelam dalam dua overlay gelap; pill lokasi uppercase; drop-shadow teks; CTA berbayang; daftar tambahan sesudah CTA; ruang bawah besar pada mobile | `src/components/home/{HeroSection,QuickAccessSection}.tsx` |
| `/` HerbaCode dan rangkaian section | Berat | Statistik glass; label kecil; pola berulang heading + empat kartu + CTA; section berganti tint tanpa prioritas konten yang kuat | `src/components/home/{HerbaCodeSection,FeaturedPlantsSection,FeaturedHealthZonesSection,FeaturedHealthConditionsSection,ProfileSection}.tsx` |
| `/tanaman` | Sedang | Katalog berguna dan foto sudah dominan, tetapi lima kolom desktop dan dua kolom mobile penuh badge/tombol; pencarian tersembunyi dalam filter; nama ilmiah terpotong | `src/app/tanaman/page.tsx`, `src/components/plants/{PosterPlantCatalog,PosterPlantCard}.tsx` |
| `/tanaman/[slug]` | Sedang | Panel identitas + banyak pill zona, panel detail berulang, teks panjang sulit dipindai; pertahankan pemisahan manfaat per zona dan sumber | `src/app/tanaman/[slug]/page.tsx`, `src/components/ui/{ImageFrame,SafeImage}.tsx` |
| `/zona-kesehatan` | Sedang–berat | Setiap kartu memiliki blok hijau besar, tile ikon, label kategori dan dua badge sebelum judul; tinggi dipakai untuk kategori yang sama berulang | `src/components/zones/HerbaCodeZoneCard.tsx`, `src/components/zones/ZoneCatalog.tsx` |
| `/zona-kesehatan/[slug]` | Ringan | Judul, deskripsi, tanaman, sumber sudah jelas; cukup rapikan shadow, header metadata, dan tipografi | `src/app/zona-kesehatan/[slug]/page.tsx`, `src/components/zones/ZonePlantMiniCard.tsx` |
| `/jalan` | Ringan–sedang | Foto papan autentik adalah kekuatan; strip dekorasi coklat-kuning, uppercase kecil, crop foto dan hover zoom mengganggu | `src/components/streets/StreetCard.tsx` |
| `/jalan/[slug]` | Ringan | Komposisi teks dan papan sudah relevan; panel dalam panel, blok range badge, shadow dapat dikurangi; atribusi tetap utuh | `src/app/jalan/[slug]/page.tsx` |
| `/peta` dan preview beranda | Sedang | Banyak panel terpisah dan pengulangan judul; label mengambang di atas preview; kontrol peta 32px dan label Inggris | `src/app/peta/page.tsx`, `src/components/maps/{CommunityMapPlaceholder,InteractiveMap,MapLegend}.tsx`, `src/components/ui/map.tsx`, `src/components/home/MapPreviewSection.tsx` |
| `/produk` | Sedang | Kartu rapat, bobot judul 800, deskripsi 12px mobile; ilustrasi tampil menyerupai foto produk tanpa penanda visual yang jelas | `src/components/products/{ProductCatalog,ProductCard,ProductImage}.tsx` |
| `/produk/[slug]` | Ringan–sedang | Alur produk ke WhatsApp sudah jelas; empat kartu spesifikasi sama kuat; bedakan ilustrasi/foto nyata tanpa mengubah data harga atau stok | `src/app/produk/[slug]/page.tsx` |
| `/penyakit` dan detail | Sedang | Kartu ikon repetitif; ikon 96–128px di detail memakai setengah layout untuk informasi visual yang sedikit; pertahankan semua edukasi dan disclaimer | `src/components/health-conditions/{HealthConditionCard,HealthConditionCatalog}.tsx`, `src/app/penyakit/[slug]/page.tsx` |
| `/peduli` dan detail tahap | Sedang | Berat 800, panel identitas berlapis, shadow ungu; main bersarang. Warna ungu bukan otomatis slop: nilai sebagai identitas subprogram, bukan dihapus karena berbeda | `src/app/peduli/{page.tsx,[slug]/page.tsx}`, `src/components/peduli/PeduliGuidanceCard.tsx` |
| `/kinerja-rt` | Sedang | Visual program berupa blok kategori generik, progress gradien; peta usia punya konten berguna yang harus dipertahankan; pembuka tanpa H1 | `src/app/kinerja-rt/page.tsx`, `src/components/programs/ProgramCard.tsx`, `src/components/maps/AgeDistributionMapSection.tsx` |
| `/tentang` | Ringan–sedang | Profil cukup spesifik; fakta dipanelkan berulang, badge dan label uppercase; pembuka tanpa H1 | `src/app/tentang/page.tsx` |
| `/tim` | Ringan–sedang | Foto dan nama memberi identitas; layout dua kolom pada mobile menyisakan ruang teks sempit setelah foto 40%; pembuka tanpa H1 | `src/app/tim/page.tsx`, `src/components/team/TeamMemberPhoto.tsx` |
| `/kotak-saran` | Ringan | Label, anonim, persetujuan dan validasi ada; pembuka panjang dan tanpa H1; fokus error perlu diuji setelah polish | `src/app/kotak-saran/page.tsx`, `src/components/forms/SuggestionForm.tsx` |
| `/kegiatan`, `/ramuan`, `/wisata` | Ringan secara visual; gap konten | Data kegiatan/ramuan kosong; wisata hanya pembuka. Footer mendominasi dan tidak ada empty state yang cukup membantu; semua tanpa H1. Tidak menambah kegiatan/ramuan/fakta rekaan | `src/app/{kegiatan,ramuan,wisata}/page.tsx`, `src/data/{activities,recipes}.ts` |
| `/admin/login` | Ringan | Form tertib; cukup hilangkan pattern, besarnya shadow, uppercase dan istilah implementasi dalam instruksi pengguna | `src/app/admin/login/page.tsx`, `src/components/admin/LoginForm.tsx` |
| `/admin` | Sedang, sementara | Sembilan kartu statistik + ikon, grup QR dalam panel berlapis, URL uppercase; pertahankan isi dan target QR, bukan mengubah logika | `src/app/admin/(protected)/page.tsx` |
| Admin tanaman/zona/produk/penyakit/HerbaCode/kotak saran/media, baru/edit | Ringan–sedang, sementara | Komponen form sudah reusable; panel header/filter berbayang dan banyak metadata uppercase; daftar article vertikal belum memanfaatkan lebar desktop secara efisien | `src/app/admin/(protected)/**/page.tsx`, `src/components/admin/{AdminSidebar,AdminPageHeader,AdminFilterBar,AdminFormSection,fields,AdminStatusBadge}.tsx` |

### Temuan spesifik menurut tanda Unslop

| ID | Tanda, lokasi source, dan dampak | Rekomendasi |
|---|---|---|
| U01 | `globals.css:39`: soft shadow `0 18px 50px`, lift `0 26px 70px`; dipakai luas pada panel/kartu | Kartu statis tanpa shadow; floating layer saja memakai shadow netral kecil |
| U02 | `globals.css:114`: `.brand-pattern::before` bertitik terlihat sampai pada permukaan kartu dan area teks | Hilangkan pattern dekoratif, jangan menggantinya dengan grain/noise |
| U03 | `globals.css:147`: garis hover hijau–sage–kuning | Ganti state border/surface netral yang tenang |
| U04 | `globals.css:168`: lapisan kilau diagonal di atas media | Foto tetap jernih tanpa sheen buatan |
| U05 | `PublicCard.tsx:29`: shadow + ring + border + HoverCard | Satu batas visual; fokus tetap eksplisit pada link/kontrol |
| U06 | `HeroSection.tsx:27,33,54,66`: pill kaca, drop-shadow teks, dua CTA berbayang | Lokasi sebagai teks; headline solid; satu tombol utama dan link sekunder yang jelas |
| U07 | `HeroSection.tsx:10,23`: minimum 736–800px dan padding tetap | Tinggi mengikuti komposisi, tidak memaksakan layar penuh; mobile tidak menyisakan band kosong |
| U08 | `QuickAccessSection.tsx:56,59,66`: tile ikon berwarna/shadow, lift, deskripsi 12px dan line clamp | Akses cepat sebagai daftar tautan ringkas dengan nama tugas; label 16px |
| U09 | `HerbaCodeSection.tsx:63`: glass pada statistik, label mobile sekitar 10.9px | Angka tabular dan label 14px, divider sederhana; nilai tetap berasal dari data |
| U10 | `SectionHeading.tsx:22`, `CatalogPageHeader.tsx:18`, `PageHero.tsx:37`: uppercase tracking 0.16em dan bold | Sentence case, tracking normal; eyebrow hanya bila menambah konteks |
| U11 | `PosterPlantCard.tsx`, `HerbaCodePlantCard.tsx`, `HerbaCodeZoneCard.tsx`, `StatusBadge.tsx`: metadata menjadi banyak pill, nama ilmiah dipotong, semua CTA penuh | Utamakan nama lokal dan foto; metadata 14px tenang; tautan sekunder tanpa blok tombol gelap di setiap kartu |
| U12 | `PublicCardBody`: p-3.5 = 14px pada mobile; berbagai p-5/p-7 serta gap 2.5 bercampur pada panel sejenis | Konsolidasikan spacing 4px; 16/24px untuk kartu dengan density berbeda |
| U13 | `MapPreviewSection.tsx:43`: status glass mengambang menutupi sebagian denah | Pindahkan status ke caption di luar peta; peta tetap dapat dibuka/diunduh |
| U14 | `StreetCard.tsx:31`: strip repeating gradient; crop `object-cover` | Hilangkan strip; tampilkan papan utuh pada konteks membaca tulisan |
| U15 | `HoverCard.tsx:48`: semua kartu lift 4px + scale 1.012; `SafeImage.tsx:75` zoom 1.035 | Hilangkan transform dekoratif; hover warna/border saja |
| U16 | `Reveal.tsx`, `StaggerGroup.tsx`, `StaggerItem.tsx`: banyak section/grid masuk terpisah dengan rise 16–24px | Maksimal satu entrance ringan pada pembuka; konten edukasi langsung dapat dibaca |
| U17 | `ImagePlaceholder.tsx:34,45,57`: gradient, bentuk daun geometris, panel kaca sebagai fallback | Fallback netral yang jujur dan dapat diakses; tidak berpura-pura menjadi foto spesies |
| U18 | `SafeImage.tsx:50,71`: fallback hanya untuk URL kosong/lokal placeholder; tidak ada respons terhadap network image error | Regression test untuk URL gagal, kemudian fallback yang mempertahankan ukuran, alt, dan atribusi yang relevan |
| U19 | `FilterDialog.tsx:74`: label tombol hilang di desktop menjadi icon-only; pencarian katalog berada dalam dialog | Search tetap terlihat, filter sekunder tetap mempertahankan query param dan reset/pagination |
| U20 | `PosterPlantCatalog.tsx`: pagination 40×40px; `map.tsx:849` kontrol 32×32px | Target proyek minimal 44px, utama 48px; bukan klaim bahwa semua target 40px otomatis gagal WCAG |
| U21 | `map.tsx:933,936,950,619`: “Zoom in”, “Zoom out”, “Find my location”, “Close popup” | Label Bahasa Indonesia; tidak mengaktifkan lokasi saat audit |
| U22 | `SectionHeading.tsx:29` selalu H2 saat dipakai sebagai pembuka tujuh halaman | Satu H1 per halaman; H2 section dan H3 item; tanpa mengubah judul SEO |
| U23 | `SiteChrome.tsx:44` membungkus halaman dalam main; `peduli/page.tsx:28` dan detail:122 menambah main | Satu landmark main untuk konten publik |
| U24 | `ProductImage.tsx:45` memakai alt “Ilustrasi produk”, tetapi tidak menampilkan label “Ilustrasi” | Label yang terlihat dan klasifikasi foto/ilustrasi mengikuti metadata yang dapat diverifikasi |
| U25 | `ProgramCard.tsx`: kategori besar di blok hijau dan progress gradien meski progress belum tersedia | Status dan nilai faktual lebih langsung; tampilkan “Pendataan” tanpa visual progres yang menyesatkan |
| U26 | `AdminSidebar.tsx`: H1 nama brand; `AdminPageHeader.tsx`: judul konteks H2 | H1 milik konteks halaman; brand di sidebar bukan heading utama |
| U27 | Admin dashboard: URL QR memakai uppercase/tracking, sembilan stat cards, panel QR dalam panel | URL sesuai kapitalisasi aslinya, grouping angka ringkas, QR list dengan alignment konsisten |
| U28 | `src/data/navigation.ts`: beberapa route sekunder tidak tercakup dalam navigasi utama/footer | Audit link graph lalu tambahkan akses sekunder yang jelas untuk route yang sudah ada; pertahankan lima top-level |

**Yang tidak boleh salah dikategorikan:**

- `.brand-surface` radial wash, `@keyframes leaf-drift`, dan `AutoCarousel.tsx` ditemukan di source, tetapi tidak ditemukan pemakaian aktif di checkout. Ini cleanup prioritas rendah, bukan bukti bahwa beranda lokal sekarang melayang atau autoplay.
- `HomeCardRail` lokal adalah rail yang digeser pengguna, dengan fokus keyboard; pertahankan fungsi ini. Jangan menghapus rail karena audit komponen carousel lama.
- Skeleton pulse saat loading dan backdrop modal memiliki fungsi. Tidak perlu dihapus hanya karena memuat kata `animate` atau `backdrop`; rapikan durasi/kontras dan hormati reduced motion.
- Overlay foto yang menjaga kontras dapat dipertahankan. Yang dikurangi adalah dominasi gelap dan shadow, bukan semua perlindungan keterbacaan.
- Nama ilmiah boleh mengikuti konvensi tipografi botani; larangan italic untuk penekanan dekoratif tidak berarti menghapus konvensi nama ilmiah.
- Tidak ditemukan pemakaian emoji dekoratif pada source antarmuka yang dipindai; tidak perlu mengganti set Lucide yang sudah tersedia.

## 3. Arah desain yang disarankan

**Botanical Editorial × Community Portal**, berangkat dari materi Berua, bukan ornamen botani umum.

1. **Product:** Portal informasi tanaman, edukasi, peta, produk lokal, serta layanan warga RT 009/RW 006 Berua.
2. **Character:** Membumi, hangat, informatif.
3. **World:** Pekarangan TOGA, papan jalan tematik, kebun warga, lingkungan permukiman dan denah kampung.
4. **Moments:** Dokumentasi asli yang terverifikasi; foto tanaman dan peta yang dapat dibaca dengan jelas. Tidak semua section membutuhkan visual besar.
5. **Signature:** Label identifikasi editorial: nama lokal lebih dahulu, nama ilmiah/konteks jalan-zona di bawahnya, garis pemisah tipis. Tidak membuat kode spesimen palsu atau menampilkan kode QR internal sebagai ornamen.

**Komposisi:** header solid dan tenang dengan logo resmi; hero split asimetris bila foto yang disetujui memadai, teks pada ruang netral agar gambar tidak perlu ditenggelamkan overlay. Tetap dua akses hero yang ada. Urutan section beranda dipertahankan. Akses cepat lebih ringkas; katalog tetap katalog; halaman detail menjadi bacaan dengan kelompok informasi yang jelas. Peta dan foto papan diberi ruang menurut kebutuhan membaca, bukan crop seragam.

**Font:** rekomendasi Lora 400/500 hanya untuk H1 dan judul section publik. Poppins lokal 400/500 untuk isi, navigasi, form, label, kartu dan admin. Poppins sudah memiliki karakter dan tidak perlu diganti dengan sans baru. Lora tidak dipakai di tabel atau semua judul kartu. Pilihan mempertahankan Poppins sepenuhnya tetap layak; lembar perbandingan sudah dirender pada desktop dan mobile. Font Lora sementara disimpan hanya di folder audit, dari Google Fonts dengan OFL, belum ditambahkan ke bundel aplikasi.

**Media:** tidak menghasilkan foto AI. Keberadaan file hero lokal bukan bukti provenance foto lapangan; source dan hak pemakaiannya perlu dipastikan sebelum dipilih sebagai dokumentasi utama. Demikian pula gambar produk yang ditandai ilustrasi tidak boleh berubah menjadi klaim foto produk nyata. Gunakan Media Library dan status rights/privacy yang sudah ada; materi yang belum memenuhi syarat tidak menjadi moment baru. Tidak mengimpor media remote atau mengubah metadata production dalam tahap UI ini.

Lihat [lembar arah desain](../tmp/unslop-audit/design-direction.html), [gambar desktop](../tmp/unslop-audit/design-direction-desktop.png), [gambar mobile](../tmp/unslop-audit/design-direction-mobile.png). Ini lembar keputusan, **bukan screenshot after aplikasi**.

## 4. Usulan token

| Peran | Usulan |
|---|---|
| Canvas publik | `#FAF9F5` |
| Surface sekunder | `#F2F1EB`; putih untuk input/foto/panel yang membutuhkannya |
| Teks utama / sekunder / metadata | `#1C2A20` / `#505B51` / `#656D64` |
| Border dekoratif | `#D9DED4`; border kontrol dibuat cukup tegas, bukan hairline dekoratif |
| Accent | Hijau resmi `#0C3E22` untuk aksi utama, tautan/fokus dan pilihan |
| Warna brand pendukung | Sage `#89BB5E`, gold `#E5BA21`, earth `#7C592D`, cream asli `#F5F1DD` dipertahankan sebagai token pendukung, tidak semuanya menjadi surface/CTA sekaligus |
| Admin | Canvas `#F7F8F6`, surface putih, teks dari ramp yang sama; rail hijau brand tenang, tanpa pattern |
| Spacing | `4,8,12,16,20,24,32,40,48,64,80,96`px; 2px hanya nudge kontrol kecil |
| Gutter | 20px mobile; 24px tablet; 32px desktop |
| Container | Publik 1280px; isi bacaan 65–72ch; admin fluid sampai 1440–1600px, sidebar 256–272px |
| Hero H1 | Lora 40/44px mobile, 64/68px desktop; 400/500; panjang judul menentukan batas ukuran |
| Page H1 / section H2 | 32/40px mobile ke 48/56px desktop; H2 28/36 ke 36/44px |
| Isi publik / meta | Poppins 16/28px; meta 14/20px, tidak 10–12px untuk informasi penting |
| Kartu / kontrol | Judul kartu 18/24px bila lebar memadai; label 14–16px; body admin 14–16px sesuai kepadatan |
| Radius | Kontrol 8px; kartu 8–12px; panel 12–16px; nested radius mempertimbangkan padding |
| Shadow | Kartu statis tanpa shadow; layer kecil `0 1px 2px rgba(0,0,0,.05)`; popover `0 8px 24px rgba(0,0,0,.06)` |
| Target interaksi | Minimal proyek 44×44px; aksi utama 48px tinggi; focus outline 2–3px dengan offset 3–4px |
| Ikon | Lucide 18px, stroke 1.5 untuk kontrol/metadata; pengecualian terarah untuk simbol peta atau konten yang bermakna |
| Motion | Easing `cubic-bezier(.22,1,.36,1)`; feedback 160ms, menu 200ms, satu entrance opsional 320ms dengan rise maksimum 8px; reduced motion instan |

Kontras dihitung dari pasangan warna solid: teks utama/canvas **14.22:1**, sekunder/canvas **6.74:1**, metadata/canvas **5.08:1**, metadata/surface **4.73:1**, putih/hijau resmi **12.15:1**, ink/gold **8.12:1**. Ini verifikasi pasangan token, bukan sertifikasi kontras seluruh halaman atau teks di atas foto.

## 5. Rencana implementasi setelah disetujui

Branch terpisah yang diusulkan: `design/unslop-berua`. File lokal pengguna yang sudah ada tetap tidak dimasukkan ke commit. Setiap tahap perubahan dibuat commit lokal Conventional Commits; tidak push atau deploy.

Pertama siapkan baseline dan regression tests yang relevan. Kemudian jalankan sembilan pass **berurutan**, dimulai dari komponen design system dan diterapkan lintas halaman sesuai prioritas; jangan menambahkan visual/motion sebelum spacing, type dan layout bekerja.

| Pass | Pekerjaan konkret |
|---|---|
| 1. Spacing | Token gutter/container, padding kartu, jarak section, alignment ikon/label, touch targets |
| 2. Color | Neutral ramp, semantic states, kurangi pattern/gradien/shadow; audit kontras seluruh state |
| 3. Icons | Satukan ukuran/stroke, hilangkan tile dekoratif; label kontrol peta Indonesia |
| 4. Copy | Ringkas instruksi navigasi dan label; informasi kosong jujur; tidak mengubah fakta/klaim kesehatan |
| 5. Typography | Font yang disetujui, bobot 400/500, H1–H3, body/meta terbaca, angka tabular |
| 6. Layout | Hero/akses cepat, katalog dan detail, peta, form; perbaiki density admin sambil mempertahankan semua kontrol dan urutan section |
| 7. Details | Radius, fokus, selected/disabled/error, metadata vs status, atribusi dan gambar gagal |
| 8. Visuals | Crop yang tepat untuk tanaman/papan; hanya foto/ilustrasi dengan status sah; tidak membuat foto AI atau data baru |
| 9. Motion | Lepas lift/zoom/reveal massal, pertahankan feedback menu dan interaksi yang berguna |

Urutan prioritas penerapan: **fondasi + header → hero/beranda → tanaman dan HerbaCode → zona/jalan → peta → produk → program/kegiatan/informasi/PEDULI → form → admin**. Halaman ringan cukup mengikuti token dan perbaikan yang ditemukan. Laporan after mencocokkan setiap U01–U28 dengan before, after, test dan commit, bukan sekadar menyatakan “lebih modern”.

## 6. Risiko dan pencegahan regression

| Risiko | Pencegahan/gate |
|---|---|
| Token global merusak admin atau subprogram | Token per peran/surface, scope publik/admin; screenshot lintas template; ungu PEDULI dinilai sebagai identitas, bukan langsung dihapus |
| Perubahan font memotong nama tanaman atau tombol | Ukur keenam viewport; nama panjang/alias, nama ilmiah dan list panjang menjadi fixture; reserved font metrics dan local fonts |
| Search/filter/pagination berubah perilaku | Pertahankan URL, slug, query `q/zona/bagian/gambar/urut/halaman`; uji filter/reset/history dan pagination; jangan memindahkan logic DAL |
| Hasil scan QR rusak | Seluruh handler `/z/*`, `/qr/*`, target dan generator tetap; uji redirect tujuan sebelum/sesudah; jangan gunakan slug sebagai identitas QR |
| Media hilang atau atribusi terpotong | Regression test URL kosong, gagal 404/network, dan approved image; kredit/lisensi/sumber tetap terbaca; tanpa perubahan approval/publikasi |
| Peta/screen reader/keyboard memburuk | Pertahankan MapLibre dan data peta; test kontrol, popup, unduh, focus dan area gulir; jangan menilai overflow internal peta sebagai overflow dokumen |
| Form/CRUD/role terpengaruh | Field names, Server Actions, validator, permissions, Auth/RLS dan query tetap; test mutation hanya terhadap Supabase lokal dengan fixture E2E terpisah |
| Informasi kesehatan berubah makna | Jangan menulis ulang data manfaat/dosis/sumber/disclaimer sebagai bagian polish copy; catat masalah isi untuk review terpisah bila ditemukan |
| Snapshot nondeterministik | Bandingkan localhost sebelum/sesudah dengan data fixture sama, viewport sama, gambar selesai memuat, state scroll sama, reduced motion; mask dev indicator/map tile dinamis bila diperlukan |
| Source lokal tidak sama dengan production | Baseline utama commit lokal `c527a04`; foto production hanya referensi pembanding; jangan mengklaim deploy parity |

## 7. Hasil QA baseline

| Pemeriksaan | Hasil sebenarnya |
|---|---|
| `npm run lint` | Lulus pada pengulangan setelah memperbaiki aturan import pada skrip audit sementara. Percobaan awal gagal pada file audit CJS, bukan source aplikasi |
| `npm run build` | Lulus, exit 0. Static generation melakukan retry pertama untuk `/tanaman/oregano` dan `/tanaman/pala` karena >60 detik; akhirnya 179/179 selesai. Latensi data ini sudah ada pada baseline, bukan hasil redesign |
| `npm run test:unit` | **24 file, 169 test lulus**; ada warning konfigurasi loader Vite, bukan failure |
| Playwright test existing | **1 test lulus**: `public.spec.ts`, “desktop dan mobile navbar tetap accessible dengan struktur publik”. Dijalankan lewat CLI Playwright dengan filter eksplisit |
| Percobaan npm E2E awal | Flag `--grep` tidak diteruskan oleh wrapper npm pada host ini; suite terpilih lebih luas lalu dihentikan. Bukan hasil full-suite. Setelah itu perintah CLI langsung menjalankan satu test yang dimaksud |
| Pemeriksaan browser tambahan | Keyboard ArrowDown/Escape/focus-return, pencarian nol hasil, pagination ke halaman 2, validasi empat field wajib tanpa mutation terverifikasi |
| QR lama | GET `/z/khb-z01` mengembalikan 307 ke `/zona-kesehatan/imunitas-kuat`; endpoint legacy terverifikasi, bukan semua QR |
| Proteksi admin | Anonim diarahkan ke login; tidak menguji akun/role/CRUD |
| Reduced motion | Pada konteks reduce, tidak ada animasi aktif yang tercatat setelah beranda stabil |
| Responsive | Tidak ada overflow dokumen pada 24 pemeriksaan tambahan. Pagination 40px dan kontrol peta 32px tetap temuan usability; ini belum bukti semua halaman bebas overflow pada semua viewport |
| Gambar gagal | **Masalah teramati**: elemen img rusak tetap muncul setelah request gambar digagalkan. Pencatatan berhasil bukan berarti perilaku fallback lulus |
| Loading/error | Skeleton dan error handling ditinjau di source; belum memverifikasi seluruh loading transition, error server, atau sukses kirim saran secara end-to-end |
| Database/role/CRUD E2E | Tidak dijalankan: Docker daemon tidak aktif dan port Supabase lokal 54321 tidak terbuka; environment aplikasi menunjuk remote. Tidak reset/start/seed database production |

Baseline screenshot bukan screenshot comparison after: **belum ada after aplikasi**, karena perubahan menunggu persetujuan. Lembar arah desain adalah artefak usulan terpisah. Next dev sempat memperbarui otomatis AGENTS.md dan next-env.d.ts; hanya perubahan otomatis tersebut dikembalikan ke baseline setelah pemeriksaan. File lokal pengguna tidak diubah.

## Keputusan yang diminta

Setujui atau koreksi **Botanical Editorial × Community Portal dengan Lora untuk judul publik dan Poppins untuk UI/admin**, neutral ramp di atas, serta dokumentasi asli sebagai moment utama. Alternatif yang tetap valid: pertahankan Poppins seluruhnya dengan hirarki/rhythm baru.

Jeda sebelum source edit ini mengikuti permintaan pengguna dan [SKILL.md Unslop](C:/Users/Lenovo/.codex/skills/unslop/SKILL.md), langkah 4: **“Show the audit and the direction to the user and wait for their answer before editing.”** Persetujuan diperlukan karena arah desain menentukan komposisi, tipografi dan token lintas halaman. Sesudah disetujui, implementasi dilakukan pada branch terpisah sesuai batas scope yang telah diminta.
