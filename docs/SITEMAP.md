# SITEMAP & INFORMATION ARCHITECTURE

## SDN 2 PALAPI — Digital School Portal 2.0

| Metadata | Detail |
|---|---|
| Document | SITEMAP.md |
| Version | 1.0 |
| Status | Proposed — pending approval |
| Parent document | docs/PRD.md |
| Production domain | https://www.sdn2palapi.sch.id |
| Frontend | Next.js App Router |
| CMS | Blogger API v3 |
| Language | Bahasa Indonesia |
| Timezone | Asia/Makassar |

## 1. Purpose

Dokumen ini mendefinisikan arsitektur informasi, struktur navigasi, routing, hierarki halaman, sumber data, perjalanan pengguna, dan aturan migrasi URL website SD Negeri 2 Palapi. Dokumen ini menjadi acuan bagi Google Antigravity sebelum tahap desain dan implementasi.

## 2. Information Architecture Principles

- Mobile-first, intuitif, dan konsisten.
- Enam menu utama; kedalaman navigasi maksimal dua tingkat pada menu utama.
- Informasi penting dapat ditemukan tanpa harus membuka banyak halaman.
- Konten dinamis berasal dari Blogger, bukan duplikasi manual pada frontend.
- Gunakan bahasa Indonesia dan istilah yang mudah dipahami.
- Jangan menampilkan halaman kosong, tautan layanan fiktif, atau data sekolah yang belum diverifikasi.
- Pertahankan URL lama atau sediakan redirect permanen yang relevan.

## 3. Master Sitemap

```text
/                                   Beranda
├── /profil                         Profil sekolah
│   ├── /profil/sejarah             Sejarah sekolah
│   ├── /profil/visi-misi            Visi dan misi
│   ├── /profil/guru                Guru dan tenaga kependidikan
│   ├── /profil/struktur-organisasi  Struktur organisasi
│   └── /profil/sarana-prasarana     Sarana dan prasarana
├── /informasi                      Pusat informasi
│   ├── /berita                     Berita sekolah
│   ├── /artikel                    Artikel pendidikan
│   ├── /pengumuman                 Pengumuman
│   ├── /agenda                     Agenda sekolah
│   └── /prestasi                   Prestasi
├── /galeri                         Pusat galeri
│   ├── /galeri/foto                Galeri foto
│   └── /galeri/video               Galeri video
├── /layanan                        Layanan digital
├── /kontak                         Kontak sekolah
├── /post/[id]/[slug]               Detail konten Blogger (canonical)
├── /cari?q=kata-kunci              Pencarian
├── /kebijakan-privasi              Kebijakan privasi
├── /sitemap                        Sitemap untuk pengguna
├── /sitemap.xml                    Sitemap untuk mesin pencari
├── /robots.txt                     Aturan crawler
└── not-found                       Halaman 404 (HTTP 404)
```

Catatan: /informasi merupakan halaman hub. URL kategori seperti /berita berada langsung di root walaupun secara navigasi berada di bawah Informasi. Detail konten memiliki satu URL canonical walaupun muncul di beberapa kategori. Pola canonical ini merupakan usulan; audit URL lama dapat menghasilkan keputusan untuk mempertahankan pola Blogger sebagai canonical sebelum implementasi.

## 4. Navigation System

| Menu utama | URL | Submenu | Prioritas |
|---|---|---|---|
| Beranda | / | — | P0 |
| Profil | /profil | Sejarah, Visi dan Misi, Guru dan Tendik, Struktur Organisasi, Sarana dan Prasarana | P0 |
| Informasi | /informasi | Berita, Artikel, Pengumuman, Agenda, Prestasi | P0/P1 |
| Galeri | /galeri | Foto, Video | P1 |
| Layanan Digital | /layanan | Tautan layanan yang telah disetujui | P1 |
| Kontak | /kontak | — | P0 |

Desktop: header berisi logo, nama sekolah, menu, dropdown yang dapat dioperasikan dengan keyboard, dan tombol pencarian jika fitur tersedia. Mobile: menu hamburger dengan accordion submenu, tombol tutup, fokus yang dikelola dengan benar, dan indikator menu aktif. Menu induk dapat dibuka sebagai halaman hub tanpa menghalangi akses submenu. Footer: identitas sekolah, kontak, tautan utama, layanan aktif, media sosial resmi, kebijakan privasi, sitemap. Fitur yang belum siap disembunyikan dari navigasi dan sitemap publik.

## 5. Route Inventory

P0 = wajib untuk peluncuran; P1 = tahap lanjutan atau peluncuran jika siap; P2 = opsional. Kontak dan halaman hub profil/informasi ditetapkan sebagai P0 agar navigasi utama berfungsi. Kebijakan privasi, sitemap teknis, dan redirect merupakan kebutuhan operasional P0.

