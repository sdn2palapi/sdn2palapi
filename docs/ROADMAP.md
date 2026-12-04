# ROADMAP — SDN 2 PALAPI Digital School Portal 2.0

Version: 1.0 | Status: Draft for approval | Language: Bahasa Indonesia

## 1. Tujuan dan sumber acuan
Roadmap ini mengatur eksekusi bertahap redesign www.sdn2palapi.sch.id dengan Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Motion, Lucide, Blogger API v3, GitHub private dan Vercel. Blogger tetap CMS publik; operator tidak perlu coding untuk publikasi rutin. Website produksi tidak diubah sebelum gate migrasi disetujui.

Dokumen acuan: `PRD.md`, `SITEMAP.md`, `DESIGN_SYSTEM.md`, `UI_UX_GUIDELINES.md`, `TECHNICAL_ARCHITECTURE.md`, `BLOGGER_API.md`. Jika konflik, laporkan dan minta keputusan; jangan diam-diam mengubah spesifikasi. PRD tersedia dalam percakapan sebelumnya dan harus disimpan oleh pemilik ke docs/PRD.md sebelum kickoff. MASTER_PROMPT.md akan menjadi instruksi induk berikutnya.

## 2. Prinsip eksekusi
- Kerjakan satu milestone utama setiap iterasi; jangan melompati gate keamanan atau migrasi.
- P0 wajib selesai sebelum P2; P1 dijadwalkan setelah fondasi P0 stabil. Fitur P1 yang belum siap tidak ditampilkan sebagai tautan mati.
- Gunakan mock data yang jelas ditandai di development/preview; production tanpa data dummy.
- Pilih versi stabil dan kompatibel, commit lockfile, catat versi aktual; jangan memasang dependensi yang tidak diperlukan.
- Review perubahan sebelum commit; jangan push, deploy, mengubah DNS, publikasi Blogger atau mengeluarkan biaya tanpa persetujuan yang sesuai.
- Catat keputusan, blockers, pengujian aktual dan keterbatasan; jangan menandai tes lulus tanpa bukti.

## 3. Jadwal indikatif (14 hari kerja)
| Hari | Milestone | Output |
|---|---|---|
| 1 | M0 Planning review | Scope dan inventaris disetujui |
| 2 | M1 Initialization | Local build dan Git |
| 3–4 | M2 UI foundation | Tokens, layout, komponen |
| 4–6 | M3 Static frontend | Halaman P0 dengan mock |
| 6–7 | M4 Motion | Pointer dan scroll interactions |
| 7–9 | M5 Blogger | API dan dynamic routes |
| 10–11 | M6 Security/SEO | Sanitasi, headers, redirects |
| 11–12 | M7 QA | Bukti test dan bug fixes |
| 13 | M8 Preview deployment | Staging dan UAT |
| 14 | M9 Launch | Cutover jika disetujui |

M10 maintenance berkelanjutan. Jadwal adalah usulan effort, bukan janji; akses, aset, API, persetujuan, DNS atau perbaikan dapat memperpanjang jadwal. UI motion dan API setup dapat berjalan paralel setelah fondasi disetujui. Implementasikan motion pada mock UI; sanitasi dan validasi harus sudah aktif sebelum konten nyata ditampilkan.

## 4. M0 — Planning, audit & approval
Owner: pemilik proyek; Antigravity membantu audit dan proposal.
- [ ] Simpan enam dokumen acuan di docs/ dan review konsistensinya.
- [ ] Inventaris URL Blogger lama, halaman, label, artikel, gambar, sitemap dan metadata; export konten/template dan backup DNS.
- [ ] Konfirmasi logo, warna, slogan, foto berizin, data guru/statistik, kontak dan layanan aktif.
- [ ] Konfirmasi hak akses Blogger, Google Cloud, GitHub, Vercel dan DNS; verifikasi paket hosting sesuai penggunaan institusi dan anggaran.
- [ ] Buat rencana route dan mapping label/legacy URL; hindari duplikasi canonical.
- [ ] Setujui scope P0/P1/P2, konsep UI desktop/mobile dan rencana teknis.
Gate: pemilik menyetujui implementasi; blockers dicatat. Blog ID kandidat 2458151230908710000 harus diverifikasi sebagai string, bukan angka JS. Tidak perlu menunggu migrasi domain untuk development.

