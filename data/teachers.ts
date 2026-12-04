import type { TeacherMember } from "@/types/portal.ts";

/**
 * Fixture direktori Guru & Tenaga Kependidikan untuk Milestone M3.
 * Sesuai MASTER_PROMPT.md & PRD.md: tidak mengarang nama individu, NIP/NIK,
 * atau data pribadi. Nama & potret resmi akan diisi setelah daftar berizin diterima.
 */
export const TEACHERS_DIRECTORY_MOCK: TeacherMember[] = [
  {
    id: "staff-kepsek",
    name: "[Menunggu Data Resmi — Kepala Sekolah]",
    role: "Kepala SD Negeri 2 Palapi",
    group: "Pimpinan",
    isMockFixture: true,
  },
  {
    id: "staff-guru-1",
    name: "[Menunggu Data Resmi — Guru Kelas I]",
    role: "Guru Kelas I",
    group: "Pendidik",
    isMockFixture: true,
  },
  {
    id: "staff-guru-2",
    name: "[Menunggu Data Resmi — Guru Kelas II]",
    role: "Guru Kelas II",
    group: "Pendidik",
    isMockFixture: true,
  },
  {
    id: "staff-guru-3",
    name: "[Menunggu Data Resmi — Guru Kelas III]",
    role: "Guru Kelas III",
    group: "Pendidik",
    isMockFixture: true,
  },
  {
    id: "staff-guru-4",
    name: "[Menunggu Data Resmi — Guru Kelas IV]",
    role: "Guru Kelas IV",
    group: "Pendidik",
    isMockFixture: true,
  },
  {
    id: "staff-guru-5",
    name: "[Menunggu Data Resmi — Guru Kelas V]",
    role: "Guru Kelas V",
    group: "Pendidik",
    isMockFixture: true,
  },
  {
    id: "staff-guru-6",
    name: "[Menunggu Data Resmi — Guru Kelas VI]",
    role: "Guru Kelas VI",
    group: "Pendidik",
    isMockFixture: true,
  },
  {
    id: "staff-pai",
    name: "[Menunggu Data Resmi — Guru PAI]",
    role: "Guru Pendidikan Agama & Budi Pekerti",
    group: "Pendidik",
    isMockFixture: true,
  },
  {
    id: "staff-pjok",
    name: "[Menunggu Data Resmi — Guru PJOK]",
    role: "Guru PJOK",
    group: "Pendidik",
    isMockFixture: true,
  },
  {
    id: "staff-tendik",
    name: "[Menunggu Data Resmi — Operator / Administrasi]",
    role: "Tenaga Administrasi & Operator Sekolah",
    group: "Tenaga Kependidikan",
    isMockFixture: true,
  },
];
