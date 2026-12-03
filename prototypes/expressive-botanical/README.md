# Expressive Botanical Editorial — tiga prototipe lokal

Tahap pemilihan arah, 3 Desember 2026. Basis aplikasi: `design/unslop-berua`, commit `0562853`. Branch kerja: `design/expressive-botanical-prototypes`. Tidak ada perubahan pada `src/`, schema, authorization, integrasi, route, atau data production. Tidak ada push maupun deployment pada tahap ini.

Workflow diadaptasi dari [Unslop karya Damir Sokolovsky](https://heydamir.design/unslop), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Instruksi pengguna mendahulukan kekayaan komposisi dan identitas tempat; minimalisme bukan kriteria kelulusan.

## Buka dan bandingkan

Jalankan dari root repository:

```powershell
node prototypes/expressive-botanical/generate.mjs
node prototypes/expressive-botanical/serve.mjs
```

- Perbandingan: http://127.0.0.1:4173/
- A — Lorong Kehidupan: http://127.0.0.1:4173/a.html
- B — Herbarium Terbuka: http://127.0.0.1:4173/b.html
- C — Atlas Kampung: http://127.0.0.1:4173/c.html

Port 4173 hanya listen pada loopback. Ini bukan URL yang bisa dibuka pada ponsel atau komputer lain. Tautan fitur seperti `/tanaman`, `/z/...`, dan `/peta` diarahkan ke aplikasi existing pada port 3000; jalankan aplikasi secara terpisah bila ingin mengikuti tautan tersebut. Prototipe tidak menggantikan route Next.js dan tidak meniru pencarian, form, map interaktif, atau CRUD aplikasi. Tombol pembesaran denah, menu, kredit foto, dan indeks jalan B dapat dicoba langsung. Server menolak method selain GET/HEAD; tidak melakukan query database.

Screenshot desktop 1440×1000 dan mobile 390×844, masing-masing first fold dan full-page, ada di `tmp/expressive-phase2/shots/`. Halaman perbandingan menautkannya. Berkas PNG, hasil audit mesin, serta screenshot referensi sengaja berada di `tmp/` yang diabaikan Git. `capture.mjs` dapat membuat ulang enam pasangan screenshot dari prototipe dan snapshot yang sama.

## Audit homepage Phase 1: mengapa terasa hambar

Bukti visual: `tmp/unslop-audit/after/home-1440.png`, `home-390.png`, `home-top-1440.png`, serta screenshot tablet 768px. Ini hasil branch yang menjadi basis prototipe; audit tidak hanya membaca source.

| Masalah | Bukti dan lokasi | Dampak desain |
| --- | --- | --- |
| Warna menjadi latar yang hampir selalu sama | `src/app/globals.css`; screenshot penuh memperlihatkan dominasi putih hangat dan hijau sangat muda | Tidak ada pergantian atmosfer atau prioritas yang kuat sepanjang halaman |
| Hero memperkenalkan tanaman referensi sebelum tempat | `HeroSection.tsx`; Pegagan memenuhi setengah layar, logo dan lokasi menjadi satu-satunya petunjuk Berua | Mudah ditukar dengan portal herbal lain; objek nyata kampung kurang memimpin |
| Kredit gambar lebih menonjol dari konteks botani | First fold 1440: URL sumber panjang, tautan lisensi, perubahan file, kemudian label tanaman | Alur mata terputus; tinggi hero ditentukan metadata, bukan narasi |
| Header section dan grid memiliki ritme yang serupa | `QuickAccessSection.tsx` dan section homepage; foto, judul, deskripsi, tautan cenderung mendapat bobot setara | Bersih tetapi monoton; pengguna tidak menemukan beberapa momen penting yang berkesan |
| Jalan dan peta belum menjadi identitas utama | Papan jalan berukuran relatif kecil, peta menjadi satu section di antara banyak section lain | Aset yang paling spesifik Berua kurang dimanfaatkan |
| Tipografi tidak salah, tetapi skala belum mengarahkan pengalaman | Lora/Poppins sudah konsisten; kontras ukuran dan proporsi antarbagian masih konservatif | Serif terasa sebagai pergantian font, belum sebagai art direction |
| Ruang tablet tidak produktif | Audit kedua mengukur hero 768px sekitar 1161px; akses cepat baru mulai sekitar y=1326 | Akses navigasi utama tertunda saat QR dibuka pada perangkat menengah |

Masalahnya bukan kurangnya ornamen daun. Penghapusan glow, blur, floating elements, dan hover berlebihan sudah tepat. Yang belum menggantikannya adalah keputusan komposisi: visual utama yang spesifik, perbedaan skala, urutan pandangan, dan peran warna.

## Pembelajaran referensi, dengan batas observasi

- [Royal Botanic Gardens Kew](https://www.kew.org/): struktur informasi resmi memisahkan kunjungan, taman, ilmu pengetahuan, serta read/watch. Pembelajaran yang diambil: tujuan yang berbeda perlu memperoleh modul dan prioritas berbeda. Screenshot browser langsung terkena Cloudflare; saya tidak mengklaim telah memeriksa rendering visual homepage Kew secara penuh.
- [NYBG melalui penjelasan desainer Wolff Olins](https://wolffolins.com/news/new-york-botanical-garden-hires-wolff-olins-for-major-brand-refresh): pembaruan identitas mencakup logo, warna, tipografi, tone, serta hubungan ilmu, edukasi, ruang fisik, dan komunitas. Ini sumber primer mengenai pendekatan brand, bukan bukti visual website NYBG saat ini. Akses browser NYBG juga terkena pemeriksaan manusia. Logo NYBG tidak ditiru; identitas resmi Berua dipertahankan.
- [National Geographic](https://www.nationalgeographic.com/): rendering desktop diperiksa dan disimpan di `tmp/expressive-references/natgeo.png`. Feature story besar, indeks cerita yang lebih kecil, bidang kontras, dan fotografi menciptakan hierarki. Yang ditransfer adalah perbedaan bobot visual serta ritme konten; warna hitam-kuning, logo, layout persis, dan aset mereka tidak dipakai.

## Tiga arah, bukan tiga skin

### A — Lorong Kehidupan

- **Product:** portal kawasan herbal dan layanan masyarakat.
- **Character:** dokumenter, hangat, tegas, terbuka.
- **World:** papan lorong, kebun keluarga, denah, karya warga.
- **Moments:** hero papan Digestia, angka HerbaCode di bidang hijau pekat, galeri jalan asimetris.
- **Signature:** navigasi seperti petunjuk kawasan dan label spesimen yang mendukung foto.

Hero didominasi dokumentasi nyata; Lora berukuran besar berwarna emas di forest green. Quick Access menjadi pilihan arah yang jelas. Jalan menggunakan satu foto lebih besar dengan pasangan yang digeser secara terukur. Koleksi tanaman tetap mudah dibandingkan dalam empat portrait. Peta berpasangan dengan panel lokasi gelap. CTA warna tanah memberi penutup berbeda dari footer.

**Kelebihan:** hubungan dengan tempat paling jelas; visual lebih hangat dan kuat; urutan tindakan mobile lebih ringkas. **Kelemahan:** foto papan digunakan kembali karena aset lokal yang tersedia terbatas. Papan adalah dokumentasi, bukan pengganti foto suasana masyarakat. Beberapa bidang gelap berurutan perlu disetel lagi setelah arah dipilih.

### B — Herbarium Terbuka

- **Product:** pintu masuk pengetahuan tanaman dan edukasi Berua.
- **Character:** kuratorial, organik, tenang tetapi ekspresif.
- **World:** herbarium, label identifikasi, lembar peta, katalog tanaman.
- **Moments:** pembukaan dengan bingkai lengkung, indeks jalan manual, spesimen Pegagan unggulan.
- **Signature:** hubungan nama lokal, nama ilmiah, dan foto dalam label pameran.

Hero merupakan pembukaan pameran, bukan dokumentasi lingkungan. Jalan menggunakan satu foto utama dan indeks yang dapat dipilih, tanpa autoplay. Zona menjadi daftar dua kolom. Katalog menggunakan satu spesimen besar, pasangan pendamping, serta lembar Rosella lebar. Peta menjadi satu hamparan besar dengan informasi lokasi di bawahnya. Produk memakai framing lengkung yang senada dengan pembukaan.

**Kelebihan:** karakter edukasi/editorial paling kuat; variasi skala spesimen paling jauh dari grid kartu. **Kelemahan:** identitas lokal hero lebih lemah; bidang terang masih dominan di awal. Headline dan foto menghasilkan hero mobile yang lebih panjang. Tidak direkomendasikan sebagai pilihan utama jika prioritasnya orientasi cepat warga dari QR.

### C — Atlas Kampung

- **Product:** portal untuk mengenali lokasi dan jalur informasi kampung.
- **Character:** terarah, informatif, lokal, praktis.
- **World:** denah PWK, petunjuk jalan, zona, titik layanan.
- **Moments:** denah asli pada hero, jalur navigasi emas, indeks tanaman horizontal.
- **Signature:** bahasa visual atlas dan wayfinding yang berpijak pada peta aktual.

Peta asli menjadi objek terbesar saat halaman dibuka. Quick Access berupa penunjuk arah kontras. Angka 88 menjadi fokus data HerbaCode, dengan 20 dan 205 sebagai konteks pendamping. Zona memakai bidang hijau tua; tanaman menggunakan foto dan label berdampingan. Jalan berupa dua kolom foto lebar, berbeda dari A dan indeks B.

**Kelebihan:** fungsi wilayah paling jelas; aset Berua langsung terbaca; komposisi cocok untuk pengunjung yang ingin mengenali kawasan. **Kelemahan:** teks di denah asli padat dan harus diperbesar pada ponsel. Pengulangan peta pada hero dan section existing disengaja untuk evaluasi peran, bukan keputusan final. Perlu satu prioritas peta setelah pemilihan arah.

**Rekomendasi:** A sebagai arah utama. Bahasa label B bisa menguatkan katalog; prinsip orientasi C bisa menguatkan halaman peta. Jangan mencampur seluruh efek dan komposisi menjadi satu halaman. Pilihan pengguna tetap menjadi gate sebelum aplikasi diubah.

## Aturan desain yang diuji pada prototipe

Ini kandidat token, belum menggantikan design system aplikasi.

| Peran | A | B | C |
| --- | --- | --- | --- |
| Forest | `#153c2d` | `#344f2f` | `#243f32` |
| Hijau pekat | `#0d2c22` | `#23391f` | `#173025` |
| Sage | `#dbe5d4` | `#d4dfc9` | `#e4e9da` |
| Kertas | `#f5f1e7` | `#eee9da` | `#ece9df` |
| Permukaan terang | `#fffdf7` | `#faf8f0` | `#fffdf7` |
| Tanah | `#6b4934` | `#745139` | `#79543b` |
| Emas | `#e3bb59` | `#e3bb59` | `#e8bf61` |

Warna merupakan perluasan tonal dari hijau, cokelat, kuning, dan hijau muda existing, bukan identitas baru. Logo resmi tidak diwarnai ulang. Saat konsolidasi, token resmi `#0c3e22`, `#89bb5e`, `#7c592d`, dan `#e5ba21` tetap menjadi acuan brand; pilihan warna permukaan harus diputuskan berdasarkan konsep terpilih dan uji kontras.

1. **Spacing:** skala 4px; gutter 20px mobile, 32px tablet, container desktop 1280px; section 56/64/88px. Margin besar berfungsi membedakan bab, bukan mengisi ruang kosong hero.
2. **Color:** bidang gelap untuk momen utama, sage untuk konteks, netral untuk membaca; emas menandai tindakan/angka utama. Warna bukan lapisan identik pada semua kartu.
3. **Icons:** satu keluarga stroke 1.5, ukuran kontrol 24px dan kategori 32–40px. Ikon membantu arah, lokasi, atau tema; tidak dipasang sebagai ornamen pada semua judul.
4. **Copy:** fakta dan deskripsi dari snapshot dipertahankan; headline adalah framing editorial. Tidak ada statistik, testimoni, kegiatan, produk, atau klaim kesehatan baru. Kode urutan 01–04 adalah indeks visual, bukan kode zona atau identitas QR.
5. **Typography:** Lora 400 untuk heading publik; Poppins 400/500 untuk teks/UI. Display A/C lebih ringkas di mobile, B sengaja lebih monumental. Nama ilmiah tetap miring sesuai konvensi botani existing. Pemakaian final untuk lansia memerlukan pembesaran teks dan evaluasi ukuran metadata.
6. **Layout:** urutan section existing dipertahankan. Dokumentasi jalan, katalog, peta, produk, serta program memakai struktur sesuai fungsinya. Galeri asimetris hanya dipakai ketika tidak mengganggu perbandingan item.
7. **Details:** divider sebagai struktur; radius kontrol 4px, bukan semua elemen berbentuk pill. Lengkung B adalah photographic framing yang konsisten. Kredit sumber dapat dibuka, tetap tersedia; tautan sumber/lisensi tidak dihapus.
8. **Visuals:** dokumentasi papan ditampilkan utuh dengan contain. Foto tanaman dapat dicrop untuk framing tanpa mengklaim lokasi. Denah tidak digambar ulang atau diubah datanya. Tidak ada ilustrasi AI, stok kegiatan, filter warna berat, atau fake landscape.
9. **Motion:** feedback warna 160ms, tanpa hover scale, parallax, autoplay, reveal massal, atau loop. Indeks jalan berubah hanya setelah tindakan pengguna. Reduced motion mematikan transition dan smooth scroll.

## Asal konten dan media

- `snapshot.json` dibekukan dari HTML Preview commit 0562853 yang tersimpan saat smoke test. Angka 20 zona, 88 tanaman unik, 205 relasi adalah data publik saat capture, bukan angka yang dikarang. Snapshot tidak menjamin keadaan database hari ini. Ketiga alternatif sengaja memakai snapshot identik; implementasi aplikasi berikutnya tetap menggunakan DAL dan data dinamis existing.
- `snapshot.mjs` adalah alat dokumentasi untuk ekstraksi ulang dari arsip `tmp/unslop-preview/home.html`; arsip bukan input wajib untuk membuka atau membuat halaman, karena JSON sudah tersedia. Metadata hak media yang disimpan di JSON diverifikasi melalui GET publik ke Media Library. Ekstraksi ulang tidak boleh menimpa metadata dengan data kosong.
- Dokumentasi approved yang ditemukan dalam pemeriksaan tipe dokumentasi/hero/peta: 18 record untuk sembilan papan jalan, termasuk attachment zona dan jalan. Ini bukan bukti bahwa seluruh Media Library tidak memiliki foto lain; dokumentasi hero lingkungan yang sesuai belum terverifikasi pada set tersebut.
- Papan: `public/images/streets/`, atribusi existing “Dokumentasi KKN Kampung Herbal Berua, 2026.” Denah: `public/images/peta/`, Tim Perencanaan Wilayah dan Kota. Tidak ada koordinat atau data kesehatan baru.
- Pegagan, Kelor, Rosella: gambar approved dari storage proyek, sumber serta CC BY-SA tersedia di kredit expandable. Kunyit mengikuti media approved existing yang tidak memiliki kredit eksternal pada metadata; prototipe tidak mengarang lisensi/creator.
- Produk: empat ilustrasi existing dengan label **Ilustrasi** yang selalu terlihat; bukan klaim foto produk aktual. Seluruh deskripsi/status tetap berasal dari homepage existing.
- Program: status “Berjalan”/“Direncanakan” dan “Progres: Pendataan” dipertahankan. Foto papan diberi penjelasan bahwa itu dokumentasi papan, bukan foto pelaksanaan kegiatan.
- Tim: sepuluh foto dan nama yang sudah dipublikasikan dari `src/data/team.ts`; tidak mencari identitas baru. Empat logo kolaborator dan logo inti dipertahankan. Tidak ada nomor telepon atau alamat rumah warga.
- Asset hero lama `kampung-herbal-hero` yang provenance-nya belum terbukti tidak dipakai.

## Temuan audit kedua: pekerjaan setelah pilihan

| Prioritas | Masalah | Kriteria penerimaan dan penjagaan regression |
| --- | --- | --- |
| High | Pagination/CTA pada teks 200%; root `overflow-x:clip` menyembunyikan gejala | Hilangkan sumber min-width/nowrap yang bermasalah, pagination reflow, cek batas aktual kontrol, jangan sekadar document.scrollWidth. Uji 390px dan seluruh viewport target. |
| High | Admin terautentikasi belum diverifikasi; konflik kontrak role | Putuskan kontrak secara terpisah, lalu jalankan fixture lokal dan test role/CRUD yang sesuai. Tidak mengubah authorization saat redesign. |
| Medium | Heading H1→H3, termasuk admin | Periksa accessibility tree yang terlihat, bukan H2 dialog tertutup. Sesuaikan level sesuai konteks, uji publik dan admin. |
| Medium | Target interaksi terlalu kecil | Audit ukuran dan jarak target; utamakan 44px untuk kontrol utama, keyboard dan focus terlihat. |
| Medium | QR: informasi Perhatian/Manfaat per Zona tertunda | Setelah scan, identitas tanaman dan orientasi zona segera jelas; Perhatian mudah ditemukan sebelum uraian panjang. Tetap pertahankan disclaimer, relasi per zona, dan identitas permanen. |
| Medium | Kredit gambar mendominasi | Ringkas pemicu tampilannya, kredit lengkap tetap dapat diakses; jangan membuang lisensi/sumber/perubahan. Prototipe memperlihatkan kandidat disclosure, bukan mengubah Media Library. |
| Medium | Respons pencarian lambat mengembalikan input sementara | Lindungi state input dari acknowledgement lama; regression test respons RSC tertunda, rapid typing, back/forward URL, reset, filter dan pagination. |
| Low–Medium | Anchor styling dan 404 tidak konsisten | Pastikan underline/focus tidak kalah oleh selector global; samakan sistem judul, konteks error, dan link pulang tanpa mengubah routing. |

Lima E2E yang dulu dilewati berasal dari responsive test 320/375/768/1024/1440px: bagian publik dijalankan, bagian login/dashboard/form admin ditahan guard `hasSupabaseE2EEnv()` karena environment runner tidak lengkap. Itu bukan bukti CRUD lulus. Docker lokal sebelumnya juga belum tersedia. Database test dan CRUD wajib memakai Supabase lokal terisolasi; environment production tidak boleh dipakai untuk membuat test seolah berhasil.

Kontrak terpisah masih membutuhkan keputusan: AGENTS mengizinkan editor draft/pending dan validator read-only, sedangkan baseline `src/lib/auth/permissions.ts` serta test menolak keduanya dari dashboard. Ini masalah baseline, bukan hasil prototipe. Tidak ada perubahan authorization dalam branch ini.

## Validasi tahap prototipe

Perintah pemeriksaan:

```powershell
npm run lint
node prototypes/expressive-botanical/verify.mjs
node prototypes/expressive-botanical/capture.mjs
```

Hasil akhir:

- `npm run lint`: lulus, tanpa error maupun warning pada run terakhir.
- `verify.mjs`: lulus 36 kombinasi konsep × viewport × skala teks. Lebar 360/390/768/1024/1440/1920, teks 100% dan 200%; tidak ada elemen terlihat yang melewati viewport. Pemeriksaan memakai batas elemen aktual dan visibility, bukan hanya lebar dokumen.
- Tiga kelompok interaksi: menu mobile dengan 14 link, keyboard Enter/Escape/focus return; dropdown desktop termasuk batas 1024px; dialog denah/Escape/focus return; fallback saat request gambar storage diblokir. Seluruhnya lulus. Pemilihan foto Glycemia melalui indeks B juga lulus.
- Enam capture final 1440/390, masing-masing full-page dan first fold: satu H1, satu main, kedua font lokal termuat, tidak ada gambar rusak dan tidak ada page error pada setiap capture. Workbench mode desktop/mobile juga diperiksa di browser.
- Bukti mesin: `tmp/expressive-phase2/verification.json`, `capture.json`; screenshot perbandingan `comparison-desktop.png`, `comparison-mobile.png`. Seluruh galeri penuh diperiksa sebagai contact sheet, kemudian pembukaan desktop/mobile diperiksa pada ukuran baca.
- Run awal sempat menemukan posisi dropdown layanan melewati batas 1024px; sudah diperbaiki dengan alignment ke kanan dan diuji ulang. Tidak disembunyikan dengan clipping.

| Ukuran final | A | B | C |
| --- | --- | --- | --- |
| Awal Quick Access, desktop 1440 | y=760 | y=743 | y=863 |
| Awal Quick Access, mobile 390 | y=876 | y=1163 | y=1010 |
| Tinggi halaman mobile 390 | sekitar 17.039px | sekitar 17.244px | sekitar 16.962px |

Angka tersebut menjelaskan kompromi, bukan skor kualitas: B lebih lambat mencapai navigasi berikutnya, dan ketiganya masih panjang. Team showcase dan dokumentasi lengkap berguna untuk membandingkan art direction, tetapi kepadatan homepage final perlu disunting setelah pilihan tanpa menghapus fitur maupun akses ke konten.

Script browser membatasi request ke GET/HEAD/OPTIONS. Pemeriksaan root font-size 200% adalah proxy reflow teks, bukan sertifikasi WCAG atau pengganti zoom browser dan uji perangkat nyata. Pemeriksaan ini tidak mencakup seluruh kombinasi warna, screen reader nyata, atau flow publik setelah berpindah ke aplikasi port 3000.

Build aplikasi, unit, E2E aplikasi, database, serta CRUD admin tidak dijalankan ulang sebagai gate implementasi desain pada tahap pemilihan ini. Source aplikasi belum berubah. Lulus pemeriksaan prototipe tidak boleh dibaca sebagai seluruh temuan aplikasi telah diperbaiki.

Risiko desain yang masih terbuka: homepage panjang karena seluruh cuplikan dan tim ditampilkan; B lambat di mobile; C menduplikasi peta dan denah padat; A menggunakan papan berulang. Pemilihan konsep harus dilanjutkan dengan penyuntingan kepadatan tanpa menghapus route/fitur. Setelah pilihan: konsolidasi token → homepage dinamis → katalog/detail/QR → publik lain → admin terpisah → visual/a11y/regression QA → Preview, tanpa production deployment.
