import { Clock, ExternalLink, Mail, MapPin, MessageSquare } from "lucide-react";
import type { Metadata } from "next";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { EditorialBanner } from "@/components/sections/editorial-banner.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { SCHOOL_PROFILE } from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Kontak Sekolah",
  description: `Informasi alamat, surat elektronik, dan peta lokasi resmi ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/kontak" },
};

const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=SD%20Negeri%202%20Palapi%2C%20Muara%20Uya%2C%20Kabupaten%20Tabalong&t=&z=15&ie=UTF8&iwloc=&output=embed";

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
        <div className="mb-8">
          <EditorialBanner
            eyebrow="CONNECT WITH US"
            title="Terhubung Lebih Dekat dengan Sekolah"
            tagline="Open Communication, Stronger Partnership."
            description="Kami terbuka untuk informasi pendaftaran murid, layanan administrasi orang tua, serta kolaborasi bersama masyarakat Desa Palapi."
            icon={<MessageSquare className="h-4 w-4" aria-hidden="true" />}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal className="h-full">
              <InteractiveGlow className="h-full">
                <Card className="flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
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
                  </div>

                  <div className="mt-8 border-t border-border/75 pt-5">
                    <ButtonLink
                      href={SCHOOL_PROFILE.mapsQueryUrl}
                      variant="primary"
                      external
                    >
                      <span>Buka Petunjuk Arah di Google Maps</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </Card>
              </InteractiveGlow>
            </Reveal>
          </div>

          {/* Peta Lokasi Interaktif */}
          <div className="lg:col-span-7">
            <Reveal staggerIndex={1} className="h-full">
              <Card className="flex h-full flex-col overflow-hidden p-3 sm:p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
                  <div>
                    <h2 className="font-heading text-lg font-bold text-foreground">
                      Peta Lokasi {SCHOOL_PROFILE.name}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {SCHOOL_PROFILE.village}, {SCHOOL_PROFILE.district},{" "}
                      {SCHOOL_PROFILE.regency}
                    </p>
                  </div>
                </div>

                <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-2xl border border-border bg-surface-muted sm:min-h-[400px]">
                  <iframe
                    title={`Peta lokasi ${SCHOOL_PROFILE.name}`}
                    src={MAPS_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[340px] w-full border-0 sm:min-h-[400px]"
                  />
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
}