## 5. M1 — Project initialization
Depends: M0 approval.
- [ ] Inisialisasi Next.js App Router + TypeScript strict + Tailwind + ESLint, npm dan lockfile.
- [ ] Buat struktur app/, components/, lib/, data/, public/, tests/, docs/ sesuai architecture.
- [ ] Git init, .gitignore, .env.example (placeholder saja), README; simpan .env.local di luar Git.
- [ ] Siapkan scripts dev, build, lint, typecheck, test; sesuaikan dengan versi Next.js aktual.
- [ ] Jalankan dev server, lint, typecheck dan production build.
Gate: build lokal lulus, tidak ada secret dalam tracked files, tidak ada perubahan produksi.

## 6. M2 — UI foundation & prototype
Depends: M1.
- [ ] Terapkan token emerald #065F46, fresh emerald #10B981, mint #D1FAE5, gold #E4B65C, cloud #F8FAF7, forest #102A22; sesuaikan identitas resmi setelah approval.
- [ ] Plus Jakarta Sans dan Inter; responsive spacing, grid, typography, focus states.
- [ ] Bangun header, dropdown, mobile menu, footer, buttons, cards, bento grid, breadcrumb, skeleton, empty/error states.
- [ ] Prototype homepage desktop/mobile, article detail dan navigation; gunakan aset ilustrasi yang ditandai.
- [ ] Uji kontras, keyboard, touch dan overflow.
Gate: prototype dan design tokens disetujui; reusable components, tidak ada hardcoded data sekolah fiktif pada production.

## 7. M3 — Frontend pages
Depends: M2.
- [ ] Beranda: hero, pengumuman, sambutan, statistik, layanan, berita, prestasi/agenda dan galeri sesuai konten tersedia.
- [ ] Profil: sejarah, visi-misi, guru/tendik, organisasi, sarana-prasarana.
- [ ] Informasi: listing berita, artikel, pengumuman; template detail artikel.
- [ ] Kontak, navigasi dan footer; tampilkan hanya data terverifikasi.
- [ ] P1: prestasi, agenda, galeri, layanan, pencarian, related posts/share sesuai ketersediaan dan approval.
- [ ] Halaman privacy, sitemap manusia, 404, error/loading states.
Gate: route inventory sesuai SITEMAP, navigasi mobile/desktop lulus, mock fixture terpisah dari UI.

## 8. M4 — Interactive motion
Depends: M2 dan halaman relevan M3.
- [ ] MotionSpotlight, ParallaxDecor, TiltCardDecor, MagneticIcon, InteractiveGlow dan Reveal.
- [ ] Mouse-follow spotlight, parallax maksimum 8px, tilt maksimum 3 derajat, hover elevation 2–4px, zoom 1.035x; ikuti DESIGN_SYSTEM.
- [ ] CSS transform/opacity, Pointer Events dan requestAnimationFrame bila diperlukan; cleanup listener/frame.
- [ ] Efek dekoratif tidak menggeser hit area atau teks; reset pointerleave/cancel/blur.
- [ ] Disable pointer effect untuk touch/coarse pointer dan reduced motion; jangan menyembunyikan konten jika JS gagal.
- [ ] Hindari WebGL/Three.js dan animasi kontinu berat pada rilis awal.
Gate: interaksi halus di desktop, touch dan keyboard tidak terganggu, reduced motion berfungsi; ukur dampak performa.

