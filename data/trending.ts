import type { PublicPost } from "../types/portal.ts";

/**
 * Konfigurasi manual urutan ID artikel terpopuler/pilihan sekolah.
 * Karena Blogger API v3 publik tidak mengekspos metrik jumlah pembaca (pageview),
 * urutan prioritas ditentukan melalui:
 * 1. Daftar ID kurasi manual di `CURATED_TRENDING_POST_IDS`
 * 2. Artikel dengan label `Featured` di Blogger (`post.isFeatured`)
 * 3. Artikel publikasi terbaru hingga mencapai 6 item (`01`–`06`).
 */
export const CURATED_TRENDING_POST_IDS: readonly string[] = [
  "2272529838626729369", // Panduan PTM Terbatas di Tabalong
  "5144378021158515485", // Pentingnya Partisipasi Semesta dalam Mewujudkan Pendidikan Bermutu
  "4218635625932548343", // Menjadi Guru Penggerak
  "5240950779793635680", // Kegiatan Peringatan Isra Mikraj 1447 H
  "3937205824892279683", // Kegiatan Pagi Ceria dan Upacara Bendera
  "3741929773789277304", // Ramadan: Ajak Anak Tumbuhkan Semangat Berbagi
];

export function selectTrendingPosts(
  availablePosts: readonly PublicPost[],
  maxItems: number = 6,
  viewCounts?: ReadonlyMap<string, number>,
): PublicPost[] {
  if (availablePosts.length === 0 || maxItems <= 0) return [];

  const byId = new Map<string, PublicPost>();
  for (const post of availablePosts) {
    if (!byId.has(post.id)) {
      byId.set(post.id, post);
    }
  }

  const picked: PublicPost[] = [];
  const usedIds = new Set<string>();

  // 0. Artikel dengan jumlah pembaca nyata di portal (terbanyak lebih dulu)
  if (viewCounts && viewCounts.size > 0) {
    const ranked = Array.from(byId.values())
      .filter((post) => (viewCounts.get(post.id) ?? 0) > 0)
      .sort(
        (a, b) => (viewCounts.get(b.id) ?? 0) - (viewCounts.get(a.id) ?? 0),
      );
    for (const post of ranked) {
      picked.push(post);
      usedIds.add(post.id);
      if (picked.length >= maxItems) return picked;
    }
  }

  // 1. Urutan konfigurasi manual yang cocok dengan konten tersedia
  for (const id of CURATED_TRENDING_POST_IDS) {
    const match = byId.get(id);
    if (match && !usedIds.has(match.id)) {
      picked.push(match);
      usedIds.add(match.id);
      if (picked.length >= maxItems) return picked;
    }
  }

  // 2. Artikel berlabel Featured dari Blogger
  for (const post of availablePosts) {
    if (post.isFeatured && !usedIds.has(post.id)) {
      picked.push(post);
      usedIds.add(post.id);
      if (picked.length >= maxItems) return picked;
    }
  }

  // 3. Lengkapi dengan artikel terbaru yang belum masuk daftar
  for (const post of availablePosts) {
    if (!usedIds.has(post.id)) {
      picked.push(post);
      usedIds.add(post.id);
      if (picked.length >= maxItems) return picked;
    }
  }

  return picked;
}
