# Panduan M8 — GitHub & Vercel Preview

Terakhir diperbarui: 2026-12-04. Acuan: `docs/ROADMAP.md` Section 12.

> **Aturan:** tidak ada push, deployment, atau perubahan DNS tanpa persetujuan eksplisit pemilik. Domain `www.sdn2palapi.sch.id` **tidak disentuh** pada M8.

## 1. Status kesiapan (dikerjakan Antigravity)

| Item | Status |
|---|---|
| Pemindaian rahasia pada seluruh berkas yang akan dilacak Git | Lulus — tidak ada rahasia; `.env.local` dan `.data/` diabaikan Git |
| Kunci uji palsu `AIza…` diganti agar tidak memicu GitHub push protection | Selesai |
| Workflow CI `.github/workflows/ci.yml` (lint, typecheck, test, build) | Siap |
| Mode preview otomatis `noindex` (`VERCEL_ENV=preview`) | Sudah ada di `next.config.ts` & `app/layout.tsx` |
| Bagian placeholder (guru, sejarah, visi-misi, galeri) disembunyikan di produksi | Sudah (`VERCEL_ENV=production`) |

Catatan berkas besar: `public/images/Hidayah Emilda.png` (1,5 MB) dan `public/logos/logo sdn 2 palapi.png` (1,0 MB) adalah berkas asli. Situs memakai salinan terkompres (`kepala-sekolah.png`, `logo-sdn2palapi.png`). Berkas asli boleh tetap di repo atau dipindahkan ke arsip sekolah.

## 2. Langkah yang perlu dilakukan pemilik

### A. GitHub (private)
1. Buat repository **private** (mis. `sdn2palapi-web`) di akun/organisasi GitHub sekolah. **Jangan** centang "Add README/.gitignore" (repo harus kosong).
2. Kirim URL repository ke Antigravity. Antigravity akan: membuat commit awal lokal, menambahkan remote, dan **push hanya setelah Anda menyatakan "setuju push"**.
3. Setelah push: aktifkan branch protection pada `main` (wajib CI lulus) bila tersedia pada paket GitHub Anda.
4. (Opsional) Tambahkan Repository Secrets `BLOGGER_BLOG_ID` dan `BLOGGER_API_KEY` agar build CI memakai data live.

### B. Vercel
1. Pilih paket sesuai institusi. **Verifikasi syarat layanan terbaru Vercel**: paket Hobby ditujukan untuk penggunaan pribadi/non-komersial; pastikan sesuai status sekolah/instansi dan anggaran. Jangan mengasumsikan Hobby memenuhi syarat.
2. Import repository GitHub ke Vercel (Framework: Next.js; build/output default).
3. Isi **Environment Variables** (pisahkan Preview dan Production bila memungkinkan):

| Variabel | Preview | Production | Catatan |
|---|---|---|---|
| `BLOGGER_BLOG_ID` | `2458151230908710000` | sama | string angka |
| `BLOGGER_API_KEY` | key terpisah (disarankan) | key produksi | rahasia, hanya server; batasi ke Blogger API v3 di Google Cloud |
| `NEXT_PUBLIC_SITE_URL` | URL preview Vercel | `https://www.sdn2palapi.sch.id` | |
| `NEXT_PUBLIC_CONTENT_PROTECTION` | `false` | sesuai keputusan | uji `true` pada preview terisolasi lalu pulihkan |
| `UPSTASH_REDIS_REST_URL` | URL dari Upstash | sama | untuk jumlah pengunjung & Bacaan Terpopuler |
| `UPSTASH_REDIS_REST_TOKEN` | token dari Upstash | sama | rahasia |

4. **Upstash Redis (gratis):** buat akun di upstash.com → Create Database (region terdekat, mis. Singapore) → salin *REST URL* dan *REST Token* ke variabel di atas. Gunakan database terpisah untuk Preview agar angka uji tidak bercampur.
5. Deploy. Preview otomatis `noindex`; aktifkan *Deployment Protection* bila paket mendukung.

### C. Uji di preview (checklist UAT)
- [ ] Beranda, 21+ rute publik, artikel detail, redirect URL lama
- [ ] Data Blogger live (bukan fixture), gambar tampil
- [ ] Pencarian `/cari`, pop-up `Ctrl+K`, Hot News, Bacaan Terpopuler
- [ ] Mode terang/gelap, responsif HP/tablet/desktop, motion
- [ ] Footer: medsos, jumlah pengunjung terhitung (Upstash aktif)
- [ ] Header keamanan, `robots`/`sitemap`, performa (Lighthouse)
- [ ] UAT bersama perwakilan sekolah; catat URL deployment & commit

## 3. Cara memperbarui data setelah live (non-artikel)

| Data | Berkas |
|---|---|
| Kepala sekolah, jumlah siswa/guru/tendik, sambutan, kontak | `data/school.ts` |
| Link medsos | `data/social.ts` |
| Guru & tendik | `data/teachers.ts` |
| Layanan digital | `data/services.ts` |
| Artikel/berita/pengumuman/prestasi/agenda/galeri foto | Dashboard Blogger (otomatis ±5 menit) |

Edit berkas lewat GitHub (ikon pensil) atau minta Antigravity → commit ke `main` → Vercel menayangkan ulang otomatis (±1 menit).
