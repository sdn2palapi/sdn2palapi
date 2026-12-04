import { ArrowUpRight, Calendar, Flame } from "lucide-react";
import Link from "next/link";
import { LabelLink } from "@/components/blog/label-link.tsx";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Card } from "@/components/ui/card.tsx";
import { formatDateWita } from "@/data/mock-posts.ts";
import type { PublicPost } from "@/types/portal.ts";

interface TrendingArticlesProps {
  posts: PublicPost[];
  /** Jumlah pembaca nyata per ID artikel (kosong bila belum ada data trafik) */
  viewCounts?: ReadonlyMap<string, number>;
}

/**
 * Numbered Trending Articles (01–06):
 * - Menampilkan hingga 6 artikel terpopuler/pilihan kurasi dengan angka visual besar 01–06.
 * - Tipografi editorial modern Plus Jakarta Sans + animasi hover pada angka dan judul.
 * - Seluruh item dapat diklik penuh menuju halaman canonical `/post/[id]/[slug]`.
 */
export function TrendingArticles({ posts, viewCounts }: TrendingArticlesProps) {
  const topSix = posts.slice(0, 6);
  if (topSix.length === 0) return null;
  const isTrafficBased = topSix.some((p) => (viewCounts?.get(p.id) ?? 0) > 0);

  return (
    <div>
      <Reveal>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <Badge variant="gold">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              Pilihan Terpopuler
            </Badge>
            <h2
              id="trending-heading"
              className="mt-2.5 text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] font-bold text-foreground"
            >
              Bacaan Terpopuler Warga Sekolah
            </h2>
          </div>
          <p className="text-xs font-medium text-muted-foreground sm:text-sm">
            {isTrafficBased
              ? "Diurutkan berdasarkan jumlah pembaca portal ini"
              : "Pilihan redaksi sekolah — diurutkan otomatis setelah data pembaca terkumpul"}
          </p>
        </div>
      </Reveal>

      <ol className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {topSix.map((post, idx) => {
          const rankNumber = String(idx + 1).padStart(2, "0");
          const href = `/post/${post.id}/${post.slug}`;

          return (
            <li key={post.id} className="h-full">
              <Reveal staggerIndex={idx} className="h-full">
                <InteractiveGlow className="h-full">
                  <Card
                    as="article"
                    interactive
                    className="group relative flex h-full items-start gap-4 p-5 sm:p-6"
                  >
                    {/* Angka Besar Visual 01–06 dengan Animasi Hover */}
                    <span
                      aria-hidden="true"
                      className="select-none font-heading text-4xl leading-none font-extrabold tracking-tighter text-primary/22 transition-all duration-200 ease-[var(--ease-out-smooth)] group-hover:-translate-y-1 group-hover:scale-105 group-hover:text-primary sm:text-5xl"
                    >
                      {rankNumber}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <LabelLink
                          href={post.primaryCategory.href}
                          label={post.primaryCategory.label}
                          variant="mint"
                        />
                        <span
                          aria-hidden="true"
                          className="text-muted-foreground/60"
                        >
                          •
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-muted-foreground">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          <time dateTime={post.publishedAt}>
                            {formatDateWita(post.publishedAt)}
                          </time>
                        </span>
                      </div>

                      <h3 className="mt-2 line-clamp-2 text-base leading-snug font-bold text-foreground transition-colors duration-200 group-hover:text-primary">
                        <Link
                          href={href}
                          className="after:absolute after:inset-0 after:rounded-[20px] after:content-['']"
                        >
                          {post.title}
                        </Link>
                      </h3>

                      <span
                        aria-hidden="true"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors duration-200 group-hover:text-primary"
                      >
                        <span>
                          {(viewCounts?.get(post.id) ?? 0) > 0
                            ? `${new Intl.NumberFormat("id-ID").format(viewCounts?.get(post.id) ?? 0)}x dibaca`
                            : "Baca selengkapnya"}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Card>
                </InteractiveGlow>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
