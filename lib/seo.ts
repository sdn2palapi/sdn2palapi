import { SCHOOL_PROFILE } from "../data/school.ts";
import type { BreadcrumbItem, PublicPost } from "../types/portal.ts";

/**
 * Serialisasi JSON-LD aman yang mencegah script breakout (`</script>` -> `\u003c/script>`).
 */
export function serializeSafeJsonLd(payload: Record<string, unknown>): string {
  return JSON.stringify(payload).replace(/</g, "\\u003c");
}

export function buildSchoolJsonLd(siteUrl: string): Record<string, unknown> {
  const cleanSiteUrl = siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "School",
    name: SCHOOL_PROFILE.name,
    url: cleanSiteUrl,
    logo: `${cleanSiteUrl}/logos/logo-sdn2palapi.png`,
    email: SCHOOL_PROFILE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Budi Utomo, Desa Palapi",
      addressLocality: "Kecamatan Muara Uya, Kabupaten Tabalong",
      addressRegion: "Kalimantan Selatan",
      addressCountry: "ID",
    },
  };
}

export function buildBreadcrumbJsonLd(
  siteUrl: string,
  items: BreadcrumbItem[],
): Record<string, unknown> {
  const cleanSiteUrl = siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href
        ? {
            item: `${cleanSiteUrl}${item.href === "/" ? "" : item.href}`,
          }
        : {}),
    })),
  };
}

export function buildArticleJsonLd(
  siteUrl: string,
  post: PublicPost,
): Record<string, unknown> {
  const cleanSiteUrl = siteUrl.replace(/\/$/, "");
  const canonicalUrl = `${cleanSiteUrl}/post/${post.id}/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: {
      "@type": "Organization",
      name: post.authorName ?? SCHOOL_PROFILE.name,
    },
    publisher: {
      "@type": "Organization",
      name: SCHOOL_PROFILE.name,
      url: cleanSiteUrl,
    },
    ...(post.thumbnailUrl ? { image: [post.thumbnailUrl] } : {}),
  };
}
