import type { Metadata } from "next";
import { GalleryLightbox } from "@/components/sections/gallery-lightbox.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState } from "@/components/ui/feedback-state.tsx";
import { MOCK_GALLERY_PHOTOS } from "@/data/mock-posts.ts";
import { isStrictProductionRelease, SCHOOL_PROFILE } from "@/data/school.ts";
import { queryPostsByCategory } from "@/lib/blogger/queries.ts";
import type { GalleryPhotoItem } from "@/types/portal.ts";

export const metadata: Metadata = {
  title: "Galeri Foto",
  description: `Galeri foto kegiatan ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/galeri/foto" },
};

export default async function GaleriFotoPage() {
  const isStrictProd = isStrictProductionRelease();
  const galeriOutcome = await queryPostsByCategory("galeri-foto", {
    pageSize: 12,
  });

  const livePhotoPosts: GalleryPhotoItem[] =
    galeriOutcome.status === "ok" && galeriOutcome.dataSource === "live"
      ? galeriOutcome.page.items.map((post) => ({
          id: post.id,
          title: post.title,
          caption: post.excerpt,
          dateLabel: new Intl.DateTimeFormat("id-ID", {
            month: "long",
            year: "numeric",
            timeZone: "Asia/Makassar",
          }).format(new Date(post.publishedAt)),
          categoryLabel: "Galeri Foto",
          thumbnailUrl: post.thumbnailUrl ?? undefined,
          postHref: `/${post.slug}`,
          isMockFixture: false,
        }))
      : [];

  const photosToDisplay =
    livePhotoPosts.length > 0
      ? livePhotoPosts
      : isStrictProd
        ? []
        : MOCK_GALLERY_PHOTOS;

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Galeri", href: "/galeri" },
          { label: "Galeri Foto" },
        ]}
        badgeLabel="Dokumentasi Foto"
        title="Galeri Foto Kegiatan"
        description="Klik salah satu kartu dokumentasi untuk membuka pratinjau ukuran penuh. Gunakan tombol panah atau Escape pada papan ketik untuk bernavigasi."
        isMockFixture={livePhotoPosts.length === 0 && !isStrictProd}
        actions={
          <ButtonLink href="/galeri/video" variant="secondary">
            Lihat Galeri Video →
          </ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        <Card className="mb-8 border-decorative-gold/50 bg-gold-surface p-5 text-sm text-warning-text">
          <strong>Kebijakan Dokumentasi Anak:</strong> Hanya dokumentasi
          kegiatan yang telah memperoleh izin publikasi dari sekolah yang
          ditampilkan pada portal ini.
        </Card>

        {photosToDisplay.length === 0 ? (
          <EmptyState
            title="Belum ada album foto yang dipublikasikan."
            description="Dokumentasi foto kegiatan sekolah akan tampil secara otomatis setelah diterbitkan di Blogger menggunakan label Galeri atau Foto."
            actionLabel="Lihat Berita Kegiatan"
            actionHref="/berita"
          />
        ) : (
          <GalleryLightbox items={photosToDisplay} />
        )}
      </Container>
    </div>
  );
}
