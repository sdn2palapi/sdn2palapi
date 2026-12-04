# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## SDN 2 PALAPI — Digital School Portal 2.0

| Metadata | Detail |
|---|---|
| Version | 1.1 |
| Status | Draft untuk validasi M0 |
| Domain | https://www.sdn2palapi.sch.id |
| Development environment | Google Antigravity |
| Architecture | Headless Blogger CMS |
| Frontend | Next.js App Router, TypeScript |
| Repository | GitHub private |
| Hosting | Vercel, setelah kelayakan paket diverifikasi |

## 1. Project overview

Pengembangan ulang website resmi SD Negeri 2 Palapi sebagai portal informasi sekolah modern, responsif, interaktif, aksesibel, dan mudah dikelola. Blogger tetap menjadi CMS untuk publikasi konten, sedangkan frontend dibangun secara independen. Website produksi lama harus tetap berjalan hingga migrasi disetujui.

## 2. Vision and objectives

Mewujudkan portal digital sekolah yang profesional, informatif, ramah pengguna, dan berkelanjutan. Tujuan utama:

- Meningkatkan kualitas UI/UX serta representasi identitas sekolah.
- Mempermudah akses informasi bagi warga sekolah dan masyarakat.
- Mempertahankan artikel lama dan alur publikasi melalui Blogger.
- Memungkinkan pembaruan artikel tanpa perubahan kode atau deployment ulang rutin.
- Mengoptimalkan performa, aksesibilitas, keamanan, dan SEO.
- Menyediakan fondasi modular untuk pengembangan berikutnya.

## 3. Target users

| Pengguna | Kebutuhan |
|---|---|
| Murid | Informasi kegiatan dan layanan pembelajaran |
| Orang tua dan calon orang tua | Pengumuman, profil, agenda, penerimaan murid baru |
| Guru | Informasi sekolah dan layanan digital |
| Kepala sekolah | Representasi institusi dan publikasi resmi |
| Operator | Publikasi melalui dashboard Blogger tanpa coding |
| Masyarakat | Profil, prestasi, kontak, berita |

## 4. Scope

### In scope

Redesign frontend, profil sekolah dan guru, berita, artikel, pengumuman, prestasi, agenda, galeri, layanan digital, kontak, pencarian, integrasi Blogger, responsive design, animasi interaktif, SEO, keamanan, pengujian, deployment dan migrasi domain.

### Out of scope (initial release)

Login murid, absensi, penilaian dan rapor, LMS, pembayaran, database data pribadi murid, CMS baru, aplikasi native mobile. Layanan eksternal dapat ditautkan apabila telah tersedia dan disetujui.

## 5. Information architecture

Enam menu utama: Beranda, Profil, Informasi, Galeri, Layanan Digital, Kontak. Detail routing mengikuti SITEMAP.md.

| Halaman | Route usulan | Sumber |
|---|---|---|
| Beranda | / | Hybrid |
| Profil | /profil | Local |
| Sejarah | /profil/sejarah | Local |
| Visi misi | /profil/visi-misi | Local |
| Guru dan tendik | /profil/guru | Local |
| Struktur organisasi | /profil/struktur-organisasi | Local |
| Sarana prasarana | /profil/sarana-prasarana | Local |
| Informasi | /informasi | Blogger |
| Berita | /berita | Blogger |
| Artikel | /artikel | Blogger |
| Pengumuman | /pengumuman | Blogger |
| Agenda | /agenda | Blogger atau local |
| Prestasi | /prestasi | Blogger |
| Galeri | /galeri | Hybrid |
| Galeri foto | /galeri/foto | Blogger |
| Galeri video | /galeri/video | Hybrid |
| Layanan | /layanan | Local |
| Kontak | /kontak | Local |
| Detail artikel | /post/[id]/[slug] | Blogger |
| Pencarian | /cari | Blogger |
| Privasi | /kebijakan-privasi | Local |
| Peta situs | /sitemap | System |
| SEO sitemap | /sitemap.xml | System |

Pola detail artikel adalah usulan. Audit URL lama sebelum memilih mempertahankan URL atau menggunakan redirect 301. Setiap artikel mempunyai satu URL canonical.

## 6. Functional requirements

