import { ArrowRight, Camera, Images, Video } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { EditorialBanner } from "@/components/sections/editorial-banner.tsx";
import { GalleryLightbox } from "@/components/sections/gallery-lightbox.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { MOCK_GALLERY_PHOTOS } from "@/data/mock-posts.ts";
import { SCHOOL_PROFILE } from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Galeri Kegiatan",
  description: `Dokumentasi foto dan video kegiatan ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/galeri" },
};

export default function GaleriHubPage() {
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
        isMockFixture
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

        <section aria-labelledby="recent-photos-heading" className="mt-12">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2
              id="recent-photos-heading"
              className="text-2xl font-bold text-foreground"
            >
              Sorotan Foto Kegiatan
            </h2>
            <Link
              href="/galeri/foto"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Lihat Semua Foto →
            </Link>
          </div>

          <GalleryLightbox items={MOCK_GALLERY_PHOTOS.slice(0, 3)} />
        </section>
      </Container>
    </div>
  );
}
