import type { TeacherMember } from "@/types/portal.ts";

/**
 * Direktori resmi Pimpinan, Pendidik (Guru), dan Tenaga Kependidikan SD Negeri 2 Palapi.
 * Seluruh nama, jabatan, NIP/NIPPPK, dan potret resmi berasal langsung dari data sekolah.
 */
export const TEACHERS_DIRECTORY: TeacherMember[] = [
  {
    id: "gtk-kepala-sekolah",
    name: "Hidayah Emilda, S.Pd.SD., MA.",
    role: "Kepala Sekolah",
    group: "Pimpinan",
    nipLabel: "NIP. 198512252006042001",
    photoUrl: "/images/kepala-sekolah.png",
    isMockFixture: false,
  },
  {
    id: "gtk-guru-kelas-1",
    name: "Siti Norhalimah Zahratunisa, S.Pd",
    role: "Guru Kelas I",
    group: "Pendidik",
    photoUrl: "/images/gtk/siti-norhalimah-zahratunisa.png",
    isMockFixture: false,
  },
  {
    id: "gtk-guru-kelas-2",
    name: "Susilo, S.Pd.",
    role: "Guru Kelas II",
    group: "Pendidik",
    nipLabel: "NIP. 197108072005011011",
    photoUrl: "/images/gtk/susilo.png",
    isMockFixture: false,
  },
  {
    id: "gtk-guru-kelas-3",
    name: "Asminah, S.Pd.",
    role: "Guru Kelas III",
    group: "Pendidik",
    nipLabel: "NIP. 196808261988042001",
    photoUrl: "/images/gtk/asminah.png",
    isMockFixture: false,
  },
  {
    id: "gtk-guru-kelas-4",
    name: "Pahriyani, S.Pd.SD.",
    role: "Guru Kelas IV",
    group: "Pendidik",
    nipLabel: "NIPPPK. 198407112022212006",
    photoUrl: "/images/gtk/pahriyani.png",
    isMockFixture: false,
  },
  {
    id: "gtk-guru-kelas-5",
    name: "Eddy Irawan, S.Pd",
    role: "Guru Kelas V",
    group: "Pendidik",
    nipLabel: "NIPPPK. 198903012023211007",
    photoUrl: "/images/gtk/eddy-irawan.png",
    isMockFixture: false,
  },
  {
    id: "gtk-guru-kelas-6",
    name: "Alfian Noor Arnaim, S.Pd",
    role: "Guru Kelas VI",
    group: "Pendidik",
    nipLabel: "NIP. 199112272020121012",
    photoUrl: "/images/gtk/alfian-noor-arnaim.png",
    isMockFixture: false,
  },
  {
    id: "gtk-guru-pabp",
    name: "Nor Azizah, S.Pd.I",
    role: "Guru Pendidikan Agama & Budi Pekerti (PABP)",
    group: "Pendidik",
    nipLabel: "NIPPPK. 198501092022212012",
    photoUrl: "/images/gtk/nor-azizah.png",
    isMockFixture: false,
  },
  {
    id: "gtk-guru-pjok",
    name: "Hairul Amin, S.Pd.",
    role: "Guru PJOK",
    group: "Pendidik",
    nipLabel: "NIP. 199401152019031010",
    photoUrl: "/images/gtk/hairul-amin.png",
    isMockFixture: false,
  },
  {
    id: "gtk-operator-tendik",
    name: "Basiah",
    role: "Tenaga Administrasi / Operator Sekolah",
    group: "Tenaga Kependidikan",
    photoUrl: "/images/gtk/basiah.png",
    isMockFixture: false,
  },
];

// Alias kompatibilitas untuk impor lama
export const TEACHERS_DIRECTORY_MOCK = TEACHERS_DIRECTORY;
