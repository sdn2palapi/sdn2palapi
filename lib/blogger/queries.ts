import "server-only";
import { CATEGORY_DEFINITIONS } from "../../data/labels.ts";
import legacyUrlMap from "../../data/legacy-urls.json" with { type: "json" };
import {
  getMockPostById,
  listMockPosts,
  listMockPostsByCategory,
  MAX_SEARCH_QUERY_LENGTH,
  MOCK_POSTS,
  searchMockPosts,
} from "../../data/mock-posts.ts";
import type {
  CategorySlug,
  PostPage,
  PublicPost,
} from "../../types/portal.ts";
import {
  type BloggerClientConfig,
  fetchPostByLegacyPath,
  fetchPostDetail,
  fetchPostList,
  fetchSearchPosts,
  MAX_PAGE_TOKEN_LENGTH,
} from "./client.ts";
import { normalizeBloggerPost } from "./normalize.ts";
import { type BloggerErrorKind, BloggerUpstreamError } from "./types.ts";

export type DataSourceKind = "live" | "development-fixture";

export type ListPostsOutcome =
  | {
      status: "ok";
      dataSource: DataSourceKind;
      page: PostPage;
    }
  | {
      status: "error";
      errorKind: BloggerErrorKind;
      message: string;
    };

export type PostDetailOutcome =
  | {
      status: "ok";
      dataSource: DataSourceKind;
      post: PublicPost;
    }
  | {
      status: "not_found";
    }
  | {
      status: "error";
      errorKind: BloggerErrorKind;
      message: string;
    };

export type SearchPostsOutcome =
  | {
      status: "ok";
      dataSource: DataSourceKind;
      sanitizedQuery: string;
      wasTruncated: boolean;
      items: PublicPost[];
    }
  | {
      status: "error";
      sanitizedQuery: string;
      errorKind: BloggerErrorKind;
      message: string;
    };

export interface QueryRuntimeOptions {
  env?: Record<string, string | undefined>;
  clientConfig?: BloggerClientConfig;
}

type SourceResolution =
  | { mode: "live"; config: BloggerClientConfig }
  | { mode: "development-fixture" }
  | { mode: "missing-production-config" };

export function resolveBloggerDataSource(
  options: QueryRuntimeOptions = {},
): SourceResolution {
  if (options.clientConfig) {
    return { mode: "live", config: options.clientConfig };
  }

  const rawEnv = options.env ?? process.env;
  const blogId = rawEnv.BLOGGER_BLOG_ID?.trim();
  const apiKey = rawEnv.BLOGGER_API_KEY?.trim();

  if (blogId && /^\d+$/.test(blogId) && apiKey) {
    return {
      mode: "live",
      config: { blogId, apiKey },
    };
  }

  // Pada produksi nyata (VERCEL_ENV=production atau BLOGGER_REQUIRE_LIVE=true),
  // DILARANG melakukan fallback diam-diam ke data fixture/mock.
  const isStrictProduction =
    rawEnv.VERCEL_ENV === "production" ||
    rawEnv.BLOGGER_REQUIRE_LIVE === "true";

  if (isStrictProduction) {
    return { mode: "missing-production-config" };
  }

  return { mode: "development-fixture" };
}

function toListErrorOutcome(error: unknown): ListPostsOutcome {
  if (error instanceof BloggerUpstreamError) {
    return {
      status: "error",
      errorKind: error.kind,
      message: error.message,
    };
  }
  return {
    status: "error",
    errorKind: "transient_upstream",
    message:
      "Informasi dari Blogger belum dapat dimuat saat ini. Silakan coba beberapa saat lagi.",
  };
}

export async function queryPublicPosts(
  params: { cursor?: string; pageSize?: number } = {},
  runtime: QueryRuntimeOptions = {},
): Promise<ListPostsOutcome> {
  const source = resolveBloggerDataSource(runtime);

  if (source.mode === "missing-production-config") {
    return {
      status: "error",
      errorKind: "config_missing",
      message:
        "Layanan publikasi sedang dalam penyesuaian konfigurasi server. Silakan coba kembali nanti.",
    };
  }

  if (source.mode === "development-fixture") {
    return {
      status: "ok",
      dataSource: "development-fixture",
      page: listMockPosts(params),
    };
  }

  try {
    const raw = await fetchPostList(
      {
        pageToken: params.cursor,
        maxResults: params.pageSize ?? 12,
        fetchBodies: true,
      },
      source.config,
    );

    const items = (raw.items ?? []).map((item) =>
      normalizeBloggerPost(item, { includeSanitizedBody: false }),
    );

    return {
      status: "ok",
      dataSource: "live",
      page: {
        items,
        ...(raw.nextPageToken ? { nextPageToken: raw.nextPageToken } : {}),
      },
    };
  } catch (error) {
    return toListErrorOutcome(error);
  }
}

