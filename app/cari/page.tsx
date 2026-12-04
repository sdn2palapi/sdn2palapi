import type { Metadata } from "next";
import { ArticleCard } from "@/components/blog/article-card.tsx";
import { SearchForm } from "@/components/blog/search-form.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState, ErrorState } from "@/components/ui/feedback-state.tsx";
import { queryPublicPosts, querySearchPosts } from "@/lib/blogger/queries.ts";
import { mergeSearchWithLabelMatches } from "@/lib/landing-helpers.ts";

export const metadata: Metadata = {
  title: "Pencarian Informasi",
  description: "Pencarian berita, pengumuman, dan artikel SD Negeri 2 Palapi.",
  robots: {
    index: false,
    follow: false,
  },
};

interface CariPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function CariPage({ searchParams }: CariPageProps) {
  const { q } = await searchParams;
  const [outcome, recentOutcome] = await Promise.all([
    querySearchPosts(q),
    q && q.trim() ? queryPublicPosts({ pageSize: 24 }) : Promise.resolve(null),
  ]);
  const hasQuery = outcome.sanitizedQuery.length > 0;
  const isFixture =
    outcome.status === "ok" && outcome.dataSource === "development-fixture";
  const matchedItems =
    outcome.status === "ok"
      ? mergeSearchWithLabelMatches(
          outcome.items,
          recentOutcome?.status === "ok" ? recentOutcome.page.items : [],
          outcome.sanitizedQuery,
        )
      : [];

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pencarian Informasi" },
        ]}
        badgeLabel="Pencarian Konten"
        title="Cari Informasi Sekolah"
        description="Temukan pengumuman, berita kegiatan, atau artikel pendidikan berdasarkan kata kunci."
        isMockFixture={hasQuery && isFixture}
      />

      <Container className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <SearchForm initialQuery={outcome.sanitizedQuery} />
        </div>

        <div className="mt-10" aria-live="polite">
          {!hasQuery ? (
            <EmptyState
              title="Masukkan kata kunci untuk mulai mencari."
              description="Ketik kata kunci pada kolom pencarian di atas untuk menelusuri publikasi sekolah."
              actionLabel="Lihat Semua Informasi"
              actionHref="/informasi"
            />
          ) : outcome.status === "error" ? (
            <ErrorState
              title="Pencarian belum dapat dimuat. Coba lagi."
              description={outcome.message}
            />
          ) : matchedItems.length === 0 ? (
            <EmptyState
              title="Tidak ada hasil untuk kata kunci tersebut. Coba kata lain."
              description={`Kami tidak menemukan artikel yang cocok dengan "${outcome.sanitizedQuery}". Periksa ejaan atau gunakan kata kunci yang lebih umum.`}
              actionLabel="Buka Pusat Informasi"
              actionHref="/informasi"
            />
          ) : (
            <div>
              <p className="mb-6 text-sm font-medium text-muted-foreground">
                Menampilkan{" "}
                <strong className="text-foreground">
                  {matchedItems.length}
                </strong>{" "}
                hasil untuk kata kunci{" "}
                <strong className="text-foreground">
                  &ldquo;{outcome.sanitizedQuery}&rdquo;
                </strong>
                {outcome.wasTruncated
                  ? " (dipotong hingga 120 karakter)."
                  : "."}
              </p>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {matchedItems.map((post) => (
                  <ArticleCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
