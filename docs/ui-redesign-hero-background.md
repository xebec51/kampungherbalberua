# Pengembalian hero bergambar latar

Tanggal: 5 Desember 2026. Branch: `design/hero-background`.

## Ruang lingkup

Mengikuti permintaan pengguna, bagian pembuka setelah header kembali menggunakan gambar latar penuh dari konsep awal (`03b18ff` / `c527a04`). Komposisi A+B di bawahnya dipertahankan. Pedoman kualitas: Unslop karya Damir Sokolovsky.

Gambar existing `/images/home/kampung-herbal-hero.webp` tidak dibuat ulang. Provenance dokumentasi lokalnya belum terverifikasi; keterangan “Visual latar ilustratif” mencegah klaim bahwa ini dokumentasi kondisi nyata Berua. Gambar bersifat dekoratif, dengan alt kosong; informasi halaman tetap dalam teks HTML.

Improvisasi terbatas pada overlay terarah untuk kontras, pasangan Lora–Poppins, hierarki judul, dan susunan tombol mobile. Warna forest dan emas dipertahankan. Background solid tetap tersedia ketika gambar gagal. Tinggi section dapat mengikuti konten ketika teks diperbesar; tidak memakai overflow-x clip.

Digestia kembali ke galeri empat jalan karena tidak lagi digunakan sebagai foto hero. Tidak ada perubahan route, slug, QR, fakta, data, SEO, Supabase, RLS, authorization, dependency, atau Media Library.

## Verifikasi

- Lint dan production build berhasil.
- Unit test: 178 lulus pada 26 file.
- Screenshot desktop 1440px dan mobile 390px diperiksa langsung; 28 gambar per viewport berhasil dimuat tanpa fallback. Halaman tidak meluap horizontal; album jalan mobile tetap bergulir dalam container.
- Artefak lokal: `tmp/hero-background/after/` dan `tmp/hero-background/home-capture.json`, diabaikan Git.
- E2E terarah: 15 lulus, mencakup beranda, navbar, viewport responsive, reflow teks 200%, dan navigasi ketika gambar background gagal dimuat. Tidak mengklaim seluruh suite E2E diulang.

Tidak ada mutation database atau pengujian CRUD production. Pengujian database dan CRUD terautentikasi tidak diulang untuk perubahan presentasi hero ini; keterbatasan environment Supabase lokal pada laporan A+B tetap berlaku.