| ID | Fitur | Kebutuhan | Prioritas |
|---|---|---|---|
| FR-001 | Homepage | Hero, identitas, sambutan, statistik, pengumuman, akses cepat, berita; prestasi, agenda, galeri jika tersedia | P0; bagian tambahan P1 |
| FR-002 | Profil sekolah | Sejarah, visi misi, organisasi, sarana prasarana | P0 |
| FR-003 | Guru dan tendik | Kartu foto, nama, jabatan, informasi profesional yang disetujui | P0 |
| FR-004 | Berita dan artikel | Daftar, thumbnail, tanggal, penulis, label, detail, pagination | P0 |
| FR-005 | Pengumuman | Daftar berdasarkan label dan detail, tautan dokumen yang aman | P0 |
| FR-006 | Prestasi | Daftar prestasi yang disetujui untuk dipublikasikan | P1 |
| FR-007 | Galeri | Grid responsif, lightbox aksesibel, video yang disetujui | P1 |
| FR-008 | Layanan digital | Ikon, deskripsi dan tautan layanan yang benar-benar aktif | P1 |
| FR-009 | Pencarian | Judul, isi atau kata kunci melalui Blogger | P1 |
| FR-010 | Kontak | Alamat, email, kontak, media sosial resmi dan peta bila tersedia | P0 |
| FR-011 | Navigasi | Desktop, tablet, mobile, keyboard dan focus management | P0 |
| FR-012 | Theme mode | Light mode utama; dark mode opsional | P2 |
| FR-013 | Artikel terkait dan share | Tautan artikel relevan dan berbagi URL canonical | P1 |
| FR-014 | Interactive motion | Efek dekoratif mouse dan scroll sesuai design system | P1 |
| FR-015 | Content protection | Pembatasan klik kanan dan shortcut DevTools secara best-effort pada produksi | P0 konfigurasi; bukan batas keamanan |

## 7. Content management strategy

Blogger menjadi sumber berita, artikel, pengumuman, prestasi, galeri foto dan agenda jika sesuai. Profil, statistik, navigasi, guru dan layanan menggunakan data lokal terstruktur pada versi awal. Jangan menampilkan data dummy sebagai fakta sekolah. Konten belum tersedia disembunyikan atau diberikan empty state yang jelas.

### Label mapping

| Label usulan | Tujuan |
|---|---|
| Berita | /berita |
| Artikel | /artikel |
| Pengumuman | /pengumuman |
| Prestasi | /prestasi |
| Agenda | /agenda |
| Galeri | /galeri/foto |
| Featured | Penanda artikel unggulan |

Label aktual harus diaudit. Gunakan mapping alias jika diperlukan agar konten lama tetap ditemukan. Artikel boleh memiliki beberapa label tanpa duplikasi URL detail.

### Publishing workflow

Operator login Blogger, menulis atau mengedit posting, menambahkan gambar dan label, lalu menerbitkannya. Server frontend mengambil data melalui Blogger API, memvalidasi dan menyaring HTML, memperbarui cache, kemudian menyajikannya di halaman yang sesuai. Tidak perlu akses GitHub atau deployment ulang untuk publikasi rutin. Perubahan dan penghapusan posting juga harus tercermin setelah cache diperbarui.

## 8. Technical architecture

- Next.js App Router dan TypeScript strict mode.
- Tailwind CSS, shadcn/ui, Lucide Icons, Motion, CSS dan Pointer Events.
- Server Components sebagai default; Client Components hanya untuk interaksi yang diperlukan.
- Blogger API v3 melalui server-side data layer.
- GitHub private repository dan CI/CD melalui Vercel setelah verifikasi ketentuan paket institusi.
- Tidak memerlukan database tambahan pada versi awal.
- Gunakan versi stabil yang kompatibel; catat versi dan lockfile setelah inisialisasi.
- Struktur modul: app/, components/ui/, components/layout/, components/sections/, components/blog/, components/motion/, components/security/, lib/blogger/, lib/security/, data/, types/, public/, tests/, docs/.

Detail teknis mengikuti TECHNICAL_ARCHITECTURE.md. Jangan mengubah arsitektur tanpa persetujuan pemilik proyek.

## 9. Blogger API requirements

