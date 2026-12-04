# UI/UX GUIDELINES — SDN 2 PALAPI

Digital School Portal 2.0 | Versi 1.0 | Usulan untuk persetujuan

Dokumen acuan: `docs/PRD.md`, `docs/SITEMAP.md`, `docs/DESIGN_SYSTEM.md`.
Target: https://www.sdn2palapi.sch.id | Bahasa Indonesia | Asia/Makassar

## 1. Tujuan dan prinsip pengalaman

Modern, Immersive, Interactive. Portal harus terasa modern, hangat, terpercaya, dan berorientasi pada kebutuhan warga sekolah. Gunakan editorial typography, bento grid selektif, glassmorphism ringan, fotografi autentik dan motion sebagai peningkatan progresif. Informasi lebih penting daripada efek visual. Tidak ada scroll hijacking, intro wajib, custom cursor, autoplay carousel, atau efek yang menghalangi navigasi. Hindari tampilan dashboard generik.

## 2. Design system contract

Gunakan token dari DESIGN_SYSTEM.md, bukan warna baru yang tersebar dalam komponen. Primary #065F46, decorative mint #10B981, accent #D1FAE5, decorative gold #E4B65C, background #F8FAF7, foreground #102A22. Plus Jakarta Sans untuk heading, Inter untuk body. Container maksimum 1280px, gutter 16/24/32px, grid konseptual 4/8/12 kolom. Radius hero 28px, kartu 20px, kontrol 8px. Spacing kelipatan 4px. Light mode adalah default; dark mode P2. Palet dan font masih menunggu verifikasi identitas sekolah.

## 3. User journeys dan indikator keberhasilan

| Pengguna | Alur utama | Acceptance target |
|---|---|---|
| Orang tua | Beranda → Pengumuman → Detail | Pengumuman prioritas dapat dibuka dalam satu klik dari beranda jika tersedia |
| Calon orang tua | Beranda → Profil → Guru/Visi Misi → Kontak atau SPMB | Informasi profil dapat ditemukan maksimal tiga langkah dari beranda |
| Murid | Beranda → Layanan → Media pembelajaran | Tautan layanan aktif dapat diakses tanpa hover |
| Guru | Beranda → Informasi → Berita/Artikel → Detail | Artikel dapat dibaca dan dibagikan |
| Masyarakat | Beranda → Prestasi/Galeri → Detail | Dokumentasi dapat dilihat melalui perangkat seluler |
| Operator | Dashboard Blogger → Publish → Website | Tidak perlu mengedit kode atau deploy ulang untuk publikasi rutin |

Target di atas adalah kriteria desain, bukan hasil pengujian yang telah diperoleh. Uji dengan pengguna representatif, termasuk pengguna yang kurang terbiasa dengan teknologi.

## 4. Global layout dan navigasi

- Header sticky, tinggi sekitar 72px desktop / 64px mobile, logo dan nama sekolah, enam menu: Beranda, Profil, Informasi, Galeri, Layanan Digital, Kontak. Menu P1 yang belum siap tidak ditampilkan. Search tersedia sesuai prioritas PRD.
- Desktop dropdown dibuka melalui klik dan keyboard, hover opsional sebagai pelengkap, bukan satu-satunya cara. Tombol submenu terpisah jika judul juga merupakan tautan. Gunakan aria-expanded dan aria-controls. Escape menutup dropdown, fokus kembali ke pemicu. Klik di luar menutup dropdown.
- Mobile: tombol menu berlabel, panel navigasi dengan accordion. Jika modal gunakan focus trap, inert background, dan kembalikan fokus. Tutup setelah navigasi; jangan reset scroll tanpa alasan.
- Active route terlihat melalui indikator visual dan aria-current pada link halaman aktif. Breadcrumb mengikuti SITEMAP; tidak pada beranda.
- Skip link menuju main; gunakan landmark header/nav/main/footer. Sticky header tidak menutupi fokus atau anchor.
- Footer memuat tautan utama, kontak resmi, kebijakan privasi, peta situs dan media sosial yang terverifikasi. Jangan membuat link dummy.

## 5. Homepage — wireframe dan perilaku

