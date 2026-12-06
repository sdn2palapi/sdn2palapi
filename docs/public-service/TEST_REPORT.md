# LAPORAN PENGUJIAN — PALAPI PUBLIC SERVICE PORTAL

**Tanggal Pengujian:** 6 Desember 2026  
**Lingkungan:** Lokal Windows (Node.js + Next.js 16.4.6 Production Server)

---

## 1. Ringkasan Eksekusi Perintah Pengujian

| Perintah | Cakupan | Hasil | Keterangan |
|---|---|---|---|
| `npm run lint` | Seluruh codebase (`eslint`) | **PASS** | 0 error, 0 warning |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) | **PASS** | 0 error tipe |
| `npm test` | 18 suite, 51 unit & integration tests | **PASS (51/51)** | Termasuk `tests/unit/public-service.test.ts` & `tests/integration/blogger-api.test.ts` |
| `npm run build` | Build produksi Next.js (Turbopack) | **PASS** | 60 rute statis/SSG terbangun sukses |
| `npm run test:e2e` | Production server E2E (`5/5` tests) | **PASS (5/5)** | Verifikasi HTTP 200, `lang="id"`, skip-link, tepat 1 `<h1>`, `alt` gambar, keamanan header, Blogger redirect, dan seluruh rute `/pelayanan-publik/*` |

---

## 2. Pengujian Modul Pelayanan Publik (`tests/unit/public-service.test.ts`)

1. **Katalog & SOP (AC-02):** Memverifikasi 18 standar (`SP-01`–`SP-18`) dan 18 SOP terstruktur.
2. **Gate Publikasi (AC-03):** Memverifikasi `allowDraftInPublic: false`, `feeDisplay === "Menunggu penetapan resmi"`, `completionTimeDisplay === "Menunggu penetapan resmi"`, serta validasi proyeksi apabila status `approved` lengkap.
3. **Pencarian & Filter Kategori (AC-04):** Memverifikasi pencarian teks (`SIBUJUR` -> `SP-12`) dan filter 5 kategori layanan.
4. **Maklumat & Budaya PALAPI (AC-06):** Memverifikasi 3 butir `MP-01`, nama kepala sekolah `Hidayah Emilda, S.Pd.SD, MA.`, moto, 6 misi, dan 6 ID nilai PALAPI unik (`professional`, `accountable`, `clear`, `fair`, `caring`, `innovative`).
5. **Kunci Feature Flag SAPAPA & SIKAP (AC-08):** Memverifikasi `sapapa: false`, `sikap: false`, `publishedResults: null`, serta tautan resmi `SP4N-LAPOR!` & `Ombudsman RI`.
6. **Kalkulator IKM PermenPANRB 14/2017 (AC-13):** Memverifikasi hasil simulasi `86.39 (B — Baik)`, seluruh nilai batas kategori `D/C/B/A`, eksklusi `null` tanpa mengubah jadi `0`, dan pengembalian `null` bila ada unsur kosong.

---

## 3. Modul yang Sengaja Tidak Diaktifkan (NOT RUN / BLOCKED by Design)

- **SAPAPA Backend & Submission (AC-09 – AC-12):** **NOT RUN** — sengaja dinonaktifkan pada Phase 1–2 (`sapapa: false`) menunggu kesiapan backend privat, enkripsi, dan penugasan petugas.
- **SIKAP Survey Submission (AC-14 – AC-18):** **NOT RUN** — sengaja dinonaktifkan pada Phase 1–2 (`sikap: false`) menunggu periode resmi dan penyimpanan privat.
