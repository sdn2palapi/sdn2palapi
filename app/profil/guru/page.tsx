import { UserCheck } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState } from "@/components/ui/feedback-state.tsx";
import { isStrictProductionRelease, SCHOOL_PROFILE } from "@/data/school.ts";
import { TEACHERS_DIRECTORY_MOCK } from "@/data/teachers.ts";

export const metadata: Metadata = {
  title: "Guru dan Tenaga Kependidikan",
  description: `Daftar pendidik dan tenaga kependidikan ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/profil/guru" },
};

export default function GuruPage() {
  const isStrictProd = isStrictProductionRelease();
  const visibleTeachers = isStrictProd
    ? TEACHERS_DIRECTORY_MOCK.filter((t) => !t.isMockFixture)
    : TEACHERS_DIRECTORY_MOCK;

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
        description={`Pendidik dan tenaga administrasi yang mendampingi proses belajar mengajar di ${SCHOOL_PROFILE.name}.`}
        isMockFixture={!isStrictProd}
      />

      <Container className="py-10 sm:py-14">
        {visibleTeachers.length === 0 ? (
          <EmptyState
            title="Direktori pendidik sedang dalam proses pembaruan resmi."
            description="Daftar nama dan potret berizin Guru serta Tenaga Kependidikan akan segera dipublikasikan setelah konfirmasi pihak sekolah."
            actionLabel="Kembali ke Profil Sekolah"
            actionHref="/profil"
          />
        ) : (
          <>
            <Card className="mb-8 border-decorative-gold/50 bg-gold-surface p-5 text-sm text-warning-text">
              <strong>Perlindungan Privasi &amp; Keakuratan Data:</strong> Nama
              lengkap dan foto potret pendidik akan ditampilkan setelah daftar
              resmi berizin diterima dari sekolah. Data sensitif seperti NIK,
              alamat pribadi, atau nomor telepon pribadi tidak dipublikasikan.
            </Card>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {visibleTeachers.map((member) => (
                <Card key={member.id} className="flex flex-col overflow-hidden">
                  <div className="flex aspect-[4/4] flex-col items-center justify-center border-b border-border bg-gradient-to-b from-surface-muted to-accent/40 p-6 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary shadow-xs">
                      <UserCheck className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <span className="mt-3 text-xs text-muted-foreground">
                      Bingkai Potret Berizin
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap gap-1.5">
                      <Badge variant="mint">{member.group}</Badge>
                      {member.isMockFixture && (
                        <Badge variant="prototype">Fixture</Badge>
                      )}
                    </div>
                    <h2 className="mt-3 text-base font-bold text-foreground">
                      {member.role}
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {member.name}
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
