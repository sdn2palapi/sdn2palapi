import { Clock, ExternalLink, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { SCHOOL_PROFILE } from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Kontak Sekolah",
  description: `Informasi alamat, surat elektronik, dan lokasi resmi ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/kontak" },
};

export default function KontakPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Kontak Sekolah" },
        ]}
        badgeLabel="Hubungi Kami"
        title={`Kontak ${SCHOOL_PROFILE.name}`}
        description="Kanal komunikasi dan informasi alamat resmi sekolah untuk keperluan orang tua, calon wali murid, maupun instansi mitra."
      />

      <Container className="py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                Informasi Alamat &amp; Kanal Resmi
              </h2>

              <dl className="mt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      Alamat Sekolah
                    </dt>
                    <dd className="mt-1 text-base font-medium text-foreground">
                      {SCHOOL_PROFILE.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      Surat Elektronik (Email)
                    </dt>
                    <dd className="mt-1 text-base font-medium text-primary">
                      <a
                        href={`mailto:${SCHOOL_PROFILE.email}`}
                        className="underline underline-offset-4 hover:text-primary-hover"
                      >
                        {SCHOOL_PROFILE.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      Waktu Layanan Tatap Muka
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-foreground">
                      {SCHOOL_PROFILE.serviceHours}
                    </dd>
                  </div>
                </div>
              </dl>
            </Card>
          </div>

          <div className="lg:col-span-5">
            <Card className="flex h-full flex-col justify-between bg-gradient-to-br from-surface via-surface to-surface-muted p-6 sm:p-8">
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  Petunjuk Peta Lokasi
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Demi menjaga kecepatan halaman dan privasi pengunjung (tanpa
                  memuat skrip pelacak pihak ketiga secara otomatis), peta
                  lokasi dibuka melalui tautan langsung ke Google Maps saat Anda
                  memilihnya.
                </p>
              </div>

              <div className="mt-8">
                <ButtonLink
                  href={SCHOOL_PROFILE.mapsQueryUrl}
                  variant="primary"
                  external
                >
                  <span>Buka Lokasi di Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
