import { ArrowUpRight, BookOpen, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LabelLink } from "@/components/blog/label-link.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Card } from "@/components/ui/card.tsx";
import { formatDateWita } from "@/data/mock-posts.ts";
import type { PublicPost } from "@/types/portal.ts";

interface ArticleCardProps {
  post: PublicPost;
}

/**
 * Kartu konten 16:9 mendukung thumbnail nyata dari Blogger API (`next/image`)
 * maupun fallback visual lokal yang aman tanpa CLS.
 */
export function ArticleCard({ post }: ArticleCardProps) {
  const canonicalHref = `/post/${post.id}/${post.slug}`;

  return (
    <Card
      as="article"
      interactive
      className="group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface-muted">
        {post.thumbnailUrl ? (
          <Image
            src={post.thumbnailUrl}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-[1.035]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-accent via-surface-muted to-surface-muted p-6 text-center transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-[1.035]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface/90 text-primary shadow-xs">
              <BookOpen className="h-6 w-6" />
            </div>
            <span className="mt-3 text-xs font-medium text-muted-foreground">
              Publikasi Resmi — SD Negeri 2 Palapi
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          <LabelLink
            href={post.primaryCategory.href}
            label={post.primaryCategory.label}
          />
          {post.isPrototypeMock && <Badge variant="prototype">Fixture</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Calendar
            className="h-3.5 w-3.5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <time dateTime={post.publishedAt}>
            {formatDateWita(post.publishedAt)}
          </time>
        </div>

        <h3 className="mt-3 line-clamp-2 text-lg leading-snug font-bold text-foreground">
          <Link
            href={canonicalHref}
            className="rounded transition-colors group-hover:text-primary"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-sm font-semibold text-primary">
          <Link
            href={canonicalHref}
            aria-label={`Baca selengkapnya: ${post.title}`}
            className="inline-flex items-center gap-1.5 rounded py-1 transition-colors hover:text-primary-hover"
          >
            <span>Baca Selengkapnya</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </Card>
  );
}
