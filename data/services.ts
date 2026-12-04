import type { DigitalServiceItem } from "@/types/portal.ts";

/**
 * Konfigurasi Layanan Digital Sekolah (SITEMAP.md Section 6.6).
 * Tautan portal nasional Kemendikdasmen bersifat publik & resmi;
 * layanan internal sekolah ditandai menunggu konfirmasi URL aktif.
 */
export const DIGITAL_SERVICES: DigitalServiceItem[] = [
  {
    id: "srv-pengumuman-spmb",
    title: "Informasi Penerimaan Murid Baru (SPMB)",
    description:
      "Informasi jadwal, persyaratan pendaftaran, dan pengumuman penerimaan peserta didik baru SD Negeri 2 Palapi.",
    categoryLabel: "Layanan Calon Orang Tua",
    href: "/pengumuman",
    external: false,
    active: true,
    isMockFixture: false,
  },
  {
    id: "srv-rumah-pendidikan",
    title: "Rumah Pendidikan Kemendikdasmen",
    description:
      "Akses portal resmi sumber belajar, buku teks kurikulum, dan layanan pendidikan digital nasional dari Kemendikdasmen.",
    categoryLabel: "Media Pembelajaran",
    href: "https://rumah.pendidikan.go.id/",
    external: true,
    active: true,
    isMockFixture: false,
  },
  {
    id: "srv-buku-kemendikdasmen",
    title: "Sistem Informasi Perbukuan (SIBI)",
    description:
      "Koleksi buku bacaan literasi dan buku pelajaran resmi yang dapat diunduh gratis oleh murid, orang tua, dan guru.",
    categoryLabel: "Perpustakaan Digital",
    href: "https://buku.kemendikdasmen.go.id/",
    external: true,
    active: true,
    isMockFixture: false,
  },
  {
    id: "srv-administrasi-kontak",
    title: "Layanan Informasi & Administrasi Sekolah",
    description:
      "Panduan menghubungi pihak sekolah untuk keperluan surat keterangan atau layanan administrasi secara tatap muka.",
    categoryLabel: "Administrasi Sekolah",
    href: "/kontak",
    external: false,
    active: true,
    isMockFixture: false,
  },
];

export function getActiveDigitalServices(): DigitalServiceItem[] {
  return DIGITAL_SERVICES.filter((srv) => srv.active);
}
