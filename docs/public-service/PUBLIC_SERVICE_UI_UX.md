# PUBLIC SERVICE UI/UX GUIDELINES
## SD Negeri 2 Palapi — Modern Heritage · Maroon & Eggshell

**Dokumen:** 07 dari 08 — Palapi Public Service Portal  
**Versi:** 1.0 — 6 Desember 2026  
**Status:** Draf spesifikasi desain dan implementasi; bukan bukti pelayanan aktif atau penetapan resmi.  
**NPSN:** 30302932 | **Kepala sekolah:** Hidayah Emilda, S.Pd., MA.  
**Website:** https://www.sdn2palapi.sch.id/ | **Bahasa:** id-ID | **Zona waktu:** Asia/Makassar.

## 1. Kedudukan, tujuan dan sumber kebenaran

Portal menjadi pintu masuk informasi pelayanan sekolah, bukan pengganti pelayanan langsung, SOP, kewenangan petugas atau dokumen resmi. Desain harus memudahkan warga menemukan syarat, waktu, biaya, produk, prosedur dan bantuan; menyampaikan masukan secara aman; dan membaca evaluasi yang sah. Prioritas: keselamatan, kebenaran informasi, privasi, aksesibilitas, lalu estetika.

| Dokumen acuan yang diperiksa | Ketentuan yang diwarisi |
|---|---|
| [01 MASTER_STANDAR_PELAYANAN.md](MASTER_STANDAR_PELAYANAN.md) | 18 kode layanan, 14 komponen, enam komponen utama untuk pengguna, persetujuan |
| [02 MAKLUMAT_PELAYANAN.md](MAKLUMAT_PELAYANAN.md) | MP-01, tiga pernyataan utuh, cakupan standar sah, bukti penetapan |
| [03 VISI_MISI_MOTO_PELAYANAN.md](VISI_MISI_MOTO_PELAYANAN.md) | BP-01, visi pelayanan, enam misi, moto, enam nilai PALAPI |
| [04 SOP_PELAYANAN.md](SOP_PELAYANAN.md) | Langkah dan peran SP-01–18, diagram dan alternatif teks, pengecualian |
| [05 SOP_PENGADUAN_MASYARAKAT.md](SOP_PENGADUAN_MASYARAKAT.md) | SP-10, SAPAPA, triase, privasi dan eskalasi |
| [06 SURVEI_KEPUASAN_MASYARAKAT.md](SURVEI_KEPUASAN_MASYARAKAT.md) | SIKAP, U1–U9, metodologi IKM dan publikasi snapshot |

Semua sumber versi 1.0; perubahan substansi mengikuti penetapan dan revisi masing-masing dokumen. Dokumen 07 tidak mengubah formula SKM, klasifikasi pengaduan, persyaratan atau tenggat layanan. Rujukan hukum tetap pada dokumen 01–06; tidak dilakukan verifikasi hukum baru dalam spesifikasi desain ini. Repository website belum diperiksa langsung; Antigravity wajib menginventarisasi arsitektur aktual sebelum implementasi. Semua ukuran, breakpoint, nama komponen tambahan dan pola desain dalam dokumen ini adalah usulan teknis.

## 2. Creative direction dan prinsip UX

**Modern Heritage Public Service — Premium Institutional & Editorial.** Pertahankan logo final, navigasi, footer, profil sekolah, direktori guru, berita Blogger API, warna dan identitas yang telah dibangun. Tidak membuat website kedua untuk katalog. Gunakan Swiss grid, ruang kosong lega, tipografi editorial, garis tipis, kartu dengan hierarki kuat, aksen krem, dan efek gerak terkendali. Glassmorphism hanya dekorasi dengan fallback solid; jangan memakai efek kaca pada teks kritis atau formulir sensitif.

Moto pelayanan: “Melayani dengan Hati, Mengabdi dengan Integritas.” Tagline institusi: “Rooted in Values. Ready for the Future.” Moto pelayanan hanya menjadi identitas resmi setelah BP-01 disetujui. Jangan mengganti visi/misi pendidikan sekolah. Bahasa utama Indonesia; label bahasa Inggris hanya pendamping yang tidak mengurangi keterbacaan.

| Pengguna | Kebutuhan | Jalur utama |
|---|---|---|
| Orang tua/wali | Syarat surat, mutasi, konsultasi | Cari layanan → detail → kanal resmi |
| Alumni | Ijazah/rujukan dan verifikasi | Cari berdasarkan kebutuhan → bantuan |
| Tamu | Kunjungan dan pencatatan | BATAMU atau petugas |
| Murid | Informasi dan bantuan aman | Bahasa sesuai usia, akses luring, jalur keselamatan |
| Masyarakat | Informasi, pengaduan, hasil evaluasi | Katalog, kanal pengaduan, IKM |
| Petugas | Prosedur dan tindak lanjut | Dashboard terotorisasi, bukan halaman publik |

Prinsip: mobile-first, pencarian mudah, tidak ada login untuk membaca standar publik, tidak memaksa pendaftaran untuk akses informasi, tidak ada dark pattern, tidak mengandalkan warna/ikon saja. Tawarkan bantuan luring nyata. Tidak menyatakan fitur tersedia 24 jam atau bebas biaya tanpa bukti.

## 3. Sitemap dan routing

```text
Website SD Negeri 2 Palapi (pertahankan semua menu yang ada)
├── Beranda / Profil / Informasi / Galeri / Kontak (existing)
├── Pelayanan Publik /pelayanan-publik
│   ├── Maklumat Pelayanan /maklumat-pelayanan
│   ├── Standar Pelayanan /standar-pelayanan
│   │   └── Detail SP-01 ... SP-18 /standar-pelayanan/:id
│   ├── Visi, Misi & Moto /visi-misi-moto
│   ├── Alur Pelayanan /alur-pelayanan
│   ├── Jam Pelayanan /jam-pelayanan
│   ├── Hak dan Kewajiban /hak-kewajiban
│   ├── Bantuan Akses /bantuan-akses
│   ├── Pengaduan /pengaduan
│   │   └── Panduan /pengaduan/panduan
│   ├── Survei Kepuasan /survei-kepuasan
│   ├── Indeks Kepuasan /indeks-kepuasan
│   └── Pusat Unduhan /unduhan
└── Layanan Digital (existing)
    ├── BATAMU, PID, SIBUJUR (tautan eksternal)
    ├── SAPAPA (usulan, flag off)
    └── SIKAP (usulan, flag off)
```

