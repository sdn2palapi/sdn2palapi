# TECHNICAL ARCHITECTURE — SDN 2 PALAPI

Digital School Portal 2.0 | Version 1.0 | Proposed — pending validation
Production target: https://www.sdn2palapi.sch.id | Bahasa Indonesia | Asia/Makassar

## 1. Context and scope
Acuan: docs/PRD.md, docs/SITEMAP.md, docs/DESIGN_SYSTEM.md, docs/UI_UX_GUIDELINES.md. Pertahankan Blogger sebagai CMS read-only bagi frontend; admin tetap menerbitkan lewat dashboard Blogger. Jangan mengubah website produksi selama pengembangan. Tidak ada database, autentikasi pengunjung, atau CMS baru pada MVP.

## 2. Architecture decisions
- Next.js App Router, TypeScript strict, React Server Components secara default; client islands untuk menu, pencarian interaktif, lightbox, motion dan pembatasan klik kanan.
- Tailwind CSS, shadcn/ui selektif, Lucide, Motion, next/font, next/image. Gunakan npm dan lockfile. Pilih versi stabil yang kompatibel; catat versi Node LTS yang didukung Next.js dan Vercel di .nvmrc dan package.json. Jangan menebak versi atau mengaktifkan eksperimen tanpa kebutuhan.
- Node.js runtime untuk data layer dan sanitasi. Jangan memakai static export karena membutuhkan ISR/server runtime.
- GitHub private repository, Vercel preview dan production. Verifikasi paket hosting institusi sebelum produksi; Hobby ditujukan untuk penggunaan pribadi nonkomersial.
- Tidak ada API proxy publik umum; Server Components memanggil data layer langsung.

```mermaid
flowchart TD
  A[Operator] --> B[Blogger dashboard]
  B --> C[Blogger API v3]
  U[Pengunjung] --> D[Domain HTTPS]
  D --> E[Vercel CDN and Next.js runtime]
  E --> F[Server data layer and cache]
  F --> C
  F --> G[Validated local school data]
  E --> H[Client islands: navigation and motion]
  I[GitHub private repo] --> J[CI checks]
  J --> E
```

## 3. Folder structure
```text
sdn2palapi-web/
  app/
    layout.tsx
    page.tsx
    profil/{page.tsx,sejarah/,visi-misi/,guru/,struktur-organisasi/,sarana-prasarana/}
    informasi/page.tsx
    berita/page.tsx
    artikel/page.tsx
    pengumuman/page.tsx
    agenda/page.tsx
    prestasi/page.tsx
    galeri/{page.tsx,foto/,video/}
    layanan/page.tsx
    kontak/page.tsx
    post/[id]/[slug]/page.tsx
    cari/page.tsx
    kebijakan-privasi/page.tsx
    sitemap/page.tsx
    sitemap.ts
    robots.ts
    error.tsx
    not-found.tsx
    loading.tsx
    globals.css
  components/{ui,layout,sections,blog,motion,security}/
  lib/
    blogger/{client.ts,queries.ts,normalize.ts,types.ts}
    security/{sanitize-html.ts,safe-url.ts}
    env.ts
    seo.ts
  data/{school.ts,teachers.ts,navigation.ts,services.ts,labels.ts,legacy-urls.json}
  types/
  public/{images,logos,fonts}/
  tests/{unit,integration,e2e}/
  docs/
  .github/workflows/ci.yml
  .env.example
  .gitignore
  .nvmrc
  next.config.ts
  package.json
  package-lock.json
  README.md
```
Notasi kurung kurawal pada tree adalah singkatan direktori, bukan nama folder literal. Setiap route direktori memiliki page.tsx sesuai sitemap. Struktur dapat disesuaikan tanpa mengubah kontrak URL.

