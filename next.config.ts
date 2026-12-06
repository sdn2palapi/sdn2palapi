import type { NextConfig } from "next";
import legacyUrlMap from "./data/legacy-urls.json" with { type: "json" };

const isProduction = process.env.NODE_ENV === "production";
const isVercelPreview = process.env.VERCEL_ENV === "preview";

function buildContentSecurityPolicy(): string {
  const scriptSrc = isProduction
    ? "script-src 'self' 'unsafe-inline'"
    : "script-src 'self' 'unsafe-inline' 'unsafe-eval'";

  return [
    "default-src 'self'",
    scriptSrc,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https://blogger.googleusercontent.com https://1.bp.blogspot.com https://2.bp.blogspot.com https://3.bp.blogspot.com https://4.bp.blogspot.com https://lh3.googleusercontent.com",
    "font-src 'self' data:",
    "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://maps.google.com https://www.google.com",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "blogger.googleusercontent.com" },
      { protocol: "https", hostname: "1.bp.blogspot.com" },
      { protocol: "https", hostname: "2.bp.blogspot.com" },
      { protocol: "https", hostname: "3.bp.blogspot.com" },
      { protocol: "https", hostname: "4.bp.blogspot.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const securityHeaders: Array<{ key: string; value: string }> = [
      { key: "Content-Security-Policy", value: buildContentSecurityPolicy() },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
    ];

    // HSTS hanya pada production HTTPS, tanpa includeSubDomains/preload sebelum seluruh subdomain siap
    if (isProduction) {
      securityHeaders.push({
        key: "Strict-Transport-Security",
        value: "max-age=31536000",
      });
    }

    if (isVercelPreview) {
      securityHeaders.push({
        key: "X-Robots-Tag",
        value: "noindex, nofollow",
      });
    }

    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    const postRedirects = Object.entries(legacyUrlMap.posts).map(
      ([source, destination]) => ({
        source,
        destination,
        permanent: true,
      }),
    );

    const pageRedirects = Object.entries(legacyUrlMap.pages).map(
      ([source, destination]) => ({
        source,
        destination,
        permanent: true,
      }),
    );

    const labelRedirects = [
      { source: "/search/label/Berita", destination: "/berita", permanent: true },
      { source: "/search/label/Informasi", destination: "/berita", permanent: true },
      { source: "/search/label/Artikel", destination: "/artikel", permanent: true },
      { source: "/search/label/Parenting", destination: "/artikel", permanent: true },
      { source: "/search/label/Hardiknas", destination: "/artikel", permanent: true },
      { source: "/search/label/Pengumuman", destination: "/pengumuman", permanent: true },
      { source: "/search/label/Agenda", destination: "/agenda", permanent: true },
      { source: "/search/label/Prestasi", destination: "/prestasi", permanent: true },
      { source: "/search/label/Galeri", destination: "/galeri/foto", permanent: true },
      { source: "/search/label/Foto", destination: "/galeri/foto", permanent: true },
      { source: "/search/label/Video", destination: "/galeri/video", permanent: true },
      {
        source: "/search",
        has: [{ type: "query" as const, key: "q" }],
        destination: "/cari",
        permanent: true,
      },
    ];

    return [...postRedirects, ...pageRedirects, ...labelRedirects];
  },
};

export default nextConfig;
