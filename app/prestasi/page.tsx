import type { Metadata } from "next";
import { ArticleCard } from "@/components/blog/article-card.tsx";
import { CategoryPills } from "@/components/blog/category-pills.tsx";
import { PaginationControls } from "@/components/blog/pagination-controls.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState, ErrorState } from "@/components/ui/feedback-state.tsx";
import { CATEGORY_DEFINITIONS } from "@/data/labels.ts";
import { queryPostsByCategory } from "@/lib/blogger/queries.ts";

const category = CATEGORY_DEFINITIONS.prestasi;

export const metadata: Metadata = {
  title: category.label,
  description: category.description,
  alternates: { canonical: category.href },
};

interface PrestasiPageProps {
  searchParams: Promise<{ cursor?: string }>;
}

export default async function PrestasiPage({
  searchParams,
}: PrestasiPageProps) {
  const { cursor } = await searchParams;
  const outcome = await queryPostsByCategory("prestasi", { cursor });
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
        badgeLabel="Capaian Sekolah"
        title={category.label}
        description={category.description}
        isMockFixture={isFixture}
      />

      <Container className="py-10 sm:py-14">
        <CategoryPills activeSlug="prestasi" />

        {outcome.status === "error" ? (
          <ErrorState
            title="Prestasi belum dapat dimuat. Coba lagi."
            description={outcome.message}
          />
        ) : outcome.page.items.length === 0 ? (
          <EmptyState
            title="Belum ada dokumentasi prestasi yang diterbitkan."
            description="Capaian peserta didik, guru, dan sekolah yang telah diverifikasi akan ditampilkan di halaman ini."
            actionLabel="Lihat Semua Informasi"
            actionHref="/informasi"
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {outcome.page.items.map((post) => (
                <ArticleCard key={post.id} post={post} />
              ))}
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