## 4. Rendering and routing
| Route | Strategy | Source |
|---|---|---|
| / | ISR hybrid | Local + Blogger |
| /profil dan turunannya, /layanan, /kontak, /kebijakan-privasi | Static | Local |
| /informasi, /berita, /artikel, /pengumuman, /agenda, /prestasi | ISR atau server rendering untuk pagination | Blogger |
| /galeri dan turunannya | ISR hybrid | Blogger + local |
| /post/[id]/[slug] | ISR on-demand | Blogger ID |
| /cari?q= | Dynamic server rendering | Blogger search |
| /sitemap, /sitemap.xml | Revalidated | Routes + public posts |
| /robots.txt | Metadata route | Environment |

Gunakan generateMetadata dan metadataBase. generateStaticParams opsional untuk artikel populer; artikel baru harus tetap dapat dibuka tanpa build ulang (dynamicParams pada konfigurasi yang mendukung). Slug bukan primary key; ID berupa string, tidak boleh dikonversi ke number karena presisi JavaScript. Redirect permanen 308/301 untuk slug yang berubah. 404 hanya untuk konten benar-benar tidak ada, bukan timeout upstream. P1 yang belum aktif tidak ditampilkan di navigasi.

## 5. Server/client boundary
Server: akses environment, Blogger API, sanitasi HTML, validasi data, cache, metadata, rendering konten. Tandai modul sensitif dengan import 'server-only'. Jangan meneruskan kredensial ke props, RSC payload, browser bundles, error atau log.
Client: event handlers, menu, Motion, pointer effects, lightbox, protection controller. Kirim hanya DTO publik yang diperlukan. Jangan membuat seluruh layout sebagai client component.

## 6. Blogger integration contract
Base URL https://www.googleapis.com/blogger/v3. Gunakan API key untuk blog publik; tidak perlu OAuth admin pada MVP. Frontend tidak memiliki izin menulis Blogger. Gunakan posts.list, posts.get, posts.search; detail endpoint dan label mapping diuji pada BLOGGER_API.md. Blogger ID dan label aktual belum diverifikasi. Gunakan string untuk semua ID dan token pagination.

DTO publik: id, slug, title, excerpt, sanitizedHtml (detail only), publishedAt, updatedAt, authorName (jika diizinkan), labels, thumbnailUrl, legacyUrl. Validasi skema respons dengan library yang sesuai. Hilangkan field tak perlu. Tanggal ISO disimpan utuh dan ditampilkan id-ID / Asia/Makassar. Gunakan URLSearchParams dan host API tetap; jangan menerima target URL arbitrer.

Pemetaan label: Berita, Artikel, Pengumuman, Prestasi, Agenda, Galeri; Featured sebagai flag. Audit label lama sebelum menerapkan normalisasi. Satu post banyak label tetapi satu canonical URL. Kartu listing tidak memerlukan HTML artikel lengkap di browser. Search max 120 karakter, query kosong tidak memanggil API, pagination token opaque dengan panjang terbatas; batasi hasil per halaman (usulan 12). Batasi beban pencarian dengan cache terbatas dan rate limiting platform bila diperlukan.

## 7. Caching and failure handling
Usulan cache data 300 detik melalui fetch server dengan next: { revalidate: 300 } pada model caching Next.js yang kompatibel. Jangan mencampur konfigurasi Cache Components eksperimental dengan model ini tanpa keputusan arsitektur baru. ISR bersifat request-driven; konten tidak dijamin muncul tepat setelah 300 detik. Artikel baru/edit harus tampil tanpa redeploy. Konten yang dihapus dapat bertahan selama cache; sediakan prosedur purge cache/rollback untuk penghapusan mendesak oleh operator berwenang. Tidak ada endpoint revalidate publik pada MVP. Jika nanti diperlukan, autentikasi secret server, POST dan rate limit.

Timeout upstream usulan 8 detik; retry maksimum sekali dengan jitter hanya untuk kegagalan sementara, hormati Retry-After. Jangan retry 400/401/403 konfigurasi atau 404. Bedakan kuota 429/403 dari error izin. Jangan cache hasil error sebagai daftar kosong. Gunakan last-known-good ISR jika tersedia; jika tidak, tampilkan fallback yang jujur dan retry, pertahankan konten profil lokal. Cache pencarian hanya bila kapasitas terukur; hindari cache tak terbatas per query. Log status dan latency tanpa API key, URL berisi key atau data pribadi.

