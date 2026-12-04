import {
  isFeaturedLabelPresent,
  postMatchesCategory,
  resolvePrimaryCategory,
} from "./labels.ts";
import type {
  CategorySlug,
  GalleryPhotoItem,
  GalleryVideoItem,
  PostPage,
  PublicPost,
} from "@/types/portal.ts";

interface RawMockPostSeed {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  eventDateLabel?: string;
  achievementLevel?: string;
  labels: string[];
  legacyUrl: string;
  sanitizedHtml: string;
}

const RAW_POST_SEEDS: RawMockPostSeed[] = [
  {
    id: "2272529838626729369",
    slug: "panduan-ptm-terbatas-di-tabalong",
    title:
      "Panduan PTM Terbatas di Tabalong Terkait Kualitas Udara Mulai 3 September 2026",
    excerpt:
      "[Fixture M3] Informasi penyesuaian pelaksanaan pembelajaran tatap muka terbatas serta imbauan kesehatan bagi peserta didik dan orang tua.",
    publishedAt: "2026-09-02T17:48:33.468+08:00",
    updatedAt: "2026-09-02T18:10:00.000+08:00",
    labels: ["Informasi", "Pengumuman"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2026/09/panduan-ptm-terbatas-di-tabalong.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Judul, ID post (<code>2272529838626729369</code>), label, dan waktu publikasi berasal dari feed publik aktual SD Negeri 2 Palapi; isi lengkap artikel akan diambil langsung melalui Blogger API v3 pada Milestone M5.</p>
      <h2>Ketentuan Umum Pelaksanaan Pembelajaran</h2>
      <p>Sehubungan dengan pemantauan kualitas udara di wilayah Kabupaten Tabalong, kegiatan belajar mengajar dilaksanakan dengan mengutamakan kesehatan dan keselamatan seluruh warga sekolah.</p>
      <ul>
        <li>Peserta didik diimbau mengenakan masker saat beraktivitas di luar ruangan.</li>
        <li>Kegiatan olahraga luar ruang dialihkan sementara ke aktivitas edukatif di dalam kelas.</li>
        <li>Orang tua diharapkan memantau kondisi kesehatan putra-putrinya sebelum berangkat ke sekolah.</li>
      </ul>
      <blockquote>Keselamatan, kesehatan, dan kenyamanan belajar peserta didik merupakan prioritas bersama antara sekolah dan keluarga.</blockquote>
      <h2>Contoh Tabel Jadwal Penyesuaian</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Kelompok Kelas</th>
            <th scope="col">Jam Masuk (WITA)</th>
            <th scope="col">Jam Pulang (WITA)</th>
            <th scope="col">Keterangan</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Kelas I – II</td>
            <td>07.30 WITA</td>
            <td>10.00 WITA</td>
            <td>Pembelajaran inti di ruang kelas (Contoh Fixture)</td>
          </tr>
          <tr>
            <td>Kelas III – IV</td>
            <td>07.30 WITA</td>
            <td>11.00 WITA</td>
            <td>Pembelajaran inti &amp; literasi (Contoh Fixture)</td>
          </tr>
          <tr>
            <td>Kelas V – VI</td>
            <td>07.30 WITA</td>
            <td>11.30 WITA</td>
            <td>Pembelajaran inti &amp; penguatan materi (Contoh Fixture)</td>
          </tr>
        </tbody>
      </table>
    `,
  },
  {
    id: "5240950779793635680",
    slug: "kegiatan-peringatan-isra-mikraj-1447-h",
    title: "Kegiatan Peringatan Isra Mikraj 1447 H",
    excerpt:
      "[Fixture M3] Kebersamaan keluarga besar SD Negeri 2 Palapi dalam memperingati Isra Mikraj Nabi Muhammad SAW 1447 H untuk menumbuhkan karakter mulia.",
    publishedAt: "2026-01-16T16:47:00.002+08:00",
    eventDateLabel: "Januari 2026 (Tanggal acara mengacu isi artikel resmi)",
    labels: ["Agenda", "Pengumuman"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2026/01/kegiatan-peringatan-isra-mikraj-1447-h.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>5240950779793635680</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Menumbuhkan Karakter Religius dan Kebersamaan</h2>
      <p>Kegiatan peringatan hari besar keagamaan di sekolah bertujuan memperkuat akhlak mulia, kedisiplinan, serta rasa kekeluargaan antar-peserta didik dan guru.</p>
    `,
  },
  {
    id: "3937205824892279683",
    slug: "kegiatan-pagi-ceria-dan-upacara-bendera",
    title: "Kegiatan Pagi Ceria dan Upacara Bendera",
    excerpt:
      "[Fixture M3] Pembiasaan pagi ceria dan pelaksanaan upacara bendera rutin untuk menumbuhkan semangat kebangsaan serta kesiapan belajar murid.",
    publishedAt: "2026-01-04T22:15:00.007+08:00",
    eventDateLabel: "Rutin Hari Senin Pagi (Menunggu verifikasi jadwal acara)",
    labels: ["Agenda"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2026/01/kegiatan-pagi-ceria-dan-upacara-bendera.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>3937205824892279683</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Pembiasaan Positif Setiap Awal Pekan</h2>
      <p>Melalui kegiatan Pagi Ceria dan Upacara Bendera, peserta didik dilatih kerapian, semangat kebangsaan, dan rasa tanggung jawab sejak pagi hari.</p>
    `,
  },
  {
    id: "5144378021158515485",
    slug: "pentingnya-partisipasi-semesta-dalam",
    title:
      "Pentingnya Partisipasi Semesta dalam Mewujudkan Pendidikan Bermutu untuk Semua",
    excerpt:
      "[Fixture M3] Refleksi peringatan Hari Pendidikan Nasional mengenai sinergi sekolah, keluarga, dan masyarakat dalam mendukung pendidikan dasar.",
    publishedAt: "2025-05-02T09:07:00.006+08:00",
    labels: ["Artikel", "Hardiknas", "Informasi"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2025/05/pentingnya-partisipasi-semesta-dalam.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>5144378021158515485</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Kolaborasi Tiga Pusat Pendidikan</h2>
      <p>Pendidikan dasar yang bermutu lahir dari kolaborasi erat antara pendidik di sekolah, orang tua di rumah, dan dukungan lingkungan masyarakat.</p>
    `,
  },
  {
    id: "3741929773789277304",
    slug: "ramadan-ajak-anak-tumbuhkan-semangat",
    title: "Ramadan: Ajak Anak Tumbuhkan Semangat Berbagi",
    excerpt:
      "[Fixture M3] Tips praktis bagi orang tua dan guru dalam mendampingi anak memaknai bulan Ramadan dengan kepedulian sosial dan kebiasaan berbagi.",
    publishedAt: "2025-03-02T15:08:00.002+08:00",
    labels: ["Artikel", "Informasi", "Parenting"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2025/03/ramadan-ajak-anak-tumbuhkan-semangat.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>3741929773789277304</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Melatih Empati Sejak Usia Sekolah Dasar</h2>
      <p>Kebiasaan berbagi dalam hal-hal sederhana di rumah maupun di sekolah membantu anak memahami arti empati dan rasa syukur.</p>
    `,
  },
  {
    id: "2506421608180588497",
    slug: "anak-sholeh-investasi-akhirat-yang-tak",
    title: "Anak Sholeh, Investasi Akhirat yang Tak Ternilai!",
    excerpt:
      "[Fixture M3] Artikel pengasuhan mengenai peran keteladanan orang tua dan lingkungan pendidikan dalam membentuk akhlak mulia anak.",
    publishedAt: "2025-03-01T14:33:00.003+08:00",
    labels: ["Artikel", "Parenting"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2025/03/anak-sholeh-investasi-akhirat-yang-tak.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>2506421608180588497</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Keteladanan Sehari-hari di Rumah dan Sekolah</h2>
      <p>Pendampingan yang hangat serta pembiasaan tutur kata yang santun menjadi bekal berharga bagi tumbuh kembang karakter anak.</p>
    `,
  },
  {
    id: "4218635625932548343",
    slug: "menjadi-guru-penggerak-langkah-awal",
    title:
      "Menjadi Guru Penggerak: Langkah Awal untuk Mewujudkan Pendidikan yang Menginspirasi",
    excerpt:
      "[Fixture M3] Kiprah pengembangan profesi pendidik dalam menghadirkan pembelajaran yang berpusat pada murid dan menginspirasi rekan sejawat.",
    publishedAt: "2024-12-23T23:49:00.003+08:00",
    achievementLevel: "Pengembangan Kompetensi Pendidik",
    labels: ["Informasi", "Prestasi"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2024/12/menjadi-guru-penggerak-langkah-awal.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>4218635625932548343</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Transformasi Pembelajaran Berpusat pada Murid</h2>
      <p>Semangat belajar sepanjang hayat bagi guru menjadi kunci peningkatan mutu layanan pendidikan di SD Negeri 2 Palapi.</p>
    `,
  },
  {
    id: "6555961467834225373",
    slug: "mari-bersama-bergerak-meningkatkan",
    title:
      "Mari Bersama Bergerak Meningkatkan Kualitas Pendidikan di Indonesia: Memperingati Hari Pendidikan Nasional Tahun 2023",
    excerpt:
      "[Fixture M3] Momentum Hari Pendidikan Nasional untuk memperkuat semangat merdeka belajar dan kolaborasi seluruh insan pendidikan.",
    publishedAt: "2023-05-02T06:22:00.002+08:00",
    labels: ["Artikel", "Informasi"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2023/05/mari-bersama-bergerak-meningkatkan.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>6555961467834225373</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Semangat Hari Pendidikan Nasional</h2>
      <p>Peringatan Hardiknas mengajak seluruh warga sekolah terus bergerak bersama menghadirkan lingkungan belajar yang menyenangkan.</p>
    `,
  },
  {
    id: "5163282910935524499",
    slug: "selamat-idulfitri-1444-hijriyah",
    title: "Selamat Idulfitri 1444 Hijriyah",
    excerpt:
      "[Fixture M3] Ucapan selamat Hari Raya Idulfitri 1444 H serta informasi silaturahmi keluarga besar SD Negeri 2 Palapi.",
    publishedAt: "2023-04-21T18:30:00.001+08:00",
    labels: ["Informasi"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2023/04/selamat-idulfitri-1444-hijriyah.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>5163282910935524499</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Mempererat Silaturahmi Warga Sekolah</h2>
      <p>Keluarga besar SD Negeri 2 Palapi mengucapkan Selamat Hari Raya Idulfitri 1444 Hijriah, mohon maaf lahir dan batin.</p>
    `,
  },
  {
    id: "8557722741836294184",
    slug: "inspirasi-dari-raden-ajeng-kartini",
    title:
      "Inspirasi dari Raden Ajeng Kartini: Perjuangan untuk Hak-hak Perempuan dan Pendidikan di Indonesia",
    excerpt:
      "[Fixture M3] Meneladani semangat belajar dan cita-cita R.A. Kartini dalam memajukan pendidikan bagi generasi muda Indonesia.",
    publishedAt: "2023-04-21T09:00:00.003+08:00",
    labels: ["Artikel", "Informasi"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2023/04/inspirasi-dari-raden-ajeng-kartini.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>8557722741836294184</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Menyalakan Semangat Literasi dan Cita-Cita</h2>
      <p>Kisah perjuangan R.A. Kartini menginspirasi peserta didik untuk gemar membaca, berpikir kritis, dan berani meraih cita-cita.</p>
    `,
  },
  {
    id: "7997256564715826025",
    slug: "mendampingi-anak-bermain-bermakna",
    title: "Mendampingi Anak Bermain Bermakna",
    excerpt:
      "[Fixture M3] Panduan bagi orang tua untuk menjadikan aktivitas bermain anak di rumah sebagai sarana belajar yang menyenangkan dan bermakna.",
    publishedAt: "2021-02-22T13:50:00.004+08:00",
    labels: ["Parenting"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2021/02/mendampingi-anak-bermain-bermakna.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>7997256564715826025</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Belajar Melalui Aktivitas Sehari-hari</h2>
      <p>Pendampingan orang tua saat anak bermain membantu mengasah rasa ingin tahu, komunikasi, dan kemandirian anak.</p>
    `,
  },
  {
    id: "2554728840802659398",
    slug: "mengenal-lebih-dalam-assesmen-nasional",
    title:
      "Mengenal Lebih Dalam Assesmen Nasional Sebagai Pengganti Ujian Nasional",
    excerpt:
      "[Fixture M3] Penjelasan mengenai tujuan Asesmen Nasional (ANBK) dalam memetakan mutu literasi, numerasi, dan lingkungan belajar sekolah.",
    publishedAt: "2021-02-08T21:00:00.015+08:00",
    labels: ["Informasi"],
    legacyUrl:
      "https://www.sdn2palapi.sch.id/2021/02/mengenal-lebih-dalam-assesmen-nasional.html",
    sanitizedHtml: `
      <p><strong>Catatan Fixture M3:</strong> Konten lengkap post <code>2554728840802659398</code> akan dimuat langsung dari Blogger API v3 pada Milestone M5.</p>
      <h2>Pemetaan Mutu Layanan Pendidikan</h2>
      <p>Asesmen Nasional dirancang untuk mendorong perbaikan mutu pembelajaran dan iklim satuan pendidikan secara berkelanjutan.</p>
    `,
  },
];

export const MOCK_POSTS: PublicPost[] = RAW_POST_SEEDS.map((seed) => ({
  id: seed.id,
  slug: seed.slug,
  title: seed.title,
  excerpt: seed.excerpt,
  sanitizedHtml: seed.sanitizedHtml,
  publishedAt: seed.publishedAt,
  updatedAt: seed.updatedAt,
  eventDateLabel: seed.eventDateLabel,
  achievementLevel: seed.achievementLevel,
  authorName: "Operator SD Negeri 2 Palapi",
  labels: seed.labels,
  isFeatured: isFeaturedLabelPresent(seed.labels),
  primaryCategory: resolvePrimaryCategory(seed.labels),
  thumbnailUrl: null,
  legacyUrl: seed.legacyUrl,
  isPrototypeMock: true,
}));

export const MOCK_GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "gal-1",
    title: "Kegiatan Pagi Ceria & Upacara Bendera",
    caption:
      "[Fixture M3 — Menunggu Foto Berizin] Dokumentasi pembiasaan pagi dan pelaksanaan upacara bendera bersama pendidik serta peserta didik.",
    dateLabel: "Januari 2026",
    categoryLabel: "Kegiatan Rutin",
    postHref: "/post/3937205824892279683/kegiatan-pagi-ceria-dan-upacara-bendera",
    isMockFixture: true,
  },
  {
    id: "gal-2",
    title: "Peringatan Isra Mikraj 1447 H",
    caption:
      "[Fixture M3 — Menunggu Foto Berizin] Kebersamaan warga sekolah dalam kegiatan pembinaan iman dan takwa peserta didik.",
    dateLabel: "Januari 2026",
    categoryLabel: "Hari Besar",
    postHref: "/post/5240950779793635680/kegiatan-peringatan-isra-mikraj-1447-h",
    isMockFixture: true,
  },
  {
    id: "gal-3",
    title: "Aktivitas Literasi & Belajar di Kelas",
    caption:
      "[Fixture M3 — Menunggu Foto Berizin] Suasana pembelajaran kolaboratif yang aktif dan menyenangkan di ruang kelas.",
    dateLabel: "Tahun Ajaran 2025/2026",
    categoryLabel: "Pembelajaran",
    isMockFixture: true,
  },
  {
    id: "gal-4",
    title: "Semarak Hari Pendidikan Nasional",
    caption:
      "[Fixture M3 — Menunggu Foto Berizin] Partisipasi warga SD Negeri 2 Palapi dalam memperingati Hari Pendidikan Nasional.",
    dateLabel: "Mei 2025",
    categoryLabel: "Nasional",
    postHref: "/post/5144378021158515485/pentingnya-partisipasi-semesta-dalam",
    isMockFixture: true,
  },
  {
    id: "gal-5",
    title: "Pembiasaan Hidup Bersih & Peduli Lingkungan",
    caption:
      "[Fixture M3 — Menunggu Foto Berizin] Kegiatan kebersihan lingkungan sekolah dan taman kelas bersama murid.",
    dateLabel: "Tahun Ajaran 2025/2026",
    categoryLabel: "Lingkungan Sekolah",
    isMockFixture: true,
  },
  {
    id: "gal-6",
    title: "Pengembangan Kompetensi Pendidik",
    caption:
      "[Fixture M3 — Menunggu Foto Berizin] Kegiatan berbagi praktik baik dan peningkatan mutu pembelajaran dewan guru.",
    dateLabel: "Desember 2024",
    categoryLabel: "Pendidik",
    postHref: "/post/4218635625932548343/menjadi-guru-penggerak-langkah-awal",
    isMockFixture: true,
  },
];

export const MOCK_GALLERY_VIDEOS: GalleryVideoItem[] = [];

const DEFAULT_PAGE_SIZE = 12;

function paginateSlice(
  allItems: PublicPost[],
  cursor?: string,
  pageSize: number = DEFAULT_PAGE_SIZE,
): PostPage {
  let startIndex = 0;
  if (cursor && cursor.length <= 2048) {
    const match = /^cursor_(\d+)$/.exec(cursor);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed < allItems.length) {
        startIndex = parsed;
      }
    }
  }

  const slice = allItems.slice(startIndex, startIndex + pageSize);
  const nextIndex = startIndex + pageSize;
  const nextPageToken =
    nextIndex < allItems.length ? `cursor_${nextIndex}` : undefined;

  return {
    items: slice,
    nextPageToken,
  };
}

export function listMockPosts(
  options: { cursor?: string; pageSize?: number } = {},
): PostPage {
  return paginateSlice(MOCK_POSTS, options.cursor, options.pageSize);
}

export function listMockPostsByCategory(
  categorySlug: CategorySlug,
  options: { cursor?: string; pageSize?: number } = {},
): PostPage {
  // Deduplikasi berdasarkan ID string dan urutkan terbaru
  const seenIds = new Set<string>();
  const filtered = MOCK_POSTS.filter((post) => {
    if (seenIds.has(post.id)) return false;
    if (!postMatchesCategory(post.labels, categorySlug)) return false;
    seenIds.add(post.id);
    return true;
  });

  return paginateSlice(filtered, options.cursor, options.pageSize);
}

export const MAX_SEARCH_QUERY_LENGTH = 120;

export interface SearchMockResult {
  sanitizedQuery: string;
  items: PublicPost[];
  wasTruncated: boolean;
}

export function searchMockPosts(rawQuery: string | undefined): SearchMockResult {
  if (!rawQuery) {
    return { sanitizedQuery: "", items: [], wasTruncated: false };
  }

  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return { sanitizedQuery: "", items: [], wasTruncated: false };
  }

  const wasTruncated = trimmed.length > MAX_SEARCH_QUERY_LENGTH;
  const sanitizedQuery = trimmed.slice(0, MAX_SEARCH_QUERY_LENGTH);
  const needle = sanitizedQuery.toLowerCase();

  const items = MOCK_POSTS.filter((post) => {
    return (
      post.title.toLowerCase().includes(needle) ||
      post.excerpt.toLowerCase().includes(needle) ||
      post.labels.some((label) => label.toLowerCase().includes(needle))
    );
  });

  return {
    sanitizedQuery,
    items,
    wasTruncated,
  };
}

export function getMockPostById(id: string): PublicPost | undefined {
  return MOCK_POSTS.find((post) => post.id === id);
}

const witaFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Makassar",
});

export function formatDateWita(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return witaFormatter.format(date);
}