## 9. M5 — Blogger CMS integration
Depends: M1, M3 templates; konfigurasi Google Cloud dapat dimulai lebih awal.
- [ ] Buat Google Cloud project, enable Blogger API v3, restrict key ke Blogger API; konfirmasi akses blog publik dan ID.
- [ ] Simpan BLOGGER_BLOG_ID dan BLOGGER_API_KEY server-only; NEXT_PUBLIC_SITE_URL sesuai environment.
- [ ] Implementasi lib/blogger client, runtime validation, normalization dan safe HTML sanitizer sebelum rendering.
- [ ] Uji blogs/byurl, blogs/{id}, posts list/get/search/bypath, pagination dan label aktual; audit pages.
- [ ] Mapping Berita, Artikel, Pengumuman, Prestasi, Agenda, Galeri, Featured; dukung multi-label dan kategori lama.
- [ ] Listing/detail/thumbnail fallback, related posts, search; 12 item per halaman sebagai default, pagination token opaque.
- [ ] Caching eksplisit sesuai versi Next.js, revalidation 300 detik untuk konten rutin; timeout 8 detik, retry terbatas untuk error sementara. Search dibatasi dan tidak menghasilkan cache tak terbatas.
- [ ] Tangani timeout/403/429/404/5xx/empty/invalid payload, cached fallback bila tersedia; jangan menyamakan API outage dengan 404.
- [ ] Uji publish/edit/delete pada blog uji atau artikel uji dengan izin; pastikan tidak membutuhkan redeploy rutin. Siapkan purge mendesak untuk konten ditarik.
Gate: API nyata tervalidasi, key tidak bocor, artikel dan media tampil benar, waktu pembaruan dicatat. ISR bukan jadwal publish tepat lima menit; pembaruan bergantung pada traffic/cache.

## 10. M6 — Security, privacy & SEO
Depends: M3–M5; controls dasar sudah diterapkan sejak M1/M5.
- [ ] Server-only secrets, sanitasi allowlist HTML dan URL, validasi input, rate/usage controls, redacted logs.
- [ ] CSP kompatibel dengan Next.js dan host gambar/video yang disetujui; uji report-only sebelum enforce bila relevan. HTTPS, nosniff, referrer policy, frame protection; HSTS setelah kesiapan HTTPS.
- [ ] Production browser source maps tidak diterbitkan; GitHub private; least privilege dan MFA akun admin.
- [ ] ContentProtection.tsx feature flag NEXT_PUBLIC_CONTENT_PROTECTION: false local/preview, true production sesuai permintaan.
- [ ] Best-effort contextmenu dan F12, Ctrl+Shift+I/J/C, Ctrl+U dan shortcut macOS; jangan memblokir copy/paste, seleksi, form, keyboard navigation atau kebutuhan aksesibilitas. Tidak menggunakan anti-debugging agresif, loop debugger atau deteksi yang mengunci halaman. DevTools tetap dapat dibuka melalui mekanisme browser; ini bukan security boundary.
- [ ] Metadata, canonical, OG, structured data yang benar, sitemap.xml, robots.txt, redirect 301 untuk URL lama yang berubah; hindari redirect loop/open redirect.
- [ ] Preview tidak diindeks (dan dilindungi akses bila tersedia); production indexing diverifikasi.
- [ ] Publikasi foto anak dengan izin, tanpa NISN/alamat pribadi/data sensitif; review kebijakan privasi dan analytics sebelum aktivasi.
Gate: tidak ada kebocoran key/XSS kritis, header dan redirect diuji, aksesibilitas tidak rusak. Perlindungan frontend dapat dimatikan dengan konfigurasi dan redeploy; bukan jaminan anti-copy.

## 11. M7 — Testing & quality assurance
Depends: M3–M6.
| Test | Cakupan | Bukti |
|---|---|---|
| Static checks | lint, typecheck, build | output command |
| Unit | string ID, label, slug, safe URL, sanitizer, dates | test report |
| Integration | API mock, pagination, error, cache | test report |
| E2E | navigasi, detail, search, responsive, keyboard | screenshot/report |
| Live API | publish/edit/delete, image, quota, legacy path | timestamp dan hasil |
| Security | browser network/bundle, headers, XSS, protection exceptions | sanitized report |
| Accessibility | keyboard, focus, contrast, screen reader spot-check, reduced motion | checklist |
| Performance | mobile throttling, Lighthouse, images, layout shift | report |

- [ ] Uji viewport 360, 390, 768, 1024, 1440px dan perangkat nyata bila tersedia; Chrome, Firefox, Safari/Edge sesuai akses.
- [ ] Target Lighthouse mobile performance >=90, accessibility/SEO >=95; LCP <=2.5s, INP <=200ms, CLS <=0.1 sebagai target field, bukan jaminan dari lab. Catat kondisi tes dan ulangi; skor bukan bukti kepatuhan WCAG.
- [ ] Target WCAG 2.2 AA; uji manual dan otomatis. Jangan menyatakan patuh penuh tanpa audit yang cukup.
- [ ] Semua P0 lulus, tidak ada critical/high security atau bug pemblokir; P1 tertunda dicatat dengan keputusan pemilik.
Gate: QA report disetujui, masalah kritis selesai, tidak ada dummy content production.