Urutan blok berikut mengikuti SITEMAP dan DESIGN_SYSTEM. Hide blok yang belum memiliki data valid; jangan menampilkan statistik rekaan.

| Blok | Desktop | Mobile | Interaksi |
|---|---|---|---|
| Header | Logo + navigasi + search jika aktif | Logo + menu | Sticky, dropdown/accordion |
| Hero | Split teks kiri, foto autentik kanan | Teks lalu foto | Pointer spotlight dan parallax dekoratif; CTA Jelajahi Sekolah menuju /profil |
| Pengumuman prioritas | Banner ringkas | Banner wrap | Link langsung detail; tanpa marquee |
| Sambutan kepala sekolah | Foto dan teks editorial | Foto kecil lalu teks | Link profil jika relevan |
| Statistik | 4 kartu ringkas jika tersedia | 2 kolom bila muat | Angka tetap; tanpa counter wajib |
| Akses cepat | Bento grid | Satu/dua kolom | Kartu link, glow/tilt selektif |
| Berita terbaru | 3 kartu, heading + lihat semua | 1 kolom | Zoom gambar ringan, link detail |
| Prestasi dan agenda | Dua blok sejajar | Bertumpuk | Link kategori/detail |
| Galeri | Grid foto dengan rasio konsisten | Grid adaptif | Lightbox untuk foto jika tersedia |
| Footer | Multi-column | Stack | Link dan kontak resmi |

Hero tidak wajib memenuhi tinggi layar. Pastikan judul dan CTA utama terlihat pada layar ponsel umum tanpa intro animasi. Slogan resmi tidak dibuat-buat. Placeholder untuk desain harus diberi label contoh dan dihapus sebelum rilis.

```text
DESKTOP                         MOBILE
[Logo | Navigation | Search]    [Logo          Menu]
[Hero copy | School photo]      [Hero copy + CTA]
[Priority announcement]         [School photo]
[Principal photo | Welcome]     [Announcement]
[Stat][Stat][Stat][Stat]         [Principal welcome]
[Quick access bento grid]        [Stats / Quick access]
[News 1][News 2][News 3]         [News cards stacked]
[Achievements | Agenda]         [Achievements / Agenda]
[Gallery]                       [Gallery]
[Footer columns]                [Footer]
```

## 6. Page templates dan route contracts

| Route | Hierarki konten | UX requirement |
|---|---|---|
| /profil | Breadcrumb, judul, ringkasan, tautan subhalaman | Informasi terverifikasi |
| /profil/sejarah | Judul, sejarah, dokumentasi bila ada | Timeline opsional, jangan mengarang tanggal |
| /profil/visi-misi | Visi, misi, konteks | Kutip naskah resmi |
| /profil/guru | Judul, grid foto/nama/peran | Foto berizin, tanpa NIK/alamat pribadi |
| /profil/struktur-organisasi | Struktur atau daftar hierarkis | Alternatif teks untuk bagan |
| /profil/sarana-prasarana | Deskripsi dan foto fasilitas | Tidak mengklaim fasilitas yang belum diverifikasi |
| /informasi | Ringkasan kategori dan artikel terbaru | Link ke kategori yang aktif |
| /berita, /artikel | Judul, daftar kartu, pagination | Urutan terbaru; satu canonical per post |
| /pengumuman | Daftar prioritas dan terbaru | Tanggal, status jika diketahui, link dokumen |
| /agenda | Daftar acara | Pisahkan tanggal acara dan tanggal publikasi; jangan mengarang jadwal |
| /prestasi | Kartu pencapaian | Tampilkan tingkat/tanggal jika tersedia dan terverifikasi |
| /galeri, /galeri/foto | Grid album atau gambar | Lightbox yang dapat dioperasikan keyboard |
| /galeri/video | Daftar video resmi | Thumbnail dan play berdasarkan tindakan pengguna |
| /layanan | Kartu layanan aktif | Nama, deskripsi, tujuan; indikator link eksternal |
| /kontak | Alamat, kanal resmi, peta opsional | Link peta dan kontak yang dapat dipilih; tidak ada form tanpa backend |
| /post/[id]/[slug] | Breadcrumb, H1, metadata, gambar, isi, related | Reading-first; canonical menunggu audit URL lama |
| /cari?q=... | Form, ringkasan, hasil, pagination bila didukung | Pertahankan query; hasil internal noindex |
| /kebijakan-privasi | Dokumen kebijakan sekolah | Konten disetujui, bukan kebijakan fiktif |
| /sitemap | Daftar halaman publik | Hanya link valid |
| 404 | Pesan ringkas dan tindakan pemulihan | Link Beranda, Informasi, pencarian jika aktif |