## 8. Environment and secrets
```dotenv
# .env.example — placeholders only
BLOGGER_BLOG_ID=
BLOGGER_API_KEY=
NEXT_PUBLIC_SITE_URL=https://www.sdn2palapi.sch.id
NEXT_PUBLIC_CONTENT_PROTECTION=true
```
Pisahkan Development, Preview, Production di Vercel. .env.local tidak di-commit; .env.example tanpa secret. Validasi saat startup/build sesuai kebutuhan. Batasi key ke Blogger API di Google Cloud dan tetapkan kuota/alert; pembatasan IP hanya jika egress tetap tersedia. Jangan menggunakan HTTP-referrer restriction untuk key server jika tidak kompatibel. Gunakan project/key terpisah untuk preview bila memungkinkan. Rotasi key bocor dan cabut key lama. Repository private tidak membuat browser bundle rahasia.

## 9. Security model
Threats: XSS dari HTML Blogger, kebocoran API key, clickjacking, supply-chain, scraping dan lonjakan kuota. Keamanan sebenarnya diterapkan di server/platform, bukan pada blokir klik kanan.
- HTTPS, least privilege, MFA GitHub/Google/Vercel, review akses admin, secret scanning, dependency audit dan patch rutin.
- Sanitasi HTML di server dengan allowlist tag/atribut/protokol; hapus script, event handlers, form, object/embed, style arbitrer, javascript: dan data: yang tidak disetujui. Jangan merender raw Blogger HTML dengan dangerouslySetInnerHTML sebelum sanitasi. Uji payload XSS dan kompatibilitas tabel/gambar/link artikel.
- Iframe hanya untuk provider embed yang disetujui (misalnya YouTube), host/path tervalidasi dan sandbox/allow minimal yang kompatibel; jika gagal gunakan link. Tautan eksternal target blank memakai rel=noopener noreferrer. Validasi remote image host dan path; hindari wildcard luas, SSRF dan SVG remote yang tidak diperlukan.
- Security headers: X-Content-Type-Options nosniff; Referrer-Policy strict-origin-when-cross-origin; X-Frame-Options DENY dan CSP frame-ancestors 'none'; Permissions-Policy menolak kamera/mikrofon/geolocation bila tidak dibutuhkan. HSTS di production setelah HTTPS/domain stabil; jangan includeSubDomains/preload sebelum semua subdomain siap.
- CSP mulai Report-Only, audit sumber script/style/font/image/frame/connect sesuai runtime Next.js dan Blogger, lalu enforce. Hindari unsafe-eval di production. CSP nonce per-request dapat memerlukan dynamic rendering dan mengorbankan ISR; pilih strategi kompatibel dengan versi Next.js, dokumentasikan tradeoff dan uji sebelum enforce. Jangan mengklaim CSP aman hanya karena header tersedia.
- productionBrowserSourceMaps: false; source map production privat bila diperlukan untuk observability. Minification bukan enkripsi.
- Jangan menyimpan data pribadi siswa. Foto dan nama yang dipublikasikan harus disetujui sekolah; hindari NISN, alamat rumah, nomor pribadi dan dokumen sensitif. Jangan menambah analytics/tracker sebelum kebijakan privasi disetujui.

## 10. Frontend content protection — requested
Status: P0 requested deterrent, bukan security boundary. Default aktif di production; feature flag NEXT_PUBLIC_CONTENT_PROTECTION dapat mematikan tanpa perubahan kode (memerlukan build/deploy untuk perubahan public env). Nonaktif di development dan preview agar QA/Antigravity dapat bekerja. Implementasikan ContentProtection.tsx sebagai client component kecil di root layout, event listeners dengan cleanup.

