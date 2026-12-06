import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildBentoGalleryAlbums,
  GALLERY_ALBUM_CONFIGS,
} from "../../data/gallery-albums.ts";
import { resolveLabelHref } from "../../data/labels.ts";
import { MOCK_POSTS } from "../../data/mock-posts.ts";
import { getActiveSocialLinks, SOCIAL_LINKS } from "../../data/social.ts";
import {
  CURATED_TRENDING_POST_IDS,
  selectTrendingPosts,
} from "../../data/trending.ts";
import {
  extractYouTubeVideoId,
  filterHeroSearchSuggestions,
  formatSectionNumber,
  type HeroSearchItem,
  mergeSearchWithLabelMatches,
  partitionEditorialPosts,
} from "../../lib/landing-helpers.ts";
import { buildVisitorKeys, isLikelyBot } from "../../lib/visitor-keys.ts";

describe("Label, Medsos, & Penghitung Pengunjung", () => {
  it("memetakan label Blogger ke halaman kategori atau pencarian label", () => {
    assert.equal(resolveLabelHref("Informasi"), "/berita");
    assert.equal(resolveLabelHref("parenting"), "/artikel");
    assert.equal(resolveLabelHref("Pengumuman"), "/pengumuman");
    assert.equal(resolveLabelHref("Label Baru"), "/cari?q=Label%20Baru");
  });

  it("hanya menampilkan tautan medsos HTTPS yang terisi", () => {
    assert.equal(getActiveSocialLinks(SOCIAL_LINKS).every((l) => l.url.startsWith("https://")), true);
    const active = getActiveSocialLinks([
      { id: "facebook", label: "Facebook", url: "https://facebook.com/x" },
      { id: "instagram", label: "Instagram", url: null },
      { id: "youtube", label: "YouTube", url: "javascript:alert(1)" },
    ]);
    assert.equal(active.length, 1);
    assert.equal(active[0]?.id, "facebook");
  });

  it("mengurutkan trending berdasarkan jumlah pembaca nyata bila tersedia", () => {
    const target = MOCK_POSTS[MOCK_POSTS.length - 1];
    assert.ok(target);
    const counts = new Map<string, number>([[target.id, 99]]);
    const ranked = selectTrendingPosts(MOCK_POSTS, 6, counts);
    assert.equal(ranked[0]?.id, target.id);
    assert.equal(new Set(ranked.map((p) => p.id)).size, ranked.length);
  });

  it("menghasilkan kunci pengunjung berdasarkan tanggal WITA dan mendeteksi bot", () => {
    // 2026-12-31T20:00Z = 2027-01-01 04:00 WITA
    const keys = buildVisitorKeys(new Date("2026-12-31T20:00:00Z"));
    assert.equal(keys.day, "visitors:day:2027-01-01");
    assert.equal(keys.month, "visitors:month:2027-01");
    assert.equal(keys.year, "visitors:year:2027");
    assert.equal(keys.total, "visitors:total");
    assert.equal(isLikelyBot("Googlebot/2.1"), true);
    assert.equal(isLikelyBot(null), true);
    assert.equal(isLikelyBot("Mozilla/5.0 (Windows NT 10.0) Chrome/120"), false);
  });
});

