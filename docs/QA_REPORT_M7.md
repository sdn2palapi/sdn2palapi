# QUALITY ASSURANCE REPORT (M7) — SDN 2 PALAPI Digital School Portal 2.0

Tanggal Pengujian: 2026-12-03 (Asia/Makassar)  
Lingkungan Uji: Windows Local Production Build (`next@16.4.6`, `node v26.12.1`, `.env.local` terhubung ke Live Blogger API v3 `Blog ID: 2458151230908710000`)

> Laporan ini disusun tanpa menyertakan nilai kredensial atau rahasia server sesuai `docs/MASTER_PROMPT.md` Bagian 8 & 11.

---

## 1. Matriks Hasil Pengujian (`ROADMAP.md` Bagian 11)

| Kategori Uji | Cakupan | Status | Bukti Aktual |
|---|---|---|---|
| **Static Checks** | `npm run lint`, `npm run typecheck`, `npm run build` | **PASS** | `eslint` 0 error/warning; `tsc --noEmit` exit 0; `next build` kompilasi 3.0s, 26 halaman statis/ISR berhasil dibuat |
| **Unit Tests** | String ID 19-digit, mapping alias label, safe URL, XSS HTML sanitizer, kontras WCAG 2.2 AA, batas motion, pengecualian `ContentProtection`, JSON-LD escaping | **PASS** | `24/24` unit tests lulus (`tests/unit/*.test.ts`) |
| **Integration Tests** | Mock upstream Blogger (`200` list/detail/empty, `503` 1x retry & recovery, `503` outage vs `404`, `429` Retry-After, `invalid_payload`, deduplikasi alias multi-label, proteksi `VERCEL_ENV=production`) | **PASS** | `8/8` integration tests lulus (`tests/integration/blogger-api.test.ts`) — total `npm test`: **32/32 PASS** |
| **Live Blogger API** | `blogs/{id}`, `blogs/byurl`, `posts.list`, `posts.get`, `posts/bypath`, `posts/search`, `pages.list` | **PASS** | Cocok `Blog ID 2458151230908710000` (`SD NEGERI 2 PALAPI`), 12 post live, 10 halaman statis publik, host gambar `blogger.googleusercontent.com` |
| **Production E2E HTTP & DOM** | `npm run test:e2e` (`next start` pada port 3210): 21 halaman HTML, `sitemap.xml`, `robots.txt`, detail live Blogger, canonical slug redirect, 5 redirect URL lama, 404 sejati, `/cari` `noindex` | **PASS** | `4/4` suite E2E lulus dalam `6.1s` (`21` halaman publik dirender rata-rata `< 47ms`/halaman; detail artikel `79ms`) |
| **Security & Bundle Audit** | Pemindaian `.next/static/`, header CSP, `nosniff`, `DENY`, `Referrer-Policy`, `HSTS`, `x-powered-by` | **PASS** | `32` file client dipindai: `BROWSER_SOURCE_MAPS: 0`, `API_KEY_LEAKED_IN_CLIENT_BUNDLE: false`, CSP produksi bebas `unsafe-eval` |
| **Accessibility (Otomatis & Kode)** | Rasio kontras token `>= 4.5:1`, `<html lang="id">`, skip-link `#konten-utama`, tepat 1 `<h1>` per halaman, `alt` pada semua `<img>`, dialog keyboard `Escape`/focus-trap, `prefers-reduced-motion` | **PASS** | Terverifikasi pada unit test kontras & E2E DOM semua 21 rute |
| **Browser Visual / Lighthouse Lab** | Pemeriksaan otomatis via Chrome DevTools subagent | **NOT RUN (Host Port Blocked)** | Port remote debugging Chrome lokal (`chrome://inspect/#remote-debugging`) belum diaktifkan di komputer pemilik; panduan verifikasi 1-klik disediakan di Bagian 4 |

---

## 2. Temuan Bug Selama QA M7 & Perbaikan yang Telah Diterapkan

1. **Perbaikan Soft-404 & Redirect Streaming pada Rute Dinamis (`DEC-008`):**
   - **Temuan:** Keberadaan `app/loading.tsx` di tingkat root sempat membungkus seluruh rute dinamis dalam boundary streaming yang mengirim status awal `HTTP 200` sebelum `notFound()` atau `permanentRedirect()` pada `/post/[id]/[slug]` dieksekusi.
   - **Perbaikan:** Memindahkan `loading.tsx` secara spesifik ke `app/cari/loading.tsx`. Setelah diperbaiki, E2E membuktikan `/post/8888888888888888888/tidak-ditemukan` mengembalikan **HTTP 404 murni** dan slug lama `/post/[id]/slug-lama` mengembalikan **HTTP 308 murni** dalam 1 langkah tanpa loop.