- Validasi Blog ID dan URL blog melalui dashboard dan API; jangan menebak atau menganggap ID kandidat telah terverifikasi.
- Ambil daftar posting, detail berdasarkan ID, label, thumbnail, metadata, pagination, pencarian dan resolusi URL lama.
- Audit halaman statis Blogger yang perlu dipertahankan.
- API key terbatas pada Blogger API v3, tidak dikirim ke browser atau dicatat dalam log.
- Validasi respons, sanitasi HTML, validasi URL dan media eksternal.
- Revalidasi cache awal 300 detik; pembaruan tergantung traffic dan kondisi cache, bukan jaminan tepat lima menit.
- Usulan awal: 12 artikel per halaman, timeout 8 detik, maksimal satu retry untuk kegagalan sementara, pencarian maksimal 120 karakter.
- Bedakan data kosong, artikel tidak ditemukan, kegagalan API, dan pembatasan kuota. Gunakan fallback cache bila tersedia.
- Detail kontrak data dan endpoint mengikuti BLOGGER_API.md.

### Environment variables

```dotenv
BLOGGER_BLOG_ID=
BLOGGER_API_KEY=
NEXT_PUBLIC_SITE_URL=https://www.sdn2palapi.sch.id
NEXT_PUBLIC_CONTENT_PROTECTION=false
```

Simpan nilai nyata hanya dalam environment lokal atau konfigurasi server hosting. Sertakan .env.example tanpa rahasia. Jangan commit .env.local. Production menggunakan NEXT_PUBLIC_CONTENT_PROTECTION=true; local dan preview false. Variabel NEXT_PUBLIC bersifat publik dan bukan tempat rahasia.

## 10. UI/UX and design direction

Modern, immersive, interactive, premium digital school experience; clean editorial typography, whitespace luas, bento grid selektif, glassmorphism ringan, organic gradients, soft depth, fotografi sekolah autentik, navigasi sederhana dan mobile-first.

| Token awal | Nilai |
|---|---|
| Deep Emerald | #065F46 |
| Fresh Emerald | #10B981 |
| Soft Mint | #D1FAE5 |
| Soft Gold | #E4B65C |
| Cloud White | #F8FAF7 |
| Forest Black | #102A22 |
| Heading | Plus Jakarta Sans |
| Body | Inter |

Palet merupakan usulan yang harus dicocokkan dengan identitas resmi. Gunakan DESIGN_SYSTEM.md untuk token final dan UI_UX_GUIDELINES.md untuk layout, state, user journey dan interaksi. Hindari template generik dan animasi berlebihan. Bahasa utama antarmuka adalah Bahasa Indonesia.

## 11. Interactive motion requirements

- Mouse-follow spotlight dan interactive gradient pada hero atau area terpilih.
- Mouse parallax pada elemen dekoratif; perpindahan maksimum awal 8 px.
- Subtle 3D tilt dan card glow; rotasi maksimum awal 3 derajat.
- Magnetic decorative button icons tanpa menggeser area klik.
- Hover elevation 2–4 px, image zoom ringan 1.035x.
- Scroll reveal, stagger 50 ms dan micro-interactions konsisten.
- Durasi fast 120 ms, normal 200 ms, slow 350 ms, reveal maksimal 450 ms sebagai token awal.
- Aktifkan efek mouse hanya pada pointer yang mendukung; hormati prefers-reduced-motion dan sediakan fallback statis.
- Utamakan transform dan opacity; batasi update pointer dengan requestAnimationFrame; bersihkan event listeners.
- Teks dan hit area harus tetap stabil; jangan menghambat scrolling, keyboard atau pembacaan artikel.
- Tidak menggunakan WebGL/Three.js pada rilis awal tanpa persetujuan.

## 12. Non-functional requirements

| Parameter | Target |
|---|---|
| Responsive | Mobile, tablet, desktop; tidak ada horizontal overflow yang tidak disengaja |
| Lighthouse Performance mobile | >= 90 |
| Lighthouse Accessibility | >= 95 |
| Lighthouse SEO | >= 95 |
| LCP | <= 2.5 detik |
| INP | <= 200 ms |
| CLS | <= 0.1 |
| Accessibility | Target WCAG 2.2 AA, keyboard dan pembaca layar |
| Security | HTTPS, server-side secrets, sanitasi dan headers |
| Content freshness | Revalidasi berkala |
| Maintainability | Modular, reusable, documented |
| Language | Bahasa Indonesia |
| Timezone | Asia/Makassar |

Target merupakan sasaran, bukan hasil pengujian. Lighthouse tidak membuktikan kepatuhan WCAG atau INP lapangan; lakukan pengujian manual dan ukur data pengguna nyata apabila tersedia.

## 13. SEO and legacy migration

