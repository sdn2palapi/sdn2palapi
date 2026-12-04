# BLOGGER API INTEGRATION — SDN 2 PALAPI

Digital School Portal 2.0 | Version 1.0 | Proposed — pending validation

Domain: https://www.sdn2palapi.sch.id | Bahasa Indonesia | Asia/Makassar

## 1. Tujuan dan cakupan
Acuan: PRD.md, SITEMAP.md, DESIGN_SYSTEM.md, UI_UX_GUIDELINES.md, TECHNICAL_ARCHITECTURE.md. Blogger tetap CMS publik; operator menulis, mengedit, menghapus dan menerbitkan melalui dashboard Blogger. Next.js hanya membaca konten melalui server. Tidak ada CMS baru, OAuth admin, database baru, atau operasi tulis melalui API pada MVP. Website produksi tetap aktif selama pengembangan.

## 2. Konfigurasi awal Google Cloud
1. Masuk ke https://console.cloud.google.com/ menggunakan akun yang dikelola sekolah.
2. Buat atau pilih project, misalnya `sdn2palapi-web`.
3. Buka APIs & Services → Library, cari Blogger API v3, lalu Enable.
4. Buka APIs & Services → Credentials → Create credentials → API key. Nama usulan: `sdn2palapi-blogger-server`.
5. Restrict key: pilih API restrictions → Restrict key → Blogger API v3. Simpan. Untuk server Vercel jangan memilih HTTP referrer restriction; IP restriction hanya jika egress IP tetap tersedia. Jika tidak tersedia, dokumentasikan keterbatasan dan gunakan pembatasan API, kuota, monitoring serta rotasi.
6. Simpan key di `.env.local`, bukan di dokumen, chat, tangkapan layar, atau GitHub. Buat key terpisah untuk preview dan production jika memungkinkan.
7. Periksa halaman Quotas di Google Cloud; catat batas aktual dan atur notifikasi yang tersedia. Jangan mengasumsikan kuota tertentu atau mengaktifkan billing tanpa persetujuan.

## 3. Validasi Blog ID dan akses publik
Kandidat ID dari diskusi sebelumnya: `2458151230908710000` (belum terverifikasi; jangan menganggap benar). Ambil ID dari URL dashboard Blogger, misalnya `blogger.com/blog/posts/<BLOG_ID>`. Cocokkan juga hasil blogs.get dan blogs.getByUrl dengan nama sekolah, ID dan URL blog. Semua ID disimpan sebagai string; jangan konversi ke Number. Pastikan blog dapat dibaca secara publik. API key mengidentifikasi project, bukan memberi akses ke draft atau blog privat.

## 4. Environment variables
```dotenv
# .env.example — tanpa kredensial aktual
BLOGGER_BLOG_ID=
BLOGGER_API_KEY=
NEXT_PUBLIC_SITE_URL=https://www.sdn2palapi.sch.id
NEXT_PUBLIC_CONTENT_PROTECTION=true
```
Isi `.env.local` dengan ID terverifikasi dan key aktual; protection=false untuk development/preview. Atur variabel terpisah di Vercel Project Settings → Environment Variables. Jangan gunakan NEXT_PUBLIC_ untuk API key. Ignore `.env*` kecuali `.env.example`. Jangan mengirim kredensial melalui props, RSC payload, log, browser bundle atau API response. Validasi variabel server dan fail dengan pesan aman jika konfigurasi kosong. Perubahan env publik memerlukan build/deploy; perubahan artikel tidak.

## 5. Endpoint contract
Base URL: `https://www.googleapis.com/blogger/v3`.

| Method | Path | Parameter | Fungsi |
|---|---|---|---|
| GET | /blogs/byurl | url | Validasi blog berdasarkan URL |
| GET | /blogs/{blogId} | — | Metadata blog |
| GET | /blogs/{blogId}/posts | maxResults, pageToken, labels, fetchBodies, fetchImages, orderBy | Listing |
| GET | /blogs/{blogId}/posts/{postId} | — | Detail |
| GET | /blogs/{blogId}/posts/bypath | path | Resolusi URL lama |
| GET | /blogs/{blogId}/posts/search | q, fetchBodies, orderBy | Pencarian |
| GET | /blogs/{blogId}/pages | — | Audit halaman statis lama, bukan sumber profil default |