## 7. Article reading experience

Lebar teks 65–75 karakter, font artikel 1.0625rem dengan line-height 1.8. Satu H1, metadata tanggal publikasi (dan pembaruan jika tersedia), penulis jika valid, kategori, gambar utama dengan dimensi tetap. Hindari gambar utama ganda bila sudah terdapat pada isi Blogger. Sanitasi HTML di server; style scoped prose untuk H2/H3, list, quote, tabel, link, gambar, embed allowlist. Hapus script dan event handler yang tidak diizinkan. Tabel lebar dapat scroll di dalam kontainer berlabel; jangan membuat halaman overflow. Share menggunakan URL canonical dan fallback salin tautan dengan feedback status. Related posts berdasarkan kategori terverifikasi; tidak memunculkan artikel yang sama. Jangan menerapkan tilt, spotlight tracking, atau scroll reveal pada paragraf isi artikel.

## 8. Interaction specification

| Interaksi | Trigger | Visual feedback | Batas |
|---|---|---|---|
| Hero spotlight | pointermove pada hero | Radial highlight lokal | radius 240–360px, opacity .12–.20 |
| Hero parallax | pointermove | Layer foto/dekor bergerak | max 8px, teks stabil |
| 3D tilt | pointermove kartu terpilih | Rotasi layer visual | max 3 derajat, perspective 900px |
| Card glow | pointermove | Highlight terpotong di batas kartu | Tidak menutupi teks/fokus |
| Card hover | hover/focus | Elevation 2–4px, image scale <=1.035 | Hitbox tetap |
| Magnetic icon | pointer dekat CTA | Ikon dekoratif bergeser | max 3px, P2 |
| Navbar | hover/focus | Underline/warna | 150ms |
| Scroll reveal | masuk viewport pertama kali | opacity + translateY 12px | 350ms, max 450ms, sekali |
| Mobile menu | buka/tutup | Fade + translate 8px | 180–240ms |
| Press feedback | aktivasi kontrol | Scale layer visual .98 | 100ms |

Timing 120/200/350ms; stagger 50ms, total maksimal 200ms. Gunakan easing dari DESIGN_SYSTEM. Efek reset pada pointerleave, pointercancel, window blur. Pointer events lokal, koordinat dinormalisasi dan di-clamp, rAF atau Motion values, bukan setState per event. Client islands kecil untuk efek; server components sebagai default. Overlay dekoratif aria-hidden dan pointer-events:none. Bersihkan listener/rAF ketika unmount. Jangan membuat semua kartu bergerak bersamaan. Efek mouse hanya untuk mouse dengan hover dan fine pointer; touch memakai tap feedback. Reduced motion menonaktifkan semua tracking, parallax, tilt, magnetic dan reveal dekoratif. Fokus/keyboard tetap ekuivalen. Konten tetap terlihat ketika JS gagal.

## 9. Component states dan feedback

| State | Perilaku |
|---|---|
| Default | Label jelas, hit target stabil |
| Hover | Perubahan halus tanpa informasi eksklusif |
| Focus-visible | Ring 2px, offset 3px, kontras jelas |
| Active | Indikator navigasi atau press feedback |
| Disabled | Gunakan hanya jika tindakan benar-benar tidak tersedia, jelaskan alasannya jika relevan |
| Loading | Skeleton sesuai dimensi final; status aksesibel, hindari shimmer pada reduced motion |
| Empty | Pesan sesuai konteks dan tindakan pemulihan |
| Error | Bahasa sederhana, retry jika relevan, jangan tampilkan stack trace |
| Stale | Konten cache terakhir bila tersedia; jelaskan keterlambatan bila penting |