- Blokir contextmenu pada konten publik non-interaktif melalui preventDefault, bukan pada input, textarea, contenteditable, select, link atau kontrol yang memerlukan menu aksesibilitas. Jangan mengganggu menu yang dipicu keyboard/assistive technology bila dapat dibedakan; jangan memblokir long-press secara global di mobile.
- Best-effort preventDefault pada F12, Ctrl+Shift+I/J/C, Cmd+Option+I/J/C, Ctrl/Cmd+U jika event diterima halaman dan bukan editable/shortcut aksesibilitas yang diperlukan. Browser dapat mengabaikan handler; tidak dapat memblokir menu browser, DevTools yang sudah terbuka, view-source, curl atau network inspection.
- Jangan blokir Ctrl+C, Ctrl+V, select text, print, zoom, tab, keyboard navigation, screen reader, atau shortcut OS. Jangan gunakan debugger loop, anti-debugger detection, resize detection, redirect, alert spam, penghapusan DOM, obfuscation berat atau custom cursor.
- Jangan mengklaim perlindungan ini mencegah pencurian konten. Konten publik tetap dapat disalin. Gunakan watermark pada aset tertentu jika disetujui sekolah; jangan mengandalkan JS untuk data rahasia.
- Uji desktop Chrome/Edge/Firefox/Safari, touch, keyboard-only dan reduced motion. Jika mengganggu accessibility, prioritaskan aksesibilitas dan nonaktifkan pembatasan terkait. Dokumentasikan pengecualian. Tidak ada jaminan memblokir semua Inspect Element.

## 11. UI and interactive motion architecture
Gunakan design tokens DESIGN_SYSTEM.md: emerald #065F46, background #F8FAF7, Plus Jakarta Sans, Inter. Server-render konten; client islands MotionSpotlight, ParallaxDecor, TiltCardDecor, MagneticIcon, Reveal. Pointer Events + requestAnimationFrame/CSS variables atau motion values; jangan setState global per pointer event. Max tilt 3 derajat, parallax 8px, elevation 4px, hover zoom 1.035x, reveal 450ms. Elemen dekoratif pointer-events none, teks dan hit area stabil. Disable pointer effects untuk coarse pointer dan prefers-reduced-motion; reset pada pointerleave/cancel, blur, cleanup. Gunakan opacity/transform, lazy load motion berat, hindari WebGL/Three.js pada MVP. Jangan menahan konten hingga animasi selesai. Mobile-first 320px ke atas, keyboard/focus/contrast WCAG AA; uji real devices.

## 12. SEO and migration
Canonical production www. Non-www redirect ke www setelah DNS siap. Sitemap XML hanya route aktif dan post publik, pagination untuk mengambil seluruh post dengan batas provider. Preview noindex dan deployment protection jika tersedia; robots.txt saja bukan access control. Mapping URL lama dari ekspor/sitemap/Search Console, termasuk /YYYY/MM/slug.html, /p/...html dan label penting. Pertahankan URL bernilai SEO jika layak atau redirect 301/308 ke tujuan ekuivalen; jangan redirect semua ke homepage. Uji status, canonical, redirect chains, internal links, OG, School/Article/Breadcrumb structured data yang faktual. Blogger subdomain usulan blog.sdn2palapi.sch.id dapat menghasilkan duplikasi; evaluasi pengaturan visibilitas mesin pencari/canonical yang tidak memutus akses API publik. Jangan membuat blog private tanpa mengubah model autentikasi.

## 13. GitHub and CI/CD
Private repo; main protected jika paket mendukung, feature branches dan pull requests. Commit lockfile, .env.example, docs; ignore .env.local, .next, node_modules. CI: npm ci, npm run lint (ESLint), npm run typecheck (tsc --noEmit), unit/integration tests, npm run build, e2e preview. Jangan expose production secrets untuk PR tak tepercaya; gunakan mock data atau restricted test key. Preview sebelum merge, production hanya dari main setelah review. Simpan catatan perubahan, rollback deployment sebelumnya bila perlu. Jangan membuat deployment atau mengubah DNS tanpa approval.

