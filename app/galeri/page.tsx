import { ArrowRight, Camera, Images, Video } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BentoPhotoGallery } from "@/components/sections/bento-photo-gallery.tsx";
import { EditorialBanner } from "@/components/sections/editorial-banner.tsx";
import { GalleryLightbox } from "@/components/sections/gallery-lightbox.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState } from "@/components/ui/feedback-state.tsx";
import { buildBentoGalleryAlbums } from "@/data/gallery-albums.ts";
import { MOCK_GALLERY_PHOTOS } from "@/data/mock-posts.ts";
import { isStrictProductionRelease, SCHOOL_PROFILE } from "@/data/school.ts";
import {
  queryPostsByCategory,
  queryPublicPosts,
} from "@/lib/blogger/queries.ts";
import type { GalleryPhotoItem } from "@/types/portal.ts";

export const metadata: Metadata = {
  title: "Galeri Kegiatan",
  description: `Dokumentasi foto dan video kegiatan ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/galeri" },
};

export default async function GaleriHubPage() {
  const isStrictProd = isStrictProductionRelease();
  const [galeriOutcome, latestOutcome, prestasiOutcome] = await Promise.all([
    queryPostsByCategory("galeri-foto", { pageSize: 12 }),
    queryPublicPosts({ pageSize: 12 }),
    queryPostsByCategory("prestasi", { pageSize: 4 }),
  ]);

  const galeriPosts =
    galeriOutcome.status === "ok" && galeriOutcome.dataSource === "live"
      ? galeriOutcome.page.items
      : [];
  const latestPosts =
    latestOutcome.status === "ok" && latestOutcome.dataSource === "live"
      ? latestOutcome.page.items
      : [];
  const prestasiPosts =
    prestasiOutcome.status === "ok" && prestasiOutcome.dataSource === "live"
      ? prestasiOutcome.page.items
      : [];

  // Gabungkan artikel Galeri Foto + artikel terbaru yang memiliki foto untuk Sorotan Foto Kegiatan
  const mergedPhotoPosts = [...galeriPosts];
  const seenIds = new Set(mergedPhotoPosts.map((p) => p.id));
  for (const post of latestPosts) {
    if (!seenIds.has(post.id) && post.thumbnailUrl) {
      mergedPhotoPosts.push(post);
      seenIds.add(post.id);
    }
  }

  const livePhotoItems: GalleryPhotoItem[] = mergedPhotoPosts
    .slice(0, 6)
    .map((post) => ({
      id: post.id,
      title: post.title,
      caption: post.excerpt,
      dateLabel: new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Makassar",
      }).format(new Date(post.publishedAt)),
      categoryLabel: post.primaryCategory.label,
      thumbnailUrl: post.thumbnailUrl ?? undefined,
      postHref: `/${post.slug}`,
      isMockFixture: false,
    }));

  const photosToDisplay =
    livePhotoItems.length > 0
      ? livePhotoItems
      : isStrictProd
        ? []
        : MOCK_GALLERY_PHOTOS.slice(0, 6);

  const bentoAlbums = buildBentoGalleryAlbums([
    ...galeriPosts,
    ...latestPosts,
    ...prestasiPosts,
  ]);

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Galeri Kegiatan" },
        ]}
        badgeLabel="Dokumentasi Visual"
        title="Galeri Kegiatan Sekolah"
        description={`Dokumentasi pembelajaran, pembiasaan positif, dan kegiatan resmi di lingkungan ${SCHOOL_PROFILE.name}.`}
        isMockFixture={livePhotoItems.length === 0 && !isStrictProd}
      />

      <Container className="py-10 sm:py-14">
        <div className="mb-8">
          <EditorialBanner
            eyebrow="SCHOOL MOMENTS"
            title="Rekam Jejak Kebersamaan & Prestasi"
            tagline="Every Moment Tells a Story of Growth."
            description="Kumpulan dokumentasi aktivitas belajar, pembiasaan karakter, upacara, dan momen berharga warga SD Negeri 2 Palapi."
            icon={<Camera className="h-4 w-4" aria-hidden="true" />}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card interactive className="flex flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                <Images className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-foreground">
                <Link href="/galeri/foto" className="hover:text-primary">
                  Galeri Foto Kegiatan
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Album dokumentasi kegiatan belajar, upacara bendera, dan acara
                kebersamaan warga sekolah dengan fitur pratinjau penuh
                (lightbox).
              </p>
            </div>
            <div className="mt-6">
              <ButtonLink href="/galeri/foto" variant="primary">
                <span>Buka Galeri Foto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Card>

          <Card interactive className="flex flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                <Video className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-foreground">
                <Link href="/galeri/video" className="hover:text-primary">
                  Galeri Video Resmi
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Kumpulan video kegiatan resmi dan profil sekolah melalui kanal
                video yang telah disetujui pihak sekolah.
              </p>
            </div>
            <div className="mt-6">
              <ButtonLink href="/galeri/video" variant="secondary">
                <span>Buka Galeri Video</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Card>
        </div>

        {/* Album Bento Kegiatan */}
        <section aria-labelledby="bento-albums-heading" className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="bento-albums-heading"
                className="text-2xl font-bold text-foreground"
              >
                Potret Kegiatan Sekolah
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Setiap momen, sebuah cerita — klik kartu untuk pratinjau penuh
                atau buka halaman album terkait.
              </p>
            </div>
            <Link
              href="/galeri/foto"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Lihat Semua Foto →
            </Link>
          </div>

          <BentoPhotoGallery albums={bentoAlbums} />
        </section>

        {/* Sorotan Foto Kegiatan Terhubung ke Blogger */}
        <section aria-labelledby="recent-photos-heading" className="mt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2
                id="recent-photos-heading"
                className="text-2xl font-bold text-foreground"
              >
                Sorotan Foto Kegiatan
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Dokumentasi terbaru yang terhubung langsung dengan artikel
                kegiatan SD Negeri 2 Palapi.
              </p>
            </div>
            <Link
              href="/galeri/foto"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Lihat Semua Foto →
            </Link>
          </div>

          {photosToDisplay.length === 0 ? (
            <EmptyState
              title="Belum ada sorotan foto yang dipublikasikan."
              description="Dokumentasi foto kegiatan sekolah akan tampil secara otomatis setelah diterbitkan di Blogger menggunakan label Galeri atau Foto."
              actionLabel="Lihat Berita Kegiatan"
              actionHref="/berita"
            />
          ) : (
            <GalleryLightbox items={photosToDisplay} />
          )}
        </section>
      </Container>
    </div>
  );
}