| Route | Page title | Data source | Priority |
|---|---|---|---|
| / | Beranda | Local + Blogger | P0 |
| /profil | Profil Sekolah | Local | P0 |
| /profil/sejarah | Sejarah Sekolah | Local | P0 |
| /profil/sambutan | Sambutan Kepala Sekolah | Local | P0 |
| /profil/visi-misi | Visi dan Misi | Local | P0 |
| /profil/guru | Guru dan Tenaga Kependidikan | Local | P0 |
| /profil/struktur-organisasi | Struktur Organisasi | Local | P1 |
| /profil/sarana-prasarana | Sarana dan Prasarana | Local | P1 |
| /informasi | Informasi Sekolah | Blogger | P0 |
| /berita | Berita Sekolah | Blogger | P0 |
| /artikel | Artikel Pendidikan | Blogger | P0 |
| /pengumuman | Pengumuman | Blogger | P0 |
| /agenda | Agenda Sekolah | Blogger + optional local config | P1 |
| /prestasi | Prestasi Sekolah | Blogger | P1 |
| /galeri | Galeri Kegiatan | Blogger + local config | P1 |
| /galeri/foto | Galeri Foto | Blogger | P1 |
| /galeri/video | Galeri Video | Approved YouTube links / Blogger | P1 |
| /layanan | Layanan Digital | Local config | P1 |
| /kontak | Kontak Sekolah | Local | P0 |
| /post/[id]/[slug] | Judul konten | Blogger | P0 |
| /cari?q=... | Hasil Pencarian | Blogger | P1 |
| /kebijakan-privasi | Kebijakan Privasi | Local, approved | P0 |
| /sitemap | Peta Situs | Route configuration | P1 |
| /sitemap.xml | XML Sitemap | Route + Blogger | P0 |
| /robots.txt | Robots | Site config | P0 |

## 6. Page Anatomy

### 6.1 Beranda

Urutan awal (dapat disempurnakan saat wireframing):

1. Header dan navigasi.
2. Hero: identitas, slogan resmi, foto sekolah, CTA Jelajahi Sekolah.
3. Pengumuman penting jika tersedia.
4. Sambutan kepala sekolah.
5. Statistik sekolah yang telah diverifikasi.
6. Akses cepat layanan aktif.
7. Berita terbaru dan tautan Lihat Semua Berita.
8. Prestasi sekolah.
9. Galeri kegiatan.
10. Agenda mendatang.
11. Footer.

Bagian P1 dapat disembunyikan bila belum siap. Jangan gunakan angka, nama, atau foto dummy pada production.

### 6.2 Profil

Halaman hub /profil menampilkan ringkasan identitas dan kartu menuju subhalaman. Sejarah menggunakan narasi atau timeline jika data tersedia; visi-misi memakai teks resmi; guru menggunakan grid foto, nama, dan jabatan yang disetujui; struktur organisasi memakai hierarki yang telah diverifikasi; sarana-prasarana memakai foto dan deskripsi aktual.

### 6.3 Informasi

Hub /informasi menampilkan ringkasan kategori dan konten terbaru. Halaman daftar kategori berisi judul, breadcrumb, kartu konten, thumbnail, tanggal, ringkasan, dan pagination. Empty state dan error state harus jelas. Pengumuman menggunakan label prioritas bila disepakati. Agenda membedakan tanggal kegiatan dari tanggal publikasi dan hanya menampilkan status mendatang jika tanggal kegiatan valid.

### 6.4 Detail Konten

- Breadcrumb sesuai konteks kategori, tanpa membuat URL detail duplikat.
- Judul, tanggal publikasi, penulis, label, gambar utama bila tersedia.
- Isi HTML Blogger yang disanitasi, dengan gambar dan embed yang aman.
- Tautan berbagi, artikel terkait (P1), dan navigasi kembali.
- Metadata SEO, Open Graph, canonical, dan structured data yang relevan.
- Tampilkan 404 untuk konten yang dipastikan tidak ditemukan, dan error sementara untuk kegagalan API.

### 6.5 Galeri

Hub menuju foto dan video. Foto ditampilkan dengan responsive grid, lazy loading, alt text dan lightbox yang dapat digunakan dengan keyboard. Video menggunakan tautan atau embed YouTube yang disetujui. Publikasikan hanya dokumentasi yang memiliki izin sesuai kebijakan sekolah.

### 6.6 Layanan Digital

Grid kartu layanan: ikon, nama, deskripsi, dan tujuan tautan. Contoh usulan: SPMB, media pembelajaran, perpustakaan digital, administrasi. Tidak membuat sistem login atau formulir pengumpulan data pribadi baru pada versi awal. Tautan eksternal diberi indikator yang jelas.

