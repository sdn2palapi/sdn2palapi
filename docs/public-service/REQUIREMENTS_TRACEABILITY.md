# MATRIKS KETERTELUSURAN KEBUTUHAN — PALAPI PUBLIC SERVICE PORTAL

**Tanggal:** 6 Desember 2026  
**Cakupan:** Phase 0 (Audit), Phase 1 (Fondasi), Phase 2 (Konten & Integrasi Digital)

---

## 1. Ketertelusuran Dokumen Sumber ke Implementasi

| Dokumen / Kode | Status Sumber | Lokasi Data | Rute Publik | Status Implementasi |
|---|---|---|---|---|
| `01 — MASTER_STANDAR_PELAYANAN.md` (`SP-01`–`SP-18`) | `draft` | `data/public-services.json` | `/pelayanan-publik/standar-pelayanan` & `/pelayanan-publik/standar-pelayanan/[id]` | Selesai (informasional + gate `allowDraftInPublic: false`) |
| `02 — MAKLUMAT_PELAYANAN.md` (`MP-01`) | `draft` | `data/service-commitment.json` | `/pelayanan-publik/maklumat-pelayanan` | Selesai (naskah komitmen + status draf) |
| `03 — VISI_MISI_MOTO_PELAYANAN.md` (`BP-01`) | `draft` | `data/service-culture.json` | `/pelayanan-publik/visi-misi-moto` | Selesai (Visi, 6 Misi, Moto, 6 nilai PALAPI unik) |
| `04 — SOP_PELAYANAN.md` | `draft` | `data/service-procedures.json` | `/pelayanan-publik/alur-pelayanan` & detail standar | Selesai (Alur umum + 18 diagram SOP) |
| `05 — SOP_PENGADUAN_MASYARAKAT.md` (`SP-10` / SAPAPA) | `draft` | `data/complaint-service.json` | `/pelayanan-publik/pengaduan` & `/pelayanan-publik/pengaduan/panduan` | Selesai (informasional, P0 notice, `sapapa: false`, tautan SP4N-LAPOR! & Ombudsman RI) |
| `06 — SURVEI_KEPUASAN_MASYARAKAT.md` (SKM / SIKAP) | `draft` | `data/survey-config.json`, `lib/public-service/ikm.ts` | `/pelayanan-publik/survei-kepuasan` & `/pelayanan-publik/indeks-kepuasan` | Selesai (`sikap: false`, U1–U9, *empty state* jujur, kalkulator IKM teruji) |
| `07 — PUBLIC_SERVICE_UI_UX.md` | `draft` | `data/navigation.ts`, `components/public-service/*` | Seluruh `/pelayanan-publik/*` | Selesai (Swiss grid, search & filter, WCAG 2.2 AA, reduced motion) |

---

## 2. Ketertelusuran Kriteria Penerimaan (AC-01 – AC-22 pada Phase 1–2)

| Kriteria | Deskripsi | Status | Bukti |
|---|---|---|---|
| AC-01 | Navigasi & struktur portal `/pelayanan-publik/*` | **PASS** | `data/navigation.ts`, `app/pelayanan-publik/**/page.tsx`, `app/sitemap.ts` |
| AC-02 | Katalog lengkap `SP-01`–`SP-18` (14 komponen) & `MP-01`, `BP-01` | **PASS** | `data/public-services.json`, `tests/unit/public-service.test.ts` |
| AC-03 | Gate publikasi (`allowDraftInPublic: false`, `fee: null`, `completionTime: null`) | **PASS** | `lib/public-service/catalog.ts`, `tests/unit/public-service.test.ts` |
| AC-04 | Pencarian & filter kategori + *empty state* + `aria-live` | **PASS** | `components/public-service/service-catalog-explorer.tsx`, `tests/unit/public-service.test.ts` |
| AC-05 | Detail standar (`/standar-pelayanan/[id]`) + `notFound()` untuk ID tak dikenal | **PASS** | `app/pelayanan-publik/standar-pelayanan/[id]/page.tsx`, `tests/unit/public-service.test.ts` |
| AC-06 | Nilai budaya PALAPI memiliki 6 ID unik & konsisten | **PASS** | `data/service-culture.json`, `tests/unit/public-service.test.ts` |
| AC-08 | SAPAPA & SIKAP dikunci nonaktif (`false`) tanpa formulir palsu | **PASS** | `lib/public-service/config.ts`, `tests/unit/public-service.test.ts` |
| AC-13 | Rumus IKM PermenPANRB 14/2017 (`86.39 B`, batas `A–D`, eksklusi `null`) | **PASS** | `lib/public-service/ikm.ts`, `tests/unit/public-service.test.ts` |
| AC-19 | SEO, canonical, `sitemap.xml`, dan keamanan header | **PASS** | `app/sitemap.ts`, `tests/e2e/production-server.e2e.test.ts` |
| AC-20 | Regresi: Blogger API, profil, galeri, pencarian, dan layanan digital tetap utuh | **PASS** | `npm test` & `npm run test:e2e` |
| AC-09 – AC-12, AC-14 – AC-18 | Backend/database SAPAPA & SIKAP, auth petugas, audit log (Phase 3–7) | **NOT RUN (Di luar cakupan Phase 1–2)** | Menunggu persetujuan & kesiapan infrastruktur Phase 3+ |
