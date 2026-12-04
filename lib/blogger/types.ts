import { z } from "zod";

export const APPROVED_BLOGGER_IMAGE_HOSTS: ReadonlySet<string> = new Set([
  "blogger.googleusercontent.com",
  "1.bp.blogspot.com",
  "2.bp.blogspot.com",
  "3.bp.blogspot.com",
  "4.bp.blogspot.com",
  "lh3.googleusercontent.com",
]);

export const digitIdSchema = z
  .string()
  .trim()
  .regex(/^\d+$/, "ID Blogger harus berupa string digit angka");

export const bloggerImageSchema = z.object({
  url: z.string(),
});

export const bloggerPostItemSchema = z.object({
  id: digitIdSchema,
  published: z.string().min(1),
  updated: z.string().optional(),
  url: z.string().min(1),
  title: z.string(),
  content: z.string().optional(),
  images: z.array(bloggerImageSchema).optional(),
  author: z
    .object({
      displayName: z.string().optional(),
    })
    .optional(),
  labels: z.array(z.string()).optional(),
});

export const bloggerPostListResponseSchema = z.object({
  kind: z.string().optional(),
  nextPageToken: z.string().max(2048).optional(),
  // Pada Blogger API v3, daftar valid yang kosong tidak menyertakan properti `items`
  items: z.array(bloggerPostItemSchema).optional(),
});

export const bloggerBlogSchema = z.object({
  id: digitIdSchema,
  name: z.string(),
  description: z.string().optional(),
  url: z.string().min(1),
  posts: z
    .object({
      totalItems: z.number().int().nonnegative().optional(),
    })
    .optional(),
});

export const bloggerPageItemSchema = z.object({
  id: digitIdSchema,
  title: z.string(),
  url: z.string().min(1),
  published: z.string().optional(),
  updated: z.string().optional(),
});

export const bloggerPageListResponseSchema = z.object({
  kind: z.string().optional(),
  items: z.array(bloggerPageItemSchema).optional(),
});

export type BloggerPostItem = z.infer<typeof bloggerPostItemSchema>;
export type BloggerPostListResponse = z.infer<
  typeof bloggerPostListResponseSchema
>;
export type BloggerBlogMetadata = z.infer<typeof bloggerBlogSchema>;
export type BloggerPageItem = z.infer<typeof bloggerPageItemSchema>;

export type BloggerErrorKind =
  | "config_missing"
  | "bad_request"
  | "unauthorized"
  | "quota_or_rate_limit"
  | "not_found"
  | "transient_upstream"
  | "invalid_payload";

export class BloggerUpstreamError extends Error {
  readonly kind: BloggerErrorKind;
  readonly status?: number;
  readonly retryAfterSeconds?: number;

  constructor(options: {
    kind: BloggerErrorKind;
    message: string;
    status?: number;
    retryAfterSeconds?: number;
  }) {
    super(options.message);
    this.name = "BloggerUpstreamError";
    this.kind = options.kind;
    this.status = options.status;
    this.retryAfterSeconds = options.retryAfterSeconds;
  }
}