### 6.7 Kontak

Identitas, alamat, peta atau tautan peta, email, nomor resmi, media sosial, serta jam layanan bila tersedia. Gunakan data yang telah dikonfirmasi sekolah. Form kontak bukan kebutuhan awal.

### 6.8 Pencarian dan halaman pendukung

Pencarian menggunakan query parameter q, hasil dari konten publik Blogger, dan pagination bila tersedia. Tampilkan loading, no results, dan error state. Pencarian profil lokal tidak termasuk scope awal kecuali disetujui. Halaman privasi berisi kebijakan aktual; sitemap HTML menampilkan halaman aktif; 404 menyediakan tautan ke beranda dan pencarian jika tersedia.

## 7. Blogger Content Mapping

| Label usulan | Route daftar | Content type |
|---|---|---|
| Berita | /berita | News |
| Artikel | /artikel | Educational article |
| Pengumuman | /pengumuman | Announcement |
| Agenda | /agenda | Event |
| Prestasi | /prestasi | Achievement |
| Galeri | /galeri/foto | Gallery post |
| Featured | Section unggulan | Modifier, bukan kategori |

Label bersifat usulan. Audit label aktual sebelum integrasi. Gunakan konfigurasi mapping label/alias terpusat; jangan mengubah label atau artikel lama secara massal tanpa persetujuan. Video dapat memakai label tambahan yang disepakati atau daftar tautan resmi. Satu post dengan beberapa label dapat muncul pada beberapa daftar, tetapi detailnya tetap memiliki satu URL canonical. Konten tanpa label kategori yang dikenal tetap dapat ditemukan melalui daftar umum atau pencarian setelah aturan fallback disetujui.

## 8. URL & Routing Rules

- Gunakan lowercase, kebab-case, dan URL yang mudah dibaca.
- Gunakan Blogger post ID sebagai identifier stabil; simpan sebagai string, jangan konversi ke JavaScript Number.
- Slug dibuat dari judul, bersih dan konsisten. Simpan/petakan slug canonical; perubahan judul tidak boleh menghasilkan tautan rusak.
- Usulan detail: /post/[id]/[slug]. Slug yang tidak sesuai diarahkan ke canonical jika post ditemukan.
- Pagination: /berita?page=2 atau mekanisme cursor yang kompatibel dengan Blogger. Implementasi harus menangani token pagination API; jangan mengasumsikan offset tersedia.
- Pencarian: /cari?q=kata-kunci. Jangan mengindeks hasil pencarian internal.
- URL noncanonical, parameter tracking, dan alias harus memiliki aturan canonical/redirect yang sesuai.
- Tetapkan satu host canonical: www.sdn2palapi.sch.id; root domain diarahkan ke host utama setelah migrasi.

## 9. Legacy URL Migration

Sebelum migrasi, inventarisasi URL artikel, halaman, label, arsip, dan aset dari Blogger, sitemap lama, serta Search Console jika tersedia. Simpan export Blogger dan konfigurasi DNS. Buat mapping old URL → new canonical URL menggunakan ID post yang telah dicocokkan.

| Pola URL lama (contoh Blogger, belum diaudit) | Tindakan |
|---|---|
| /2024/10/judul-artikel.html | Pertahankan atau 301 ke detail artikel yang cocok |
| /p/profil.html | 301 ke /profil jika kontennya setara |
| /search/label/Berita | 301 ke /berita jika mapping sesuai |
| /search?q=kata | Arahkan ke /cari dengan query yang valid |
| /feeds/posts/default | Evaluasi kebutuhan RSS dan kompatibilitas sebelum mengubah |

Jangan mengarahkan semua URL lama ke homepage. Hindari redirect chain, loop, dan soft 404. URL yang tidak memiliki padanan valid ditangani sesuai status yang benar. Uji gambar lama, tautan internal artikel, canonical domain Blogger dan frontend, serta potensi duplikasi indeks. Blogger tetap aktif selama pengembangan. Keputusan subdomain Blogger dan perubahan DNS menunggu persetujuan serta pengujian API.

## 10. User Journeys

| Pengguna | Tujuan | Alur |
|---|---|---|
| Orang tua | Membaca pengumuman | Beranda → Pengumuman → Detail |
| Calon orang tua | Mengenal sekolah | Beranda → Profil → Visi dan Misi/Guru → Kontak atau layanan SPMB aktif |
| Peserta didik | Mengakses materi | Beranda → Layanan Digital → Media Pembelajaran |
| Guru | Membaca informasi sekolah | Beranda → Informasi → Berita/Artikel → Detail |
| Masyarakat | Melihat kegiatan dan prestasi | Beranda → Galeri/Prestasi → Detail |
| Operator | Publikasi konten | Dashboard Blogger → Publish → API/cache revalidation → Website |