## 14. Deployment runbook
1. Backup Blogger export, template, DNS records, daftar URL/label dan akun pemilik.
2. Konfirmasi hak akses registrar/DNS, Google Cloud, GitHub, Vercel; pilih paket yang memenuhi syarat institusi dan budget.
3. Uji preview Vercel menggunakan mock dan kemudian API test; production website tetap aktif.
4. Siapkan Blogger public subdomain atau alamat Blogspot yang valid; uji API dengan ID yang sama, akses gambar dan artikel, HTTPS.
5. Siapkan pemetaan redirect lama dan domain production Vercel. Ikuti DNS record yang ditampilkan dashboard, jangan menebak IP/CNAME. Pertahankan MX/TXT/email dan record verifikasi lain.
6. Jadwalkan cutover disetujui sekolah; pergantian custom domain Blogger dan DNS dikoordinasikan untuk mengurangi downtime. Verifikasi apex/www, SSL, redirect, API dan gambar.
7. Smoke test route P0, publish/edit/delete post, SEO, accessibility dan performance. Pantau error dan kuota.
8. Rollback bila kegagalan kritis: restore deployment atau DNS dan konfigurasi domain Blogger dari backup. DNS propagation dapat menyebabkan keterlambatan; rollback bukan jaminan instan.

## 15. Testing and acceptance criteria
Unit: ID string, slug, label mapping, safe URL, sanitizer XSS, date formatting, error classification. Integration: mocked API success/empty/timeout/403/429/404, pagination, cache, HTML sanitization. E2E: desktop/mobile routes, menu keyboard, search, article links, publish tanpa redeploy, edit/delete, old URL redirects, no horizontal overflow, reduced motion, protection enabled/disabled and exceptions. Security: inspect browser network/bundles untuk key leakage; verify headers, CSP, source maps, private preview. DevTools harus tetap dapat dipakai tester; jangan menjadikan DevTools impossible sebagai acceptance criterion. Performance: mobile Lighthouse target 90+, accessibility/SEO 95+, LCP <=2.5s, INP <=200ms, CLS <=0.1 (field targets; lab proxies tidak membuktikan INP aktual). Uji throttled mobile dan pengguna nyata bila tersedia. Tidak ada dummy data atau error kritis saat rilis.

## 16. Observability and maintenance
Pantau Vercel logs, build failures, Google Cloud API quota, uptime dan broken links. Tidak log secrets/PII. Tetapkan pemilik operasional dan jadwal patch/backup; usulan review bulanan dan sebelum rilis. Dokumentasikan cara mematikan content protection, memperbarui key, purge cache, rollback dan menghubungi admin. Tidak menambah database/monitoring berbayar tanpa persetujuan.

## 17. Open decisions and risks
- PRD sebelumnya tersedia sebagai teks percakapan; simpan sendiri ke docs/PRD.md. Tiga dokumen pendamping telah digunakan sebagai acuan.
- Blog ID, label, endpoint, legacy URLs, quota, data sekolah, DNS dan akses akun belum diuji.
- Vercel plan dan biaya belum diputuskan; Hobby bukan otomatis layak untuk sekolah.
- Versi framework, CSP strategy, sanitizer, rate limit provider dan test stack ditentukan setelah compatibility check.
- Content protection adalah deterrent terbatas dan dapat mengurangi UX; pengecualian aksesibilitas wajib.
- Tidak ada implementasi, deployment, perubahan Blogger atau DNS yang dilakukan dalam fase dokumen.

## 18. Implementation order for Antigravity
Review all docs; flag conflicts. Initialize project only after approval. Build static layout with mock data, server data layer, dynamic routes, motion islands, protection controller, SEO/security, tests, preview then approved migration. Jangan membangun fitur P2 sebelum P0 selesai. Catat keputusan teknis dan hasil pengujian, jangan mengarang data. Next document: BLOGGER_API.md.

## 19. Official references
- https://developers.google.com/blogger/docs/3.0/using
- https://developers.google.com/blogger/docs/3.0/reference/posts/list
- https://nextjs.org/docs/app/api-reference/functions/fetch
- https://nextjs.org/docs/app/guides/incremental-static-regeneration
- https://nextjs.org/docs/app/guides/production-checklist
- https://nextjs.org/docs/pages/api-reference/config/next-config-js/productionBrowserSourceMaps
- https://vercel.com/docs/plans/hobby
