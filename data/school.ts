import type { FacilityItem, VerifiedSchoolFact } from "@/types/portal.ts";

export const SCHOOL_PROFILE = {
  name: "SD Negeri 2 Palapi",
  npsn: "30302932",
  level: "Sekolah Dasar (SD)",
  ownershipStatus: "Negeri — Pemerintah Daerah",
  accreditationPublicRef:
    "Terakreditasi B — Keputusan Ketua BSANP No. 031/BSANP/K/SK/2026 (Berlaku s.d. 31 Desember 2031)",
  accreditationCertificateUrl:
    "https://drive.google.com/file/d/1HLolbNsJMiNMbpsw_tFDxAsO4n1WAExq/view?usp=sharing",
  shortLocation: "Muara Uya, Kabupaten Tabalong",
  village: "Desa Palapi",
  district: "Kecamatan Muara Uya",
  regency: "Kabupaten Tabalong",
  province: "Kalimantan Selatan",
  address:
    "Jl. Budi Utomo, Desa Palapi, Kecamatan Muara Uya, Kabupaten Tabalong, Provinsi Kalimantan Selatan",
  email: "sdnduapalapi@gmail.com",
  phone: null as string | null,
  serviceHours:
    "Senin – Sabtu, jam operasional mengikuti kalender akademik sekolah (menunggu konfirmasi jam layanan resmi)",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=SD+Negeri+2+Palapi+Muara+Uya+Tabalong",
  timezone: "Asia/Makassar",
  timezoneLabel: "WITA (Asia/Makassar)",
  verificationNote:
    "Identitas dasar mengacu pada referensi publik Kemendikdasmen & feed resmi sekolah. Detail sejarah, naskah visi-misi, struktur, dan foto resmi bertanda contoh akan diperbarui setelah dokumen pengesahan sekolah diterima.",
} as const;

export const VERIFIED_SCHOOL_FACTS: VerifiedSchoolFact[] = [
  {
    label: "Status & Jenjang",
    value: "SD Negeri",
    note: "Pendidikan Dasar Pemerintah",
    verifiedSource: "Data pokok pendidikan",
  },
  {
    label: "NPSN Sekolah",
    value: SCHOOL_PROFILE.npsn,
    note: "Nomor Pokok Sekolah Nasional",
    verifiedSource: "Data pokok pendidikan",
  },
  {
    label: "Alamat & Wilayah",
    value: "Desa Palapi, Muara Uya",
    note: "Jl. Budi Utomo, Kab. Tabalong, Kalimantan Selatan",
    verifiedSource: "Data pokok pendidikan",
  },
  {
    label: "Akreditasi",
    value: "Terakreditasi B",
    note: "SK BSANP No. 031/BSANP/K/SK/2026 (s.d. 2031)",
    verifiedSource: "Sertifikat BSANP 2026",
  },
];

/**
 * Pimpinan & rekapitulasi data sekolah (disampaikan langsung oleh pihak sekolah).
 * Perbarui angka ini setiap awal semester/tahun ajaran.
 */
export const SCHOOL_LEADERSHIP_STATS = {
  principal: {
    name: "Hidayah Emilda, S.Pd.SD., MA",
    position: "Kepala Sekolah",
  },
  students: {
    total: 80,
    male: 50,
    female: 30,
  },
  teachers: 8,
  staff: 2,
} as const;

/**
 * Sambutan Kepala Sekolah (naskah resmi dari pihak sekolah).
 * - `summaryParagraphs`: ringkasan yang tampil di beranda.
 * - `full`: naskah lengkap pada halaman /profil/sambutan.
 */
