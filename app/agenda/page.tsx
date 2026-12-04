import { ArrowRight, CalendarDays } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CategoryPills } from "@/components/blog/category-pills.tsx";
import { PaginationControls } from "@/components/blog/pagination-controls.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState, ErrorState } from "@/components/ui/feedback-state.tsx";
import { CATEGORY_DEFINITIONS } from "@/data/labels.ts";
import { formatDateWita } from "@/data/mock-posts.ts";
import { queryPostsByCategory } from "@/lib/blogger/queries.ts";

const category = CATEGORY_DEFINITIONS.agenda;

export const metadata: Metadata = {
  title: category.label,
  description: category.description,
  alternates: { canonical: category.href },
};

interface AgendaPageProps {
  searchParams: Promise<{ cursor?: string }>;
}

export default async function AgendaPage({ searchParams }: AgendaPageProps) {
  const { cursor } = await searchParams;
  const outcome = await queryPostsByCategory("agenda", { cursor });
  const isFixture =
    outcome.status === "ok" && outcome.dataSource === "development-fixture";

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Informasi", href: "/informasi" },
          { label: category.label },
        ]}
        badgeLabel="Kalender & Kegiatan"
        title={category.label}
        description={category.description}
        isMockFixture={isFixture}
      />

      <Container className="py-10 sm:py-14">
        <CategoryPills activeSlug="agenda" />

        {outcome.status === "error" ? (
          <ErrorState
            title="Agenda belum dapat dimuat. Coba lagi."
            description={outcome.message}
          />
        ) : outcome.page.items.length === 0 ? (
          <EmptyState
            title="Belum ada agenda kegiatan yang tercatat."
            description="Informasi agenda sekolah akan muncul di halaman ini apabila tersedia."
            actionLabel="Lihat Semua Informasi"
            actionHref="/informasi"
          />
        ) : (
          <>
            <div className="space-y-4">
              {outcome.page.items.map((post) => {
                const canonicalHref = `/post/${post.id}/${post.slug}`;
                return (
                  <Card
                    key={post.id}
                    interactive
                    className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                        <CalendarDays className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="mint">
                            Waktu Kegiatan:{" "}
                            {post.eventDateLabel ?? "Lihat isi artikel"}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Dipublikasikan: {formatDateWita(post.publishedAt)}
                          </span>
                        </div>

                        <h2 className="mt-2 text-lg font-bold text-foreground hover:text-primary sm:text-xl">
                          <Link href={canonicalHref}>{post.title}</Link>
                        </h2>

                        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <ButtonLink href={canonicalHref} variant="secondary">
                        <span>Rincian Kegiatan</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </Card>
                );
              })}
            </div>

            <PaginationControls
              basePath={category.href}
              currentCursor={cursor}
              nextPageToken={outcome.page.nextPageToken}
            />
          </>
        )}
      </Container>
    </div>
  );
}