Semua subrute di atas relatif terhadap `/pelayanan-publik`; gunakan rute existing apabila setara. Jangan membuat dua halaman untuk SOP yang sama. Alur umum dan alur individual saling menaut. Menu utama cukup Pelayanan Publik dengan dropdown yang dapat dioperasikan keyboard; kelompokkan submenu agar tidak terlalu panjang. Mobile menggunakan drawer dengan tombol tutup, fokus dikelola, Escape dan pengembalian fokus. Breadcrumb: Beranda > Pelayanan Publik > Nama halaman. Halaman internal sensitif tidak dimasukkan sitemap, tetapi noindex bukan pengamanan.

## 4. Design tokens

Gunakan alias ke design tokens existing; berikut fallback usulan, bukan instruksi mengganti seluruh tema.

```css
:root {
  --ps-primary: #8B1A2B;
  --ps-accent: #FBF0C9;
  --ps-white: #FFFFFF;
  --ps-text: #252525;
  --ps-surface: #FFFDF8;
  --ps-muted: #62574A;
  --ps-border: #B5A59B;
  --ps-success: #166534;
  --ps-warning: #92400E;
  --ps-error: #B91C1C;
  --ps-info: #1D4ED8;
  --ps-focus: #1D4ED8;
  --ps-radius-sm: 8px;
  --ps-radius-md: 10px;
  --ps-radius-lg: 16px;
  --ps-radius-xl: 24px;
  --ps-space-1: 4px;
  --ps-space-2: 8px;
  --ps-space-3: 12px;
  --ps-space-4: 16px;
  --ps-space-6: 24px;
  --ps-space-8: 32px;
  --ps-space-12: 48px;
  --ps-space-16: 64px;
  --ps-container: 1280px;
  --ps-shadow: 0 8px 28px rgba(37,37,37,.08);
  --ps-fast: 180ms;
  --ps-reveal: 480ms;
  --ps-ease: cubic-bezier(.2,.65,.3,1);
}
```

| Token | Usulan penggunaan |
|---|---|
| Primary | Header section, CTA utama, heading terpilih |
| Accent | Surface lembut, kartu nilai, ilustrasi; teks charcoal/maroon |
| White / Warm white | Latar konten, formulir |
| Charcoal | Teks utama |
| Muted | Metadata dan teks pendukung |
| Status semantic | Ikon + label tekstual; jangan hanya warna |
| Fokus | Outline 3px dengan offset 2px; kontras terhadap permukaan aktual |

Tipografi: gunakan font existing. Fallback usulan Playfair Display untuk judul editorial, Plus Jakarta Sans untuk teks dan UI, system sans-serif jika font gagal. Body 16px/1.65; small 14px/1.5; caption minimum usulan 12px untuk metadata nonkritis; form 16px; H1 clamp(2rem, 4vw, 3.25rem); H2 1.5–2rem; H3 1.125–1.375rem. Judul pendek, panjang baris 60–75 karakter. Angka dashboard tabular-nums. Font tidak boleh menghambat loading; gunakan font-display swap dan subset sesuai lisensi. Logo asli tidak diwarnai ulang sembarangan.

Kontras: putih/maroon dan eggshell/maroon merupakan kombinasi utama. Ukur kontras aktual setiap state termasuk hover, disabled, gradient dan fokus; target teks biasa 4,5:1, teks besar 3:1, indikator UI penting 3:1. Border dekoratif bukan satu-satunya penanda kontrol. Jangan gunakan teks putih pada eggshell. WCAG 2.2 AA adalah target desain, bukan sertifikasi; referensi teknis https://www.w3.org/TR/WCAG22/ (uji implementasi diperlukan).

## 5. Layout responsif

| Lebar viewport usulan | Grid | Gutter | Katalog |
|---|---:|---:|---:|
| 320–639px | 4 | 16px | 1 kolom |
| 640–1023px | 8 | 24px | 2 kolom |
| ≥1024px | 12 | 32px | 3 kolom, opsional 4 jika cukup |

Container max 1280px; padding section 32px mobile, 48px tablet, 64–80px desktop. Kartu auto-height; jangan memotong judul layanan. Target sentuh 44×44px sebagai pilihan desain; jarak antarkontrol memadai. Pada 320 CSS px dan zoom 400%, isi harus reflow tanpa scroll horizontal kecuali tabel yang memang perlu; tabel dapat scroll dengan label dan alternatif ringkasan. Sidebar desktop sticky hanya jika tidak menutup fokus; mobile menjadi navigasi daftar atau disclosure biasa. Sticky header/footer tidak boleh menutupi kontrol atau pesan error; gunakan scroll-padding. Safe area pada perangkat mobile. Jangan mengandalkan hover.

## 6. Wireframe halaman utama portal

```text
DESKTOP
+----------------------------------------------------------+
| Existing header / logo / navigation                     |
| Breadcrumb                                               |
| HERO: Pusat Pelayanan Publik     [ornamen noninteraktif]  |
| Apa yang bisa kami bantu?                                |
| [ Cari nama, kebutuhan atau kode layanan ... ] [Cari]    |
| [Standar] [Pengaduan] [Survei] [Bantuan] (jika tersedia)  |
+----------------------------------------------------------+
| Maklumat / komitmen       | Visi & budaya PALAPI         |
| Kategori layanan + filter + jumlah hasil                  |
| [SP card] [SP card] [SP card]                             |
| [SP card] [SP card] [SP card]                             |
| Lihat semua layanan                                      |
| Alur pelayanan | Jam resmi | Bantuan akses                |
| Digital Service Hub (tautan tersedia)                     |
| IKM: snapshot sah / informasi belum tersedia              |
| Pengaduan & rujukan | Pusat unduhan                        |
| Existing footer                                           |
+----------------------------------------------------------+
MOBILE (urutan DOM sama dengan visual)
[Header] [Breadcrumb] [Judul + deskripsi] [Cari]
[CTA tersedia] [Filter] [Kartu layanan vertikal]
[Maklumat] [PALAPI] [Bantuan] [Layanan digital]
[IKM] [Pengaduan] [Unduhan] [Footer]
```