Gunakan akses publik reader; jangan minta draft/scheduled/private. `fetchImages=true` pada listing; `fetchBodies=true` jika ringkasan/thumbnail fallback perlu diekstrak di server. Gunakan `maxResults=12` untuk listing standar dan `orderBy=published` bila relevan. Tidak semua endpoint mendukung parameter yang sama. Khusus search, dokumentasi tidak menyediakan pageToken/maxResults seperti list; jangan mengirim parameter tersebut atau menjanjikan pagination upstream. Semua query dibangun menggunakan URLSearchParams. Jangan menerima URL upstream dari pengguna.

## 6. Smoke test lokal
Jalankan di PowerShell, dari komputer sendiri. Masukkan key melalui prompt (bukan literal di command history); jangan bagikan output yang memuat key. Contoh memakai header x-goog-api-key, sesuai anjuran Google Cloud; verifikasi dukungannya pada Blogger sebelum menetapkan transport.
```powershell
$secure = Read-Host 'Blogger API key' -AsSecureString
$key = [System.Net.NetworkCredential]::new('', $secure).Password
$headers = @{'x-goog-api-key' = $key}
$base = 'https://www.googleapis.com/blogger/v3'
$url = [uri]::EscapeDataString('https://www.sdn2palapi.sch.id/')
$blog = Invoke-RestMethod -Uri "$base/blogs/byurl?url=$url" -Headers $headers
$blog | Select-Object id,name,url
$id = [string]$blog.id
$result = Invoke-RestMethod -Uri "$base/blogs/$id/posts?maxResults=3&fetchBodies=false&fetchImages=true" -Headers $headers
$result.items | Select-Object id,title,published,labels,url
Remove-Variable key,secure,headers
```
Jika header tidak didukung, gunakan parameter `key` yang didokumentasikan Blogger, hanya pada server/terminal lokal; URL berisi key tidak boleh dicatat atau dibagikan. Jika byurl gagal, cocokkan ID dashboard melalui blogs.get. Catat hasil metadata, tiga judul, label, dan status saja. Jangan lanjut migrasi bila ID salah atau API belum dapat membaca posting publik.

## 7. Label dan kategori
| Label usulan | Route |
|---|---|
| Berita | /berita |
| Artikel | /artikel |
| Pengumuman | /pengumuman |
| Agenda | /agenda |
| Prestasi | /prestasi |
| Galeri | /galeri/foto |
| Featured | Flag artikel unggulan |

Audit seluruh halaman posts.list, kumpulkan label unik dan jumlah post per label; simpan hasil tanpa kredensial di docs/BLOGGER_LABEL_AUDIT.md. Mapping alias di `data/labels.ts`, mempertahankan ejaan aktual pada query API. Jangan mengubah label lama secara massal. Post tanpa kategori dikenal tetap ada di /informasi dan pencarian. Untuk gabungan alias, uji semantik filter multi-label; bila OR tidak dijamin, ambil masing-masing label, deduplikasi ID, urutkan tanggal, dan gunakan cursor gabungan yang benar atau satu daftar umum dengan filter lokal terbatas. Jangan menyatukan pagination yang tidak konsisten. Featured bukan kategori utama. Agenda tidak boleh menyamakan publishedAt dengan tanggal kegiatan; tampilkan tanggal kegiatan hanya jika tersedia secara valid.

## 8. Data contract
```ts
export interface PublicPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  sanitizedHtml?: string;
  publishedAt: string;
  updatedAt?: string;
  authorName?: string;
  labels: string[];
  thumbnailUrl: string | null;
  legacyUrl: string;
}
export interface PostPage {
  items: PublicPost[];
  nextPageToken?: string;
}
```
Validasi respons runtime (misalnya schema validator yang kompatibel). `items` yang tidak ada pada respons daftar valid dapat berarti kosong; payload rusak adalah error, bukan daftar kosong. ID dan token selalu string. Buang email, avatar/ID author yang tidak dibutuhkan dan field internal. Simpan tanggal ISO; format menggunakan Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Makassar' }). Slug stabil dari path Blogger atau mapping yang disetujui, fallback judul saat tidak ada path. Jangan memakai judul sebagai identitas.

