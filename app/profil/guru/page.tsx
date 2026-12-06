import { UserCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { EditorialBanner } from "@/components/sections/editorial-banner.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState } from "@/components/ui/feedback-state.tsx";
import { isStrictProductionRelease, SCHOOL_PROFILE } from "@/data/school.ts";
import { TEACHERS_DIRECTORY } from "@/data/teachers.ts";

export const metadata: Metadata = {
  title: "Guru dan Tenaga Kependidikan",
  description: `Daftar pimpinan, pendidik, dan tenaga kependidikan ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/profil/guru" },
};

export default function GuruPage() {
  const isStrictProd = isStrictProductionRelease();
  const visibleTeachers = isStrictProd
    ? TEACHERS_DIRECTORY.filter((t) => !t.isMockFixture)
    : TEACHERS_DIRECTORY;
  const hasMockFixtures = visibleTeachers.some((t) => t.isMockFixture);

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Guru dan Tenaga Kependidikan" },
        ]}
        badgeLabel="Sumber Daya Manusia"
        title="Guru dan Tenaga Kependidikan"
        description={`Pimpinan, pendidik, dan tenaga administrasi yang mendampingi proses belajar mengajar di ${SCHOOL_PROFILE.name}.`}
        isMockFixture={!isStrictProd && hasMockFixtures}
      />

      <Container className="py-10 sm:py-14">
        <div className="mb-10">
          <EditorialBanner
            eyebrow="MEET OUR TEAM"
            title="Pendidik & Tenaga Kependidikan"
            tagline="Satu Visi, Satu Dedikasi, Untuk Generasi Masa Depan."
            description="Mengenal lebih dekat para pendidik dan tenaga kependidikan SD Negeri 2 Palapi yang membimbing, menginspirasi, dan melayani peserta didik setiap hari."
            icon={<Users className="h-4 w-4" aria-hidden="true" />}
            highlights={[
              { label: "Total GTK", value: `${visibleTeachers.length} Personel` },
              { label: "Pimpinan", value: "1 Kepala Sekolah" },
              { label: "Pendidik", value: "8 Guru" },
              { label: "Tendik", value: "1 Operator" },
            ]}
          />
        </div>

        {visibleTeachers.length === 0 ? (
          <EmptyState
            title="Direktori pendidik sedang dalam proses pembaruan resmi."
            description="Daftar nama dan potret berizin Guru serta Tenaga Kependidikan akan segera dipublikasikan setelah konfirmasi pihak sekolah."
            actionLabel="Kembali ke Profil Sekolah"
            actionHref="/profil"
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleTeachers.map((member, idx) => (
                <Reveal key={member.id} staggerIndex={idx % 4} className="h-full">
                  <InteractiveGlow className="h-full">
                    <Card
                      interactive
                      className="group flex h-full flex-col overflow-hidden"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-border bg-gradient-to-b from-accent/65 via-surface-muted to-surface">
                        {member.photoUrl ? (
                          <Image
                            src={member.photoUrl}
                            alt={`Potret resmi ${member.name}, ${member.role} ${SCHOOL_PROFILE.name}`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover object-top transition-transform duration-300 ease-[var(--ease-out-smooth)] group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary shadow-xs">
                              <UserCheck className="h-8 w-8" aria-hidden="true" />
                            </div>
                            <span className="mt-3 text-xs text-muted-foreground">
                              Potret Resmi
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex flex-wrap gap-1.5">
                          <Badge
                            variant={
                              member.group === "Pimpinan"
                                ? "emerald"
                                : member.group === "Tenaga Kependidikan"
                                  ? "gold"
                                  : "mint"
                            }
                          >
                            {member.group}
                          </Badge>
                        </div>
                        <h2 className="mt-3 font-heading text-base leading-snug font-extrabold text-foreground transition-colors group-hover:text-primary">
                          {member.name}
                        </h2>
                        <p className="mt-1 text-sm font-semibold text-primary">
                          {member.role}
                        </p>
                        {member.nipLabel && (
                          <p className="mt-2 border-t border-border/70 pt-2 text-xs font-medium text-muted-foreground">
                            {member.nipLabel}
                          </p>
                        )}
                      </div>
                    </Card>
                  </InteractiveGlow>
                </Reveal>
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