## 12. M8 — GitHub & Vercel preview
Depends: M7; private remote bisa disiapkan lebih awal dengan persetujuan.
- [ ] Buat private GitHub repository, review diff dan secret scan sebelum push; commit lockfile dan docs.
- [ ] Branch main untuk production, feature branches/PR untuk perubahan; CI lint/typecheck/test/build. Gunakan branch protection bila tersedia.
- [ ] Pilih paket Vercel yang sesuai institusi, verifikasi budget dan limit; jangan mengasumsikan Hobby memenuhi syarat.
- [ ] Hubungkan repository; pisahkan environment dev/preview/production, gunakan key terpisah bila memungkinkan.
- [ ] Deploy preview tanpa menyentuh www.sdn2palapi.sch.id; set noindex dan access protection bila tersedia.
- [ ] Uji real API, responsive, motion, headers, performance, caching, URL, dan gambar di hosting; content protection false di preview, uji flag true pada preview terisolasi lalu pulihkan.
- [ ] UAT bersama perwakilan sekolah; simpan deployment URL/commit dan checklist.
Gate: pemilik menyetujui hasil preview; build/CI lulus; paket hosting dan hak akses tervalidasi.

## 13. M9 — Domain migration & production launch
Depends: M8 approval dan backup. Tidak ada perubahan DNS otomatis oleh AI.

### Preflight
- [ ] Export Blogger konten/template, backup DNS (termasuk MX/TXT), daftar URL dan redirect map, dokumentasikan alamat Blogger lama serta deployment terakhir.
- [ ] Siapkan blog.sdn2palapi.sch.id atau alamat Blogspot yang valid sebagai usulan CMS; pastikan blog tetap publik untuk API key. Uji API dengan ID sama serta media setelah perpindahan; evaluasi duplikasi indeks.
- [ ] Tentukan www sebagai canonical utama (sesuai PRD), apex redirect ke www; gunakan instruksi DNS aktual dari dashboard Vercel/Blogger, jangan menebak record.
- [ ] Setujui jendela cutover, penanggung jawab, kontak dan kriteria rollback; freeze perubahan DNS lain selama migrasi.

### Cutover (hanya setelah persetujuan eksplisit)
- [ ] Koordinasikan pemindahan custom domain Blogger dan DNS Vercel; pertahankan record email/verifikasi.
- [ ] Hubungkan production domain, cek sertifikat HTTPS, apex/www dan canonical.
- [ ] Verifikasi route P0, artikel lama/301, gambar, label, publish flow, sitemap/robots, content protection dan server credentials.
- [ ] Submit sitemap ke Search Console setelah indexing siap; pantau 404 dan coverage.
- [ ] Catat hasil smoke test, deployment ID, waktu perubahan dan status.

### Go / no-go dan rollback
No-go jika API tidak tervalidasi, P0 gagal, data dummy, masalah keamanan, redirect belum siap, hosting belum disetujui atau backup tidak tersedia. Rollback jika situs tidak dapat diakses, TLS/redirect loop, mayoritas konten gagal, atau kebocoran data/secret.
1. Hentikan perubahan lanjutan dan informasikan pemilik.
2. Jika masalah kode, rollback ke deployment sehat yang telah disimpan; jika tidak ada deployment sehat, kembalikan layanan Blogger.
3. Jika masalah domain, pulihkan record DNS dan custom-domain Blogger dari backup, sesuai panduan provider; jangan ubah record lain.
4. Verifikasi HTTPS, akses lama, API dan media. DNS/certificate propagation tidak instan.
5. Jika secret bocor, revoke/rotate key dan audit log; rollback kode saja tidak cukup.
6. Catat insiden dan perbaiki pada preview sebelum mencoba ulang.
Gate: owner sign-off dan smoke tests berhasil; pantau intensif 24–72 jam pertama sebagai usulan operasional.

