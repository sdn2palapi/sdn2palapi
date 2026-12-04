# BLOGGER LABEL & CONTENT AUDIT — SDN 2 PALAPI

Tanggal audit awal (read-only publik): 2026-12-02 (Asia/Makassar)  
Blog ID teridentifikasi (wajib string): `2458151230908710000`  
Nama Blog: `SD NEGERI 2 PALAPI`

> Dokumen ini tidak memuat kredensial atau API key sesuai `docs/BLOGGER_API.md` Bagian 7.

## 1. Inventaris Label Aktual pada 12 Post Publik

| Label Aktual di Blogger | Jumlah Post | Pemetaan Kategori Portal (`data/labels.ts`) | Keterangan |
|---|---:|---|---|
| `Informasi` | 8 | `/berita` (alias kategori Berita) | Label paling dominan pada post eksisting |
| `Artikel` | 5 | `/artikel` | Sesuai label standar |
| `Parenting` | 3 | `/artikel` (alias kategori Artikel) | Tulisan edukasi pendampingan orang tua |
| `Pengumuman` | 2 | `/pengumuman` | Sesuai label standar |
| `Agenda` | 2 | `/agenda` | Tanggal acara tidak boleh disamakan otomatis dengan `publishedAt` |
| `Prestasi` | 1 | `/prestasi` | Sesuai label standar |
| `Hardiknas` | 1 | `/artikel` (alias kategori Artikel) | Artikel tematik Hari Pendidikan Nasional |
| `Berita` | 0 | `/berita` | Label standar baru untuk publikasi berikutnya |
| `Galeri` | 0 | `/galeri/foto` | Label standar baru untuk dokumentasi foto berikutnya |
| `Featured` | 0 | Modifier unggulan (bukan kategori) | Opsional untuk menandai post sorotan |

## 2. Catatan Teknis Multi-Label Blogger API v3
Pada endpoint `GET /blogs/{blogId}/posts`, parameter `labels=A,B` di Blogger menerapkan filter **AND** (hanya mengembalikan post yang memiliki kedua label sekaligus). Oleh karena itu, `lib/blogger/queries.ts` mengambil masing-masing alias label secara terpisah, melakukan deduplikasi berdasarkan `id` bertipe `string`, lalu mengurutkan berdasarkan `publishedAt` terbaru.

## 3. Inventaris Halaman Statis Blogger (`/p/*.html` — 15 Halaman)
- Halaman konten/referensi sekolah: `/p/about.html`, `/p/kontak.html`, `/p/logo.html`, `/p/surat-keluar.html`, `/p/daftar-isi-survey-karakter.html`, `/p/privacy-policy.html`, `/p/disclaimer.html`, `/p/terms-conditions.html`, `/p/sitemap.html`.
- Halaman utilitas bawaan template Blogger lama (tidak dimigrasikan ke Next.js): `qr-code-generator-pro`, `welcome-generator`, `teacher-generator`, `alumni-testimonials-generator`, `agenda-generator`, `achievement-generator`.
