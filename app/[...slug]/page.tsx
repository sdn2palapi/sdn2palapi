import { ArrowLeft, BookOpen, Calendar, Tag, User } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { ArticleCard } from "@/components/blog/article-card.tsx";
import { CopyLinkButton } from "@/components/blog/copy-link-button.tsx";
import { LabelLink } from "@/components/blog/label-link.tsx";
import { PostViewTracker } from "@/components/blog/post-view-tracker.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Breadcrumb } from "@/components/ui/breadcrumb.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Container } from "@/components/ui/container.tsx";
import { ErrorState } from "@/components/ui/feedback-state.tsx";
import { resolveLabelHref } from "@/data/labels.ts";
import { formatDateWita } from "@/data/mock-posts.ts";
import {
  queryPostDetailById,
  queryPostDetailBySlug,
  queryRelatedPosts,
  resolveCanonicalFromLegacyPath,
} from "@/lib/blogger/queries.ts";
import { parsePublicEnv } from "@/lib/env.ts";
import { sanitizeBloggerHtml } from "@/lib/security/sanitize-html.ts";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  serializeSafeJsonLd,
} from "@/lib/seo.ts";

interface CatchAllArticleRouteProps {
  params: Promise<{
    slug: string[];
  }>;
}

function isLegacyBloggerDatePath(segments: string[]): boolean {
  if (segments.length !== 3) return false;
  const [year, month, file] = segments;
  return (
    /^\d{4}$/.test(year ?? "") &&
    /^\d{2}$/.test(month ?? "") &&
    (file ?? "").toLowerCase().endsWith(".html")
  );
}

