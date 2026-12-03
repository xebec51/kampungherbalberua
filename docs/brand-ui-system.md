# Brand UI System Kampung Herbal Harmony Berua

Arah yang disetujui: **Botanical Editorial × Community Portal**, Lora untuk judul publik dan Poppins untuk isi, navigasi, serta admin. Karakter: membumi, hangat, informatif. Kekayaan visual berasal dari tanaman, dokumentasi papan jalan, peta, dan karya masyarakat yang tersedia.

Workflow diadaptasi dari [Unslop, Damir Sokolovsky](https://heydamir.design/unslop), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Token

Sumber implementasi: src/app/globals.css.

| Peran | Nilai | Pemakaian |
| --- | --- | --- |
| Hijau resmi | #0c3e22 | Navigasi, tombol primer, tautan, fokus |
| Hijau dalam | #082719 | Footer dan rail admin |
| Latar publik | #faf9f5 | Kanvas halaman |
| Permukaan netral | #f2f1eb | Area media dan pemisahan isi |
| Permukaan hijau | #eef1e9 | Umpan balik interaksi dan konteks |
| Teks | #1c2a20 | Judul dan isi |
| Teks sekunder | #505b51 | Penjelasan sekunder |
| Metadata | #656d64 | Keterangan dan atribusi |
| Garis | #d9ded4 | Divider |
| Batas kontrol | #7c8876 | Input/select/textarea |
| Coklat resmi | #7c592d | Label konteks |
| Kuning resmi | #e5ba21 | Aksen terbatas pada identitas/status |
| Hijau muda resmi | #89bb5e | Aksen pendukung, bukan teks kecil pada putih |
| Error | #a3352b | Validasi form |
| Kanvas admin | #f7f8f6 | Area kerja |

Radius kartu 8px, panel 12px. Bayangan 0 1px 2px digunakan hemat; bayangan 0 8px 24px untuk lapisan mengambang seperti menu. Hindari radial glow, gradient dekoratif, ornamen mengambang, dan panel berulang untuk setiap paragraf.

## Tipografi dan ritme

Font disajikan lokal melalui next/font/local. Lora variable beserta OFL tersedia di src/assets/fonts/lora/; Poppins Regular dan Medium memakai aset existing.

- Lora 400: judul halaman dan section publik. Hero memakai clamp(2.5rem, 5vw, 4rem), line height 1.1.
- Poppins 400: isi; 500: navigasi, tombol, judul kartu. Admin memakai Poppins sepenuhnya.
- Isi utama 16px, line height sekitar 1.75; metadata 14px. Input 16px untuk keterbacaan dan menghindari zoom otomatis pada mobile.
- Nama ilmiah tetap miring. Label konteks memakai kalimat biasa, tanpa uppercase dan tracking lebar.
- Skala ruang utama: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px.
- Container publik maksimum 1280px, gutter 20px mobile / 24px tablet / 32px desktop. Container kerja admin maksimum 1600px.

## Komposisi dan komponen

- Header hijau solid, logo resmi, lima item utama, dropdown keyboard/Escape dengan pengembalian fokus. Mobile tetap memuat semua tautan publik.
- Hero memisahkan judul dari foto referensi tanaman beratribusi; label botani mengikat visual dengan katalog. Foto referensi tidak dinyatakan sebagai dokumentasi lapangan Berua. Fallback memakai dokumentasi papan jalan existing.
- Akses cepat berupa daftar tautan. HerbaCode memakai angka dan divider. Jalan/zona memakai dua kolom, tanaman memakai grid foto, sehingga section tidak mengulang pola yang sama.
- Pencarian katalog tampil langsung; dialog menyimpan filter lanjutan. Parameter URL, pagination, serta logika seleksi dipertahankan.
- Detail tanaman memakai area baca dan foto tanpa panel pembungkus besar. Relasi dan manfaat tetap dipisahkan per zona.
- BrandCard menyediakan varian section tanpa kotak. PublicCard memakai batas tipis dan tautan teks. Status publik berupa metadata; status admin tetap semantik.
- Dashboard mengutamakan angka, daftar dengan divider, form, dan area kerja lebih lebar. Jangan mengubah pemeriksaan role/action untuk presentasi.
- Empty state menjelaskan keadaan sebenarnya dan menyediakan tautan lanjutan; jangan menambah fakta atau aktivitas rekaan.

## Media dan aksesibilitas

Logo resmi dan kolaborator, sumber, lisensi, serta disclaimer kesehatan dipertahankan. Tidak ada foto AI, unggahan, atau perubahan Media Library dalam redesign ini.

SafeImage menjaga atribusi di server dan memakai client boundary kecil ImageWithFallback untuk kegagalan jaringan. Fallback mempertahankan rasio gambar dan mengatakan gambar tidak tersedia. Aset ilustrasi produk diberi penanda **Ilustrasi**. Foto papan memakai contain agar teks papan tidak terpotong.

Gunakan satu H1 dan satu main per halaman, heading berurutan, kontrol utama minimal 44px, fokus terlihat, label eksplisit, serta aria-describedby untuk error form. Kotak saran memfokuskan isian pertama yang gagal validasi. Error boundary publik tidak menampilkan error mentah.

## Motion dan responsivitas

Konten baca langsung terlihat tanpa observer/hydration. Tidak ada hover lift, zoom kartu, reveal per section, atau dekorasi berulang. Transisi warna 160ms; dropdown 200ms; satu entrance hero 320ms dengan pergeseran 8px. Easing cubic-bezier(.22, 1, .36, 1). Reduced motion menonaktifkan animasi dan smooth scroll.

Target validasi: 360, 390, 768, 1024, 1440, 1920px. Rail beranda boleh bergulir di dalam container; halaman tidak boleh meluap horizontal. Hasil dan keterbatasan QA: docs/ui-redesign.md.