Hero tanpa foto murid yang tidak berizin; gunakan ornamen CSS atau foto sekolah autentik bila tersedia. Copy usulan: “Temukan informasi persyaratan, prosedur dan kanal pelayanan sekolah.” CTA hanya untuk rute yang tersedia. Jika semua standar belum disahkan, hero tetap dapat menjelaskan fungsi portal tanpa daftar draf dan tanpa jumlah 18 sebagai klaim layanan aktif. Jangan tampilkan statistik pencapaian rekaan. FAQ berdasarkan jawaban resmi; jangan mengarang.

## 7. Komponen UI dan kontrak state

| Komponen | Tanggung jawab |
|---|---|
| PublicServiceLayout | Header/footer existing, skip link, breadcrumb, main |
| ServiceHero / ServiceSearch | Pencarian tanpa memuat data pribadi; label eksplisit |
| ServiceCategoryFilter | Kategori approved, clear filter, hasil terhitung |
| ServiceCard | ID, nama, kategori, ringkasan dan CTA sah |
| ServiceDetail | Enam komponen utama dari master |
| ServiceRequirements / ServiceProcedure / ServiceFlow | Persyaratan, urutan, peran yang disahkan, diagram + teks |
| ServiceHelp / ServiceExternalLink | Alternatif luring dan tautan aman |
| ServiceCommitment / CommitmentDocumentActions | Naskah MP-01 dan dokumen autentik |
| ServiceVision / ServiceMissions / ServiceMotto / PalapiValues | BP-01 dengan ID unik tiap nilai |
| PublicServiceLinks | Tautan silang sesuai status |
| DigitalServiceCard | Nama, tujuan, kanal eksternal, status kesiapan |
| ComplaintChannels / ComplaintGuide / SafetyNotice | Pengaduan, panduan, peringatan keselamatan |
| ExternalComplaintLinks / ComplaintPrivacyNotice / ComplaintStatus | Rujukan, privasi, status aman |
| SurveyLanding / SurveyForm | Periode dan instrumen sah, submit nyata |
| IkmSummary / ElementScoreChart / SurveyMethodology | Agregat sah dan penjelasan |
| ImprovementTracker / SurveyArchive | Tindak lanjut, riwayat versi |
| EmptyState / ErrorSummary / StatusMessage / Skeleton | State bersama, teks yang jelas |
| DocumentDownload / HelpPanel | Aset asli, ukuran file dan kontak resmi jika ada |

Tombol primary maroon, secondary outline maroon, tertiary link underlined pada hover/fokus; navigasi menggunakan anchor, tindakan menggunakan button. Loading menyertakan aria-busy dan teks; nonaktifkan submit ganda tetapi jangan mengunci halaman saat error. Dialog hanya untuk interaksi singkat, gunakan focus trap dan kembali ke pemicu; detail layanan memakai halaman sendiri agar bisa ditautkan. Toast tidak menjadi satu-satunya bukti hasil, tampilkan konfirmasi inline yang dapat dibaca pembaca layar.

## 8. Katalog dan detail standar pelayanan

Katalog master persis dokumen 01/04. Kategori di bawah adalah usulan filter visual, bukan klasifikasi legal. Jangan duplikasi master atau membuat kode baru.

| ID | Nama | Filter usulan | Ikon usulan |
|---|---|---|---|
| SP-01 | Penerimaan Murid Baru (SPMB) | Kesiswaan | graduation-cap |
| SP-02 | Surat Keterangan Aktif Sekolah | Administrasi | file-text |
| SP-03 | Mutasi Murid Masuk | Kesiswaan | log-in |
| SP-04 | Mutasi Murid Keluar | Kesiswaan | log-out |
| SP-05 | Legalisasi Ijazah | Administrasi | file-check |
| SP-06 | Surat Keterangan Lulus | Administrasi | award |
| SP-07 | Surat Keterangan Pengganti Ijazah | Administrasi | files |
| SP-08 | Permohonan Informasi Sekolah | Informasi | info |
| SP-09 | Konsultasi Orang Tua | Konsultasi | messages-square |
| SP-10 | Pengaduan Masyarakat | Pengaduan | message-square-warning |
| SP-11 | Kunjungan Tamu | Administrasi | contact-round |
| SP-12 | Verifikasi Keaslian Surat | Digital | shield-check |
| SP-13 | Informasi PIP | Kesiswaan | wallet |
| SP-14 | Perpustakaan | Akademik | book-open |
| SP-15 | UKS | Kesehatan | heart-pulse |
| SP-16 | Pembelajaran | Akademik | school |
| SP-17 | Informasi Hasil Belajar | Akademik | clipboard-list |
| SP-18 | Ekstrakurikuler | Pengembangan diri | trophy |

Pencarian: trim, case-insensitive, nama/kode/sinonim aman (mis. “surat aktif”); filter kategori hanya dari layanan tampil. Pencarian lokal untuk katalog kecil; jangan kirim kueri ke layanan pihak ketiga. Tampilkan jumlah hasil dengan aria-live polite setelah perubahan; tombol reset. Urutan stabil berdasarkan ID. Kartu tidak berupa nested interactive link; satu tautan detail jelas. Kartu tidak memuat syarat atau biaya yang belum sah.

```text
DETAIL /standar-pelayanan/SP-02 (wireframe internal)
[Breadcrumb] [SP-02] [Nama layanan]
[Waktu sah] [Biaya sah] [Produk pelayanan]
[Persyaratan] [Alur langkah bernomor] [Diagram opsional]
[Pengaduan dan bantuan] [Kanal pengajuan resmi jika tersedia]
[Dokumen standar lengkap yang sah, versi dan tanggal berlaku]
[Evaluasi layanan bila survei aktif] [Kembali ke katalog]
```

