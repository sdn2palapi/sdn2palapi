# AUDIT PROYEK — PALAPI PUBLIC SERVICE PORTAL

**Tanggal Audit:** 6 Desember 2026  
**Target Sistem:** Website Resmi SD Negeri 2 Palapi (`https://www.sdn2palapi.sch.id/`)  
**Basis Kode:** `main` (commit `4481899`)  
**Status:** Phase 0 Selesai

---

## 1. Ringkasan Eksekutif

Proyek existing adalah aplikasi web **Next.js 16.4.6** (App Router, React 19.3.0, TypeScript 5, Tailwind CSS v4) yang terintegrasi dengan Blogger API v3 sebagai CMS artikel/berita/galeri serta penyimpanan JSON terpusat untuk data profil sekolah. Integrasi modul **Palapi Public Service Portal** di bawah prefix rute `/pelayanan-publik/*` dapat dilakukan secara **inkremental dan aman** tanpa membangun ulang website maupun mengganggu rute Blogger atau halaman profil existing.

---

## 2. Inventaris Teknologi & Konfigurasi

| Aspek | Kondisi Existing | Catatan Audit |
|---|---|---|
| Framework | Next.js `16.4.6` (App Router) | Mendukung static/SSR/ISR, `app/[...slug]/page.tsx` tidak konflik dengan rute statis `/pelayanan-publik/*` |
| UI & Styling | React `19.3.0`, Tailwind CSS `4.3.3`, `lucide-react`, `motion` | Token desain Modern Heritage sudah tersedia di `app/globals.css` |
| Keamanan & Validasi | `zod` `4.6.7`, `sanitize-html` `2.18.2`, `server-only` | Sanitasi HTML & validasi URL eksternal tersedia di `lib/security/` |
| Pengujian | `node --conditions=react-server --test` (`npm test`, `npm run test:e2e`), `eslint`, `tsc --noEmit` | Tidak menggunakan Vitest/Jest; file yang diimpor langsung oleh `node --test` wajib memakai path relatif tanpa alias `@/` |
| CI/CD | `.github/workflows/ci.yml` | Menjalankan `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, dan `npm run build` |
| Secrets & Env | `.env.local` (diabaikan git), `.github/workflows/ci.yml` memakai GitHub Secrets | `BLOGGER_API_KEY`, `BLOGGER_BLOG_ID`, `UPSTASH_REDIS_REST_TOKEN` tidak pernah terekspos ke klien |

---

## 3. Peta Rute & Komponen Existing yang Dipertahankan

### 3.1 Rute Existing
- **Beranda & Artikel:** `/`, `/[...slug]`, `/berita`, `/artikel`, `/pengumuman`, `/agenda`, `/prestasi`, `/informasi`, `/cari`
- **Profil Sekolah:** `/profil`, `/profil/sambutan`, `/profil/sejarah`, `/profil/visi-misi`, `/profil/guru`, `/profil/struktur-organisasi`, `/profil/sarana-prasarana`
- **Galeri:** `/galeri`, `/galeri/foto`, `/galeri/video`
- **Layanan & Utilitas:** `/layanan`, `/kontak`, `/kebijakan-privasi`, `/sitemap`, `/sitemap.xml`, `/robots.txt`, `/api/views`, `/api/visitors`

### 3.2 Komponen & Primitif Reusable
- **Layout:** `Header`, `Footer`, `NavigationClient`, `SearchModal`, `VisitorStats`, `FloatingSectionNav`
- **Section:** `PageHeader` (menjaga tepat satu `<h1>` per halaman), `EditorialBanner`
- **UI:** `Container`, `Card`, `Badge`, `Button`, `Breadcrumb`, `FeedbackState`
- **Motion:** `Reveal`, `MotionSpotlight`, `InteractiveGlow`, `ParallaxDecor`

---

## 4. Audit Sumber Data & Integrasi Layanan Digital

1. **Blogger API (`lib/blogger/`):** Dipertahankan utuh tanpa perubahan kontrak.
2. **Layanan Digital Existing (`data/digital-services.json`):**
   - `BATAMU` (`https://batamu.sdn2palapi.sch.id/`) — Buku Tamu Digital (terkait SP-11)
   - `PID` (`https://pid.sdn2palapi.sch.id/`) — Portal Inspirasi Digital
   - `SIBUJUR` (`https://sibujur.sdn2palapi.sch.id/`) — Sistem Bukti & Jejak Surat (terkait SP-12)
   - Status operasional eksternal belum memiliki endpoint health-check otomatis pada portal ini sehingga ditampilkan sebagai tautan terverifikasi tanpa mengklaim SLA real-time.
3. **Dokumen 01–07 di `docs/public-service/`:** Seluruhnya berstatus **`draft`**. Nomor SK, tanggal penetapan, tanggal berlaku, tarif resmi, dan jangka waktu penyelesaian belum disahkan (`null`).

---

## 5. Temuan Ketidaksesuaian & Risiko

| ID | Temuan | Dampak | Mitigasi |
|---|---|---|---|
| AUD-01 | Penulisan gelar Kepala Sekolah pada draf dokumen 01–07 tertulis `Hidayah Emilda, S.Pd., MA.`, sedangkan data resmi terverifikasi di `data/school.ts` & `data/leadership-history.json` adalah `Hidayah Emilda, S.Pd.SD, MA.` | Inkonsistensi nama pejabat sekolah | Memakai nama terverifikasi `Hidayah Emilda, S.Pd.SD, MA.` pada seluruh UI publik dan data JSON |
| AUD-02 | Unit test `tests/unit/design-tokens-and-navigation.test.ts` mengunci tepat 6 menu utama | Penambahan menu ke-7 (`Pelayanan Publik`) akan menggagalkan tes lama bila tidak diperbarui | Memperbarui assertions navigasi di `tests/unit/design-tokens-and-navigation.test.ts` seiring penambahan menu `Pelayanan Publik` |
| AUD-03 | Seluruh 18 standar (`SP-01`–`SP-18`), Maklumat (`MP-01`), dan Budaya (`BP-01`) masih `draft` | Risiko hukum & etika bila ditampilkan seolah sudah berlaku resmi | Menerapkan *publication gate* (`status`, `approvedAt`, `effectiveAt`, `decreeNumber`) dan menampilkan banner status draf/persiapan secara jujur tanpa angka/SK fiktif |
| AUD-04 | SAPAPA & SIKAP belum memiliki backend, database, kebijakan privasi operasional, maupun penugasan petugas | Risiko pengumpulan data sensitif/anak tanpa pengamanan | Feature flag `sapapa: false` dan `sikap: false` dikunci mati; tidak ada formulir aktif di frontend |
| AUD-05 | `app/[...slug]/page.tsx` menangkap rute tingkat root | Potensi konflik jika rute tidak eksplisit | Seluruh portal berada di bawah `/pelayanan-publik/*` dengan file `page.tsx` eksplisit |

---

## 6. Kesimpulan Audit

Arsitektur proyek existing sangat siap menerima modul **Palapi Public Service Portal** pada Phase 1 dan Phase 2 dengan pendekatan *Centralized JSON + Publication Gate + Server-rendered Swiss Grid Pages*.