export const PRINCIPAL_WELCOME = {
  headline: "Berakar pada Nilai, Melangkah Menuju Masa Depan.",
  taglineEn: "Rooted in Values. Ready for the Future.",
  summaryParagraphs: [
    "Selamat datang di website resmi SD Negeri 2 Palapi.",
    "Kami percaya bahwa setiap anak memiliki potensi istimewa untuk tumbuh, berkembang, dan meraih masa depannya. Pendidikan bukan sekadar tentang memperoleh pengetahuan, melainkan juga tentang membangun karakter, menumbuhkan rasa ingin tahu, dan menciptakan pengalaman belajar yang bermakna.",
    "Melalui kolaborasi, inovasi, dan pemanfaatan teknologi, kami berkomitmen mewujudkan lingkungan pendidikan yang menyenangkan, inklusif, dan berorientasi pada masa depan.",
    "Mari bersama-sama membangun generasi yang berkarakter, berprestasi, dan siap menghadapi tantangan zaman.",
  ],
  full: {
    salutations: [
      "Assalamu'alaikum warahmatullahi wabarakatuh.",
      "Salam sejahtera untuk kita semua.",
    ],
    paragraphs: [
      "Puji syukur kita panjatkan ke hadirat Allah SWT atas limpahan rahmat dan karunia-Nya sehingga website resmi SD Negeri 2 Palapi dapat hadir sebagai sarana informasi, komunikasi, dan transformasi digital dalam dunia pendidikan.",
      "Atas nama keluarga besar SD Negeri 2 Palapi, saya mengucapkan selamat datang kepada seluruh peserta didik, orang tua, pendidik, tenaga kependidikan, alumni, serta masyarakat yang telah mengunjungi website ini.",
      "Kami meyakini bahwa setiap anak adalah pribadi yang unik dengan potensi dan bakat yang luar biasa. Tugas pendidikan bukan hanya memberikan pengetahuan, tetapi juga menuntun setiap anak agar mampu mengembangkan potensinya, membangun karakter, serta tumbuh menjadi pribadi yang mandiri, kreatif, bertanggung jawab, dan berakhlak mulia.",
      "Di tengah perkembangan zaman dan kemajuan teknologi yang begitu pesat, SD Negeri 2 Palapi berkomitmen untuk terus belajar, beradaptasi, dan berinovasi tanpa meninggalkan nilai-nilai luhur pendidikan, budaya, dan kearifan lokal.",
      "Kami berupaya menghadirkan lingkungan belajar yang aman, nyaman, inklusif, dan menyenangkan, sehingga setiap peserta didik memiliki kesempatan untuk berkembang sesuai dengan potensi terbaiknya.",
      "Kehadiran website ini merupakan salah satu langkah dalam membangun ekosistem pendidikan yang lebih terbuka, informatif, kolaboratif, dan adaptif terhadap perkembangan teknologi. Melalui platform ini, masyarakat dapat mengenal lebih dekat profil sekolah, berbagai kegiatan pembelajaran, prestasi, program pendidikan, serta layanan sekolah.",
      "Kami menyadari bahwa keberhasilan pendidikan tidak dapat diwujudkan oleh sekolah semata. Diperlukan sinergi antara pendidik, orang tua, peserta didik, dan seluruh elemen masyarakat untuk menciptakan pendidikan yang berkualitas dan bermakna.",
      "Mari bersama-sama melangkah, berkolaborasi, dan memberikan yang terbaik bagi generasi penerus bangsa.",
      "Terima kasih atas kepercayaan dan dukungan seluruh pihak kepada SD Negeri 2 Palapi. Semoga setiap langkah kecil yang kita lakukan hari ini menjadi bagian dari perubahan besar bagi masa depan anak-anak kita.",
    ],
    closing: "Wassalamu'alaikum warahmatullahi wabarakatuh.",
  },
} as const;

export function isStrictProductionRelease(
  rawEnv: Record<string, string | undefined> = process.env,
): boolean {
  return rawEnv.VERCEL_ENV === "production";
}

export const SCHOOL_HISTORY_MOCK = {
  isMockFixture: true,
  summary:
    "SD Negeri 2 Palapi merupakan satuan pendidikan dasar negeri yang melayani masyarakat di Desa Palapi, Kecamatan Muara Uya, Kabupaten Tabalong, Provinsi Kalimantan Selatan.",
  milestones: [
    {
      period: "Pendirian Satuan Pendidikan",
      title: "Hadir Melayani Pendidikan Dasar di Desa Palapi",
      description:
        "[Contoh Fixture M3 — Menunggu Arsip Resmi] Sekolah berdiri untuk memperluas akses pendidikan dasar yang merata dan bermutu bagi anak-anak di wilayah Desa Palapi dan sekitarnya.",
    },
    {
      period: "Penguatan Pembelajaran & Karakter",
      title: "Adaptasi Kurikulum Nasional & Pembiasaan Positif",
      description:
        "[Contoh Fixture M3 — Menunggu Arsip Resmi] Pengembangan kegiatan literasi, pembiasaan pagi ceria, kegiatan keagamaan, dan kolaborasi bersama orang tua murid.",
    },
    {
      period: "Transformasi Portal Informasi",
      title: "Pengembangan Portal Sekolah Digital 2.0",
      description:
        "Pembaruan sistem informasi publik berbasis web modern yang terhubung dengan CMS Blogger untuk memudahkan keterbukaan informasi sekolah.",
    },
  ],
} as const;

