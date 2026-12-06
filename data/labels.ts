import type { CategorySlug } from "@/types/portal.ts";

export interface CategoryDefinition {
  slug: CategorySlug;
  label: string;
  href: string;
  description: string;
  bloggerLabels: readonly string[];
  priority: "P0" | "P1";
}

/**
 * Konfigurasi pemetaan label Blogger ke kategori portal sesuai DEC-004,
 * SITEMAP.md Section 7, dan hasil audit label aktual di Blogger `2458151230908710000`:
 * - `Berita` + alias lama `Informasi` -> `/berita`
 * - `Artikel` + alias lama `Parenting`, `Hardiknas` -> `/artikel`
 * - `Pengumuman` -> `/pengumuman`
 * - `Agenda` -> `/agenda`
 * - `Prestasi` -> `/prestasi`
 * - `Galeri` -> `/galeri/foto`
 * - `Featured` adalah modifier flag, bukan kategori utama.
 */
export const CATEGORY_DEFINITIONS: Record<CategorySlug, CategoryDefinition> = {
  pengumuman: {
    slug: "pengumuman",
    label: "Pengumuman",
    href: "/pengumuman",
    description:
      "Pemberitahuan resmi, edaran sekolah, dan informasi penting bagi orang tua serta peserta didik.",
    bloggerLabels: ["Pengumuman"],
    priority: "P0",
  },
  berita: {
    slug: "berita",
    label: "Berita Sekolah",
    href: "/berita",
    description:
      "Kabar kegiatan terbaru, upacara, peringatan hari besar, dan aktivitas warga SD Negeri 2 Palapi.",
    bloggerLabels: ["Berita", "Informasi"],
    priority: "P0",
  },
  artikel: {
    slug: "artikel",
    label: "Artikel Pendidikan",
    href: "/artikel",
    description:
      "Tulisan edukatif seputar literasi, karakter murid, wawasan pendidikan, dan pendampingan orang tua.",
    bloggerLabels: ["Artikel", "Parenting", "Hardiknas"],
    priority: "P0",
  },
  agenda: {
    slug: "agenda",
    label: "Agenda Sekolah",
    href: "/agenda",
    description:
      "Informasi jadwal kegiatan sekolah. Tanggal pelaksanaan kegiatan dibedakan dari tanggal publikasi artikel.",
    bloggerLabels: ["Agenda"],
    priority: "P1",
  },
  prestasi: {
    slug: "prestasi",
    label: "Prestasi Sekolah",
    href: "/prestasi",
    description:
      "Capaian dan kiprah positif peserta didik, pendidik, serta institusi SD Negeri 2 Palapi.",
    bloggerLabels: ["Prestasi"],
    priority: "P1",
  },
  "galeri-foto": {
    slug: "galeri-foto",
    label: "Galeri Foto",
    href: "/galeri/foto",
    description:
      "Dokumentasi kegiatan belajar mengajar dan kebersamaan di lingkungan sekolah.",
    bloggerLabels: ["Galeri", "Foto"],
    priority: "P1",
  },
  "galeri-video": {
    slug: "galeri-video",
    label: "Galeri Video",
    href: "/galeri/video",
    description:
      "Dokumentasi video kegiatan sekolah yang dipublikasikan melalui label Video di Blogger.",
    bloggerLabels: ["Video"],
    priority: "P1",
  },
};

// Urutan prioritas penentuan kategori utama pada breadcrumb detail artikel
const PRIMARY_CATEGORY_PRIORITY: readonly CategorySlug[] = [
  "pengumuman",
  "prestasi",
  "agenda",
  "artikel",
  "berita",
  "galeri-foto",
];

export function resolvePrimaryCategory(labels: readonly string[]): {
  slug: CategorySlug | "informasi";
  label: string;
  href: string;
} {
  const normalizedSet = new Set(labels.map((item) => item.trim().toLowerCase()));

  for (const catSlug of PRIMARY_CATEGORY_PRIORITY) {
    const def = CATEGORY_DEFINITIONS[catSlug];
    const matched = def.bloggerLabels.some((candidate) =>
      normalizedSet.has(candidate.toLowerCase()),
    );
    if (matched) {
      return {
        slug: def.slug,
        label: def.label,
        href: def.href,
      };
    }
  }

  return {
    slug: "informasi",
    label: "Informasi Sekolah",
    href: "/informasi",
  };
}

export function postMatchesCategory(
  postLabels: readonly string[],
  categorySlug: CategorySlug,
): boolean {
  const def = CATEGORY_DEFINITIONS[categorySlug];
  const normalizedSet = new Set(
    postLabels.map((item) => item.trim().toLowerCase()),
  );
  return def.bloggerLabels.some((candidate) =>
    normalizedSet.has(candidate.toLowerCase()),
  );
}

export function isFeaturedLabelPresent(labels: readonly string[]): boolean {
  return labels.some((label) => label.trim().toLowerCase() === "featured");
}

/**
 * Menentukan tujuan tautan sebuah label Blogger:
 * - label yang dipetakan ke kategori (mis. Informasi -> /berita, Parenting -> /artikel)
 *   mengarah ke halaman kategori terkait,
 * - label lain mengarah ke pencarian `/cari?q=<label>`.
 */
export function resolveLabelHref(label: string): string {
  const needle = label.trim().toLowerCase();
  for (const def of Object.values(CATEGORY_DEFINITIONS)) {
    if (def.bloggerLabels.some((candidate) => candidate.toLowerCase() === needle)) {
      return def.href;
    }
  }
  return `/cari?q=${encodeURIComponent(label.trim())}`;
}