function paginateAliasUnion(
  sortedItems: PublicPost[],
  cursor?: string,
  pageSize: number = 12,
): PostPage {
  let startIndex = 0;
  if (cursor && cursor.length <= MAX_PAGE_TOKEN_LENGTH) {
    const match = /^alias_cursor_(\d+)$/.exec(cursor);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (
        Number.isFinite(parsed) &&
        parsed >= 0 &&
        parsed < sortedItems.length
      ) {
        startIndex = parsed;
      }
    }
  }

  const slice = sortedItems.slice(startIndex, startIndex + pageSize);
  const nextIndex = startIndex + pageSize;
  return {
    items: slice,
    ...(nextIndex < sortedItems.length
      ? { nextPageToken: `alias_cursor_${nextIndex}` }
      : {}),
  };
}

export async function queryPostsByCategory(
  categorySlug: CategorySlug,
  params: { cursor?: string; pageSize?: number } = {},
  runtime: QueryRuntimeOptions = {},
): Promise<ListPostsOutcome> {
  const source = resolveBloggerDataSource(runtime);

  if (source.mode === "missing-production-config") {
    return {
      status: "error",
      errorKind: "config_missing",
      message:
        "Layanan publikasi sedang dalam penyesuaian konfigurasi server. Silakan coba kembali nanti.",
    };
  }

  if (source.mode === "development-fixture") {
    return {
      status: "ok",
      dataSource: "development-fixture",
      page: listMockPostsByCategory(categorySlug, params),
    };
  }

  const definition = CATEGORY_DEFINITIONS[categorySlug];
  const pageSize = params.pageSize ?? 12;

  try {
    // Jika kategori hanya memiliki satu label Blogger, gunakan pageToken native Blogger API
    if (definition.bloggerLabels.length === 1) {
      const raw = await fetchPostList(
        {
          labels: definition.bloggerLabels[0],
          pageToken: params.cursor,
          maxResults: pageSize,
          fetchBodies: true,
        },
        source.config,
      );

      const items = (raw.items ?? []).map((item) =>
        normalizeBloggerPost(item, { includeSanitizedBody: false }),
      );

      return {
        status: "ok",
        dataSource: "live",
        page: {
          items,
          ...(raw.nextPageToken ? { nextPageToken: raw.nextPageToken } : {}),
        },
      };
    }

    // Untuk gabungan beberapa alias label (mis. Berita + Informasi), Blogger `labels=A,B`
    // bersifat AND, sehingga kita mengambil tiap label secara terpisah, deduplikasi ID string,
    // dan mengurutkan berdasarkan tanggal publikasi terbaru sesuai BLOGGER_API.md Section 7.
    const responses = await Promise.all(
      definition.bloggerLabels.map((label) =>
        fetchPostList(
          {
            labels: label,
            maxResults: 30,
            fetchBodies: true,
          },
          source.config,
        ),
      ),
    );

    const deduplicatedMap = new Map<string, PublicPost>();
    for (const res of responses) {
      for (const rawItem of res.items ?? []) {
        if (!deduplicatedMap.has(rawItem.id)) {
          deduplicatedMap.set(
            rawItem.id,
            normalizeBloggerPost(rawItem, { includeSanitizedBody: false }),
          );
        }
      }
    }

    const sorted = Array.from(deduplicatedMap.values()).sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

    return {
      status: "ok",
      dataSource: "live",
      page: paginateAliasUnion(sorted, params.cursor, pageSize),
    };
  } catch (error) {
    return toListErrorOutcome(error);
  }
}

const MAX_BLOGGER_INT64_ID = BigInt("9223372036854775807");
const ZERO_BIGINT = BigInt(0);

