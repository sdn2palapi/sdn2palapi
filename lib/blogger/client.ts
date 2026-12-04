import "server-only";
import type { z } from "zod";
import { getRequiredBloggerCredentials } from "../env.ts";
import {
  type BloggerBlogMetadata,
  bloggerBlogSchema,
  type BloggerErrorKind,
  type BloggerPageItem,
  bloggerPageListResponseSchema,
  type BloggerPostItem,
  type BloggerPostListResponse,
  bloggerPostItemSchema,
  bloggerPostListResponseSchema,
  BloggerUpstreamError,
} from "./types.ts";

const BLOGGER_API_BASE = "https://www.googleapis.com/blogger/v3";
const DEFAULT_TIMEOUT_MS = 8000;
const MAX_TRANSIENT_RETRIES = 1;
export const DEFAULT_REVALIDATE_SECONDS = 300;
export const MAX_PAGE_TOKEN_LENGTH = 2048;

export type FetchLike = typeof fetch;

export interface BloggerClientConfig {
  blogId: string;
  apiKey: string;
  fetchImpl?: FetchLike;
  timeoutMs?: number;
  retryDelayMs?: number;
}

type NextFetchRequestInit = RequestInit & {
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

export function redactSensitiveText(input: string, secret?: string): string {
  let sanitized = input.replace(/([?&]key=)[^&\s"']+/gi, "$1[REDACTED]");
  if (secret && secret.length > 0) {
    sanitized = sanitized.split(secret).join("[REDACTED]");
  }
  return sanitized;
}

function parseRetryAfterSeconds(headerVal: string | null): number | undefined {
  if (!headerVal) return undefined;
  const parsedInt = Number.parseInt(headerVal, 10);
  if (Number.isFinite(parsedInt) && parsedInt >= 0) {
    return parsedInt;
  }
  return undefined;
}

async function classifyHttpError(
  response: Response,
  apiKey: string,
): Promise<BloggerUpstreamError> {
  const status = response.status;
  const retryAfterSeconds = parseRetryAfterSeconds(
    response.headers.get("retry-after"),
  );

  let upstreamReason = "";
  try {
    const errJson = (await response.json()) as {
      error?: { errors?: Array<{ reason?: string }> };
    };
    upstreamReason = errJson?.error?.errors?.[0]?.reason ?? "";
  } catch {
    upstreamReason = "";
  }

  if (status === 400) {
    return new BloggerUpstreamError({
      kind: "bad_request",
      status,
      message: "Permintaan ke layanan Blogger tidak valid (400).",
    });
  }

  if (status === 404) {
    return new BloggerUpstreamError({
      kind: "not_found",
      status,
      message: "Konten yang diminta tidak ditemukan pada Blogger (404).",
    });
  }

  if (
    status === 429 ||
    (status === 403 &&
      /quota|rateLimit|dailyLimit|userRateLimit/i.test(upstreamReason))
  ) {
    return new BloggerUpstreamError({
      kind: "quota_or_rate_limit",
      status,
      retryAfterSeconds,
      message:
        "Batas kuota atau laju permintaan Blogger API sedang tercapai. Silakan coba beberapa saat lagi.",
    });
  }

  if (status === 401 || status === 403) {
    return new BloggerUpstreamError({
      kind: "unauthorized",
      status,
      message: redactSensitiveText(
        "Konfigurasi izin atau API key Blogger ditolak oleh upstream.",
        apiKey,
      ),
    });
  }

  const kind: BloggerErrorKind =
    status >= 500 ? "transient_upstream" : "bad_request";

  return new BloggerUpstreamError({
    kind,
    status,
    retryAfterSeconds,
    message: `Layanan Blogger mengembalikan status sementara (${status}).`,
  });
}

function isTransientStatus(status: number): boolean {
  return status === 500 || status === 502 || status === 503 || status === 504;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function requestBloggerEndpoint<T>(options: {
  subpath: string;
  searchParams?: URLSearchParams;
  schema: z.ZodType<T>;
  cacheMode:
    | { type: "isr"; revalidateSeconds?: number; tags?: string[] }
    | { type: "no-store" };
  config?: BloggerClientConfig;
}): Promise<T> {
  const creds = options.config ?? getRequiredBloggerCredentials();
  const fetchFn = options.config?.fetchImpl ?? fetch;
  const timeoutMs = options.config?.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  if (!/^\d+$/.test(creds.blogId)) {
    throw new BloggerUpstreamError({
      kind: "config_missing",
      message: "BLOGGER_BLOG_ID harus berupa string digit angka.",
    });
  }

  // Pastikan subpath selalu relatif terhadap host tetap googleapis.com
  const cleanSubpath = options.subpath.startsWith("/")
    ? options.subpath
    : `/${options.subpath}`;
  const query = options.searchParams?.toString();
  const url = `${BLOGGER_API_BASE}${cleanSubpath}${query ? `?${query}` : ""}`;

  const cachingInit: NextFetchRequestInit =
    options.cacheMode.type === "no-store"
      ? { cache: "no-store" }
      : {
          next: {
            revalidate:
              options.cacheMode.revalidateSeconds ?? DEFAULT_REVALIDATE_SECONDS,
            tags: options.cacheMode.tags ?? ["blogger-posts"],
          },
        };

  let attempt = 0;
  while (true) {
    try {
      const response = await fetchFn(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "x-goog-api-key": creds.apiKey,
        },
        signal: AbortSignal.timeout(timeoutMs),
        redirect: "error",
        ...cachingInit,
      });

      if (!response.ok) {
        if (isTransientStatus(response.status) && attempt < MAX_TRANSIENT_RETRIES) {
          attempt += 1;
          const jitter =
            options.config?.retryDelayMs ??
            150 + Math.floor(Math.random() * 150);
          await sleep(jitter);
          continue;
        }
        throw await classifyHttpError(response, creds.apiKey);
      }

      let rawJson: unknown;
      try {
        rawJson = await response.json();
      } catch {
        throw new BloggerUpstreamError({
          kind: "invalid_payload",
          message: "Respons Blogger API bukan JSON yang valid.",
        });
      }

      const parsed = options.schema.safeParse(rawJson);
      if (!parsed.success) {
        throw new BloggerUpstreamError({
          kind: "invalid_payload",
          message: "Struktur payload Blogger API tidak sesuai kontrak skema.",
        });
      }

      return parsed.data;
    } catch (error) {
      if (error instanceof BloggerUpstreamError) {
        throw error;
      }

      // Kegagalan jaringan / AbortError timeout: retry maksimal 1 kali
      if (attempt < MAX_TRANSIENT_RETRIES) {
        attempt += 1;
        const jitter =
          options.config?.retryDelayMs ?? 150 + Math.floor(Math.random() * 150);
        await sleep(jitter);
        continue;
      }

      const rawMsg =
        error instanceof Error ? error.message : "Network/timeout error";
      throw new BloggerUpstreamError({
        kind: "transient_upstream",
        message: redactSensitiveText(
          `Koneksi ke Blogger API gagal atau melewati batas waktu: ${rawMsg}`,
          creds.apiKey,
        ),
      });
    }
  }
}

export async function fetchBlogById(
  config?: BloggerClientConfig,
): Promise<BloggerBlogMetadata> {
  const creds = config ?? getRequiredBloggerCredentials();
  return requestBloggerEndpoint({
    subpath: `/blogs/${creds.blogId}`,
    schema: bloggerBlogSchema,
    cacheMode: { type: "isr", tags: ["blogger-blog"] },
    config,
  });
}

export async function fetchBlogByUrl(
  blogUrl: string,
  config?: BloggerClientConfig,
): Promise<BloggerBlogMetadata> {
  const params = new URLSearchParams({ url: blogUrl });
  return requestBloggerEndpoint({
    subpath: "/blogs/byurl",
    searchParams: params,
    schema: bloggerBlogSchema,
    cacheMode: { type: "isr", tags: ["blogger-blog"] },
    config,
  });
}

export async function fetchPostList(
  options: {
    pageToken?: string;
    labels?: string;
    maxResults?: number;
    fetchBodies?: boolean;
  } = {},
  config?: BloggerClientConfig,
): Promise<BloggerPostListResponse> {
  const creds = config ?? getRequiredBloggerCredentials();

  if (options.pageToken && options.pageToken.length > MAX_PAGE_TOKEN_LENGTH) {
    throw new BloggerUpstreamError({
      kind: "bad_request",
      message: "Token halaman melebihi panjang maksimum yang diizinkan.",
    });
  }

  const maxResults = Math.min(Math.max(options.maxResults ?? 12, 1), 50);
  const params = new URLSearchParams({
    maxResults: String(maxResults),
    fetchBodies: String(options.fetchBodies ?? true),
    fetchImages: "true",
    orderBy: "published",
  });

  if (options.pageToken) {
    params.set("pageToken", options.pageToken);
  }
  if (options.labels) {
    params.set("labels", options.labels);
  }

  return requestBloggerEndpoint({
    subpath: `/blogs/${creds.blogId}/posts`,
    searchParams: params,
    schema: bloggerPostListResponseSchema,
    cacheMode: { type: "isr", tags: ["blogger-posts"] },
    config,
  });
}

export async function fetchPostDetail(
  postId: string,
  config?: BloggerClientConfig,
): Promise<BloggerPostItem> {
  const creds = config ?? getRequiredBloggerCredentials();

  if (!/^\d+$/.test(postId)) {
    throw new BloggerUpstreamError({
      kind: "bad_request",
      message: "Format Post ID tidak valid.",
    });
  }

  const params = new URLSearchParams({
    fetchBody: "true",
    fetchImages: "true",
  });

  return requestBloggerEndpoint({
    subpath: `/blogs/${creds.blogId}/posts/${postId}`,
    searchParams: params,
    schema: bloggerPostItemSchema,
    cacheMode: { type: "isr", tags: ["blogger-posts", `blogger-post-${postId}`] },
    config,
  });
}

export async function fetchPostByLegacyPath(
  legacyPath: string,
  config?: BloggerClientConfig,
): Promise<BloggerPostItem> {
  const creds = config ?? getRequiredBloggerCredentials();
  const normalizedPath = legacyPath.startsWith("/")
    ? legacyPath
    : `/${legacyPath}`;

  const params = new URLSearchParams({ path: normalizedPath });
  return requestBloggerEndpoint({
    subpath: `/blogs/${creds.blogId}/posts/bypath`,
    searchParams: params,
    schema: bloggerPostItemSchema,
    cacheMode: { type: "isr", tags: ["blogger-posts"] },
    config,
  });
}

export async function fetchSearchPosts(
  query: string,
  config?: BloggerClientConfig,
): Promise<BloggerPostListResponse> {
  const creds = config ?? getRequiredBloggerCredentials();
  // Sesuai BLOGGER_API.md Section 5: search tidak mengirim pageToken/maxResults
  const params = new URLSearchParams({
    q: query,
    fetchBodies: "true",
    orderBy: "published",
  });

  return requestBloggerEndpoint({
    subpath: `/blogs/${creds.blogId}/posts/search`,
    searchParams: params,
    schema: bloggerPostListResponseSchema,
    cacheMode: { type: "no-store" },
    config,
  });
}

export async function fetchStaticPagesForAudit(
  config?: BloggerClientConfig,
): Promise<BloggerPageItem[]> {
  const creds = config ?? getRequiredBloggerCredentials();
  const response = await requestBloggerEndpoint({
    subpath: `/blogs/${creds.blogId}/pages`,
    schema: bloggerPageListResponseSchema,
    cacheMode: { type: "no-store" },
    config,
  });
  return response.items ?? [];
}
