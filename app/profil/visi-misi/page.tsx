import { CheckCircle2, Compass } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState } from "@/components/ui/feedback-state.tsx";
import {
  isStrictProductionRelease,
  SCHOOL_PROFILE,
  SCHOOL_VISION_MISSION_MOCK,
} from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Visi dan Misi",
  description: `Visi, misi, dan arah pendidikan ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/profil/visi-misi" },
};

export default function VisiMisiPage() {
  const isStrictProd = isStrictProductionRelease();

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Visi dan Misi" },
        ]}
        badgeLabel="Arah Pendidikan"
        title="Visi dan Misi Sekolah"
        description={`Landasan cita-cita dan langkah nyata ${SCHOOL_PROFILE.name} dalam menyelenggarakan layanan pendidikan dasar.`}
        isMockFixture={!isStrictProd && SCHOOL_VISION_MISSION_MOCK.isMockFixture}
      />

      <Container className="py-10 sm:py-14">
        {isStrictProd && SCHOOL_VISION_MISSION_MOCK.isMockFixture ? (
          <EmptyState
            title="Naskah resmi Visi dan Misi sedang dalam pengesahan."
            description={`Kutipan resmi Visi dan Misi ${SCHOOL_PROFILE.name} akan ditampilkan segera setelah dokumen pengesahan sekolah diterbitkan.`}
            actionLabel="Kembali ke Profil Sekolah"
            actionHref="/profil"
          />
        ) : (
          <div className="mx-auto max-w-4xl space-y-8">
            <Card className="border-decorative-gold/50 bg-gold-surface p-5 text-sm text-warning-text">
              {SCHOOL_VISION_MISSION_MOCK.statusNote}
            </Card>

            <Card className="bg-gradient-to-br from-surface via-surface to-accent/40 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">
                  Visi Sekolah
                </h2>
              </div>

              <blockquote className="mt-5 rounded-2xl border border-primary/20 bg-surface p-6 text-lg leading-relaxed font-semibold text-foreground">
                {SCHOOL_VISION_MISSION_MOCK.visionPlaceholder}
              </blockquote>
            </Card>

            <Card className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-foreground">
                Misi Sekolah
              </h2>
              <ul className="mt-5 space-y-4">
                {SCHOOL_VISION_MISSION_MOCK.missionPointsPlaceholder.map(
                  (point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3.5 rounded-xl bg-background/80 p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-relaxed text-foreground sm:text-base">
                        {point}
                      </span>
                    </li>
                  ),
                )}
              </ul>
            </Card>

            <div>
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
