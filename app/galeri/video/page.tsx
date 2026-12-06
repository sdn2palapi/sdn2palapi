import { ArrowUpRight, Calendar, ExternalLink, Video } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState, ErrorState } from "@/components/ui/feedback-state.tsx";
import { formatDateWita } from "@/data/mock-posts.ts";
import { SCHOOL_PROFILE } from "@/data/school.ts";
import { queryPostsByCategory } from "@/lib/blogger/queries.ts";

export const metadata: Metadata = {
  title: "Galeri Video",
  description: `Galeri dokumentasi video resmi ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/galeri/video" },
};

export default async function GaleriVideoPage() {
  const outcome = await queryPostsByCategory("galeri-video", { pageSize: 12 });
  const liveVideos =
    outcome.status === "ok" && outcome.dataSource === "live"
      ? outcome.page.items
      : [];

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Galeri", href: "/galeri" },
          { label: "Galeri Video" },
        ]}
        badgeLabel="Dokumentasi Video"
        title="Galeri Video Resmi"
        description={`Dokumentasi video kegiatan ${SCHOOL_PROFILE.name} yang dipublikasikan melalui label Video di Blogger (tanpa pemutaran otomatis).`}
        actions={
          <ButtonLink href="/galeri/foto" variant="secondary">
            ← Lihat Galeri Foto
          </ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        {outcome.status === "error" ? (
          <ErrorState
            title="Galeri video belum dapat dimuat. Coba lagi."
            description={outcome.message}
          />
        ) : liveVideos.length === 0 ? (
          <EmptyState
            title="Belum ada video resmi yang dipublikasikan."
            description="Dokumentasi video sekolah akan tampil secara otomatis di halaman ini setelah artikel berlabel Video (disertai tautan/embed YouTube) diterbitkan di Blogger."
            actionLabel="Buka Galeri Foto"
            actionHref="/galeri/foto"
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {liveVideos.map((post, idx) => (
              <Reveal key={post.id} staggerIndex={idx % 2} className="h-full">
                <InteractiveGlow className="h-full">
                  <Card
                    interactive
                    className="flex h-full flex-col overflow-hidden"
                  >
                    {post.youtubeVideoId ? (
                      <div className="relative aspect-video w-full border-b border-border bg-surface-muted">
                        <iframe
                          title={post.title}
                          src={`https://www.youtube-nocookie.com/embed/${post.youtubeVideoId}`}
                          loading="lazy"
                          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      </div>
                    ) : post.thumbnailUrl ? (
                      <div className="relative aspect-video w-full border-b border-border bg-surface-muted">
                        <Image
                          src={post.thumbnailUrl}
                          alt={post.title}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-video flex-col items-center justify-center border-b border-border bg-gradient-to-br from-accent via-surface-muted to-surface-muted p-6 text-center">
                        <Video className="h-10 w-10 text-primary" aria-hidden="true" />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="mint">Video</Badge>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            {formatDateWita(post.publishedAt)}
                          </span>
                        </div>
                        <h2 className="mt-3 font-heading text-lg font-extrabold text-foreground">
                          <Link href={`/${post.slug}`} className="hover:text-primary">
                            {post.title}
                          </Link>
                        </h2>
                        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border/70 pt-4">
                        <ButtonLink href={`/${post.slug}`} variant="primary">
                          <span>Baca Detail</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </ButtonLink>
                        {post.youtubeVideoId && (
                          <ButtonLink
                            href={`https://www.youtube.com/watch?v=${post.youtubeVideoId}`}
                            variant="secondary"
                            external
                          >
                            <span>Tonton di YouTube</span>
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </ButtonLink>
                        )}
                      </div>
                    </div>
                  </Card>
                </InteractiveGlow>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
