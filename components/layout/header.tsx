import Link from "next/link";
import { Container } from "@/components/ui/container.tsx";
import { SchoolLogo } from "@/components/ui/school-logo.tsx";
import { formatDateWita } from "@/data/mock-posts.ts";
import { SCHOOL_IDENTITY_PREVIEW } from "@/data/mock-prototype.ts";
import { getActiveNavigation } from "@/data/navigation.ts";
import { queryPublicPosts } from "@/lib/blogger/queries.ts";
import type { HeroSearchItem } from "@/lib/landing-helpers.ts";
import { NavigationClient } from "./navigation-client.tsx";

/**
 * Header sticky light glass surface (64px mobile / 72px desktop).
 * Catatan penting CSS: `backdrop-blur` ditempatkan pada layer absolut terpisah (`-z-10`),
 * BUKAN langsung pada elemen `<header>`, agar `<header>` tidak membentuk fixed-position
 * containing block yang memotong laci menu mobile/tablet maupun modal pencarian.
 */
export async function Header() {
  const navItems = getActiveNavigation();
  const latestRes = await queryPublicPosts({ pageSize: 20 });
  const posts = latestRes.status === "ok" ? latestRes.page.items : [];

  const searchItems: HeroSearchItem[] = posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    labels: post.labels,
    categoryLabel: post.primaryCategory.label,
    publishedDateLabel: formatDateWita(post.publishedAt),
  }));

  const popularLabels = Array.from(
    new Set([
      "Pengumuman",
      "Informasi",
      "Artikel",
      "Parenting",
      "Agenda",
      "Prestasi",
      ...posts.flatMap((p) => p.labels),
    ]),
  ).slice(0, 6);

  return (
    <header className="sticky top-0 z-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 border-b border-border/90 bg-surface/92 backdrop-blur-md supports-[backdrop-filter]:bg-surface/85"
      />
      <Container className="flex h-16 items-center justify-between gap-2 sm:gap-4 lg:h-[72px]">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 rounded-xl py-1 pr-1 transition-colors sm:gap-3"
        >
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-[1.06] sm:h-11 sm:w-11"
          >
            <SchoolLogo priority className="h-full w-full drop-shadow-sm" />
          </div>
          <div className="min-w-0">
            <span className="block truncate font-heading text-sm font-extrabold tracking-tight text-foreground min-[380px]:text-base sm:text-lg">
              {SCHOOL_IDENTITY_PREVIEW.name}
            </span>
            <span className="block truncate text-[11px] font-medium text-muted-foreground sm:text-xs">
              {SCHOOL_IDENTITY_PREVIEW.shortLocation}
            </span>
          </div>
        </Link>

        <NavigationClient
          items={navItems}
          searchItems={searchItems}
          popularLabels={popularLabels}
        />
      </Container>
    </header>
  );
}