Enam komponen utama wajib terbaca; delapan komponen internal tetap ada dalam standar lengkap. Jangan menyamakan PDF publik dengan semua informasi rahasia internal; gunakan salinan sah yang telah disunting sesuai kewenangan. Biaya 0 tampil “Rp0 (Gratis)” hanya jika ditetapkan, null bukan gratis. Durasi memiliki satuan/titik mulai sesuai standar, tanpa countdown fiktif. SOP mengikuti versi standar dan status sah. SP-01 mengikuti juknis berjalan; SP-05/SP-07 rujuk jika tidak berwenang; SP-08 sesuai mekanisme informasi/PPID; SP-13 bukan jaminan bantuan; SP-15 prioritaskan bantuan segera; SP-17 hasil belajar privat. Tidak ada form pengajuan umum untuk data anak jika backend belum disetujui.

## 9. Maklumat, budaya PALAPI dan informasi pendukung

### Maklumat

Hero formal, label MP-01 internal, tiga pernyataan utuh dari `service-commitment.json`, nama penandatangan, tanggal berlaku/versi sah, CTA lihat standar dan pengaduan. Jangan menggambar tanda tangan/cap, jangan membuat sertifikat palsu. Tombol lihat/unduh PDF hanya jika salinan autentik tersedia. Print stylesheet A4/A3 yang memuat isi penuh, tidak menyertakan navigasi dan animasi. Preview draf internal dengan watermark DRAF dan akses terbatas. Jika belum sah, halaman publik hanya menampilkan informasi umum yang benar tanpa naskah draf.

### Visi, misi dan moto

Gunakan `service-culture.json` (BP-01), kartu visi, enam misi bernomor, moto, enam nilai dan contoh perilaku dari dokumen 03. Grid 3/2/1, masing-masing kartu menampilkan huruf, nama lengkap dan deskripsi. ID unik: professional, accountable, clear, fair, caring, innovative. Jangan memakai huruf P/A sebagai key.

| Nilai | Implikasi desain |
|---|---|
| Profesional | Informasi yang disahkan, tindakan sesuai kewenangan |
| Akuntabel | Versi/tanggal dokumen, jejak keputusan dan tindak lanjut |
| Lugas | Bahasa sederhana, langkah pendek dan jelas |
| Adil | Akses setara, bantuan luring, keyboard dan pembaca layar |
| Peduli | Pesan kesalahan empatik, perlindungan pengguna rentan |
| Inovatif | Digital sebagai pilihan, evaluasi nyata, bukan efek visual semata |

### Jam, hak, bantuan, unduhan

Tampilkan jam WITA, lokasi dan kontak hanya setelah konfirmasi. Jangan menampilkan status “buka sekarang” tanpa jadwal valid termasuk pengecualian. Halaman hak/kewajiban bersumber dari ketentuan sah. Bantuan akses menjelaskan fasilitas nyata, pendampingan petugas, pilihan luring dan kanal yang dapat dijangkau. Tidak mengklaim ramp, kursi roda, bahasa isyarat atau fasilitas lain yang belum tersedia. Unduhan memiliki nama, versi, tanggal, ukuran/format aktual dan deskripsi. PDF harus aksesibel atau tersedia alternatif HTML; hindari scan sebagai satu-satunya sumber informasi.

## 10. Integrasi layanan digital

| Nama | URL / rencana | Perilaku UI |
|---|---|---|
| BATAMU — Buku Tamu Digital | https://batamu.sdn2palapi.sch.id/ | SP-11; akses aplikasi atau bantuan petugas |
| PID — Portal Inspirasi Digital | https://pid.sdn2palapi.sch.id/ | Inspirasi dan sosialisasi, bukan kanal pengaduan |
| SIBUJUR — Sistem Bukti & Jejak Surat | https://sibujur.sdn2palapi.sch.id/ | SP-12; hasil verifikasi melalui aplikasi, bantuan manual bila perlu |
| SAPAPA — Sarana Aspirasi dan Pengaduan Palapi | subdomain usulan sapapa.sdn2palapi.sch.id | flag off; tidak ada tautan aktif hingga siap |
| SIKAP — Sistem Indeks Kepuasan Pelayanan | subdomain usulan sikap.sdn2palapi.sch.id | flag off; tidak ada survei/hasil palsu |

Tiga URL pertama berasal dari administrator sekolah; status operasional harus diuji. Gunakan data layanan digital existing, tautan lintas halaman berdasarkan ID. Buka eksternal secara konsisten dengan label “Membuka situs layanan”; jika tab baru, `target="_blank" rel="noopener noreferrer"` dan beri tahu pengguna. Tidak menggunakan iframe untuk aplikasi privat; tidak meneruskan NISN, nomor surat, identitas, tiket, token atau data tamu dalam URL. Tautan survei opsional hanya kode layanan publik jika disetujui, bukan identitas. Tidak mengklaim SSO/API atau integrasi database telah tersedia. Tampilkan alternatif saat tautan gagal; jangan menyimpulkan down tanpa verifikasi.

## 11. SAPAPA — UX publik dan admin

Acuan penuh dokumen 05. Portal `/pelayanan-publik/pengaduan` dan `/pengaduan/panduan`; aplikasi terpisah `/lapor`, `/lacak`, `/admin`, `/admin/kasus/:id`, `/admin/evaluasi`. Pada tahap informasi saja, tampilkan kanal resmi yang tersedia dan rujukan eksternal. Tagline usulan “Suara Anda, Langkah Perbaikan Kami.”

```text
PENGADUAN / LAPOR (hanya jika aktif)
[SafetyNotice: bahaya langsung → cari bantuan segera]
[Batas jam pemantauan] [Privasi dan pilihan luring]
[Jenis: Pengaduan / Aspirasi & Saran / Informasi / Apresiasi]
[Kategori] [Layanan terkait opsional]
[Uraian] [Waktu/lokasi perkiraan opsional]
[Preferensi identitas dan kontak aman]
[Lampiran opsional hanya jika sistem aman]
[Tinjau] [Kirim] [Batal]
→ Konfirmasi server + tiket acak + rahasia akses terpisah
LACAK: [Tiket] [Rahasia akses] → ringkasan status aman
```