Dynamic metadata, title, description, Open Graph, social preview, canonical, sitemap.xml, robots.txt, schema School dan Article sesuai data nyata, breadcrumbs, URL deskriptif, Search Console. Audit seluruh URL lama dan buat mapping redirect 301 jika berubah. Hindari redirect semua artikel ke beranda. Uji gambar lama, tautan internal, canonical, status HTTP, HTTPS dan risiko duplikasi Blogger. Preview tidak boleh terindeks. Jangan mengubah pengaturan indeks Blogger sebelum memastikan konten frontend dapat diakses API dan strategi SEO disetujui.

## 14. Security and privacy

### Server and infrastructure

HTTPS, API credentials server-only, repository private, validasi input dan respons, sanitasi HTML berbasis allowlist, URL aman, security headers (CSP yang kompatibel dengan Next.js, Blogger dan media yang diizinkan, anti-clickjacking, nosniff, referrer policy), pembatasan request bila diperlukan dan didukung platform. Jangan menerbitkan browser source maps produksi. Jangan mengekspos rahasia melalui error, log, atau bundel client.

### Frontend content protection (permintaan pemilik proyek)

- Best-effort menonaktifkan klik kanan pada konten publik yang sesuai.
- Best-effort membatasi F12, Ctrl+Shift+I/J/C, Ctrl+U dan shortcut ekuivalen macOS jika browser mengizinkan.
- Aktif hanya pada production melalui feature flag; nonaktif pada local dan preview agar debugging mudah.
- Pertahankan copy/paste, seleksi teks, input, navigasi keyboard serta kebutuhan aksesibilitas. Berikan pengecualian untuk elemen editable dan interaksi aksesibilitas.
- Jangan menggunakan debugger loops, deteksi DevTools agresif, pemblokiran halaman, atau pengalihan paksa.
- Inspect Element, source code yang dikirim ke browser dan menu browser tidak dapat dilindungi secara mutlak. Ini hanya penghalang ringan, bukan batas keamanan; jangan menyimpan rahasia di frontend.

### School privacy

Tidak menyimpan data pribadi murid. Foto dan informasi guru/murid hanya dipublikasikan sesuai persetujuan dan kebijakan sekolah. Jangan mengarang identitas, nama, alamat, statistik, prestasi, slogan resmi atau layanan. Jangan menambahkan tracker tanpa persetujuan dan kajian privasi.

## 15. Error handling and accessibility states

Custom 404, error boundary, loading skeleton, empty state, fallback thumbnail, timeout, retry terkontrol, cache fallback jika tersedia. Kegagalan API tidak boleh menjatuhkan halaman profil atau navigasi statis. Jangan menyamarkan kegagalan API sebagai daftar kosong yang berhasil. Gunakan alt text, semantic HTML, focus indicator, skip link, label form, kontras memadai dan keyboard-accessible dialog.

## 16. Feature priorities

- P0 (must have): homepage, navigasi/footer, profil, guru, berita/artikel/detail, pengumuman, kontak, integrasi Blogger, responsive, basic SEO, keamanan server, konfigurasi content protection, domain resmi.
- P1 (should have): pencarian, prestasi, galeri, layanan, agenda, related posts/share, animasi interaktif yang ringan, optimasi performa. Performa dan aksesibilitas minimum tetap merupakan syarat rilis P0.
- P2 (nice to have): dark mode, advanced animation, PWA, virtual tour, multilingual, AI search. Jangan mengerjakan sebelum disetujui.

## 17. Development roadmap and gates

Ikuti ROADMAP.md untuk urutan, checklist dan acceptance gate. Rencana 14 hari adalah estimasi, bukan kewajiban.

| Milestone | Deliverable |
|---|---|
| M0 | Planning, audit, validasi dokumen dan persetujuan |
| M1 | Project initialization |
| M2 | UI foundation |
| M3 | Frontend development |
| M4 | Interactive motion |
| M5 | Blogger integration |
| M6 | Security and SEO |
| M7 | Quality assurance |
| M8 | GitHub and Vercel preview/deployment |
| M9 | Domain migration and launch |
| M10 | Maintenance |

Setiap milestone harus dilaporkan dan disetujui sebelum lanjut. Jangan memulai coding atau instalasi dependensi pada M0 tanpa persetujuan.

## 18. Testing and acceptance criteria

