# RELEASE RUNBOOK — PALAPI PUBLIC SERVICE PORTAL (PHASE 1–2)

**Tanggal:** 6 Desember 2026  
**Target:** `https://www.sdn2palapi.sch.id/`  
**Status Rilis:** Menunggu persetujuan pemilik proyek (belum di-push / belum di-deploy ke produksi)

---

## 1. Prasyarat Sebelum Deployment Produksi

1. Seluruh pemeriksaan lokal lulus (`npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e`).
2. Pastikan `.env.local` tidak ikut ter-commit dan `BLOGGER_API_KEY` serta `BLOGGER_BLOG_ID` tersedia pada Environment Variables Vercel (Preview & Production).
3. Verifikasi bahwa `PUBLIC_SERVICE_FLAGS.sapapa` dan `PUBLIC_SERVICE_FLAGS.sikap` tetap `false` sampai backend privat dan persetujuan operasional tersedia.

## 2. Langkah Pengesahan Konten Resmi (Setelah Phase 2)

Apabila SD Negeri 2 Palapi telah menandatangani SK Standar Pelayanan / Maklumat Pelayanan:
1. Isi `decreeNumber`, `approvedAt`, `effectiveAt`, `fee`, `completionTime`, dan `approvedDocumentUrl` yang sah pada `data/public-services.json` atau `data/service-commitment.json`.
2. Ubah `status` dari `"draft"` menjadi `"approved"` hanya untuk dokumen yang benar-benar telah ditandatangani.
3. Jalankan ulang `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, dan `npm run test:e2e`.

## 3. Prosedur Rollback Aman

1. **Rollback Rilis Vercel:** Aktifkan kembali *Previous Production Deployment* melalui dashboard Vercel jika ditemukan gangguan regresi.
2. **Rollback Kode Git:** Buat commit revert terarah tanpa menghapus riwayat atau menimpa integrasi Blogger API.
3. **Verifikasi Pasca-Rollback:** Periksa HTTP 200 pada `/`, `/pelayanan-publik`, `/sitemap.xml`, dan salah satu artikel Blogger `/[slug]`.