Peringatan darurat sebelum form: “Jika ada bahaya langsung atau keadaan darurat, segera cari bantuan orang dewasa tepercaya dan layanan berwenang. Jangan menunggu tanggapan formulir.” Tidak memaksa identitas atau lampiran untuk menerima laporan keselamatan. Pilihan bernama, dirahasiakan dan tanpa identitas sukarela dijelaskan dengan batas kerahasiaan; tidak menjanjikan anonim absolut. Tidak memberi tahu terlapor otomatis. Form aman tidak meminta NIK/NISN atau dokumen sensitif kecuali kebutuhan dan dasar sah ditetapkan. Tidak menyimpan draf sensitif di localStorage/sessionStorage; jelaskan risiko perangkat bersama. Saat keluar form, beri pilihan jelas jika ada isian belum dikirim, tanpa menyimpan diam-diam.

Konfirmasi hanya setelah server berhasil; tiket dan rahasia akses ditampilkan dengan petunjuk simpan privat. Tombol salin eksplisit, jangan otomatis menyalin. Pelacakan POST/kanal aman sesuai kontrak dokumen 05, bukan query URL; jawaban generik untuk kredensial salah, rate limiting dan tidak bocorkan keberadaan tiket. Data status minimal, tanpa identitas pihak dan kategori sensitif. Tampilkan rujukan atau monitoring tanpa menyebut “selesai” jika belum ada tindak lanjut. Hak keberatan dan jalur eksternal jelas: https://www.lapor.go.id/ dan https://ombudsman.go.id/pengaduan (periksa URL sebelum rilis).

| Status kasus dari dokumen 05 | Label UI |
|---|---|
| received | Diterima |
| triage | Ditinjau |
| needs_information | Perlu informasi tambahan |
| investigating | Dalam penanganan |
| action_pending | Dalam tindak lanjut |
| referred | Dirujuk |
| monitoring | Dalam pemantauan |
| resolved | Tindak lanjut diberikan |
| closed | Ditutup secara administratif |
| reopened | Ditinjau kembali |

Admin: sidebar Inbox, Triase, Disposisi, Kasus Sensitif (hanya peran sah), Rujukan, Tindak Lanjut, Evaluasi, Audit, Akses. Tabel menampilkan tiket, usia kasus, status, prioritas P0–P3, tugas dan tenggat sah, bukan nama murid. P0 darurat dan P1 sensitif terlihat jelas bagi petugas berwenang; jangan menunda bantuan karena formulir. P2 biasa, P3 saran/apresiasi. Pemeriksaan konflik kepentingan sebelum penugasan; terlapor tidak memperoleh akses kasus. Detail kasus memisahkan identitas, isi, bukti, catatan internal dan tanggapan publik/privat dengan label audiens. Perubahan status tervalidasi server mengikuti matriks dokumen 05, beralasan dan diaudit. Tombol rujuk, tutup, buka kembali, ekspor memerlukan konfirmasi dan otorisasi. Tidak ada leaderboard petugas atau pengaduan publik individu.

## 12. SIKAP — UX survei dan dashboard IKM

Acuan dokumen 06. Rute `/pelayanan-publik/survei-kepuasan` dan `/pelayanan-publik/indeks-kepuasan`. Tagline usulan “Kepuasan Anda, Arah Perbaikan Kami.” SurveyLanding menampilkan tujuan, periode aktif, privasi, layanan yang benar-benar diterima, sukarela, alternatif luring, bantuan sah. Tidak menampilkan skor sebelumnya sebelum responden selesai mengisi.

```text
FORM SURVEI (hanya jika periode aktif dan backend siap)
[Periode] [Jenis layanan] [Informasi privasi]
[U1 dari 9 — pertanyaan asli versi instrumen sah]
( ) pilihan 1  ( ) pilihan 2  ( ) pilihan 3  ( ) pilihan 4
( ) Tidak tahu / tidak relevan (null sesuai metode sah)
[Kembali] [Lanjut] → [Review jawaban] [Kirim]
→ Terima kasih setelah konfirmasi server
```

Gunakan fieldset/legend dan radio native; label per unsur mengikuti tabel dokumen 06, bukan emoji saja. Tidak ada default jawaban; 1–4 bukan rating bintang. Null bukan nol; catat alasan sesuai metode, jangan memberi skor 4 otomatis. Tidak mengubah jawaban rendah; hindari indikator kemajuan yang membingungkan dan desain yang mengarahkan jawaban. Opsional komentar dengan pesan jangan menuliskan data pribadi atau kasus keselamatan; arahkan kasus ke kanal yang tepat tanpa mengirim jawaban ke SAPAPA. Tidak ada upload berkas dalam MVP. Sediakan review/edit sebelum submit dan cegah pengiriman ganda. Jangan meminta nama kelas kecil/NISN atau identitas langsung yang tidak diperlukan.

| Unsur | Label dashboard |
|---|---|
| U1 | Persyaratan |
| U2 | Sistem, mekanisme dan prosedur |
| U3 | Waktu penyelesaian |
| U4 | Biaya atau tarif |
| U5 | Produk spesifikasi jenis pelayanan |
| U6 | Kompetensi pelaksana |
| U7 | Perilaku pelaksana |
| U8 | Penanganan pengaduan, saran dan masukan |
| U9 | Sarana dan prasarana |

```text
DASHBOARD PUBLIK IKM
[Periode sah] [Jumlah responden] [IKM skala 25–100] [Mutu]
[U1–U9: grafik batang horizontal + tabel data]
[Metode, n_i, keterbatasan dan versi]
[Prioritas perbaikan] [Ringkasan tindak lanjut]
[Arsip snapshot sah] [Unduh laporan autentik]
DASHBOARD INTERNAL SIKAP
[Overview] [Periode] [Quality review] [Analytics]
[Action tracker] [Reports] [Access & audit]
```

