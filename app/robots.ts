import type { MetadataRoute } from "next";
import { parsePublicEnv } from "@/lib/env.ts";

export default function robots(): MetadataRoute.Robots {
  const { NEXT_PUBLIC_SITE_URL } = parsePublicEnv();
  const baseUrl = NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const isVercelPreview = process.env.VERCEL_ENV === "preview";

  // Preview staging tidak boleh diindeks mesin pencari (SITEMAP.md Section 13)
  if (isVercelPreview) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cari"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
