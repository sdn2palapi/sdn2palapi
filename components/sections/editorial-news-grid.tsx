import { ArrowUpRight, BookOpen, Calendar, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LabelLink } from "@/components/blog/label-link.tsx";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { MotionSpotlight } from "@/components/motion/motion-spotlight.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { formatDateWita } from "@/data/mock-posts.ts";
import { partitionEditorialPosts } from "@/lib/landing-helpers.ts";
import type { PublicPost } from "@/types/portal.ts";

export { partitionEditorialPosts };

interface EditorialNewsGridProps {
  posts: PublicPost[];
}

/**
 * Editorial News Grid:
 * - 1 Featured Article berukuran besar di kolom kiri (7/12) dengan MotionSpotlight.
 * - Artikel pendukung dalam tata letak asymmetric grid di kolom kanan (5/12).
 * - Dilengkapi thumbnail 16:9 / 4:3 lazy-loaded, kategori, judul, waktu publikasi WITA,
 *   serta zoom gambar halus pada hover.
 */
export function EditorialNewsGrid({ posts }: EditorialNewsGridProps) {
  const { featured, supporting } = partitionEditorialPosts(posts);

  if (!featured) return null;

  const featuredHref = `/post/${featured.id}/${featured.slug}`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* KOLOM KIRI: FEATURED ARTICLE BERUKURAN BESAR */}
      <Reveal staggerIndex={0} className="lg:col-span-7">
        <MotionSpotlight className="h-full rounded-[24px]">
          <Card
            as="article"
            interactive
            className="group flex h-full flex-col overflow-hidden rounded-[24px]"
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface-muted">
              {featured.thumbnailUrl ? (
                <Image
                  src={featured.thumbnailUrl}
                  alt={featured.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-[1.035]"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-panel-from via-panel-via to-deep p-8 text-center text-white transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-[1.035]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-on-deep-accent backdrop-blur-xs">
                    <BookOpen className="h-7 w-7" />
                  </div>
                  <span className="mt-3 text-xs font-medium text-on-deep">
                    Liputan Utama — SD Negeri 2 Palapi
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap gap-2">
                <Badge variant="gold">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Sorotan Utama
                </Badge>
                <LabelLink
                  href={featured.primaryCategory.href}
                  label={featured.primaryCategory.label}
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Calendar
                    className="h-3.5 w-3.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <time dateTime={featured.publishedAt}>
                    {formatDateWita(featured.publishedAt)}
                  </time>
                  {featured.authorName && (
                    <>
                      <span aria-hidden="true">•</span>
                      <span>{featured.authorName}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-3.5 text-[clamp(1.35rem,2.4vw,1.95rem)] leading-[1.2] font-extrabold text-foreground">
                  <Link
                    href={featuredHref}
                    className="rounded transition-colors group-hover:text-primary"
                  >
                    {featured.title}
                  </Link>
                </h3>

                <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {featured.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border/75 pt-4">
                <Link
                  href={featuredHref}
                  aria-label={`Baca sorotan utama: ${featured.title}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary-hover"
                >
                  <span>Baca Liputan Selengkapnya</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Card>
        </MotionSpotlight>
      </Reveal>

      {/* KOLOM KANAN: ASYMMETRIC SUPPORTING ARTICLES STACK */}
      <div className="flex flex-col justify-between gap-4 lg:col-span-5">
        {supporting.map((post, idx) => {
          const href = `/post/${post.id}/${post.slug}`;
          return (
            <Reveal key={post.id} staggerIndex={idx + 1} className="flex-1">
              <InteractiveGlow className="h-full">
                <Card
                  as="article"
                  interactive
                  className="group flex h-full flex-col overflow-hidden sm:flex-row"
                >
                  {/* Thumbnail Pendukung */}
                  <div className="relative aspect-video w-full shrink-0 overflow-hidden border-b border-border bg-surface-muted sm:aspect-auto sm:w-40 sm:border-r sm:border-b-0 md:w-44">
                    {post.thumbnailUrl ? (
                      <Image
                        src={post.thumbnailUrl}
                        alt={post.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 180px"
                        className="object-cover transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-full min-h-28 w-full items-center justify-center bg-gradient-to-br from-accent via-surface-muted to-surface-muted p-4 transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-[1.035]"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary shadow-xs">
                          <BookOpen className="h-5 w-5" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Metadata & Judul Artikel Pendukung */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <LabelLink
                          href={post.primaryCategory.href}
                          label={post.primaryCategory.label}
                          variant="mint"
                        />
                        <time
                          dateTime={post.publishedAt}
                          className="font-medium text-muted-foreground"
                        >
                          {formatDateWita(post.publishedAt)}
                        </time>
                      </div>

                      <h3 className="mt-2 line-clamp-2 text-base leading-snug font-bold text-foreground">
                        <Link
                          href={href}
                          className="rounded transition-colors group-hover:text-primary"
                        >
                          {post.title}
                        </Link>
                      </h3>
                    </div>

                    <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-primary">
                      <Link
                        href={href}
                        aria-label={`Baca artikel: ${post.title}`}
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <span>Baca Artikel</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </Card>
              </InteractiveGlow>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

export function EditorialNewsGridSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat sorotan berita sekolah..."
      className="grid grid-cols-1 gap-6 lg:grid-cols-12"
    >
      <div className="overflow-hidden rounded-[24px] border border-border bg-surface p-5 lg:col-span-7">
        <Skeleton className="aspect-video w-full rounded-2xl" />
        <div className="mt-5 space-y-3">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-8 w-11/12" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:col-span-5">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="flex flex-1 gap-4 rounded-[20px] border border-border bg-surface p-4"
          >
            <Skeleton className="h-24 w-32 shrink-0 rounded-xl" />
            <div className="flex-1 space-y-2.5">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-4/5" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Sedang memuat daftar berita...</span>
    </div>
  );
}