## 11. Breadcrumb Rules

- Beranda tidak membutuhkan breadcrumb.
- Profil: Beranda → Profil → Guru dan Tenaga Kependidikan.
- Daftar berita: Beranda → Informasi → Berita.
- Detail: Beranda → Informasi → Kategori utama → Judul.
- Galeri: Beranda → Galeri → Foto.
- Kategori utama untuk detail ditentukan secara konsisten melalui konfigurasi; satu artikel tetap memiliki satu canonical URL.

## 12. Next.js App Router Proposal

```text
app/
├── layout.tsx
├── page.tsx
├── loading.tsx
├── error.tsx
├── not-found.tsx
├── profil/
│   ├── page.tsx
│   ├── sejarah/page.tsx
│   ├── visi-misi/page.tsx
│   ├── guru/page.tsx
│   ├── struktur-organisasi/page.tsx
│   └── sarana-prasarana/page.tsx
├── informasi/page.tsx
├── berita/page.tsx
├── artikel/page.tsx
├── pengumuman/page.tsx
├── agenda/page.tsx
├── prestasi/page.tsx
├── galeri/
│   ├── page.tsx
│   ├── foto/page.tsx
│   └── video/page.tsx
├── layanan/page.tsx
├── kontak/page.tsx
├── post/[id]/[slug]/page.tsx
├── cari/page.tsx
├── kebijakan-privasi/page.tsx
├── sitemap/page.tsx
├── sitemap.ts
└── robots.ts
```

Supporting files: data/navigation.ts, data/school.ts, data/teachers.ts, data/services.ts, lib/blogger.ts, lib/content-mapping.ts, lib/routes.ts, dan konfigurasi redirect yang ditetapkan setelah audit. API credentials hanya di server. Struktur ini bersifat proposal, bukan instruksi untuk membuat semua folder sekarang.

## 13. SEO & Indexing

Sitemap XML hanya berisi URL canonical yang valid, publik, indexable, dan telah siap. Sertakan lastModified jika tanggal aktual tersedia. Jangan memasukkan draft Blogger, halaman kosong, hasil pencarian, redirect, atau URL duplikat. Preview/staging tidak boleh terindeks. Robots.txt bukan mekanisme keamanan. Setiap halaman indexable memiliki metadata unik. Gunakan breadcrumb structured data yang sesuai dan Article untuk konten yang relevan.

## 14. Acceptance Criteria

- [ ] Enam menu utama telah ditetapkan; menu P1 yang belum siap tidak ditampilkan.
- [ ] Seluruh route P0 memiliki tujuan dan sumber data yang jelas.
- [ ] Navigasi desktop/mobile dan keyboard dapat digunakan.
- [ ] Setiap konten Blogger memiliki satu URL canonical.
- [ ] Label Blogger aktual dan mapping telah diverifikasi.
- [ ] ID Blogger diperlakukan sebagai string.
- [ ] URL lama telah diinventarisasi dan redirect diuji.
- [ ] Tidak ada broken link, placeholder publik, redirect loop, atau halaman dummy.
- [ ] Breadcrumb, sitemap XML, canonical, dan metadata sesuai.
- [ ] Loading, empty, error, dan not-found states tersedia.
- [ ] Data profil dan aset sekolah telah disetujui.
- [ ] Website lama tetap aktif selama pengembangan.

## 15. Open Decisions

1. Konfirmasi identitas sekolah, aset, dan data profil.
2. Audit label serta URL Blogger aktual, termasuk halaman statis dan feed.
3. Pilih pola canonical final: mempertahankan URL Blogger atau menggunakan /post/[id]/[slug].
4. Konfirmasi layanan digital yang benar-benar aktif.
5. Tentukan kategori utama dan format tanggal agenda.
6. Konfirmasi konfigurasi domain, paket hosting, dan kebijakan publikasi.

Tidak ada audit live, pengujian API, atau perubahan domain yang dilakukan dalam penyusunan dokumen ini. Semua pola URL lama merupakan contoh, bukan hasil inventarisasi aktual.

## 16. AI Implementation Instructions

Google Antigravity wajib membaca docs/PRD.md dan docs/SITEMAP.md. Jika terdapat perbedaan, laporkan dan usulkan resolusi sebelum implementasi. Jangan mengarang data sekolah atau membuat halaman di luar scope. Validasi struktur navigasi, route, sumber data, dan migrasi URL terlebih dahulu. Jangan menginisialisasi aplikasi, mengubah Blogger, DNS, atau deployment tanpa persetujuan pada tahap perencanaan ini.

Next deliverable: docs/DESIGN_SYSTEM.md.