## 9. Server-side integration skeleton
Struktur: `lib/blogger/{client.ts,queries.ts,normalize.ts,types.ts}`, `lib/security/{sanitize-html.ts,safe-url.ts}`, `lib/env.ts`, `data/{labels.ts,legacy-urls.json}`. Server Components memanggil layer ini langsung; tidak ada proxy API umum. Berikut contoh transport awal (belum diuji; perlu validasi respons, error handling, dan retry sebagaimana bagian berikut).
```ts
import 'server-only';
const BASE = 'https://www.googleapis.com/blogger/v3';
export async function fetchPosts(pageToken?: string) {
  const id = process.env.BLOGGER_BLOG_ID;
  const key = process.env.BLOGGER_API_KEY;
  if (!id || !/^\d+$/.test(id) || !key) throw new Error('Blogger configuration invalid');
  if (pageToken && pageToken.length > 2048) throw new Error('Invalid page token');
  const params = new URLSearchParams({
    maxResults: '12', fetchBodies: 'true', fetchImages: 'true', orderBy: 'published'
  });
  if (pageToken) params.set('pageToken', pageToken);
  const response = await fetch(`${BASE}/blogs/${id}/posts?${params}`, {
    headers: { 'x-goog-api-key': key },
    next: { revalidate: 300, tags: ['blogger-posts'] },
    signal: AbortSignal.timeout(8000),
    redirect: 'error',
  });
  if (!response.ok) throw new Error(`Blogger upstream status ${response.status}`);
  const payload: unknown = await response.json();
  return payload; // caller wajib validasi dan normalisasi sebelum rendering
}
```
Verifikasi kompatibilitas header key dan model cache versi Next.js yang dipilih. Bila harus memakai query key, jangan log URL/request object mentah. Implementasikan `listPosts`, `getPostById`, `getPostByPath`, `searchPosts`, `listAllPostsForAudit` dengan kontrak terpisah. Hindari `cacheComponents` pada model caching awal sesuai TECHNICAL_ARCHITECTURE.md; perubahan memerlukan review. Jangan lakukan static export.

## 10. Thumbnail, excerpt dan sanitasi
- Prioritaskan metadata images[].url valid; fallback gambar pertama dari HTML yang telah diproses parser aman; fallback aset lokal `/images/article-placeholder.webp`.
- Hanya izinkan HTTPS dan hostname gambar yang sudah diaudit (contoh kandidat blogger.googleusercontent.com, blogspot image hosts aktual). Atur Next.js remotePatterns spesifik, jangan wildcard semua host atau remote SVG arbitrer. Jangan mem-proxy URL arbitrer.
- Gunakan rasio 16:9 pada kartu, ukuran responsif, lazy loading kecuali gambar hero/LCP, alt aktual atau alt kosong untuk dekorasi. Jangan mengarang isi foto.
- Excerpt dari plain text yang sudah dibersihkan, sekitar 150–180 karakter tanpa memotong karakter Unicode secara rusak. Jangan kirim HTML lengkap pada listing.
- Sanitasi HTML server-side menggunakan parser/sanitizer teruji dengan allowlist: paragraf, heading, list, tabel, gambar, link, blockquote dan elemen semantik diperlukan. Hapus script, event attributes, form, object/embed, style berbahaya dan URL javascript:/data: yang tidak disetujui. Jangan memakai regex sebagai sanitizer.
- Embed YouTube hanya dari host/path yang disetujui, sandbox/allow minimal yang kompatibel; jika tidak aman tampilkan tautan. Link eksternal target blank memakai rel=noopener noreferrer. Uji XSS dan konten Blogger lama. CSS artikel menangani tabel lebar, gambar dan video tanpa overflow.

## 11. Pagination dan search
Listing menggunakan `nextPageToken` opaque; simpan sebagai string URL-encoded. Gunakan `/berita?cursor=...` atau load-more yang aksesibel; tidak menganggap token sebagai offset. Perubahan filter mereset cursor. Sediakan navigasi kembali dengan history/stack token. Batas token usulan 2048 karakter; uji terhadap token aktual. Audit seluruh post memakai loop cursor, batas halaman defensif dan deteksi token berulang; jangan lakukan audit penuh per pengunjung.
Search: `/cari?q=...`, trim, maksimal 120 karakter, query kosong tanpa API call, debounce 350 ms jika pencarian live atau gunakan submit. API search tidak menjamin pagination upstream; batasi tampilan dengan jelas, jangan klaim semua hasil tersedia jika API membatasi. Gunakan cache pencarian terbatas atau no-store dengan rate limit; jangan membuat cache tak terbatas berdasarkan query arbitrer. Hasil pencarian noindex.

