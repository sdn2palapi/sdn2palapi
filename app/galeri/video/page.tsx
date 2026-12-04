import { ExternalLink, Video } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState } from "@/components/ui/feedback-state.tsx";
import { MOCK_GALLERY_VIDEOS } from "@/data/mock-posts.ts";
import { SCHOOL_PROFILE } from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Galeri Video",
  description: `Galeri dokumentasi video resmi ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/galeri/video" },
};

export default function GaleriVideoPage() {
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
        description={`Kumpulan tautan dan tayangan video kegiatan yang telah diverifikasi oleh ${SCHOOL_PROFILE.name} (tanpa pemutaran otomatis).`}
        actions={
          <ButtonLink href="/galeri/foto" variant="secondary">
            ← Lihat Galeri Foto
          </ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        {MOCK_GALLERY_VIDEOS.length === 0 ? (
          <EmptyState
            title="Belum ada video resmi yang terdaftar."
            description="Tautan video YouTube resmi sekolah akan ditampilkan di halaman ini setelah daftar video terverifikasi disetujui pihak sekolah."
            actionLabel="Buka Galeri Foto"
            actionHref="/galeri/foto"
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {MOCK_GALLERY_VIDEOS.map((video) => (
              <Card key={video.id} className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                  <Video className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  {video.dateLabel}
                </p>
                <h2 className="mt-1 text-lg font-bold text-foreground">
                  {video.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {video.description}
                </p>
                {video.youtubeUrl && (
                  <div className="mt-5">
                    <ButtonLink
                      href={video.youtubeUrl}
                      variant="secondary"
                      external
                    >
                      <span>Tonton di YouTube</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