export async function queryPostDetailById(
  postId: string,
  runtime: QueryRuntimeOptions = {},
): Promise<PostDetailOutcome> {
  if (!/^\d+$/.test(postId)) {
    return { status: "not_found" };
  }

  try {
    const asBigInt = BigInt(postId);
    if (asBigInt <= ZERO_BIGINT || asBigInt > MAX_BLOGGER_INT64_ID) {
      return { status: "not_found" };
    }
  } catch {
    return { status: "not_found" };
  }

  const source = resolveBloggerDataSource(runtime);

  if (source.mode === "missing-production-config") {
    return {
      status: "error",
      errorKind: "config_missing",
      message:
        "Artikel belum dapat dimuat karena konfigurasi server belum aktif.",
    };
  }

  if (source.mode === "development-fixture") {
    const found = getMockPostById(postId);
    if (!found) return { status: "not_found" };
    return {
      status: "ok",
      dataSource: "development-fixture",
      post: found,
    };
  }

  try {
    const rawItem = await fetchPostDetail(postId, source.config);
    const post = normalizeBloggerPost(rawItem, { includeSanitizedBody: true });
    return {
      status: "ok",
      dataSource: "live",
      post,
    };
  } catch (error) {
    if (error instanceof BloggerUpstreamError) {
      // Hanya 404 terkonfirmasi yang menjadi HTTP 404; outage/kuota tetap status error
      if (error.kind === "not_found") {
        return { status: "not_found" };
      }
      return {
        status: "error",
        errorKind: error.kind,
        message: error.message,
      };
    }

    return {
      status: "error",
      errorKind: "transient_upstream",
      message:
        "Artikel belum dapat dimuat saat ini karena kendala jaringan sementara.",
    };
  }
}

export async function queryPostDetailBySlug(
  rawSlug: string,
  runtime: QueryRuntimeOptions = {},
): Promise<PostDetailOutcome> {
  const cleanSlug = rawSlug.trim().toLowerCase();
  if (!cleanSlug || cleanSlug.length > 200 || !/^[a-z0-9-]+$/.test(cleanSlug)) {
    return { status: "not_found" };
  }

  const source = resolveBloggerDataSource(runtime);

  if (source.mode === "missing-production-config") {
    return {
      status: "error",
      errorKind: "config_missing",
      message:
        "Artikel belum dapat dimuat karena konfigurasi server belum aktif.",
    };
  }

  if (source.mode === "development-fixture") {
    const found = MOCK_POSTS.find((p) => p.slug.toLowerCase() === cleanSlug);
    if (!found) return { status: "not_found" };
    return {
      status: "ok",
      dataSource: "development-fixture",
      post: found,
    };
  }

  try {
    let pageToken: string | undefined;
    const seenTokens = new Set<string>();
    let matchedId: string | null = null;

    for (let pageIdx = 0; pageIdx < 5; pageIdx++) {
      const res = await fetchPostList(
        {
          pageToken,
          maxResults: 50,
          fetchBodies: false,
        },
        source.config,
      );

      for (const rawItem of res.items ?? []) {
        const normalized = normalizeBloggerPost(rawItem, {
          includeSanitizedBody: false,
        });
        if (normalized.slug.toLowerCase() === cleanSlug) {
          matchedId = normalized.id;
          break;
        }
      }

      if (matchedId || !res.nextPageToken || seenTokens.has(res.nextPageToken)) {
        break;
      }
      seenTokens.add(res.nextPageToken);
      pageToken = res.nextPageToken;
    }

    if (!matchedId) {
      return { status: "not_found" };
    }

    return await queryPostDetailById(matchedId, runtime);
  } catch (error) {
    if (error instanceof BloggerUpstreamError) {
      return {
        status: "error",
        errorKind: error.kind,
        message: error.message,
      };
    }

    return {
      status: "error",
      errorKind: "transient_upstream",
      message:
        "Artikel belum dapat dimuat saat ini karena kendala jaringan sementara.",
    };
  }
}