## 12. Caching dan konsistensi konten
| Data | Strategi awal |
|---|---|
| Homepage dan daftar kategori | Revalidate 300 detik |
| Detail artikel | Revalidate 300 detik |
| Search | Dynamic, tanpa cache persisten pada MVP |
| Sitemap | Revalidasi berkala; audit pagination |
| Profil sekolah | Local/static |

ISR bersifat request-driven: setelah cache kedaluwarsa, request berikutnya dapat menerima konten lama sambil refresh; tidak ada jaminan tampil tepat 5 menit. Browser mungkin juga memiliki cache navigasi. Jangan menganggap publikasi Blogger memicu webhook native atau redeploy. Artikel baru harus dapat dibuka on demand tanpa build ulang. Jangan cache kegagalan sebagai data kosong. Last-known-good bila tersedia, tampilkan status sementara jika tidak. Penghapusan mendesak: admin hapus/unpublish di Blogger, lakukan purge/invalidation cache menggunakan prosedur hosting yang teruji (atau redeploy bila diperlukan), verifikasi halaman detail, listing, sitemap dan CDN; dokumentasikan keterlambatan. Tidak ada endpoint revalidate publik MVP. Jika disetujui kemudian, gunakan POST terautentikasi secret server, rate limit dan tag/path allowlist.

## 13. Error handling dan observability
| Kondisi | Respons |
|---|---|
| 400 | Validasi parameter; jangan retry |
| 401/403 permission | Periksa key, API enabled, blog publik, restriction; jangan retry konfigurasi |
| 403 quota / 429 | Hormati Retry-After; batasi permintaan; fallback cache |
| 404 detail terkonfirmasi | notFound; bukan untuk timeout |
| 5xx/network/timeout | Retry maksimal sekali dengan jitter; fallback aman |
| JSON/schema invalid | Error upstream; jangan tampilkan konten mentah |
| Daftar valid kosong | Empty state yang informatif |

Timeout 8 detik per request; batasi total waktu retry. Jangan lakukan retry serentak tanpa batas. Log operasi, status, durasi, request correlation ID, cache outcome jika tersedia, tanpa key/URL penuh/PII. Pantau quota Google Cloud dan Vercel logs. Tetapkan alert berdasarkan batas aktual, bukan angka kuota perkiraan. Bedakan error sementara dan konten tidak tersedia. Profil lokal harus tetap dapat diakses saat API gagal.

## 14. SEO dan legacy URL
Usulan canonical: `https://www.sdn2palapi.sch.id/post/[id]/[slug]`. Audit dahulu URL lama `/YYYY/MM/slug.html`, `/p/...html`, label, feed dan aset; jika mempertahankan pola lama lebih baik, revisi SITEMAP sebelum coding. Gunakan posts.getByPath saat audit untuk memetakan ID dan buat `data/legacy-urls.json`; redirect permanen 301/308 ke padanan spesifik, tanpa redirect chain. Jangan gunakan URL Blogger sebagai canonical frontend secara otomatis. Sitemap XML mencakup post publik valid, dengan lastModified aktual, tanpa draft atau hasil search. Metadata judul, excerpt, OG image, canonical, Article dan breadcrumb berdasarkan data faktual. Rewrite tautan internal Blogger hanya setelah mapping host/path terverifikasi; pertahankan link eksternal aman. Preview noindex dan deployment protection jika tersedia.

## 15. Security dan privacy
API key server-only, API restriction ke Blogger, MFA, private repo, secret scanning dan rotasi. Tidak ada OAuth admin atau izin tulis dalam frontend. Jangan mempublikasikan data pribadi peserta didik atau foto tanpa persetujuan sekolah. Terapkan CSP sesuai TECHNICAL_ARCHITECTURE.md. Pembatasan klik kanan dan shortcut Inspect pada production tetap sebagai deterrent opsional sesuai konfigurasi; bukan perlindungan API. Browser tetap dapat melihat konten publik dan kode client. Jangan blokir aksesibilitas atau debugging preview. Test kebocoran key menggunakan DevTools pada preview; tidak boleh terlihat di network browser, HTML, JS atau error.

