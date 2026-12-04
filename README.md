# SD Negeri 2 Palapi — Digital School Portal 2.0

Portal informasi resmi **SD Negeri 2 Palapi** (`https://www.sdn2palapi.sch.id`) berbasis **Next.js App Router**, **TypeScript (strict)**, **Tailwind CSS**, dan **Blogger API v3** sebagai Headless CMS *read-only*.

> **Catatan Operasional:** Selama masa pengembangan (M1–M8), website produksi lama tetap berjalan tanpa gangguan. Jangan melakukan push, deployment, atau perubahan DNS sebelum gate persetujuan pada `docs/ROADMAP.md` terpenuhi.

## Prasyarat Lingkungan

- **Node.js:** `>= 20.9.0` (direkomendasikan Node 22 LTS sesuai `.nvmrc`)
- **Package Manager:** `npm` (menggunakan `package-lock.json`)

## Konfigurasi Awal Lokal

1. Salin file contoh environment ke file lokal yang tidak dilacak Git:
   ```powershell
   Copy-Item .env.example .env.local
   ```
2. Isi variabel di `.env.local` bila akan menguji integrasi Blogger API secara lokal (pada M5):
   - `BLOGGER_BLOG_ID`: String ID blog Blogger (wajib bertipe string digit, jangan dikonversi ke angka JS).
   - `BLOGGER_API_KEY`: Server-only API key yang dibatasi hanya untuk Blogger API v3 di Google Cloud Console.
   - `NEXT_PUBLIC_SITE_URL`: URL canonical situs (`https://www.sdn2palapi.sch.id`).
   - `NEXT_PUBLIC_CONTENT_PROTECTION`: Gunakan `false` pada lingkungan lokal & preview; `true` hanya untuk production.
3. **Keamanan:** Jangan pernah menempelkan `BLOGGER_API_KEY` ke chat, dokumentasi, commit Git, atau komponen client.

## Daftar Perintah (`npm scripts`)

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan lokal (`http://localhost:3000`) |
| `npm run lint` | Memeriksa kualitas kode dengan ESLint |
| `npm run typecheck` | Memvalidasi tipe TypeScript (`tsc --noEmit`) |
| `npm test` | Menjalankan unit test keamanan, URL validator, & validasi environment |
| `npm run build` | Membangun bundel produksi Next.js secara lokal |
| `npm run start` | Menjalankan hasil build produksi secara lokal |

## Struktur Direktori Utama

- `app/` — Routing Next.js App Router, layout, halaman, metadata, dan error boundaries
- `components/` — Komponen modular (`ui/`, `layout/`, `sections/`, `blog/`, `motion/`, `security/`)
- `lib/blogger/` — Data layer *server-only* untuk Blogger API v3
- `lib/security/` — Sanitasi HTML berbasis allowlist (`sanitize-html.ts`) & validator URL (`safe-url.ts`)
- `lib/env.ts` — Validasi runtime variabel environment (*server-only*)
- `data/` — Data lokal sekolah yang terverifikasi dan pemetaan label/URL lama
- `tests/` — Pengujian otomatis (`unit/`, `integration/`, `e2e/`)
- `docs/` — Dokumen spesifikasi resmi (`MASTER_PROMPT.md`, `PRD.md`, `ROADMAP.md`, `SITEMAP.md`, `DESIGN_SYSTEM.md`, `UI_UX_GUIDELINES.md`, `TECHNICAL_ARCHITECTURE.md`, `BLOGGER_API.md`, `PROJECT_STATUS.md`, `DECISION_LOG.md`)
