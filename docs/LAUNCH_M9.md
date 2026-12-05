# Panduan Migrasi Domain & Peluncuran (Milestone M9)

Terakhir diperbarui: 2026-12-04. Acuan: `docs/ROADMAP.md` Section 13.

> **Aturan Keras M9:**
> - **Tidak ada perubahan DNS otomatis oleh AI.** Seluruh perubahan DNS, Blogger custom domain, dan domain Vercel dilakukan oleh pemilik/admin domain setelah tahap **Preflight** selesai dan disetujui.
> - Gunakan instruksi DNS aktual dari dashboard **Vercel** dan **Blogger** saat pelaksanaan — jangan menebak IP atau CNAME record.

---

## 1. Kondisi Awal Teramati (Baseline Sebelum Cutover)
- **Domain produksi aktif saat ini:** `https://www.sdn2palapi.sch.id/` (dilayani oleh Blogger).
- **DNS teramati:** `sdn2palapi.sch.id` & `www.sdn2palapi.sch.id` mengarah ke IP proxy Cloudflare (`104.21.1.101`, `172.67.129.5`).
- **Blogger Blog ID:** `2458151230908710000` (`SD NEGERI 2 PALAPI`, 12 postingan publik teraudit).
- **Deployment Vercel M8 terverifikasi:** `https://sdn2palapi.vercel.app/` (commit `3611abb`, 22/22 rute HTTP `200`, Blogger live & Upstash Redis aktif).
- **Peta redirect URL lama:** seluruh 12 artikel lama (`/YYYY/MM/*.html`), halaman statis (`/p/*.html`), dan label (`/search/label/*`) telah dipetakan ke `/post/[id]/[slug]` dan rute kategori di `data/legacy-urls.json` & `next.config.ts`.

---

## 2. Tahap A — Preflight & Backup (WAJIB SEBELUM CUTOVER)
Lakukan seluruh langkah berikut sebelum menyentuh DNS:

- [ ] **Backup Konten & Tema Blogger:**
  1. Buka Dashboard Blogger → **Setelan (Settings)** → **Kelola Blog** → **Cadangkan Konten (Back up Content)** → simpan file XML.
  2. Buka **Tema (Theme)** → klik panah di sebelah *Sesuaikan* → **Cadangkan (Back up)** → simpan file XML tema.
- [ ] **Backup DNS Zone (Cloudflare):**
  - Buka Cloudflare Dashboard untuk `sdn2palapi.sch.id` → **DNS → Records** → klik **Export** (atau catat/screenshot seluruh record `A`, `AAAA`, `CNAME`, `MX`, `TXT`, termasuk record verifikasi email/Google Workspace/Search Console).
- [ ] **Siapkan Alamat CMS Blogger Pengganti (`blog.sdn2palapi.sch.id` atau `.blogspot.com`):**
  - Tentukan apakah CMS Blogger akan memakai subdomain `blog.sdn2palapi.sch.id` atau kembali ke alamat `.blogspot.com` bawaan.
  - **Wajib:** Pastikan status blog tetap **Publik** (`Visible to search engines` boleh dimatikan di Blogger jika ingin menghindari duplikasi indeks dengan portal utama, namun blog tetap harus bisa diakses publik agar Blogger API v3 tetap bekerja).
- [ ] **Konfigurasi Production di Vercel & Upstash:**
  - Pastikan `NEXT_PUBLIC_SITE_URL` di Vercel Production diubah menjadi **`https://www.sdn2palapi.sch.id`**.
  - Putuskan nilai `NEXT_PUBLIC_CONTENT_PROTECTION` untuk produksi (`true` sesuai `PRD.md` jika disetujui, atau `false` jika dipilih tetap terbuka).
  - (Opsional) Reset/Flush data uji Upstash Redis jika ingin memulai penghitung pengunjung & Bacaan Terpopuler dari `0` tepat saat peluncuran.