2. **Validasi Rentang Signed 64-Bit Integer Blogger Post ID:**
   - **Temuan:** ID digit yang melebihi batas `int64` (`9223372036854775807`) ditolak oleh backend Google dengan status `400` alih-alih `404`.
   - **Perbaikan:** Menambahkan pemeriksaan `BigInt` di `queryPostDetailById` sehingga ID di luar rentang `int64` langsung menghasilkan `not_found` (`HTTP 404`) tanpa membuang kuota request ke Blogger API.
3. **Perbaikan Laci Navigasi HP & Tablet (`createPortal` + Pemisahan `backdrop-blur`):**
   - **Temuan:** Properti `backdrop-blur` langsung pada `<header>` sempat membuat kontainer `fixed` menu seluler terjepit pada tinggi header `64px`.
   - **Perbaikan:** Memisahkan layer kaca ke elemen latar `-z-10` dan merender laci menu melalui `createPortal(..., document.body)` dengan tinggi penuh `h-dvh`.
4. **Perlindungan Zero-Dummy-Content pada Mode Produksi (`VERCEL_ENV=production`):**
   - Menambahkan helper `isStrictProductionRelease()` pada halaman profil/sambutan/galeri yang masih menunggu naskah resmi sekolah, sehingga pada rilis produksi sistem tidak pernah menampilkan teks `[Contoh Fixture]`, melainkan menyembunyikan blok opsional atau menampilkan *empty state* institusional yang jujur.

---

## 3. Audit Ukuran Bundel & Kinerja Server Lokal

- **Total Uncompressed Client JS (`.next/static/chunks/*.js`):** `704.1 KB` untuk keseluruhan framework React 19 + Next.js App Router + seluruh rute terpisah (*code-split per route*).
- **Total Uncompressed CSS (`.next/static/chunks/*.css`):** `61.3 KB` (Tailwind CSS v4 terkompilasi).
- **Font Optimization:** `Plus Jakarta Sans` dan `Inter` di-hosting mandiri secara statis oleh `next/font` dengan `display: "swap"`, nol request font eksternal saat runtime.
- **Waktu Respons Server Produksi Lokal (`next start`):**
  - Seluruh 21 halaman rute utama selesai diambil berurutan dalam `985 ms` (`~46.9 ms` per halaman).
  - Halaman detail artikel live Blogger (dengan sanitasi HTML + JSON-LD): `79.4 ms`.
  - Redirect 308 URL Blogger lama: `11.3 ms`.

---

## 4. Cara Pemilik Memverifikasi Skor Lighthouse & Responsivitas di Browser

Karena koneksi *remote debugging* Chrome lokal tidak aktif bagi agen otomatis, Anda dapat menjalankan verifikasi Lighthouse secara mandiri dalam 30 detik pada hasil *production build*:

1. Di terminal proyek, jalankan server produksi lokal:
   ```powershell
   npm run build
   npm run start
   ```
2. Buka **Google Chrome** dalam jendela **Incognito** (agar ekstensi browser tidak memengaruhi skor), lalu kunjungi `http://localhost:3000`.
3. Tekan `F12` → pilih tab **Lighthouse** → pilih Mode **Navigation**, Device **Mobile**, Categories **Performance, Accessibility, Best Practices, SEO** → klik **Analyze page load**.
4. Untuk menguji layar sempit, klik ikon **Toggle Device Toolbar** (`Ctrl+Shift+M`) pada DevTools dan pilih ukuran `360x800`, `390x844` (iPhone), `768x1024` (iPad), dan `1440x900` (Desktop).

---

## 5. Keterbatasan Realistis `ContentProtection.tsx`

Sesuai `docs/MASTER_PROMPT.md` Bagian 8.1:
- Ketika `NEXT_PUBLIC_CONTENT_PROTECTION=true` (pada environment Production), klik kanan mouse pada teks artikel/halaman biasa serta pintasan `F12`, `Ctrl+Shift+I/J/C`, `Ctrl+U`, `Cmd+Option+I/J/C`, dan `Cmd+U` dibatasi ketika event diterima oleh dokumen.
- Demi aksesibilitas dan kenyamanan wajar pengunjung, fitur salin/tempel (`Ctrl+C`/`Ctrl+V`), seleksi teks, cetak (`Ctrl+P`), pembesaran layar, navigasi `Tab`, `Shift+F10`, tautan `<a href>`, kolom input pencarian, dan *long-press* layar sentuh **tetap diizinkan**.
- Menu browser (*More Tools → Developer Tools*) atau pemanggilan `view-source:` dari bilah alamat browser tidak dapat dinonaktifkan mutlak oleh kode situs mana pun; oleh karena itu seluruh rahasia (`BLOGGER_API_KEY`) dijaga ketat 100% di sisi server.