describe("Landing Page UI/UX Enhancements — Pure Logic Contracts", () => {
  it("memformat nomor menu navigasi mengambang sebagai dua digit (01, 02, 03...)", () => {
    assert.equal(formatSectionNumber(0), "01");
    assert.equal(formatSectionNumber(1), "02");
    assert.equal(formatSectionNumber(8), "09");
    assert.equal(formatSectionNumber(9), "10");
  });

  it("memilih 6 artikel terpopuler (01–06) berdasarkan konfigurasi manual, Featured, dan terbaru tanpa duplikasi", () => {
    const trending = selectTrendingPosts(MOCK_POSTS, 6);
    assert.equal(trending.length, 6);
    assert.equal(trending[0]?.id, CURATED_TRENDING_POST_IDS[0]);

    const uniqueIds = new Set(trending.map((p) => p.id));
    assert.equal(uniqueIds.size, 6);

    assert.deepEqual(selectTrendingPosts([], 6), []);
  });

  it("memisahkan 1 featured article utama dan maksimal 3 supporting articles untuk Editorial News Grid", () => {
    const { featured, supporting } = partitionEditorialPosts(MOCK_POSTS);
    assert.ok(featured !== null);
    assert.equal(supporting.length, 3);
    assert.equal(
      supporting.some((item) => item.id === featured.id),
      false,
    );

    const empty = partitionEditorialPosts([]);
    assert.equal(empty.featured, null);
    assert.deepEqual(empty.supporting, []);
  });

  it("menyaring saran pencarian Hero secara real-time berdasarkan judul, label, dan ringkasan konten", () => {
    const sampleItems: HeroSearchItem[] = MOCK_POSTS.map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      labels: post.labels,
      categoryLabel: post.primaryCategory.label,
      publishedDateLabel: "2026",
    }));

    assert.deepEqual(filterHeroSearchSuggestions(sampleItems, "   "), []);

    // Kecocokan berdasarkan judul
    const byTitle = filterHeroSearchSuggestions(sampleItems, "Panduan PTM");
    assert.ok(byTitle.length >= 1);
    assert.equal(byTitle[0]?.id, "2272529838626729369");

    // Kecocokan berdasarkan label Blogger ("Parenting")
    const byLabel = filterHeroSearchSuggestions(sampleItems, "Parenting");
    assert.ok(byLabel.length >= 1);
    assert.equal(
      byLabel.every((item) =>
        item.labels.some((l) => l.toLowerCase().includes("parenting")),
      ),
      true,
    );

    // Query tidak ditemukan menghasilkan array kosong untuk memicu Empty State
    const noMatch = filterHeroSearchSuggestions(
      sampleItems,
      "kata-kunci-tidak-mungkin-ada-999",
    );
    assert.equal(noMatch.length, 0);
  });

  it("menggabungkan hasil pencarian dengan kecocokan label Blogger tanpa duplikasi ID", () => {
    const first = MOCK_POSTS[0];
    assert.ok(first);
    const merged = mergeSearchWithLabelMatches([first], MOCK_POSTS, "Parenting");
    const ids = merged.map((p) => p.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(
      merged.some((p) => p.labels.includes("Parenting")),
      true,
    );
  });

  it("mengekstrak ID video YouTube dari tautan watch, youtu.be, embed, dan shorts", () => {
    assert.equal(
      extractYouTubeVideoId("https://www.youtube.com/watch?v=dQw4w9WgXcQ"),
      "dQw4w9WgXcQ",
    );
    assert.equal(
      extractYouTubeVideoId("https://youtu.be/dQw4w9WgXcQ?si=abc"),
      "dQw4w9WgXcQ",
    );
    assert.equal(
      extractYouTubeVideoId('<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ"></iframe>'),
      "dQw4w9WgXcQ",
    );
    assert.equal(
      extractYouTubeVideoId("https://www.youtube.com/shorts/dQw4w9WgXcQ"),
      "dQw4w9WgXcQ",
    );
    assert.equal(extractYouTubeVideoId("https://example.com/video.mp4"), null);
  });

  it("menyusun 6 album Bento Gallery dari artikel Blogger berfoto dan mendukung konfigurasi sampul manual", () => {
    const samplePost = MOCK_POSTS[0];
    assert.ok(samplePost);
    const postsWithPhotos = [
      {
        ...samplePost,
        id: "photo-upacara-1",
        title: "Kegiatan Upacara Bendera Senin Pagi",
        labels: ["Galeri", "Berita"],
        thumbnailUrl: "https://blogger.googleusercontent.com/img/a/upacara.jpg",
      },
      {
        ...samplePost,
        id: "photo-prestasi-1",
        title: "Juara Lomba OSN Kabupaten Tabalong",
        labels: ["Prestasi"],
        thumbnailUrl: "https://blogger.googleusercontent.com/img/a/prestasi.jpg",
      },
    ];

    const albums = buildBentoGalleryAlbums(postsWithPhotos);
    assert.equal(albums.length, 6);
    assert.equal(albums[0]?.title, "Upacara dan Pembiasaan Pagi");
    assert.equal(
      albums[0]?.coverUrl,
      "https://blogger.googleusercontent.com/img/a/upacara.jpg",
    );
    assert.equal(albums[0]?.photoCount, 1);

    const prestasiAlbum = albums.find((a) => a.id === "prestasi-sekolah");
    assert.ok(prestasiAlbum);
    assert.equal(
      prestasiAlbum.coverUrl,
      "https://blogger.googleusercontent.com/img/a/prestasi.jpg",
    );

    // Override manual selalu menang atas hasil pencocokan otomatis
    const manualConfigs = GALLERY_ALBUM_CONFIGS.map((cfg, idx) =>
      idx === 0
        ? {
            ...cfg,
            manualCoverUrl: "/images/custom-cover.webp",
            manualPhotoCount: 14,
          }
        : cfg,
    );
    const manualAlbums = buildBentoGalleryAlbums(postsWithPhotos, manualConfigs);
    assert.equal(manualAlbums[0]?.coverUrl, "/images/custom-cover.webp");
    assert.equal(manualAlbums[0]?.photoCount, 14);
  });
});
