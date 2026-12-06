import { Newspaper, Search } from "lucide-react";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/blog/article-card.tsx";
import { CategoryPills } from "@/components/blog/category-pills.tsx";
import { PaginationControls } from "@/components/blog/pagination-controls.tsx";
import { EditorialBanner } from "@/components/sections/editorial-banner.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState, ErrorState } from "@/components/ui/feedback-state.tsx";
import { SCHOOL_PROFILE } from "@/data/school.ts";
import { queryPublicPosts } from "@/lib/blogger/queries.ts";

export const metadata: Metadata = {
  title: "Pusat Informasi Sekolah",
  description: `Pusat informasi, berita, pengumuman, artikel pendidikan, agenda, dan prestasi ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/informasi" },
};

interface InformasiPageProps {
  searchParams: Promise<{ cursor?: string }>;
}

export default async function InformasiHubPage({
  searchParams,
}: InformasiPageProps) {
  const { cursor } = await searchParams;
  const outcome = await queryPublicPosts({ cursor });
  const isFixture =
    outcome.status === "ok" && outcome.dataSource === "development-fixture";

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Informasi" }]}
        badgeLabel="Pusat Publikasi"
        title="Pusat Informasi Sekolah"
        description="Seluruh kabar terbaru, pengumuman resmi, artikel pendidikan, agenda, dan capaian SD Negeri 2 Palapi yang diterbitkan melalui CMS Blogger."
        isMockFixture={isFixture}
        actions={
          <ButtonLink href="/cari" variant="secondary">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Cari Artikel</span>
          </ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="mb-8">
          <EditorialBanner
            eyebrow="INFORMATION HUB"
            title="Kabar Terkini & Ruang Literasi Sekolah"
            tagline="Transparan, Informatif, dan Terpercaya untuk Warga Sekolah."
            description="Ikuti pengumuman resmi, dokumentasi kegiatan belajar, artikel pendidikan, agenda sekolah, serta capaian prestasi peserta didik."
            icon={<Newspaper className="h-4 w-4" aria-hidden="true" />}
          />
        </div>

        <CategoryPills activeSlug="informasi" />

        {outcome.status === "error" ? (
          <ErrorState
            title="Informasi belum dapat dimuat. Coba lagi."
            description={outcome.message}
          />
        ) : outcome.page.items.length === 0 ? (
          <EmptyState
            title="Belum ada informasi yang diterbitkan."
            description="Saat ini belum terdapat publikasi yang tersedia pada pusat informasi."
            actionLabel="Kembali ke Beranda"
            actionHref="/"
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {outcome.page.items.map((post) => (
                <ArticleCard key={post.id} post={post} />
              ))}
            </div>

            <PaginationControls
              basePath="/informasi"
              currentCursor={cursor}
              nextPageToken={outcome.page.nextPageToken}
            />
          </>
        )}
      </Container>
    </div>
  );
}
