import type { NavItem } from "@/types/portal.ts";

/**
 * Konfigurasi enam menu utama sesuai docs/SITEMAP.md & docs/PRD.md.
 * Item P1 dikendalikan melalui flag `enabled` agar tidak menampilkan tautan mati pada produksi.
 * Pada tahap prototipe lokal (M2/M3), struktur enam menu ditampilkan untuk pengujian navigasi.
 */
export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: "Beranda",
    href: "/",
    priority: "P0",
    enabled: true,
  },
  {
    label: "Profil",
    href: "/profil",
    priority: "P0",
    enabled: true,
    children: [
      {
        label: "Sambutan Kepala Sekolah",
        href: "/profil/sambutan",
        description: "Kata sambutan resmi Kepala SD Negeri 2 Palapi",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Sejarah Sekolah",
        href: "/profil/sejarah",
        description: "Perjalanan dan perkembangan SD Negeri 2 Palapi",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Visi dan Misi",
        href: "/profil/visi-misi",
        description: "Arah tujuan dan komitmen pendidikan sekolah",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Guru dan Tendik",
        href: "/profil/guru",
        description: "Pendidik dan tenaga kependidikan sekolah",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Struktur Organisasi",
        href: "/profil/struktur-organisasi",
        description: "Tata kelola dan bagan organisasi sekolah",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Sarana dan Prasarana",
        href: "/profil/sarana-prasarana",
        description: "Fasilitas ruang belajar dan penunjang kegiatan",
        priority: "P0",
        enabled: true,
      },
    ],
  },
  {
    label: "Informasi",
    href: "/informasi",
    priority: "P0",
    enabled: true,
    children: [
      {
        label: "Berita Sekolah",
        href: "/berita",
        description: "Kabar kegiatan dan dokumentasi terbaru",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Artikel Pendidikan",
        href: "/artikel",
        description: "Tulisan edukasi, literasi, dan pengasuhan anak",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Pengumuman",
        href: "/pengumuman",
        description: "Pemberitahuan resmi bagi orang tua dan warga sekolah",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Agenda Sekolah",
        href: "/agenda",
        description: "Jadwal kegiatan akademik dan non-akademik",
        priority: "P1",
        enabled: true,
      },
      {
        label: "Prestasi",
        href: "/prestasi",
        description: "Capaian murid, guru, dan institusi sekolah",
        priority: "P1",
        enabled: true,
      },
    ],
  },
  {
    label: "Galeri",
    href: "/galeri",
    priority: "P1",
    enabled: true,
    children: [
      {
        label: "Galeri Foto",
        href: "/galeri/foto",
        description: "Dokumentasi visual kegiatan belajar dan acara sekolah",
        priority: "P1",
        enabled: true,
      },
      {
        label: "Galeri Video",
        href: "/galeri/video",
        description: "Video kegiatan resmi sekolah",
        priority: "P1",
        enabled: true,
      },
    ],
  },
  {
    label: "Layanan Digital",
    href: "/layanan",
    priority: "P1",
    enabled: true,
    children: [
      {
        label: "BATAMU — Buku Tamu Digital",
        href: "https://batamu.sdn2palapi.sch.id/",
        description: "Pencatatan kunjungan tamu & wali murid secara digital",
        external: true,
        priority: "P1",
        enabled: true,
      },
      {
        label: "PID — Portal Inspirasi Digital",
        href: "https://pid.sdn2palapi.sch.id/",
        description: "Media berbagi praktik baik & kreativitas pendidikan",
        external: true,
        priority: "P1",
        enabled: true,
      },
      {
        label: "SIBUJUR — Sistem Bukti & Jejak Surat",
        href: "https://sibujur.sdn2palapi.sch.id/",
        description: "Pengarsipan & pelacakan jejak persuratan sekolah",
        external: true,
        priority: "P1",
        enabled: true,
      },
    ],
  },
  {
    label: "Pelayanan Publik",
    href: "/pelayanan-publik",
    priority: "P0",
    enabled: true,
    children: [
      {
        label: "Beranda Pelayanan Publik",
        href: "/pelayanan-publik",
        description: "Pusat informasi layanan publik SD Negeri 2 Palapi",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Maklumat Pelayanan",
        href: "/pelayanan-publik/maklumat-pelayanan",
        description: "Komitmen tertulis penyelenggaraan layanan sekolah",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Visi, Misi, Moto & PALAPI",
        href: "/pelayanan-publik/visi-misi-moto",
        description: "Arah layanan dan budaya kerja PALAPI",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Standar Pelayanan (SP-01–18)",
        href: "/pelayanan-publik/standar-pelayanan",
        description: "Katalog 18 standar pelayanan publik sekolah",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Alur & SOP Pelayanan",
        href: "/pelayanan-publik/alur-pelayanan",
        description: "Tahapan prosedur dan diagram alur layanan",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Jam, Hak & Bantuan Akses",
        href: "/pelayanan-publik/jam-pelayanan",
        description: "Jadwal layanan, hak pengguna, dan layanan inklusif",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Pengaduan Masyarakat",
        href: "/pelayanan-publik/pengaduan",
        description: "Kanal pengaduan resmi, SP4N-LAPOR!, dan persiapan SAPAPA",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Survei & Indeks Kepuasan",
        href: "/pelayanan-publik/survei-kepuasan",
        description: "Informasi SKM 9 unsur, hasil IKM, dan persiapan SIKAP",
        priority: "P0",
        enabled: true,
      },
      {
        label: "Pusat Unduhan",
        href: "/pelayanan-publik/unduhan",
        description: "Dokumen resmi dan sertifikat publik sekolah",
        priority: "P1",
        enabled: true,
      },
    ],
  },
  {
    label: "Kontak",
    href: "/kontak",
    priority: "P0",
    enabled: true,
  },
];

export function getActiveNavigation(): NavItem[] {
  return MAIN_NAVIGATION.filter((item) => item.enabled).map((item) => ({
    ...item,
    children: item.children?.filter((child) => child.enabled),
  }));
}