Contoh microcopy: “Belum ada pengumuman yang diterbitkan.”, “Berita belum dapat dimuat. Coba lagi.”, “Tidak ada hasil untuk kata kunci tersebut. Coba kata lain.”, “Tautan artikel berhasil disalin.”. Jangan menyamakan kegagalan API dengan daftar kosong. Jangan menggunakan toast untuk error yang membutuhkan tindakan tanpa pesan inline. Status dinamis gunakan aria-live secara terkendali; jangan mengumumkan tiap gerakan mouse.

## 10. Search, pagination dan filter

Pencarian dengan label eksplisit, tombol cari, tombol hapus yang memiliki nama aksesibel. Submit menuju /cari?q=...; tidak wajib autocomplete. Jika autocomplete ditambahkan, debounce dan batasi request, uji keyboard. Query dan kategori dipertahankan ketika kembali dari detail. Gunakan pagination/cursor yang sesuai Blogger API; jangan membuat page count fiktif. Sediakan tombol sebelumnya/berikutnya hanya jika tersedia. Fokus tidak hilang ketika daftar berubah; tampilkan status hasil. Hindari infinite scroll pada rilis awal. Filter kategori berupa link atau kontrol dengan label jelas; jangan tampilkan filter tanpa fungsi.

## 11. Responsive and touch behavior

| Viewport | Layout |
|---|---|
| 320–639px | 4 kolom konseptual, hero stack, menu mobile, kartu utama satu kolom |
| 640–767px | Kartu kecil dapat dua kolom jika label muat |
| 768–1023px | 8 kolom, grid adaptif, navigasi ringkas bila perlu |
| 1024–1279px | 12 kolom, split hero, desktop nav jika tidak overflow |
| >=1280px | Container max 1280px, bento dengan whitespace |

Uji 320, 375, 390, 768, 1024, 1440px serta landscape. Jangan bergantung pada device detection untuk layout. Target sentuh disarankan 44x44px, minimum WCAG sesuai ketentuan dan pengecualian. Tidak ada horizontal overflow halaman pada 320px. Zoom 200% dan reflow 400% jika berlaku. Gunakan safe area jika overlay mobile membutuhkannya. Hindari posisi fixed yang menutupi konten.

## 12. Accessibility, inclusivity dan privacy

Target WCAG 2.2 AA. Kontras teks biasa 4.5:1, teks besar dan komponen relevan 3:1. Test kontras pada gradient/glass dan semua state. Keyboard Tab/Shift+Tab, Enter/Space, Escape sesuai semantik. Fokus terlihat, urutan fokus mengikuti visual. Lightbox modal berlabel, close dan navigasi gambar aksesibel, focus return. Alt text bermakna; dekoratif alt kosong. Video dengan caption/transkrip bila tersedia. Jangan mengandalkan warna saja. Bahasa Indonesia sederhana, sentence case. Jangan memublikasikan foto anak tanpa persetujuan sekolah; tidak menggunakan gambar AI sebagai dokumentasi nyata. Hindari analytics atau embed pihak ketiga yang belum ditinjau privasinya. 

## 13. Content governance dan Blogger integration UX

Mapping Berita/Artikel/Pengumuman/Prestasi/Galeri/Agenda/Featured mengikuti SITEMAP. Verifikasi label aktual; Featured hanya modifier. Gunakan satu canonical per post dan simpan ID sebagai string. Konten tanpa thumbnail memakai fallback netral, tanpa foto sekolah fiktif. Tidak ada draft publik. Artikel baru muncul setelah revalidasi cache (usulan 300 detik, bukan SLA). Jika API gagal, tampilkan cache jika tersedia, retry terkontrol, halaman statis tetap dapat dibuka. Jangan menampilkan API key di frontend. Operator menggunakan Blogger untuk publikasi; tidak diperlukan dashboard CMS baru. URL lama dan tautan internal diperiksa sebelum migrasi.

## 14. Performance guidelines