## 14. M10 — Maintenance & handover
- [ ] SOP operator: tulis, label, publish, verifikasi setelah cache; update/delete dan purge mendesak jika dibutuhkan.
- [ ] Dokumentasi setup lokal, environment (tanpa nilai secret), deploy, rollback, update data sekolah dan content protection flag.
- [ ] Review mingguan awal: error, broken links, freshness, API quota; review bulanan: backup, dependency patches, akses akun dan SEO.
- [ ] Tentukan pemilik akun institusi, admin cadangan, jalur dukungan; backup sebelum perubahan besar.
- [ ] Review tahunan kebutuhan fitur; P2 hanya setelah evaluasi, persetujuan dan kapasitas pemeliharaan.
Gate: operator mampu publikasi rutin tanpa GitHub/redeploy, dokumen handover diterima.

## 15. Prioritas release
P0: homepage, profil/guru, berita/artikel/detail, pengumuman, Blogger integration, navigation, responsive, basic SEO, keamanan, domain. P1: pencarian, prestasi, galeri, agenda, layanan, related posts/share, optimasi lanjutan. P2: dark mode, advanced animation, PWA, virtual tour, multilingual, AI search. Motion dasar yang telah disepakati adalah baseline UI; efek tambahan tidak boleh menghambat P0. Rilis minimum tidak mengandung link fitur belum siap.

## 16. Risiko dan dependensi
| Risiko | Mitigasi | Gate |
|---|---|---|
| Blog ID/label salah | validasi API, mapping aktual, ID string | M5 |
| Kuota/cache gagal | cache, retry terbatas, monitoring, fallback | M5/M7 |
| XSS dari Blogger | sanitize, safe URL, CSP dan test | M5/M6 |
| Data/foto anak tanpa izin | review konten dan persetujuan | M0/M6 |
| Animasi berat | reduced motion, CSS, profiling | M4/M7 |
| Proteksi mengganggu UX | flag, exception, keyboard tests | M6 |
| SEO trafik turun | URL inventory, 301, canonical, sitemap | M6/M9 |
| DNS downtime | backup, approved cutover, rollback | M9 |
| Hosting tidak memenuhi syarat | cek terms, budget, alternatif | M0/M8 |
| AI scope creep | milestone gate, approval, diff review | Semua |

## 17. Ownership dan status
Pemilik proyek menyetujui desain, scope, akun dan domain; sekolah menyetujui data/foto dan peluncuran; operator Blogger mengelola konten; Antigravity membantu implementasi dan test, bukan pemilik otoritas. Nama personel belum ditetapkan. Status awal M0: dokumentasi disusun, audit dan approval pending; M1–M10 belum dimulai.

## 18. Format laporan milestone (wajib)
```md
### Milestone: Mx — nama
Status: NOT STARTED / IN PROGRESS / BLOCKED / READY FOR REVIEW / APPROVED
Checklist selesai:
Files added/changed:
Commands executed and actual results:
Tests passed/failed/not run:
Screenshots or evidence:
Risks/blockers and unresolved decisions:
Scope deviations and reason:
Next milestone proposal:
Approval required:
```
Jangan memasukkan kredensial atau data sensitif ke laporan. Catat perubahan pada docs/PROGRESS.md atau log setara setelah inisialisasi; tandai APPROVED hanya setelah review pemilik. Jika tes gagal, perbaiki dan uji ulang sebelum gate.

## 19. Instruksi eksekusi Antigravity
Baca seluruh dokumen. Mulai M0 dengan laporan konflik, kebutuhan aset, dependensi, rencana pengujian dan scope. Jangan menginisialisasi proyek sebelum approval M0. Setelah tiap milestone, berikan laporan, jalankan tes yang relevan dan berhenti pada gate untuk review. Jangan mengubah production Blogger/DNS, membuat biaya, push/deploy tanpa izin. Jangan mengarang data. Jangan melakukan pekerjaan P2 sebelum P0 stabil. Jika keterbatasan lingkungan menghalangi pengujian, nyatakan NOT RUN, jelaskan cara pemilik memverifikasi.

## 20. Definition of done
Rilis diterima bila P0 berfungsi, publikasi Blogger rutin tanpa redeploy, tidak ada dummy/secret leak/critical bugs, UI responsif dan motion accessible, SEO dan legacy URL diuji, hosting dan domain disetujui, HTTPS aktif, backup/rollback/SOP tersedia serta laporan UAT ditandatangani atau disetujui pemilik. Target performa dan aksesibilitas dilaporkan dengan bukti aktual. Tidak ada klaim DevTools sepenuhnya dapat diblokir.
