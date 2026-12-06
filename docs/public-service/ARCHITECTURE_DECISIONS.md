# KEPUTUSAN ARSITEKTUR — PALAPI PUBLIC SERVICE PORTAL

**Tanggal:** 6 Desember 2026  
**Status:** Disetujui untuk Implementasi Phase 1 & Phase 2

---

## ADR-01: Isolasi Rute di Bawah `/pelayanan-publik/*`

- **Konteks:** Website existing memakai `app/[...slug]/page.tsx` untuk artikel Blogger dan rute `/layanan` untuk ringkasan layanan digital.
- **Keputusan:** Menempatkan seluruh modul Pusat Pelayanan Publik di bawah `/pelayanan-publik` beserta sub-rute statis dan dinamis (`/standar-pelayanan/[id]`). Menambahkan item navigasi utama ke-7 berjudul **`Pelayanan Publik`** di `data/navigation.ts` dan menautkannya dari `/layanan` serta `/sitemap.ts`.
- **Konsekuensi:** Tidak mengganggu canonical URL artikel Blogger atau halaman existing lainnya; pemisahan tanggung jawab jelas.

## ADR-02: Sumber Data Terpusat & Gate Publikasi (`allowDraftInPublic: false`)

- **Konteks:** Dokumen 01–06 berstatus `draft` (tanpa nomor SK, tanggal berlaku, tarif sah, maupun waktu penyelesaian sah).
- **Keputusan:**
  1. Menyimpan data terstruktur di enam berkas JSON terpusat di `data/`:
     - `data/public-services.json` (`SP-01`–`SP-18`, 14 komponen)
     - `data/service-procedures.json` (18 SOP & alur layanan)
     - `data/service-commitment.json` (`MP-01` Maklumat Pelayanan)
     - `data/service-culture.json` (`BP-01` Visi, 6 Misi, Moto, 6 nilai PALAPI)
     - `data/complaint-service.json` (`SP-10` & flag `sapapa: false`)
     - `data/survey-config.json` (`U1`–`U9`, konfigurasi SKM, flag `sikap: false`)
  2. Membuat lapisan proyeksi di `lib/public-service/catalog.ts` yang memisahkan data katalog informasional dari klaim resmi:
     - `fee` dan `completionTime` bernilai `null` pada status `draft` dan ditampilkan sebagai `"Menunggu penetapan resmi"` (tidak pernah diubah menjadi `Rp0` atau janji durasi).
     - `decreeNumber`, `approvedAt`, dan `effectiveAt` bernilai `null` sampai disahkan.
     - Fungsi `isPublicApproved(record)` mengembalikan `true` hanya apabila `status === "approved"` DAN `approvedAt !== null` DAN `effectiveAt !== null` DAN `decreeNumber !== null`.
     - Proyeksi publik menyembunyikan metadata internal draf privat serta memaksa status komponen yang belum disahkan ditandai jujur sebagai **Draf / Dalam Persiapan**.
- **Konsekuensi:** Zero fabrication; aman terhadap tuntutan transparansi hukum dan mencegah klaim sepihak.

## ADR-03: Penonaktifan Permanen SAPAPA & SIKAP pada Phase 1–2

- **Konteks:** Dokumen 05 & 06 mensyaratkan backend privat, otentikasi petugas, enkripsi, kontrol akses, dan kebijakan retensi sebelum menerima pengaduan atau survei masyarakat.
- **Keputusan:** Feature flag `FEATURE_FLAGS.sapapa = false` dan `FEATURE_FLAGS.sikap = false` dikunci dalam konfigurasi terpusat (`lib/public-service/config.ts`). Halaman `/pelayanan-publik/pengaduan` dan `/pelayanan-publik/survei-kepuasan` hanya menampilkan informasi prosedur, pemberitahuan keselamatan (`P0`), tautan kanal resmi terverifikasi (`SP4N-LAPOR!`, `Ombudsman RI`, tatap muka sekolah), serta *empty state* IKM (`"Hasil survei belum tersedia untuk publikasi"`).
- **Konsekuensi:** Tidak ada pengumpulan PII/data anak di frontend, tidak ada `localStorage` untuk aduan/survei, dan nol risiko kebocoran data pada repositori publik.

## ADR-04: Kompatibilitas Pengujian `node --test`

- **Konteks:** Skrip `npm test` menjalankan `node --conditions=react-server --test` langsung terhadap file TypeScript tanpa bundler Next.js.
- **Keputusan:** Modul inti `lib/public-service/*.ts` dan `types/public-service.ts` hanya menggunakan **relative imports** (mis. `../../data/public-services.json` dengan `with { type: "json" }`) tanpa alias `@/` maupun `server-only` bila diimpor langsung oleh unit test.
- **Konsekuensi:** Unit test IKM, validasi 18 standar, dan gate publikasi berjalan cepat dan deterministik di CI maupun lokal.

## ADR-05: Sistem Desain Modern Heritage & Aksesibilitas WCAG 2.2 AA

- **Keputusan:** Menggunakan ulang `PageHeader`, `EditorialBanner`, `Reveal`, `MotionSpotlight`, `InteractiveGlow`, `ParallaxDecor`, serta CSS variables `--primary` (`#8B1A2B`), `--accent` (`#FBF0C9`), `--surface`, `--foreground` di `app/globals.css`. Setiap halaman memiliki tepat satu `<h1>`, kontras >= 4.5:1 pada mode terang/gelap, `aria-live="polite"` pada filter pencarian katalog, dan dukungan `prefers-reduced-motion`.
