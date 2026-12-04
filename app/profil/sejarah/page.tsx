import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState } from "@/components/ui/feedback-state.tsx";
import {
  isStrictProductionRelease,
  SCHOOL_HISTORY_MOCK,
  SCHOOL_PROFILE,
} from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Sejarah Sekolah",
  description: `Sejarah dan perkembangan ${SCHOOL_PROFILE.name} di Desa Palapi, Kecamatan Muara Uya.`,
  alternates: { canonical: "/profil/sejarah" },
};

export default function SejarahPage() {
  const isStrictProd = isStrictProductionRelease();

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Sejarah Sekolah" },
        ]}
        badgeLabel="Sejarah Institusi"
        title={`Sejarah ${SCHOOL_PROFILE.name}`}
        description={SCHOOL_HISTORY_MOCK.summary}
        isMockFixture={!isStrictProd && SCHOOL_HISTORY_MOCK.isMockFixture}
      />

      <Container className="py-10 sm:py-14">
        {isStrictProd && SCHOOL_HISTORY_MOCK.isMockFixture ? (
          <EmptyState
            title="Arsip sejarah lengkap sedang disiapkan."
            description={`Dokumen narasi sejarah resmi ${SCHOOL_PROFILE.name} sedang dalam tahap verifikasi akhir oleh pihak sekolah.`}
            actionLabel="Kembali ke Profil Sekolah"
            actionHref="/profil"
          />
        ) : (
        <div className="mx-auto max-w-3xl space-y-6">
          <Card className="border-decorative-gold/50 bg-gold-surface p-5 text-sm text-warning-text">
            <strong>Catatan Integritas Data:</strong> Tanggal pendirian dan
            kronologi historis rinci tidak dikarang tanpa dokumen arsip resmi.
            Kerangka narasi di bawah ini siap diisi dengan naskah sejarah resmi
            dari pihak {SCHOOL_PROFILE.name}.
          </Card>

          <ol className="relative space-y-6 border-l-2 border-primary/25 pl-6">
            {SCHOOL_HISTORY_MOCK.milestones.map((item) => (
              <li key={item.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-surface bg-primary"
                />
                <Card className="p-6">
                  <Badge variant="mint">{item.period}</Badge>
                  <h2 className="mt-3 text-xl font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.description}
                  </p>
                </Card>
              </li>
            ))}
          </ol>

          <div className="pt-4">
            <ButtonLink href="/profil" variant="secondary">
              ← Kembali ke Ringkasan Profil
            </ButtonLink>
          </div>
        </div>
        )}
      </Container>
    </div>
  );
}