export const SCHOOL_VISION_MISSION_MOCK = {
  isMockFixture: true,
  statusNote:
    "Naskah kutipan resmi Visi, Misi, dan Tujuan Sekolah sedang menunggu dokumen SK/KOSP resmi dari pihak SD Negeri 2 Palapi agar tidak terjadi kekeliruan redaksi.",
  visionPlaceholder:
    "[Menunggu Naskah Visi Resmi SD Negeri 2 Palapi — Tidak menampilkan kalimat visi rekaan sebelum diverifikasi kepala sekolah]",
  missionPointsPlaceholder: [
    "Menyelenggarakan proses pembelajaran dasar yang aktif, aman, inklusif, dan berpusat pada peserta didik (Contoh struktur tampilan M3).",
    "Menumbuhkan karakter beriman, berakhlak mulia, disiplin, dan gotong royong melalui pembiasaan harian di sekolah (Contoh struktur tampilan M3).",
    "Menguatkan kecakapan literasi, numerasi, serta kepedulian terhadap lingkungan sekitar (Contoh struktur tampilan M3).",
    "Membangun kemitraan harmonis antara sekolah, orang tua, dan masyarakat Desa Palapi (Contoh struktur tampilan M3).",
  ],
} as const;

export const ORGANIZATION_STRUCTURE_MOCK = {
  isMockFixture: true,
  statusNote:
    "Bagan dan nama pejabat struktural menunggu SK Pembagian Tugas resmi tahun ajaran berjalan. Disajikan dalam hierarki teks yang dapat diakses pembaca layar (screen reader).",
  nodes: [
    {
      role: "Kepala Sekolah",
      holder: "Menunggu Konfirmasi Nama Resmi",
      responsibility:
        "Penanggung jawab utama pengelolaan pendidikan, kepemimpinan pembelajaran, dan pengembangan institusi.",
    },
    {
      role: "Komite Sekolah",
      holder: "Perwakilan Orang Tua & Tokoh Masyarakat",
      responsibility:
        "Mitra pertimbangan, dukungan, dan pengawasan layanan pendidikan bersama warga sekolah.",
    },
    {
      role: "Tenaga Administrasi / Operator Sekolah",
      holder: "Tim Administrasi & Operator DAPODIK/Blogger",
      responsibility:
        "Pengelolaan administrasi persuratan, data pokok pendidikan, dan publikasi informasi resmi.",
    },
    {
      role: "Guru Kelas (Kelas I – VI)",
      holder: "Dewan Guru Kelas SD Negeri 2 Palapi",
      responsibility:
        "Pelaksana pembelajaran tematik/mata pelajaran, pembimbingan akademik, dan asesmen perkembangan murid.",
    },
    {
      role: "Guru Mata Pelajaran (PAI & PJOK)",
      holder: "Guru Bidang Studi",
      responsibility:
        "Pembelajaran Pendidikan Agama dan Budi Pekerti serta Pendidikan Jasmani, Olahraga, dan Kesehatan.",
    },
  ],
} as const;

export const SCHOOL_FACILITIES_MOCK: FacilityItem[] = [
  {
    id: "fac-ruang-kelas",
    name: "Ruang Kelas Belajar (Kelas I – VI)",
    description:
      "[Contoh Fixture M3] Ruang belajar utama peserta didik dengan pencahayaan dan sirkulasi udara alami untuk kegiatan pembelajaran harian.",
    statusLabel: "Menunggu data jumlah & foto resmi",
    isMockFixture: true,
  },
  {
    id: "fac-kantor-guru",
    name: "Ruang Kepala Sekolah & Dewan Guru",
    description:
      "[Contoh Fixture M3] Ruang koordinasi pendidik, layanan tamu orang tua, serta pengelolaan administrasi sekolah.",
    statusLabel: "Menunggu verifikasi data sarpras",
    isMockFixture: true,
  },
  {
    id: "fac-perpustakaan",
    name: "Pojok Baca / Ruang Literasi",
    description:
      "[Contoh Fixture M3] Sarana penunjang buku bacaan anak dan referensi pembelajaran untuk menumbuhkan minat baca murid.",
    statusLabel: "Menunggu verifikasi data sarpras",
    isMockFixture: true,
  },
  {
    id: "fac-halaman",
    name: "Halaman Upacara & Area Olahraga",
    description:
      "[Contoh Fixture M3] Area terbuka untuk pelaksanaan upacara bendera, pembiasaan Pagi Ceria, senam, dan praktik PJOK.",
    statusLabel: "Menunggu foto dokumentasi resmi",
    isMockFixture: true,
  },
  {
    id: "fac-sanitasi",
    name: "Fasilitas Sanitasi & Cuci Tangan",
    description:
      "[Contoh Fixture M3] Sarana pendukung perilaku hidup bersih dan sehat (PHBS) bagi warga sekolah.",
    statusLabel: "Menunggu verifikasi data sarpras",
    isMockFixture: true,
  },
];
