import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  type FetchLike,
  fetchPostList,
} from "../../lib/blogger/client.ts";
import {
  buildPlainTextExcerpt,
  extractSafeThumbnailUrl,
  extractSlugFromBloggerUrl,
  normalizeBloggerPost,
} from "../../lib/blogger/normalize.ts";
import {
  queryPostDetailById,
  queryPostsByCategory,
  queryPublicPosts,
  resolveCanonicalFromLegacyPath,
} from "../../lib/blogger/queries.ts";
import { BloggerUpstreamError } from "../../lib/blogger/types.ts";

const TEST_BLOG_ID = "2458151230908710000";
const TEST_SECRET_KEY = "test-only-fake-api-key-not-a-secret";

function jsonResponse(
  body: unknown,
  status: number = 200,
  headers: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      ...headers,
    },
  });
}

describe("Blogger Normalization, Slug, Excerpt & Safe Thumbnail", () => {
  it("mengekstrak slug dari URL Blogger lama dan menjaga Unicode pada excerpt", () => {
    const slug = extractSlugFromBloggerUrl(
      "https://www.sdn2palapi.sch.id/2026/09/panduan-ptm-terbatas-di-tabalong.html",
      "Judul Cadangan",
    );
    assert.equal(slug, "panduan-ptm-terbatas-di-tabalong");

    const unicodeExcerpt = buildPlainTextExcerpt(
      `<p>Kegiatan belajar 😊 bersama anak-anak ${"cerdas ".repeat(35)}</p>`,
      60,
    );
    assert.equal(unicodeExcerpt.includes("<p>"), false);
    assert.equal(unicodeExcerpt.includes("\uFFFD"), false);
  });

  it("mengizinkan thumbnail HTTPS dari host Blogger resmi dan menolak host asing / SVG", () => {
    const validThumb = extractSafeThumbnailUrl({
      id: "2272529838626729369",
      published: "2026-09-02T17:48:33+08:00",
      url: "https://www.sdn2palapi.sch.id/2026/09/test.html",
      title: "Uji Gambar",
      images: [
        {
          url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/sample.jpg",
        },
      ],
    });
    assert.equal(
      validThumb,
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/sample.jpg",
    );

    const rejectedUntrustedHost = extractSafeThumbnailUrl({
      id: "2272529838626729369",
      published: "2026-09-02T17:48:33+08:00",
      url: "https://www.sdn2palapi.sch.id/2026/09/test.html",
      title: "Uji Gambar Asing",
      images: [{ url: "https://tracker.evil.example/pixel.jpg" }],
      content:
        '<p><img src="https://blogger.googleusercontent.com/img/a/fallback.webp" /></p>',
    });
    assert.equal(
      rejectedUntrustedHost,
      "https://blogger.googleusercontent.com/img/a/fallback.webp",
    );

    const rejectedSvg = extractSafeThumbnailUrl({
      id: "2272529838626729369",
      published: "2026-09-02T17:48:33+08:00",
      url: "https://www.sdn2palapi.sch.id/2026/09/test.html",
      title: "Uji SVG",
      images: [
        { url: "https://blogger.googleusercontent.com/img/vector.svg" },
      ],
    });
    assert.equal(rejectedSvg, null);
  });

  it("tidak menyertakan sanitizedHtml pada listing DTO dan menyertakannya pada detail DTO", () => {
    const sampleItem = {
      id: "2272529838626729369",
      published: "2026-09-02T17:48:33+08:00",
      url: "https://www.sdn2palapi.sch.id/2026/09/panduan-ptm.html",
      title: "Panduan PTM",
      content: '<p onclick="evil()">Isi aman</p><script>alert(1)</script>',
      labels: ["Pengumuman"],
    };

    const listingDto = normalizeBloggerPost(sampleItem, {
      includeSanitizedBody: false,
    });
    assert.equal(listingDto.sanitizedHtml, undefined);

    const detailDto = normalizeBloggerPost(sampleItem, {
      includeSanitizedBody: true,
    });
    assert.equal(detailDto.sanitizedHtml, "<p>Isi aman</p>");
  });
});

