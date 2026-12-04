import { notFound, permanentRedirect } from "next/navigation";
import { resolveCanonicalFromLegacyPath } from "@/lib/blogger/queries.ts";

interface LegacyBloggerPostRouteProps {
  params: Promise<{
    year: string;
    month: string;
    legacySlug: string;
  }>;
}

/**
 * Menangani pola URL lama Blogger `/YYYY/MM/judul-artikel.html` secara dinamis
 * (termasuk artikel baru yang belum terdaftar di `data/legacy-urls.json`)
 * melalui `posts/bypath` dan mengarahkannya permanen ke `/post/[id]/[slug]`.
 */
export default async function LegacyBloggerPostRedirectPage({
  params,
}: LegacyBloggerPostRouteProps) {
  const { year, month, legacySlug } = await params;

  if (
    !/^\d{4}$/.test(year) ||
    !/^\d{2}$/.test(month) ||
    !legacySlug.toLowerCase().endsWith(".html")
  ) {
    notFound();
  }

  const legacyPath = `/${year}/${month}/${legacySlug}`;
  const canonicalDestination = await resolveCanonicalFromLegacyPath(legacyPath);

  if (!canonicalDestination) {
    notFound();
  }

  permanentRedirect(canonicalDestination);
}