export async function querySearchPosts(
  rawQuery: string | undefined,
  runtime: QueryRuntimeOptions = {},
): Promise<SearchPostsOutcome> {
  if (!rawQuery || !rawQuery.trim()) {
    return {
      status: "ok",
      dataSource: "development-fixture",
      sanitizedQuery: "",
      wasTruncated: false,
      items: [],
    };
  }

  const trimmed = rawQuery.trim();
  const wasTruncated = trimmed.length > MAX_SEARCH_QUERY_LENGTH;
  const sanitizedQuery = trimmed.slice(0, MAX_SEARCH_QUERY_LENGTH);

  const source = resolveBloggerDataSource(runtime);

  if (source.mode === "missing-production-config") {
    return {
      status: "error",
      sanitizedQuery,
      errorKind: "config_missing",
      message: "Pencarian belum dapat dijalankan saat ini.",
    };
  }

  if (source.mode === "development-fixture") {
    const mockRes = searchMockPosts(sanitizedQuery);
    return {
      status: "ok",
      dataSource: "development-fixture",
      sanitizedQuery: mockRes.sanitizedQuery,
      wasTruncated,
      items: mockRes.items,
    };
  }

  try {
    const raw = await fetchSearchPosts(sanitizedQuery, source.config);
    const items = (raw.items ?? []).map((item) =>
      normalizeBloggerPost(item, { includeSanitizedBody: false }),
    );

    return {
      status: "ok",
      dataSource: "live",
      sanitizedQuery,
      wasTruncated,
      items,
    };
  } catch (error) {
    if (error instanceof BloggerUpstreamError) {
      return {
        status: "error",
        sanitizedQuery,
        errorKind: error.kind,
        message: error.message,
      };
    }
    return {
      status: "error",
      sanitizedQuery,
      errorKind: "transient_upstream",
      message: "Pencarian belum dapat dimuat. Silakan coba lagi.",
    };
  }
}

export async function queryRelatedPosts(
  currentPost: PublicPost,
  limit: number = 2,
  runtime: QueryRuntimeOptions = {},
): Promise<PublicPost[]> {
  if (currentPost.primaryCategory.slug !== "informasi") {
    const catResult = await queryPostsByCategory(
      currentPost.primaryCategory.slug,
      { pageSize: limit + 3 },
      runtime,
    );
    if (catResult.status === "ok") {
      const filtered = catResult.page.items
        .filter((item) => item.id !== currentPost.id)
        .slice(0, limit);
      if (filtered.length > 0) return filtered;
    }
  }

  const generalResult = await queryPublicPosts(
    { pageSize: limit + 3 },
    runtime,
  );
  if (generalResult.status !== "ok") return [];

  return generalResult.page.items
    .filter((item) => item.id !== currentPost.id)
    .slice(0, limit);
}

export async function resolveCanonicalFromLegacyPath(
  legacyPathname: string,
  runtime: QueryRuntimeOptions = {},
): Promise<string | null> {
  const cleanPath = legacyPathname.startsWith("/")
    ? legacyPathname
    : `/${legacyPathname}`;

  const staticPostsMap = legacyUrlMap.posts as Record<string, string>;
  const staticPagesMap = legacyUrlMap.pages as Record<string, string>;

  if (staticPostsMap[cleanPath]) return staticPostsMap[cleanPath];
  if (staticPagesMap[cleanPath]) return staticPagesMap[cleanPath];

  const source = resolveBloggerDataSource(runtime);
  if (source.mode !== "live") {
    return null;
  }

  try {
    const rawPost = await fetchPostByLegacyPath(cleanPath, source.config);
    const normalized = normalizeBloggerPost(rawPost, {
      includeSanitizedBody: false,
    });
    return `/${normalized.slug}`;
  } catch {
    return null;
  }
}

const MAX_SITEMAP_PAGES = 10;

export async function queryAllPostsForSitemap(
  runtime: QueryRuntimeOptions = {},
): Promise<PublicPost[]> {
  const source = resolveBloggerDataSource(runtime);

  if (source.mode === "development-fixture") {
    return MOCK_POSTS;
  }
  if (source.mode === "missing-production-config") {
    return [];
  }

  const collected: PublicPost[] = [];
  const seenIds = new Set<string>();
  const seenTokens = new Set<string>();
  let pageToken: string | undefined;

  try {
    for (let pageIdx = 0; pageIdx < MAX_SITEMAP_PAGES; pageIdx++) {
      const res = await fetchPostList(
        {
          pageToken,
          maxResults: 50,
          fetchBodies: false,
        },
        source.config,
      );

      for (const item of res.items ?? []) {
        if (!seenIds.has(item.id)) {
          seenIds.add(item.id);
          collected.push(
            normalizeBloggerPost(item, { includeSanitizedBody: false }),
          );
        }
      }

      if (!res.nextPageToken || seenTokens.has(res.nextPageToken)) {
        break;
      }
      seenTokens.add(res.nextPageToken);
      pageToken = res.nextPageToken;
    }
  } catch {
    // Jika upstream gagal sementara, kembalikan post yang sudah terkumpul
    // agar sitemap rute statis tetap valid tanpa HTTP 500
  }

  return collected;
}