export async function generateMetadata({
  params,
}: CatchAllArticleRouteProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug.length !== 1 || !slug[0]) {
    return { title: "Halaman Tidak Ditemukan" };
  }

  const outcome = await queryPostDetailBySlug(slug[0]);

  if (outcome.status !== "ok") {
    return {
      title:
        outcome.status === "not_found"
          ? "Artikel Tidak Ditemukan"
          : "Memuat Artikel",
    };
  }

  const { post } = outcome;
  const canonicalPath = `/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      ...(post.updatedAt ? { modifiedTime: post.updatedAt } : {}),
      ...(post.thumbnailUrl ? { images: [{ url: post.thumbnailUrl }] } : {}),
    },
  };
}

export default async function CatchAllArticlePage({
  params,
}: CatchAllArticleRouteProps) {
  const { slug } = await params;

  // 0. URL lama portal: /post/[id]/[slug] -> 308 permanen ke /[slug]
  if (slug.length === 3 && slug[0] === "post" && slug[1]) {
    const legacyOutcome = await queryPostDetailById(slug[1]);
    if (legacyOutcome.status === "not_found") {
      notFound();
    }
    if (legacyOutcome.status === "error") {
      return (
        <Container className="py-12 sm:py-16">
          <div className="mx-auto max-w-2xl">
            <ErrorState
              title="Artikel belum dapat dimuat saat ini."
              description={legacyOutcome.message}
            />
            <div className="mt-6 text-center">
              <ButtonLink href="/informasi" variant="secondary">
                ← Kembali ke Pusat Informasi
              </ButtonLink>
            </div>
          </div>
        </Container>
      );
    }
    permanentRedirect(`/${legacyOutcome.post.slug}`);
  }

  // 1. URL Blogger lama: /YYYY/MM/judul-artikel.html -> 308 ke /[slug]
  if (isLegacyBloggerDatePath(slug)) {
    const legacyPath = `/${slug.join("/")}`;
    const destination = await resolveCanonicalFromLegacyPath(legacyPath);
    if (!destination) {
      notFound();
    }
    permanentRedirect(destination);
  }

  // 2. Hanya 1 segmen (/[slug]) yang valid sebagai halaman artikel canonical
  if (slug.length !== 1 || !slug[0]) {
    notFound();
  }

  const requestedSlug = slug[0];
  const outcome = await queryPostDetailBySlug(requestedSlug);

  if (outcome.status === "not_found") {
    notFound();
  }

  // Jangan pernah menyamakan outage API upstream dengan HTTP 404 (MASTER_PROMPT.md Section 5 & 7)
  if (outcome.status === "error") {
    return (
      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <ErrorState
            title="Artikel belum dapat dimuat saat ini."
            description={outcome.message}
          />
          <div className="mt-6 text-center">
            <ButtonLink href="/informasi" variant="secondary">
              ← Kembali ke Pusat Informasi
            </ButtonLink>
          </div>
        </div>
      </Container>
    );
  }

  const { post } = outcome;
  const canonicalPath = `/${post.slug}`;

  if (requestedSlug !== post.slug) {
    permanentRedirect(canonicalPath);
  }

  const safeHtml = sanitizeBloggerHtml(post.sanitizedHtml ?? "");
  const relatedPosts = await queryRelatedPosts(post, 2);
  const { NEXT_PUBLIC_SITE_URL } = parsePublicEnv();
  const breadcrumbs = [
    { label: "Beranda", href: "/" },
    { label: "Informasi", href: "/informasi" },
    {
      label: post.primaryCategory.label,
      href: post.primaryCategory.href,
    },
    { label: post.title },
  ];
  const articleJsonLd = buildArticleJsonLd(NEXT_PUBLIC_SITE_URL, post);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    NEXT_PUBLIC_SITE_URL,
    breadcrumbs,
  );

  return (
    <div className="py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSafeJsonLd(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeSafeJsonLd(breadcrumbJsonLd),
        }}
      />
      <Container>
        <div className="mx-auto max-w-3xl">
          <Breadcrumb items={breadcrumbs} />

          <article className="mt-6">
            <PostViewTracker postId={post.id} />
            <header>
              <div className="flex flex-wrap items-center gap-2">
                <LabelLink
                  href={post.primaryCategory.href}
                  label={post.primaryCategory.label}
                />
                {post.isPrototypeMock && (
                  <Badge variant="prototype">Fixture Pengembangan</Badge>
                )}
              </div>

              <h1 className="mt-4 text-[clamp(1.85rem,3.8vw,2.85rem)] leading-[1.15] font-extrabold tracking-tight text-foreground">
                {post.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-3.5 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  <time dateTime={post.publishedAt}>
                    Dipublikasikan {formatDateWita(post.publishedAt)}
                  </time>
                </span>

                {post.authorName && (
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>{post.authorName}</span>
                  </span>
                )}
              </div>
            </header>

            {post.thumbnailUrl ? (
              <figure className="relative mt-8 aspect-video w-full overflow-hidden rounded-[20px] border border-border bg-surface-muted">
                <Image
                  src={post.thumbnailUrl}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </figure>
            ) : (
              <figure className="mt-8 overflow-hidden rounded-[20px] border border-border bg-surface-muted">
                <div className="flex aspect-video flex-col items-center justify-center bg-gradient-to-br from-accent via-surface-muted to-surface-muted p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-primary shadow-xs">
                    <BookOpen className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="mt-3 font-heading text-base font-bold text-foreground">
                    {post.title}
                  </p>
                  <p className="mt-1 max-w-md text-xs text-muted-foreground">
                    Publikasi Resmi SD Negeri 2 Palapi
                  </p>
                </div>
              </figure>
            )}

            <div
              className="article-prose mt-8"
              dangerouslySetInnerHTML={{ __html: safeHtml }}
            />

            <footer className="mt-10 space-y-6 border-t border-border pt-6">
              {post.labels.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                    Label Blogger:
                  </span>
                  {post.labels.map((label) => (
                    <LabelLink
                      key={label}
                      href={resolveLabelHref(label)}
                      label={label}
                      variant="neutral"
                    />
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-surface-muted/70 p-4 sm:px-5">
                <ButtonLink href="/informasi" variant="ghost">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Pusat Informasi</span>
                </ButtonLink>

                <CopyLinkButton canonicalPath={canonicalPath} />
              </div>
            </footer>
          </article>
        </div>

        {relatedPosts.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="mx-auto mt-14 max-w-5xl border-t border-border pt-12"
          >
            <h2
              id="related-heading"
              className="text-2xl font-bold text-foreground"
            >
              Informasi Terkait Lainnya
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedPosts.map((related) => (
                <ArticleCard key={related.id} post={related} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