describe("Blogger HTTP Client & Query Layer Integration (Mocked Upstream)", () => {
  it("mengirim API key via header x-goog-api-key (bukan URL) dan memproses respons daftar kosong secara valid", async () => {
    let capturedUrl = "";
    let capturedHeaderKey = "";

    const mockFetch: FetchLike = async (input, init) => {
      capturedUrl = String(input);
      const headers = new Headers(init?.headers);
      capturedHeaderKey = headers.get("x-goog-api-key") ?? "";
      return jsonResponse({ kind: "blogger#postList" }, 200);
    };

    const res = await fetchPostList(
      { maxResults: 12 },
      {
        blogId: TEST_BLOG_ID,
        apiKey: TEST_SECRET_KEY,
        fetchImpl: mockFetch,
      },
    );

    assert.equal(capturedUrl.includes(TEST_SECRET_KEY), false);
    assert.equal(capturedHeaderKey, TEST_SECRET_KEY);
    assert.equal(res.items, undefined);
  });

  it("melakukan maksimal 1 retry pada 503 transien lalu pulih jika percobaan kedua sukses", async () => {
    let calls = 0;
    const mockFetch: FetchLike = async () => {
      calls += 1;
      if (calls === 1) {
        return jsonResponse({ error: { message: "Unavailable" } }, 503);
      }
      return jsonResponse(
        {
          items: [
            {
              id: "2272529838626729369",
              published: "2026-09-02T17:48:33+08:00",
              url: "https://www.sdn2palapi.sch.id/2026/09/panduan-ptm.html",
              title: "Panduan PTM",
              labels: ["Pengumuman"],
            },
          ],
        },
        200,
      );
    };

    const outcome = await queryPublicPosts(
      {},
      {
        clientConfig: {
          blogId: TEST_BLOG_ID,
          apiKey: TEST_SECRET_KEY,
          fetchImpl: mockFetch,
          retryDelayMs: 5,
        },
      },
    );

    assert.equal(calls, 2);
    assert.equal(outcome.status, "ok");
    if (outcome.status === "ok") {
      assert.equal(outcome.dataSource, "live");
      assert.equal(outcome.page.items[0]?.id, "2272529838626729369");
    }
  });

  it("membedakan 404 detail terkonfirmasi dari outage 503 dan kuota 429 tanpa retry berlebih", async () => {
    let calls404 = 0;
    const fetch404: FetchLike = async () => {
      calls404 += 1;
      return jsonResponse({ error: { code: 404 } }, 404);
    };

    // Out-of-range int64 ID ditolak langsung tanpa membebani kuota upstream (0 call)
    const outOfRangeOutcome = await queryPostDetailById("9999999999999999999", {
      clientConfig: {
        blogId: TEST_BLOG_ID,
        apiKey: TEST_SECRET_KEY,
        fetchImpl: fetch404,
      },
    });
    assert.equal(calls404, 0);
    assert.equal(outOfRangeOutcome.status, "not_found");

    // Valid int64 ID yang tidak ada memanggil upstream 1 kali (tanpa retry) dan menghasilkan not_found
    const notFoundOutcome = await queryPostDetailById("8888888888888888888", {
      clientConfig: {
        blogId: TEST_BLOG_ID,
        apiKey: TEST_SECRET_KEY,
        fetchImpl: fetch404,
      },
    });
    assert.equal(calls404, 1);
    assert.equal(notFoundOutcome.status, "not_found");

    // Outage 503 pada detail artikel HARUS menjadi status 'error', BUKAN 'not_found'
    let calls503 = 0;
    const fetch503: FetchLike = async () => {
      calls503 += 1;
      return jsonResponse({ error: { code: 503 } }, 503);
    };

    const outageOutcome = await queryPostDetailById("2272529838626729369", {
      clientConfig: {
        blogId: TEST_BLOG_ID,
        apiKey: TEST_SECRET_KEY,
        fetchImpl: fetch503,
        retryDelayMs: 5,
      },
    });
    assert.equal(calls503, 2);
    assert.equal(outageOutcome.status, "error");
    if (outageOutcome.status === "error") {
      assert.equal(outageOutcome.errorKind, "transient_upstream");
    }

    // 429 Rate Limit dengan Retry-After tidak di-retry dan tidak membocorkan secret
    let calls429 = 0;
    const fetch429: FetchLike = async () => {
      calls429 += 1;
      return jsonResponse(
        { error: { errors: [{ reason: "rateLimitExceeded" }] } },
        429,
        { "retry-after": "45" },
      );
    };

    const quotaOutcome = await queryPublicPosts(
      {},
      {
        clientConfig: {
          blogId: TEST_BLOG_ID,
          apiKey: TEST_SECRET_KEY,
          fetchImpl: fetch429,
        },
      },
    );
    assert.equal(calls429, 1);
    assert.equal(quotaOutcome.status, "error");
    if (quotaOutcome.status === "error") {
      assert.equal(quotaOutcome.errorKind, "quota_or_rate_limit");
      assert.equal(quotaOutcome.message.includes(TEST_SECRET_KEY), false);
    }
  });

  it("menolak payload JSON rusak dengan invalid_payload dan melarang fallback mock diam-diam pada VERCEL_ENV=production", async () => {
    const fetchInvalidSchema: FetchLike = async () =>
      jsonResponse({ items: [{ id: "not-a-digit-id", title: 123 }] }, 200);

    await assert.rejects(
      () =>
        fetchPostList(
          {},
          {
            blogId: TEST_BLOG_ID,
            apiKey: TEST_SECRET_KEY,
            fetchImpl: fetchInvalidSchema,
          },
        ),
      (err: unknown) => {
        assert(err instanceof BloggerUpstreamError);
        assert.equal(err.kind, "invalid_payload");
        return true;
      },
    );

    const strictProdWithoutKey = await queryPublicPosts(
      {},
      {
        env: {
          VERCEL_ENV: "production",
          BLOGGER_BLOG_ID: "",
          BLOGGER_API_KEY: "",
        },
      },
    );
    assert.equal(strictProdWithoutKey.status, "error");
    if (strictProdWithoutKey.status === "error") {
      assert.equal(strictProdWithoutKey.errorKind, "config_missing");
    }
  });

  it("menggabungkan alias multi-label (Berita + Informasi) dengan deduplikasi ID string", async () => {
    const mockFetch: FetchLike = async (input) => {
      const url = new URL(String(input));
      const label = url.searchParams.get("labels");
      if (label === "Berita") {
        return jsonResponse({
          items: [
            {
              id: "1111111111111111111",
              published: "2026-10-01T08:00:00+08:00",
              url: "https://www.sdn2palapi.sch.id/2026/10/berita-baru.html",
              title: "Berita Baru",
              labels: ["Berita", "Informasi"],
            },
          ],
        });
      }
      return jsonResponse({
        items: [
          {
            id: "1111111111111111111",
            published: "2026-10-01T08:00:00+08:00",
            url: "https://www.sdn2palapi.sch.id/2026/10/berita-baru.html",
            title: "Berita Baru",
            labels: ["Berita", "Informasi"],
          },
          {
            id: "2222222222222222222",
            published: "2026-09-01T08:00:00+08:00",
            url: "https://www.sdn2palapi.sch.id/2026/09/info-lama.html",
            title: "Info Lama",
            labels: ["Informasi"],
          },
        ],
      });
    };

    const res = await queryPostsByCategory(
      "berita",
      {},
      {
        clientConfig: {
          blogId: TEST_BLOG_ID,
          apiKey: TEST_SECRET_KEY,
          fetchImpl: mockFetch,
        },
      },
    );

    assert.equal(res.status, "ok");
    if (res.status === "ok") {
      assert.equal(res.page.items.length, 2);
      assert.equal(res.page.items[0]?.id, "1111111111111111111");
      assert.equal(res.page.items[1]?.id, "2222222222222222222");
    }

    const legacyResolved = await resolveCanonicalFromLegacyPath(
      "/2026/09/panduan-ptm-terbatas-di-tabalong.html",
    );
    assert.equal(
      legacyResolved,
      "/post/2272529838626729369/panduan-ptm-terbatas-di-tabalong",
    );
  });
});
