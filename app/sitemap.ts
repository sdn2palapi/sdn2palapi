import type { MetadataRoute } from "next";
import { getActiveNavigation } from "@/data/navigation.ts";
import { getAllPublicServices } from "@/lib/public-service/catalog.ts";
import { queryAllPostsForSitemap } from "@/lib/blogger/queries.ts";
import { parsePublicEnv } from "@/lib/env.ts";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { NEXT_PUBLIC_SITE_URL } = parsePublicEnv();
  const baseUrl = NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

  const staticPaths = new Set<string>([
    "/",
    "/kebijakan-privasi",
    "/sitemap",
    "/pelayanan-publik/hak-kewajiban",
    "/pelayanan-publik/bantuan-akses",
    "/pelayanan-publik/pengaduan/panduan",
    "/pelayanan-publik/indeks-kepuasan",
  ]);
  for (const item of getActiveNavigation()) {
    staticPaths.add(item.href);
    for (const child of item.children ?? []) {
      if (!child.external && child.href.startsWith("/")) {
        staticPaths.add(child.href);
      }
    }
  }
  for (const service of getAllPublicServices()) {
    staticPaths.add(
      `/pelayanan-publik/standar-pelayanan/${service.id.toLowerCase()}`,
    );
  }

  const routeEntries: MetadataRoute.Sitemap = Array.from(staticPaths).map(
    (routePath) => ({
      url: `${baseUrl}${routePath === "/" ? "" : routePath}`,
      changeFrequency: routePath === "/" ? "daily" : "weekly",
      priority: routePath === "/" ? 1 : 0.8,
    }),
  );

  const posts = await queryAllPostsForSitemap();
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...routeEntries, ...postEntries];
}
