import "server-only";
import sanitizeHtml from "sanitize-html";
import {
  isFeaturedLabelPresent,
  resolvePrimaryCategory,
} from "../../data/labels.ts";
import type { PublicPost } from "../../types/portal.ts";
import { sanitizeUrl } from "../security/safe-url.ts";
import { extractYouTubeVideoId } from "../landing-helpers.ts";
import { sanitizeBloggerHtml } from "../security/sanitize-html.ts";
import {
  APPROVED_BLOGGER_IMAGE_HOSTS,
  type BloggerPostItem,
} from "./types.ts";

/**
 * Mengekstrak slug stabil dari URL lama Blogger (`/YYYY/MM/judul-artikel.html`)
 * dengan fallback kebab-case bersih dari judul apabila path tidak tersedia.
 */
export function extractSlugFromBloggerUrl(
  rawUrl: string,
  fallbackTitle: string,
): string {
  try {
    const parsed = new URL(rawUrl);
    const segments = parsed.pathname.split("/").filter(Boolean);
    const lastSegment = segments[segments.length - 1] ?? "";
    const withoutHtml = lastSegment.replace(/\.html?$/i, "");
    const cleanedFromPath = slugifyText(withoutHtml);
    if (cleanedFromPath.length >= 2) {
      return cleanedFromPath;
    }
  } catch {
    // Gunakan fallback dari judul
  }

  const fromTitle = slugifyText(fallbackTitle);
  return fromTitle.length >= 2 ? fromTitle : "publikasi";
}

export function slugifyText(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

function validateBloggerThumbnailCandidate(
  candidateUrl: string | undefined | null,
): string | null {
  if (!candidateUrl) return null;
  const safe = sanitizeUrl(candidateUrl, {
    allowRelative: false,
    requireHttps: true,
    allowedHostnames: APPROVED_BLOGGER_IMAGE_HOSTS,
  });
  if (!safe) return null;

  // Tolak SVG remote arbitrer demi keamanan
  try {
    const pathname = new URL(safe).pathname.toLowerCase();
    if (pathname.endsWith(".svg")) return null;
  } catch {
    return null;
  }

  return safe;
}

/**
 * Mengambil URL thumbnail aman dengan urutan prioritas:
 * 1. `images[0].url` pada respons Blogger API
 * 2. Gambar `<img src="...">` pertama dari HTML yang telah diparse `sanitize-html`
 * 3. `null` (komponen UI akan menampilkan placeholder lokal yang aman)
 */
export function extractSafeThumbnailUrl(item: BloggerPostItem): string | null {
  for (const img of item.images ?? []) {
    const valid = validateBloggerThumbnailCandidate(img.url);
    if (valid) return valid;
  }

  if (item.content) {
    let firstExtractedSrc: string | null = null;
    sanitizeHtml(item.content, {
      allowedTags: ["img"],
      allowedAttributes: { img: ["src"] },
      transformTags: {
        img: (_tagName, attribs) => {
          if (!firstExtractedSrc && attribs.src) {
            const checked = validateBloggerThumbnailCandidate(attribs.src);
            if (checked) firstExtractedSrc = checked;
          }
          return { tagName: "img", attribs: {} };
        },
      },
    });
    if (firstExtractedSrc) return firstExtractedSrc;
  }

  return null;
}

/**
 * Membuat ringkasan teks bersih ~165 karakter tanpa memotong karakter Unicode di tengah.
 */
export function buildPlainTextExcerpt(
  html: string | undefined,
  maxCodePoints: number = 165,
): string {
  if (!html) return "";

  const stripped = sanitizeHtml(html, {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/\s+/g, " ")
    .trim();

  if (!stripped) return "";

  const chars = Array.from(stripped);
  if (chars.length <= maxCodePoints) {
    return stripped;
  }

  const sliced = chars.slice(0, maxCodePoints).join("");
  const lastSpace = sliced.lastIndexOf(" ");
  const cleanCut =
    lastSpace > Math.floor(maxCodePoints * 0.65)
      ? sliced.slice(0, lastSpace)
      : sliced;

  return `${cleanCut.replace(/[.,;:!?-]+$/, "")}…`;
}

export function normalizeBloggerPost(
  item: BloggerPostItem,
  options: { includeSanitizedBody?: boolean } = {},
): PublicPost {
  const labels = (item.labels ?? []).map((l) => l.trim()).filter(Boolean);
  const title = item.title.trim() || "Tanpa Judul";
  const slug = extractSlugFromBloggerUrl(item.url, title);
  const excerpt =
    buildPlainTextExcerpt(item.content) ||
    `Publikasi resmi ${title} dari SD Negeri 2 Palapi.`;
  const safeLegacyUrl =
    sanitizeUrl(item.url, { allowRelative: false }) ??
    `https://www.sdn2palapi.sch.id/${slug}`;

  const youtubeVideoId = extractYouTubeVideoId(item.content ?? "");

  const dto: PublicPost = {
    id: String(item.id),
    slug,
    title,
    excerpt,
    publishedAt: item.published,
    ...(item.updated ? { updatedAt: item.updated } : {}),
    ...(item.author?.displayName
      ? { authorName: item.author.displayName.trim() }
      : {}),
    labels,
    isFeatured: isFeaturedLabelPresent(labels),
    primaryCategory: resolvePrimaryCategory(labels),
    thumbnailUrl: extractSafeThumbnailUrl(item),
    ...(youtubeVideoId ? { youtubeVideoId } : {}),
    legacyUrl: safeLegacyUrl,
    isPrototypeMock: false,
  };

  if (options.includeSanitizedBody) {
    dto.sanitizedHtml = sanitizeBloggerHtml(item.content ?? "");
  }

  return dto;
}