## 16. SOP operator
1. Masuk Blogger → New Post; gunakan judul deskriptif dan isi dengan heading semantik.
2. Unggah foto yang disetujui, isi alt, hindari data sensitif dan script/embed tidak sah.
3. Pilih label sesuai mapping yang telah disetujui; Featured hanya bila ingin unggulan.
4. Preview, periksa tautan dan tanggal, Publish.
5. Periksa website baru setelah cache direvalidasi dan kunjungan berikutnya; tidak perlu GitHub/deploy rutin.
6. Untuk koreksi, edit post yang sama; untuk penghapusan, unpublish/delete sesuai kebijakan, lalu verifikasi cache. Hubungi pengelola teknis bila penghapusan mendesak atau artikel belum muncul.

## 17. Deployment dan migrasi
Jangan pindahkan domain sekarang. Backup Blogger (konten dan template), inventaris label/URL, DNS serta akses akun. Uji lokal → private GitHub → Vercel preview. Pastikan paket hosting sesuai institusi. Uji API ID yang sama jika Blogger dipindah ke subdomain `blog.sdn2palapi.sch.id` atau Blogspot; blog tetap publik untuk API key. Jangan ubah visibilitas menjadi private. Evaluasi pengindeksan duplikat tanpa memutus API. Setelah persetujuan, koordinasikan perubahan domain Blogger dan DNS Vercel sesuai dashboard; pertahankan MX/TXT dan record lain. Verifikasi HTTPS, www/apex, gambar, redirect, API. Rollback konfigurasi dan deployment jika gagal; propagasi DNS tidak instan.

## 18. Acceptance checklist
- [ ] ID dan URL cocok dengan sekolah; API enabled dan key restricted.
- [ ] API list/get/search/getByPath diuji; label dan URL lama diinventarisasi.
- [ ] Pagination tidak duplikat atau kehilangan item pada data uji tetap.
- [ ] Thumbnail fallback, HTML tabel/gambar/video dan XSS diuji.
- [ ] Publish/edit/delete artikel muncul tanpa redeploy rutin setelah revalidation; purge mendesak diuji.
- [ ] Timeout, 403, 429, 404, 5xx, empty dan invalid payload diuji.
- [ ] Key tidak terlihat di browser, GitHub atau log.
- [ ] Mobile, keyboard, reduced motion, content protection exceptions diuji.
- [ ] SEO canonical, sitemap dan legacy redirects valid.
- [ ] Tidak ada dummy data pada production; domain lama tetap aktif hingga approval.

## 19. Instruksi Antigravity
Baca keenam dokumen proyek. Validasi kompatibilitas framework, endpoint, server-only boundaries, mapping label, data contract, cache dan keamanan. Buat rencana integrasi dan daftar test sebelum coding. Jangan mengarang ID, label, kuota, statistik atau identitas sekolah. Jangan meminta key ditempel di chat; gunakan env lokal. Gunakan mock API untuk unit/integration test, key test terbatas untuk smoke test. Jangan inisialisasi proyek, instal dependensi, deploy, atau mengubah Blogger/DNS tanpa persetujuan. Laporkan temuan dalam Bahasa Indonesia. Setelah approval, implementasikan modul secara bertahap, jalankan lint/typecheck/tests/build, dan dokumentasikan hasil.

## 20. Status dan referensi resmi
Dokumen adalah spesifikasi, bukan integrasi berjalan. ID kandidat, key, akses akun, label, kuota, header transport, URL lama, cache dan DNS belum diuji. Pilihan 12 item, 300 detik, 8 detik, 120 karakter dan cursor merupakan default rancangan yang dapat ditinjau setelah pengujian. Tidak ada perubahan produksi.

- https://developers.google.com/blogger/docs/3.0/getting_started
- https://developers.google.com/blogger/docs/3.0/reference
- https://developers.google.com/blogger/docs/3.0/reference/posts/list
- https://developers.google.com/blogger/docs/3.0/reference/posts/search
- https://developers.google.com/blogger/docs/3.0/reference/posts/getByPath
- https://developers.google.com/blogger/docs/3.0/reference/posts
- https://docs.cloud.google.com/docs/authentication/api-keys-best-practices
- https://docs.cloud.google.com/docs/authentication/api-keys
- https://nextjs.org/docs/app/api-reference/functions/fetch
- https://nextjs.org/docs/app/guides/incremental-static-regeneration
