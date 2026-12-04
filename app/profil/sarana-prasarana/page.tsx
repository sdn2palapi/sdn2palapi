import { Building2 } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState } from "@/components/ui/feedback-state.tsx";
import {
  isStrictProductionRelease,
  SCHOOL_FACILITIES_MOCK,
  SCHOOL_PROFILE,
} from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Sarana dan Prasarana",
  description: `Fasilitas belajar dan sarana penunjang pendidikan di ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/profil/sarana-prasarana" },
};

export default function SaranaPrasaranaPage() {
  const isStrictProd = isStrictProductionRelease();
  const visibleFacilities = isStrictProd
    ? SCHOOL_FACILITIES_MOCK.filter((f) => !f.isMockFixture)
    : SCHOOL_FACILITIES_MOCK;

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Sarana dan Prasarana" },
        ]}
        badgeLabel="Fasilitas Sekolah"
        title="Sarana dan Prasarana"
        description={`Fasilitas ruang belajar dan lingkungan pendukung kegiatan peserta didik di ${SCHOOL_PROFILE.name}.`}
        isMockFixture={!isStrictProd}
      />

      <Container className="py-10 sm:py-14">
        {visibleFacilities.length === 0 ? (
          <EmptyState
            title="Inventaris sarana dan prasarana sedang dalam verifikasi."
            description="Dokumentasi foto dan rincian fasilitas sekolah akan ditampilkan setelah data terverifikasi dari sekolah tersedia."
            actionLabel="Kembali ke Profil Sekolah"
            actionHref="/profil"
          />
        ) : (
          <>
            <Card className="mb-8 border-decorative-gold/50 bg-gold-surface p-5 text-sm text-warning-text">
              <strong>Catatan Verifikasi Fasilitas:</strong> Sesuai pedoman UX,
              portal tidak mengklaim jumlah ruang atau fasilitas yang belum
              diverifikasi. Foto dokumentasi asli dan rincian kondisi sarpras
              akan dimuat setelah konfirmasi inventaris sekolah.
            </Card>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleFacilities.map((facility) => (
                <Card
                  key={facility.id}
                  className="flex flex-col overflow-hidden"
                >
                  <div className="flex aspect-video flex-col items-center justify-center border-b border-border bg-surface-muted p-6 text-center">
                    <Building2
                      className="h-9 w-9 text-primary"
                      aria-hidden="true"
                    />
                    <span className="mt-2 text-xs text-muted-foreground">
                      {facility.statusLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2">
                      <Badge variant="mint">Fasilitas</Badge>
                      {facility.isMockFixture && (
                        <Badge variant="prototype">Fixture</Badge>
                      )}
                    </div>
                    <h2 className="mt-3 text-lg font-bold text-foreground">
                      {facility.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {facility.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-10">
              <ButtonLink href="/profil" variant="secondary">
                ← Kembali ke Ringkasan Profil
              </ButtonLink>
            </div>
          </>
        )}
      </Container>
    </div>
  );
}