IKM = 25 × jumlah NRR sembilan unsur / 9, presisi penuh sebelum pembulatan akhir sebagaimana dokumen 06. UI memakai snapshot server, bukan menghitung ulang dari angka grafik yang dibulatkan. IKM bukan persen puas atau akreditasi sekolah. Kategori D 25,00–64,99; C 65,00–76,60; B 76,61–88,30; A 88,31–100,00. Contoh pengujian dokumen 06: 86,39 B (simulasi internal saja). Jika unsur kosong/cakupan kurang, tampilkan “Indeks belum tersedia” tanpa angka nol dan tanpa kategori. Grafik sumbu nilai konversi konsisten, label angka dan tabel alternatif; tidak memakai 3D chart atau sumbu terpotong menyesatkan. Tren hanya periode/metode yang dapat dibandingkan; jelaskan keterbatasan, jangan rerata IKM antar layanan sembarangan.

Publik hanya snapshot approved dan published; usulan ambang breakdown n>=10 dari dokumen 06 merupakan batas privasi, bukan jaminan representatif. Cegah inferensi kelompok kecil dengan suppress sel komplementer dan pembatasan filter. Statistik pengaduan mengikuti ambang usulan terpisah 5 kasus di dokumen 05, naikkan jika risiko tinggi. Jangan menghubungkan identitas pelapor dan responden; hanya agregat aman. Jangan menyembunyikan skor rendah demi citra. Admin menampilkan jumlah valid/parsial/eksklusi, cakupan unsur, alasan kualitas, distribusi, target sah, rencana aksi dan audit; tidak bisa edit skor responden demi target. Publikasi snapshot disetujui terpisah dari finalisasi, koreksi berupa revisi dengan riwayat.

## 13. Motion design dan interaksi

| Efek | Batas usulan | Penggunaan |
|---|---|---|
| Hover | 180ms, translateY maksimum 2px | Kartu tautan dan tombol |
| Mouse tracking | offset maksimum ±6px | Ornamen hero saja, pointer fine |
| Scroll reveal | 480ms, translateY maksimum 12px, sekali | Section editorial nonkritis |
| Disclosure | 180ms | Menu/filter/FAQ, tanpa mengunci fokus |
| Loading | skeleton statis atau ringan | Katalog dan grafik |

Jangan gunakan custom cursor, scroll hijacking, autoplay parallax, animasi angka IKM yang mengesankan perubahan hasil nyata, atau efek pada form pengaduan/survei, peringatan keselamatan dan admin sensitif. Konten harus terlihat tanpa JavaScript dan saat reduced motion. Mouse tracking hanya mengubah transform dekorasi, tidak memindahkan tombol/teks atau mengumpulkan koordinat untuk analitik. Gunakan requestAnimationFrame, satu handler per hero, cleanup listener/observer saat unmount; reset saat pointerleave, pause jika offscreen. Contoh CSS dan pseudocode:

```css
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .ps-card-link:hover { transform: translateY(-2px); }
  .ps-hero-ornament { transform: translate3d(var(--mx,0px),var(--my,0px),0); }
}
@media (prefers-reduced-motion: reduce) {
  .ps-card-link, .ps-hero-ornament, .ps-reveal {
    animation: none !important;
    transition: none !important;
    transform: none !important;
    opacity: 1 !important;
  }
  html { scroll-behavior: auto; }
}
```

```text
if finePointer && hover && !reducedMotion:
  on pointermove in hero: compute relative pointer [-1,1]
  schedule at most one RAF; set --mx,--my to clamped value * 6px
  on leave: reset to 0; on cleanup: cancel RAF and remove listeners
scroll reveal: IntersectionObserver; animate only when entering,
  unobserve after first reveal; default content visible; fallback visible
```

Do not hide meaningful content using opacity before observer is initialized. Skip animations for anchor navigation if focus could be delayed. Provide settings/respect OS motion change. Keep decoration aria-hidden and pointer-events:none. Test low-end mobile and keyboard.

## 14. Accessibility and inclusive content

Target WCAG 2.2 AA (technical design goal). Semantic landmarks header/nav/main/footer, one logical H1, heading hierarchy, lang=id, skip-to-content, accessible names for icon-only buttons, descriptive link text, visible focus. Use natural tab order; no tabindex positive. Dropdown supports Enter/Space/Escape; dialog focus management; error summary links to invalid input, aria-describedby and aria-invalid. Do not use placeholder as label. Screen reader status live polite for results and confirmation, assertive only for urgent errors. No color-only distinctions, use icons + text. Chart data table and Mermaid text alternative required. Images informative have alt; decorative alt empty; do not identify unknown persons. Preserve user zoom. Test with keyboard, NVDA or equivalent, mobile screen reader, 200% text zoom/400% reflow, high contrast, reduced motion and slow network. Provide non-digital alternative and actual assistance for users with disabilities, elderly, children and low digital literacy; do not claim physical facilities until checked.

## 15. Empty, loading, error and security UX states

| Kondisi | Copy usulan dan tindakan |
|---|---|
| Tidak ada standar approved | “Informasi standar pelayanan sedang disiapkan.” Tautkan bantuan yang sah |
| Pencarian kosong | “Tidak ada layanan yang cocok.” Reset filter, cari kebutuhan lain |
| Detail draf/arsip | Jangan kirim draf; 404 atau halaman informasi umum sesuai kebijakan |
| Maklumat belum sah | “Maklumat pelayanan belum dipublikasikan.” Tidak tampilkan naskah draf |
| Dokumen PDF tidak ada | Sembunyikan tombol unduh, tampilkan HTML sah bila tersedia |
| SAPAPA belum siap | “Layanan pengaduan digital sedang dipersiapkan.” Kanal nyata/rujukan |
| SIKAP belum aktif | “Belum ada periode survei aktif.” Informasi alternatif jika ada |
| IKM belum sah | “Hasil survei belum tersedia untuk publikasi.” Tidak tampilkan 0 atau data contoh |
| Kelompok terlalu kecil | “Rincian tidak ditampilkan untuk melindungi kerahasiaan.” |
| Loading | Skeleton dengan aria-busy; teks “Memuat informasi…” |
| Offline / timeout | “Koneksi terputus. Coba lagi atau gunakan kanal lain.” |
| Submit belum pasti | “Status pengiriman belum dapat dipastikan.” Retry idempotent atau bantuan; jangan klaim diterima |
| Validasi gagal | Jelaskan field dan cara memperbaiki, pertahankan input dalam memori bila aman |
| Pelacakan tidak valid | “Nomor tiket atau kode akses tidak dapat diverifikasi.” Tanpa bocor keberadaan tiket |
| Sesi habis | “Sesi berakhir. Masuk kembali untuk melanjutkan.” Bersihkan data privat |
| Akses ditolak | “Anda tidak memiliki akses ke halaman ini.” Tanpa detail kasus |
| Eksternal tidak dapat diakses | Tawarkan kembali ke portal dan bantuan resmi; jangan klaim down tanpa bukti |