- [ ] **Jendela Cutover & Freeze DNS:**
  - Tentukan waktu cutover (disarankan malam/akhir pekan dengan trafik rendah) dan bekukan perubahan DNS lain selama migrasi.

---

## 3. Tahap B — Cutover (Hanya Setelah Persetujuan Eksplisit)

1. **Lepas `www.sdn2palapi.sch.id` dari Blogger:**
   - Di Blogger → **Setelan → Penerbitan → Domain kustom**, pindahkan ke `blog.sdn2palapi.sch.id` (atau hapus custom domain agar kembali ke `.blogspot.com`).
   - Pastikan seluruh postingan tetap berstatus **Dipublikasikan**.
   - Uji API dengan `BLOGGER_BLOG_ID=2458151230908710000` untuk memastikan data & gambar tetap terbaca.
2. **Tambahkan Domain di Vercel:**
   - Buka Vercel Dashboard → Project `sdn2palapi` → **Settings → Domains**.
   - Tambahkan **`www.sdn2palapi.sch.id`** sebagai **Primary / Canonical Domain**.
   - Tambahkan **`sdn2palapi.sch.id`** (apex) dan atur **Redirect 307/308 to `www.sdn2palapi.sch.id`**.
   - Catat instruksi **DNS records aktual** yang ditampilkan oleh dashboard Vercel.
3. **Perbarui DNS di Cloudflare:**
   - Pertahankan seluruh record `MX` dan `TXT` (email/verifikasi) tanpa diubah.
   - Arahkan record `A` (`@`) dan `CNAME` (`www`) sesuai instruksi aktual dari dashboard Vercel.
   - **Catatan Cloudflare:** Saat verifikasi SSL Vercel berlangsung, gunakan mode **DNS only (awan abu-abu)** terlebih dahulu agar sertifikat HTTPS Let's Encrypt Vercel terbit mulus. Jika nanti ingin mengaktifkan proxy Cloudflare lagi, pastikan SSL/TLS mode diset ke **Full (strict)**.
4. **Redeploy Vercel Production** setelah `NEXT_PUBLIC_SITE_URL=https://www.sdn2palapi.sch.id` disimpan.

---

## 4. Tahap C — Verifikasi Pasca-Cutover & Search Console
- [ ] Buka `https://www.sdn2palapi.sch.id` dan `https://sdn2palapi.sch.id` (pastikan apex redirect ke `www`, sertifikat HTTPS valid).
- [ ] Periksa seluruh rute P0 (`/`, `/profil`, `/profil/sambutan`, `/berita`, `/artikel`, `/pengumuman`, `/kontak`, `/post/[id]/[slug]`).
- [ ] Uji 1–2 URL Blogger lama (`/YYYY/MM/*.html`, `/search/label/Informasi`) → pastikan redirect permanen ke URL canonical baru.
- [ ] Uji publikasi artikel baru/edit di Blogger → pastikan muncul di portal dalam ~5 menit.
- [ ] Periksa `https://www.sdn2palapi.sch.id/robots.txt` dan `https://www.sdn2palapi.sch.id/sitemap.xml`.
- [ ] Periksa `/api/visitors` & tampilan Footer (jumlah pengunjung, ikon medsos, kredit).
- [ ] **Google Search Console:** Submit ulang `https://www.sdn2palapi.sch.id/sitemap.xml` setelah cutover stabil, dan pantau laporan 404/Coverage selama 1–2 minggu pertama.

---

## 5. Rencana Rollback (Jika Terjadi Kendala Kritis)
Jika setelah cutover terjadi kegagalan akses total atau sertifikat HTTPS gagal terbit:
1. Kembalikan record `A` dan `CNAME` (`www`) di Cloudflare ke backup DNS zone awal.
2. Kembalikan `www.sdn2palapi.sch.id` di setelan **Domain kustom** Blogger.
3. Portal baru tetap dapat diakses sementara melalui `https://sdn2palapi.vercel.app/` tanpa gangguan bagi pengunjung.
