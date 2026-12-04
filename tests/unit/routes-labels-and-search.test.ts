import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  isFeaturedLabelPresent,
  postMatchesCategory,
  resolvePrimaryCategory,
} from "../../data/labels.ts";
import {
  listMockPosts,
  listMockPostsByCategory,
  MAX_SEARCH_QUERY_LENGTH,
  MOCK_POSTS,
  searchMockPosts,
} from "../../data/mock-posts.ts";

describe("Blogger Label & Alias Mapping (DEC-004)", () => {
  it("memetakan alias lama Informasi ke /berita dan Parenting/Hardiknas ke /artikel", () => {
    assert.equal(postMatchesCategory(["Informasi"], "berita"), true);
    assert.equal(postMatchesCategory(["Berita"], "berita"), true);
    assert.equal(postMatchesCategory(["Parenting"], "artikel"), true);
    assert.equal(postMatchesCategory(["Hardiknas"], "artikel"), true);
    assert.equal(postMatchesCategory(["Pengumuman"], "pengumuman"), true);
    assert.equal(postMatchesCategory(["Agenda"], "agenda"), true);
    assert.equal(postMatchesCategory(["Prestasi"], "prestasi"), true);
  });

  it("memperlakukan Featured sebagai modifier flag, bukan kategori utama", () => {
    assert.equal(isFeaturedLabelPresent(["Informasi", "Featured"]), true);
    const resolved = resolvePrimaryCategory(["Featured"]);
    assert.equal(resolved.href, "/informasi");
  });

  it("mendeduplikasi post multi-label pada daftar kategori & mendukung cursor pagination", () => {
    const artikelPage = listMockPostsByCategory("artikel");
    const uniqueIds = new Set(artikelPage.items.map((p) => p.id));
    assert.equal(uniqueIds.size, artikelPage.items.length);

    const page1 = listMockPosts({ pageSize: 5 });
    assert.equal(page1.items.length, 5);
    assert.equal(page1.nextPageToken, "cursor_5");

    const page2 = listMockPosts({ cursor: page1.nextPageToken, pageSize: 5 });
    assert.equal(page2.items.length, 5);
    assert.notEqual(page1.items[0]?.id, page2.items[0]?.id);
  });
});

describe("Search Validation & Limits", () => {
  it("mengabaikan query kosong tanpa error dan memotong input > 120 karakter", () => {
    const emptyRes = searchMockPosts("   ");
    assert.equal(emptyRes.sanitizedQuery, "");
    assert.equal(emptyRes.items.length, 0);

    const longQuery = `pengumuman ${"x".repeat(150)}`;
    const truncatedRes = searchMockPosts(longQuery);
    assert.equal(truncatedRes.wasTruncated, true);
    assert.equal(truncatedRes.sanitizedQuery.length, MAX_SEARCH_QUERY_LENGTH);

    const validRes = searchMockPosts("Isra Mikraj");
    assert.equal(validRes.items.length, 1);
    assert.equal(validRes.items[0]?.id, "5240950779793635680");
  });
});

describe("SITEMAP Route Inventory & Legacy URL Map", () => {
  it("memastikan seluruh 23 file rute SITEMAP tersedia di direktori app/", () => {
    const requiredAppFiles = [
      "app/page.tsx",
      "app/profil/page.tsx",
      "app/profil/sejarah/page.tsx",
      "app/profil/sambutan/page.tsx",
      "app/profil/visi-misi/page.tsx",
      "app/profil/guru/page.tsx",
      "app/profil/struktur-organisasi/page.tsx",
      "app/profil/sarana-prasarana/page.tsx",
      "app/informasi/page.tsx",
      "app/berita/page.tsx",
      "app/artikel/page.tsx",
      "app/pengumuman/page.tsx",
      "app/agenda/page.tsx",
      "app/prestasi/page.tsx",
      "app/galeri/page.tsx",
      "app/galeri/foto/page.tsx",
      "app/galeri/video/page.tsx",
      "app/layanan/page.tsx",
      "app/kontak/page.tsx",
      "app/post/[id]/[slug]/page.tsx",
      "app/cari/page.tsx",
      "app/kebijakan-privasi/page.tsx",
      "app/sitemap/page.tsx",
      "app/sitemap.ts",
      "app/robots.ts",
    ];

    for (const relPath of requiredAppFiles) {
      const fullPath = path.resolve(process.cwd(), relPath);
      assert.equal(fs.existsSync(fullPath), true, `Missing route file: ${relPath}`);
    }
  });

  it("memetakan seluruh 12 post lama pada data/legacy-urls.json ke canonical /post/[id]/[slug]", () => {
    const rawJson = fs.readFileSync(
      path.resolve(process.cwd(), "data/legacy-urls.json"),
      "utf-8",
    );
    const parsed = JSON.parse(rawJson) as {
      posts: Record<string, string>;
    };

    assert.equal(Object.keys(parsed.posts).length, MOCK_POSTS.length);
    for (const post of MOCK_POSTS) {
      const legacyPath = new URL(post.legacyUrl).pathname;
      assert.equal(parsed.posts[legacyPath], `/post/${post.id}/${post.slug}`);
    }
  });
});