Prioritaskan gambar LCP, ukuran responsif, dimensi gambar eksplisit, lazy load di bawah fold. Font seperlunya. Hindari video latar, WebGL, dan JS global untuk pointer tracking. Gunakan CSS untuk efek sederhana, Motion hanya pada efek terpilih. Profiling gradient repaint dan frame pacing pada perangkat nyata; matikan efek jika respons menurun. Target PRD: mobile Lighthouse performance >=90, accessibility >=95, SEO >=95; LCP <=2.5s, INP <=200ms, CLS <=0.1. Core Web Vitals field dinilai p75 jika data tersedia. Ukur hasil pada production build; skor Lighthouse bukan bukti penuh aksesibilitas. Tidak ada klaim skor sebelum diuji.

## 15. Prototype deliverables

1. Low-fidelity wireframe desktop 1440px dan mobile 390px untuk beranda, daftar berita, detail artikel, profil, pengumuman.
2. High-fidelity menggunakan token yang disetujui; tampilkan semua state komponen penting.
3. Interactive prototype untuk header/dropdown/mobile menu, hero spotlight dan parallax, kartu tilt/glow, alur berita ke detail, search dan gallery lightbox bila masuk cakupan.
4. Dokumentasi komponen dengan state default/hover/focus/active/loading/empty/error dan reduced motion.
5. Review dengan pengguna representatif; catat isu, prioritas, usulan revisi. Tidak perlu membuat seluruh website sebelum prototype disetujui.

## 16. UX test scenarios dan acceptance criteria

- [ ] Orang tua membuka pengumuman prioritas dari beranda.
- [ ] Calon orang tua menemukan profil dan kontak tanpa kebingungan.
- [ ] Menu desktop dan mobile, breadcrumb dan link aktif berfungsi.
- [ ] Semua fitur P0 dapat digunakan tanpa mouse; fokus tidak hilang.
- [ ] Pointer glow/parallax/tilt mengikuti mouse dengan halus dan reset saat keluar; teks dan hitbox tetap.
- [ ] Touch tidak memicu tracking; reduced motion menonaktifkan efek dekoratif.
- [ ] Artikel panjang, judul panjang, gambar hilang, tabel dan embed tidak merusak layout.
- [ ] Loading, empty, API error, cache dan retry diuji secara terpisah.
- [ ] Search mempertahankan query, menangani hasil kosong, pagination sesuai API.
- [ ] Gallery modal dapat ditutup lewat Escape dan mengembalikan fokus.
- [ ] Tidak ada overflow pada ukuran uji, link rusak atau data dummy publik.
- [ ] Kontras, pembesaran, screen reader dan keyboard diuji.
- [ ] Artikel Blogger baru muncul tanpa redeploy setelah revalidasi yang berhasil.
- [ ] Performa diukur, hasil dan perbaikan didokumentasikan.
- [ ] URL lama dipetakan, canonical dan redirect diuji sebelum migrasi.

Catat perangkat/browser, langkah reproduksi, hasil aktual, expected result, severity dan status. P0 blocker harus selesai sebelum launch; P1 sesuai scope yang disepakati. Dark mode dan magnetic icon tetap P2.

## 17. Instruksi untuk Google Antigravity

Baca empat dokumen acuan bersama-sama. Laporkan inkonsistensi dan usulkan resolusi sebelum coding. Susun user flows, wireframe desktop/mobile, inventaris komponen dan state, serta motion prototype plan. Gunakan contoh konten berlabel mock sampai data sekolah disetujui. Jangan menginisialisasi proyek, memasang dependensi, mengubah Blogger, DNS atau hosting produksi pada fase perencanaan. Setelah persetujuan, buat prototype hero dan kartu terisolasi; uji desktop, touch, keyboard, reduced motion dan performa sebelum menerapkan ke semua halaman. Presentasikan hasil dalam Bahasa Indonesia.

## 18. Open decisions dan next phase

Belum diverifikasi: logo, foto, slogan, statistik, data guru, layanan aktif, label Blogger, legacy URL, paket hosting, konfigurasi API. Pilihan layout, batas motion, dan user journey adalah usulan desain; belum ada usability test, live audit atau implementasi. Peta dan video eksternal perlu persetujuan privasi dan sumber resmi. PRD tetap menentukan scope; bila prioritas berbeda, laporkan dan minta persetujuan. Dokumen berikutnya: `TECHNICAL_ARCHITECTURE.md`.