Jangan gunakan countdown palsu, forced login untuk informasi publik, checkbox consent tercentang, atau pop-up menutupi petunjuk darurat. Tidak menampilkan stack trace, query database, ID internal, token, atau detail sensitif di pesan error. Jika akses ditolak, jangan merender data terlebih dahulu lalu menyembunyikan.

## 16. Security UX dan batas arsitektur

Website publik GitHub/Vercel/Blogger hanya untuk data nonpribadi yang telah disetujui. SAPAPA/SIKAP memakai backend tepercaya setelah persetujuan; data kasus/responden, lampiran, token, kontak dan audit tidak disimpan di GitHub, Blogger, JSON publik, localStorage, URL, analytics/session replay atau log terbuka. Tidak ada form pura-pura sukses. Nonaktifkan fitur dengan server-side flag sampai backend, penugasan, privacy notice, retensi, pengujian dan persetujuan siap. Menonaktifkan klik kanan/inspect bukan kontrol keamanan; jangan menghalangi akses keyboard atau bantuan aksesibilitas.

```mermaid
flowchart TD
 A[Website publik existing] --> B[Katalog dan informasi sah]
 B --> C[Link BATAMU PID SIBUJUR]
 B --> D[Gateway SAPAPA jika siap]
 B --> E[Gateway SIKAP jika siap]
 D --> F[Backend pengaduan privat]
 E --> G[Backend survei privat]
 F --> H[Agregat aman disetujui]
 G --> H
 H --> I[Publikasi evaluasi]
 J[Staf MFA dan otorisasi] --> F
 J --> G
```

Diagram konseptual, bukan bukti sistem telah terhubung. Terapkan RBAC, MFA staf, otorisasi per objek dan penugasan, session timeout, secure cookies/CSRF jika relevan, CSP, CORS terbatas, HTTPS, validasi server, escaping/sanitasi, rate limit, private storage, audit log teredaksi, enkripsi, backup dan restore. Lampiran SAPAPA hanya setelah scan/karantina/otorisasi siap; signed URL singkat. Notifikasi netral tanpa detail kasus; no-store untuk data privat. API dan aturan status mengikuti dokumen 05/06. Perlindungan data anak, insiden, legal hold, retensi dan hak subjek data wajib ditetapkan sebelum produksi. Pisahkan staging/data sintetis dari produksi. Tidak memakai analytics pada rute sensitif. Aksesibilitas CAPTCHA/anti-abuse: sediakan alternatif manusia yang aman, jangan menghalangi laporan darurat.

## 17. Data, routing dan publication gates

| Data existing/usulan | Pemilik isi |
|---|---|
| public-services.json | 01 — kode, 14 komponen, versi, penetapan |
| service-commitment.json | 02 — MP-01 dan approvedServiceIds |
| service-culture.json | 03 — BP-01 dan nilai PALAPI |
| service-procedures.json | 04 — serviceId dan standardVersion |
| complaint-service.json | 05 — konfigurasi publik nonpribadi; appUrl null/flag off |
| survey-config.json | 06 — U1–U9, methodVersion, externalUrl null/flag off |
| digital-services.json | Data existing; tiga URL dari administrator |
| approved IKM snapshot | Backend/agregat sah; bukan respons mentah |

Nama file mengikuti proyek aktual. Status dokumen draft/review/approved/archived terpisah dari status operasional, status kasus dan periode survei. Period status planned/open/closed/validating/finalized; snapshot publik approved + published. Terapkan validasi di build/server, bukan CSS atau client filter saja. Jangan memasukkan draf privat dalam public bundle, sitemap, search index, SSR payload atau CDN cache. Jangan menggandakan data master. Gunakan allowlist URL untuk eksternal dan sanitasi konten Blogger existing. Preview hanya lingkungan internal terautentikasi; noindex tidak cukup.

```mermaid
flowchart TD
 A[Data master] --> B{Status approved?}
 B -->|Tidak| C[Preview internal saja]
 B -->|Ya| D{Bukti sah dan tanggal berlaku valid?}
 D -->|Tidak| C
 D -->|Ya| E{Komponen lengkap dan dependensi siap?}
 E -->|Tidak| C
 E -->|Ya| F[Proyeksi data publik minimum]
 F --> G[Katalog dan halaman publik]
```

Maklumat bergantung cakupan standar sah; SOP bergantung versi standar; budaya pelayanan status independen. Status approved tidak otomatis menjadikan aplikasi operasional. PDF autentik opsional untuk tombol unduh. Jangan menyembunyikan kanal pengaduan eksternal yang sah hanya karena standar lokal belum selesai. Hindari cache yang menyajikan dokumen kedaluwarsa setelah pencabutan; invalidasi cache dan indeks sesuai perubahan.

Contoh konfigurasi presentasi usulan (bukan data penetapan):

```json
{
  "locale": "id-ID",
  "timezone": "Asia/Makassar",
  "basePath": "/pelayanan-publik",
  "motion": {"hoverMs": 180, "revealMs": 480, "maxPointerOffsetPx": 6, "respectReducedMotion": true},
  "features": {"sapapa": false, "sikap": false},
  "publication": {"requireApproval": true, "requireEffectiveDate": true, "allowDraftInPublic": false},
  "sources": {"standards": "public-services.json", "procedures": "service-procedures.json", "commitment": "service-commitment.json", "culture": "service-culture.json", "complaints": "complaint-service.json", "survey": "survey-config.json"}
}
```

