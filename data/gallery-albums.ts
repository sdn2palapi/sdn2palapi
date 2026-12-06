import type { PublicPost } from "../types/portal.ts";

export type BentoCardSize = "large" | "medium" | "small";

export interface GalleryAlbumConfig {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  size: BentoCardSize;
  /**
   * Konfigurasi manual URL sampul album (opsional).
   * Jika diisi (HTTPS atau path lokal /images/...), nilai ini diprioritaskan
   * sebelum pencocokan otomatis artikel Blogger.
   */
  manualCoverUrl: string | null;
  /**
   * Jumlah foto manual (opsional). Jika null, dihitung dari jumlah artikel
   * Blogger terkait yang memiliki dokumentasi foto.
   */
  manualPhotoCount: number | null;
  matchLabels: readonly string[];
  matchKeywords: readonly string[];
}

export interface BentoGalleryAlbumItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  size: BentoCardSize;
  coverUrl: string | null;
  photoCount: number | null;
  matchedPostTitle: string | null;
  matchedPostHref: string | null;
  matchedDateLabel: string | null;
}

export const GALLERY_ALBUM_CONFIGS: readonly GalleryAlbumConfig[] = [
  {
    id: "upacara-pembiasaan",
    title: "Upacara dan Pembiasaan Pagi",
    subtitle: "Menumbuhkan disiplin, kebersamaan, dan semangat kebangsaan",
    href: "/galeri/foto",
    size: "large",
    manualCoverUrl: null,
    manualPhotoCount: null,
    matchLabels: ["Galeri", "Foto", "Berita"],
    matchKeywords: ["upacara", "pagi ceria", "bendera", "senam", "pembiasaan", "apel"],
  },
  {
    id: "belajar-di-kelas",
    title: "Kegiatan Belajar di Kelas",
    subtitle: "Proses pembelajaran aktif, kreatif, dan bermakna",
    href: "/galeri/foto",
    size: "medium",
    manualCoverUrl: null,
    manualPhotoCount: null,
    matchLabels: ["Artikel", "Berita", "Galeri"],
    matchKeywords: ["belajar", "kelas", "literasi", "numerasi", "projek", "kurikulum", "asesmen"],
  },
  {
    id: "hari-besar-karakter",
    title: "Peringatan Hari Besar dan Penguatan Karakter",
    subtitle: "Keteladanan nilai moral, budaya, dan hari bersejarah",
    href: "/galeri/foto",
    size: "medium",
    manualCoverUrl: null,
    manualPhotoCount: null,
    matchLabels: ["Berita", "Hardiknas", "Galeri"],
    matchKeywords: ["hardiknas", "kemerdekaan", "hari", "maulid", "ramadan", "karakter", "pancasila"],
  },
  {
    id: "ekstrakurikuler",
    title: "Ekstrakurikuler",
    subtitle: "Pengembangan bakat, minat, dan kepanduan murid",
    href: "/galeri/foto",
    size: "small",
    manualCoverUrl: null,
    manualPhotoCount: null,
    matchLabels: ["Galeri", "Berita"],
    matchKeywords: ["pramuka", "ekstrakurikuler", "olahraga", "seni", "tari", "drumband"],
  },
  {
    id: "prestasi-sekolah",
    title: "Prestasi Sekolah",
    subtitle: "Apresiasi capaian membanggakan murid dan sekolah",
    href: "/prestasi",
    size: "small",
    manualCoverUrl: null,
    manualPhotoCount: null,
    matchLabels: ["Prestasi"],
    matchKeywords: ["prestasi", "juara", "lomba", "olimpiade", "piala", "penghargaan"],
  },
  {
    id: "kegiatan-lingkungan",
    title: "Kegiatan Lingkungan",
    subtitle: "Gerakan sekolah bersih, asri, dan peduli sesama",
    href: "/galeri/foto",
    size: "medium",
    manualCoverUrl: null,
    manualPhotoCount: null,
    matchLabels: ["Galeri", "Berita"],
    matchKeywords: ["lingkungan", "bersih", "tanam", "pohon", "sehat", "uks", "gotong royong"],
  },
] as const;

function scorePostForAlbum(post: PublicPost, album: GalleryAlbumConfig): number {
  let score = 0;
  const text = `${post.title} ${post.excerpt}`.toLowerCase();

  for (const kw of album.matchKeywords) {
    if (text.includes(kw.toLowerCase())) {
      score += 4;
    }
  }

  for (const lbl of album.matchLabels) {
    if (post.labels.some((item) => item.toLowerCase() === lbl.toLowerCase())) {
      score += 2;
    }
  }

  return score;
}

/**
 * Menyusun 6 album Bento Gallery dengan menggabungkan konfigurasi manual
 * dan pencocokan otomatis artikel Blogger yang memiliki thumbnail terverifikasi.
 */
export function buildBentoGalleryAlbums(
  posts: readonly PublicPost[],
  configs: readonly GalleryAlbumConfig[] = GALLERY_ALBUM_CONFIGS,
): BentoGalleryAlbumItem[] {
  const postsWithPhoto = posts.filter((post) => Boolean(post.thumbnailUrl));
  const usedPostIds = new Set<string>();

  return configs.map((album) => {
    const scoredMatches = postsWithPhoto
      .map((post) => ({
        post,
        score: scorePostForAlbum(post, album),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score);

    const bestMatch =
      scoredMatches.find((entry) => !usedPostIds.has(entry.post.id))?.post ??
      scoredMatches[0]?.post ??
      postsWithPhoto.find((post) => !usedPostIds.has(post.id)) ??
      null;

    if (bestMatch) {
      usedPostIds.add(bestMatch.id);
    }

    const coverUrl = album.manualCoverUrl ?? bestMatch?.thumbnailUrl ?? null;
    const computedCount =
      album.manualPhotoCount ??
      (scoredMatches.length > 0 ? scoredMatches.length : bestMatch ? 1 : null);

    return {
      id: album.id,
      title: album.title,
      subtitle: album.subtitle,
      href: album.href,
      size: album.size,
      coverUrl,
      photoCount: computedCount,
      matchedPostTitle: bestMatch?.title ?? null,
      matchedPostHref: bestMatch ? `/${bestMatch.slug}` : null,
      matchedDateLabel: bestMatch
        ? new Intl.DateTimeFormat("id-ID", {
            month: "short",
            year: "numeric",
            timeZone: "Asia/Makassar",
          }).format(new Date(bestMatch.publishedAt))
        : null,
    };
  });
}