- Seluruh fitur P0 berfungsi; P1 yang ditunda didokumentasikan dan disetujui.
- Data sekolah nyata telah diverifikasi dan disetujui; tidak ada dummy data pada production.
- Artikel lama tampil, publikasi/edit/delete tercermin melalui API dan cache tanpa redeployment rutin.
- Navigasi, pagination, pencarian yang tersedia, URL detail, error/empty/loading state diuji.
- Responsive, keyboard, reduced-motion, touch, animasi pointer dan aksesibilitas diuji.
- API key tidak terdapat pada client bundle, source control atau log; uji sanitasi XSS dan URL berbahaya.
- Pembatasan klik kanan/shortcut diuji best-effort, tanpa mengganggu fungsi aksesibilitas.
- Lint, typecheck, build, unit/integration dan end-to-end test yang relevan lulus; laporkan hasil nyata serta yang belum diuji.
- Metadata, sitemap, canonical, legacy redirects dan HTTPS diuji.
- Tidak ada bug kritis; hasil performa dan kekurangan didokumentasikan.
- Pemilik proyek menyetujui tampilan, konten, kelayakan hosting dan rencana rollback sebelum produksi.

## 19. Deployment and rollback

Development lokal melalui Antigravity; preview melalui Vercel setelah izin. Domain utama www.sdn2palapi.sch.id dan apex sesuai konfigurasi final. Usulan alamat Blogger: blog.sdn2palapi.sch.id, hanya setelah kelayakan subdomain dan API diuji. Sebelum perubahan DNS, backup konten Blogger, konfigurasi template, redirect dan DNS yang relevan. Jangan mengubah record layanan lain seperti MX. Uji preview, inventaris URL, SSL, API, gambar, canonical dan redirect. Migrasi hanya setelah persetujuan eksplisit. Jika terjadi kegagalan kritis, jalankan rollback ke konfigurasi sebelumnya sesuai backup dan validasi akses website lama. Tidak menjanjikan propagasi DNS instan.

## 20. Maintenance

Operator menerbitkan artikel melalui Blogger. Pengelola teknis memantau kuota API, error, link rusak, keamanan dependensi, SEO dan performa. Backup berkala, pembaruan profil/statistik yang disetujui, serta dokumentasi SOP operator. Verifikasi kepemilikan akun dan domain oleh pihak yang berwenang.

## 21. AI development guidelines

- Baca seluruh dokumentasi sebelum bekerja; ikuti MASTER_PROMPT.md sebagai protokol kerja dan ROADMAP.md sebagai urutan eksekusi.
- PRD menentukan kebutuhan produk; SITEMAP menentukan routing; DESIGN_SYSTEM dan UI_UX_GUIDELINES menentukan desain; TECHNICAL_ARCHITECTURE dan BLOGGER_API menentukan implementasi teknis.
- Jika dokumen bertentangan, laporkan pada M0 dan minta keputusan; jangan memilih diam-diam.
- Gunakan kode modular, typed, reusable dan hindari overengineering.
- Mock data hanya untuk prototipe yang jelas ditandai, tidak untuk produksi.
- Jangan menambah fitur di luar cakupan, mengekspos rahasia, mengubah production atau memasang dependensi sebelum tahapnya disetujui.
- Catat perubahan, perintah, hasil pengujian, risiko, blocker dan milestone berikutnya dalam laporan berbahasa Indonesia.
- Jangan mengklaim pengujian atau deployment berhasil apabila belum dilakukan.

## 22. Open decisions and M0 validation

- Konfirmasi Blog ID, label aktual, konten lama, API key dan kuota melalui akses yang sah.
- Konfirmasi logo, warna resmi, foto berizin, data sekolah, slogan dan layanan aktif.
- Audit URL lama, DNS, domain Blogger, SEO dan strategi canonical.
- Verifikasi kompatibilitas versi dependensi serta kelayakan biaya dan ketentuan hosting Vercel untuk institusi sekolah.
- Review seluruh dokumen pendamping, selesaikan perbedaan prioritas, routing dan detail teknis.
- Setujui scope rilis awal, desain, jadwal dan acceptance criteria.

## 23. Definition of success

SD Negeri 2 Palapi memiliki portal digital modern, cepat, aman sesuai kebutuhan, interaktif dan mudah digunakan, dengan publikasi melalui Blogger tanpa coding rutin. Website lama dan kontennya dipertahankan selama pengembangan, dan migrasi dilakukan setelah semua syarat rilis dipenuhi.

---

SDN 2 PALAPI — Digital School Portal 2.0  
Modern Interface. Connected Education. Digital Transformation.  
Tagline proyek usulan, bukan slogan resmi sekolah.