Flag di contoh hanya dokumentasi; keputusan aktivasi otoritatif berada di server. Jangan menambahkan file konfigurasi bila existing dapat menampung pengaturan. Format tanggal 6 Desember 2026, waktu WITA, timestamp UTC di backend. Angka `Intl.NumberFormat('id-ID')`; nilai biaya dan IKM berasal dari sumber sah.

## 18. SEO, kinerja dan aset

Metadata unik berbahasa Indonesia, canonical sesuai URL existing, breadcrumb semantic, sitemap hanya rute publik yang layak. Judul contoh “Pusat Pelayanan Publik | SD Negeri 2 Palapi”. Jangan memasukkan data kasus, draft, atau schema rating fiktif. Robots/noindex untuk admin sebagai tambahan, bukan otorisasi. Aset foto sekolah asli/berizin, WebP dengan dimensi eksplisit, lazy loading kecuali gambar hero utama; gunakan logo existing. Icon SVG dari library proyek, tidak perlu paket besar baru; jangan render Mermaid runtime jika daftar teks cukup. Bila Mermaid diperlukan, gunakan konfigurasi aman (strict), definisi terkontrol, tanpa HTML/skrip arbitrer dan alternatif teks. Hindari font/JS berlebihan. Target usulan Core Web Vitals LCP ≤2,5s, INP ≤200ms, CLS ≤0,1 pada p75 bila data tersedia; ukur dan laporkan, bukan klaim otomatis. Audit jaringan lambat dan perangkat murah; jangan memuat dashboard atau chart admin dalam bundle publik.

## 19. Implementasi bertahap dan acceptance criteria

1. Inventarisasi proyek: router, framework, komponen, tokens, data, Blogger API, deploy, status rute; dokumentasikan mapping dan konflik. Buat branch kerja, jangan overwrite modul selesai.
2. Bangun shell portal dan komponen informasi dengan publikasi aman; siapkan staging internal untuk draf. Verifikasi jalur luring dan kontak sebelum tampil.
3. Integrasikan katalog, maklumat, budaya, alur, bantuan, dokumen dan digital service hub. Gunakan ID master; tidak menyalin data pribadi.
4. Siapkan halaman informasi pengaduan/SKM; SAPAPA/SIKAP flag off sampai backend, tata kelola, persetujuan, pengujian dan petugas tersedia. MVP terpisah hanya jika diotorisasi.
5. Uji aksesibilitas, keamanan, responsive, rute, status, performa dan regresi; lint/type-check/build sesuai proyek. Catat hasil nyata dan blocker. Jangan deploy otomatis tanpa instruksi.

| Uji | Hasil wajib |
|---|---|
| Katalog 18 ID internal | ID unik dan sama dengan 01/04, hanya approved valid tampil publik |
| Akses langsung draft/archived | Tidak ada isi privat di HTML, payload, API, search index atau cache |
| Biaya null vs 0 | Null tidak gratis; 0 tampil gratis hanya setelah sah |
| Maklumat | Tiga butir utuh dan cakupan standar valid; tanpa PDF palsu |
| PALAPI | Enam nilai dengan ID unik; visi pendidikan existing tidak tertimpa |
| SOP versi berbeda | Tidak tampil prosedur kedaluwarsa sebagai aktif |
| Link eksternal | URL sah, label eksternal, tidak meneruskan PII |
| Flag off / backend gagal | Tidak ada tombol aktif yang menipu dan tidak ada konfirmasi palsu |
| SAPAPA tracking dan admin | Enumerasi tiket/IDOR ditolak; konflik dan akses sensitif diuji |
| SAPAPA P0 | Petunjuk bantuan segera tersedia; tidak menunggu form |
| SIKAP null/invalid/duplikasi | Tidak dihitung 0; input tidak sah ditolak; tidak tercatat ganda |
| IKM | Uji batas 64,99/65,00; 76,60/76,61; 88,30/88,31; semua 1=25 D, semua 4=100 A, semua 3=75 C; contoh 86,39 B |
| Snapshot dan kelompok kecil | Draft tidak tampil, suppress aman, tidak ada narasi mentah |
| 320/375/768/1024/1440px | Tidak ada overflow konten utama, kontrol dapat diakses |
| Keyboard/reader/zoom/reduced motion | Fokus jelas, semua tindakan dapat dijangkau, konten tidak hilang |
| Luring/slow network/server error | Pesan jujur dan alternatif nyata, retry aman |
| Regresi existing | Blogger, profil, direktori, galeri, digital services dan navigasi tetap berfungsi |
| Production bundle | Tidak ada secret, data sintetis, draf privat atau source data sensitif |

## 20. Checklist handoff ke dokumen 08

- [ ] Repo actual dan design system dipetakan.
- [ ] Enam dokumen induk tersedia dan versi diverifikasi.
- [ ] Standar, maklumat, budaya dan SOP telah melalui penetapan untuk publikasi resmi.
- [ ] Aset, kanal, jam dan kontak nyata diperiksa.
- [ ] SAPAPA/SIKAP tetap off sampai kesiapan operasional, privasi dan keamanan disahkan.
- [ ] Wireframe, motion, responsive dan aksesibilitas diterjemahkan ke komponen.
- [ ] Data publik dan privat dipisah; test akses langsung dan cache dilakukan.
- [ ] Semua pengujian dan regresi dilaporkan, termasuk yang gagal atau belum dijalankan.
- [ ] Persetujuan rilis dan mekanisme rollback tersedia.

Dokumen 08 `MASTER_PROMPT_PUBLIC_SERVICE.md` akan menggabungkan dokumen 01–07 sebagai instruksi implementasi incremental untuk Antigravity. Simpan dokumen 07 di `docs/public-service/`. Belum ada inspeksi repository aktual, pengujian browser, renderer Mermaid, audit aksesibilitas atau audit keamanan produksi; seluruh wireframe dan konfigurasi merupakan rancangan. Tidak ada data IKM aktual, tanggal penetapan, petugas baru, subdomain baru atau klaim penilaian Ombudsman yang dibuat.
