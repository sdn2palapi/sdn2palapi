import type { PublicPost } from "../types/portal.ts";

export interface HeroSearchItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  labels: string[];
  categoryLabel: string;
  publishedDateLabel: string;
}

export const HERO_SEARCH_MAX_QUERY_LEN = 120;
export const HERO_SEARCH_MAX_SUGGESTIONS = 5;

export function formatSectionNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

/**
 * Menyaring dan memberi peringkat saran pencarian instan berdasarkan:
 * - Kecocokan awalan judul (+6) atau substring judul (+4)
 * - Kecocokan label Blogger (+3)
 * - Kecocokan ringkasan konten / excerpt yang tersedia (+1)
 */
export function filterHeroSearchSuggestions(
  items: readonly HeroSearchItem[],
  rawQuery: string,
  limit: number = HERO_SEARCH_MAX_SUGGESTIONS,
): HeroSearchItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q || limit <= 0) return [];

  const scored: Array<{ item: HeroSearchItem; score: number }> = [];

  for (const item of items) {
    const titleLower = item.title.toLowerCase();
    const labelMatch = item.labels.some((l) => l.toLowerCase().includes(q));
    const excerptMatch = item.excerpt.toLowerCase().includes(q);

    let score = 0;
    if (titleLower.startsWith(q)) score += 6;
    else if (titleLower.includes(q)) score += 4;
    if (labelMatch) score += 3;
    if (excerptMatch) score += 1;

    if (score > 0) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((entry) => entry.item);
}

/**
 * Menggabungkan hasil pencarian Blogger (`posts/search`) dengan kecocokan label,
 * judul, atau ringkasan dari kumpulan artikel publik terbaru tanpa duplikasi ID,
 * sehingga pencarian berdasarkan nama label Blogger (mis. "Parenting", "Prestasi")
 * tetap menampilkan hasil yang akurat pada halaman `/cari`.
 */
export function mergeSearchWithLabelMatches(
  upstreamItems: readonly PublicPost[],
  recentPool: readonly PublicPost[],
  sanitizedQuery: string,
): PublicPost[] {
  const needle = sanitizedQuery.trim().toLowerCase();
  if (!needle) return [...upstreamItems];

  const merged: PublicPost[] = [];
  const seenIds = new Set<string>();

  for (const post of upstreamItems) {
    if (!seenIds.has(post.id)) {
      merged.push(post);
      seenIds.add(post.id);
    }
  }

  for (const post of recentPool) {
    if (seenIds.has(post.id)) continue;
    const matchesTitle = post.title.toLowerCase().includes(needle);
    const matchesLabel = post.labels.some((lbl) =>
      lbl.toLowerCase().includes(needle),
    );
    const matchesExcerpt = post.excerpt.toLowerCase().includes(needle);

    if (matchesTitle || matchesLabel || matchesExcerpt) {
      merged.push(post);
      seenIds.add(post.id);
    }
  }

  return merged;
}

/**
 * Memisahkan kumpulan artikel menjadi 1 Featured Article utama dan hingga 3
 * Supporting Articles untuk tata letak Asymmetric Editorial News Grid.
 */
export function partitionEditorialPosts(posts: readonly PublicPost[]): {
  featured: PublicPost | null;
  supporting: PublicPost[];
} {
  if (posts.length === 0) {
    return { featured: null, supporting: [] };
  }

  const featuredIndex = posts.findIndex((p) => p.isFeatured);
  const chosenIndex = featuredIndex >= 0 ? featuredIndex : 0;
  const featured = posts[chosenIndex] ?? null;

  const supporting = posts
    .filter((_, idx) => idx !== chosenIndex)
    .slice(0, 3);

  return { featured, supporting };
}

/**
 * Mengekstrak ID video YouTube (11 karakter) dari URL atau iframe embed di HTML Blogger.
 * Mendukung youtube.com/watch?v=..., youtu.be/..., youtube.com/embed/..., dan youtube.com/shorts/...
 */
export function extractYouTubeVideoId(rawHtmlOrUrl: string): string | null {
  if (!rawHtmlOrUrl) return null;
  const match = rawHtmlOrUrl.match(
    /(?:youtube\.com\/(?:watch\?(?:[^"'\s]*&)?v=|embed\/|shorts\/)|youtube-nocookie\.com\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/i,
  );
  return match?.[1] ?? null;
}
