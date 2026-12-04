import { Network } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import { EmptyState } from "@/components/ui/feedback-state.tsx";
import {
  isStrictProductionRelease,
  ORGANIZATION_STRUCTURE_MOCK,
  SCHOOL_PROFILE,
} from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Struktur Organisasi",
  description: `Tata kelola dan struktur organisasi ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/profil/struktur-organisasi" },
};

export default function StrukturOrganisasiPage() {
  const isStrictProd = isStrictProductionRelease();

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Struktur Organisasi" },
        ]}
        badgeLabel="Tata Kelola"
        title="Struktur Organisasi Sekolah"
        description={`Susunan koordinasi dan tanggung jawab pelayanan pendidikan di ${SCHOOL_PROFILE.name}.`}
        isMockFixture={
          !isStrictProd && ORGANIZATION_STRUCTURE_MOCK.isMockFixture
        }
      />

      <Container className="py-10 sm:py-14">
        {isStrictProd && ORGANIZATION_STRUCTURE_MOCK.isMockFixture ? (
          <EmptyState
            title="Struktur organisasi tahun ajaran berjalan sedang diperbarui."
            description="Susunan pejabat struktural dan pembagian tugas akan dipublikasikan setelah SK resmi sekolah ditetapkan."
            actionLabel="Kembali ke Profil Sekolah"
            actionHref="/profil"
          />
        ) : (
          <div className="mx-auto max-w-4xl space-y-6">
            <Card className="border-decorative-gold/50 bg-gold-surface p-5 text-sm text-warning-text">
              {ORGANIZATION_STRUCTURE_MOCK.statusNote}
            </Card>

            <section aria-labelledby="hierarchy-heading" className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Network className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2
                  id="hierarchy-heading"
                  className="text-xl font-bold text-foreground"
                >
                  Daftar Hierarki &amp; Fungsi Jabatan
                </h2>
              </div>

              <ol className="space-y-4">
                {ORGANIZATION_STRUCTURE_MOCK.nodes.map((node, index) => (
                  <li key={node.role}>
                    <Card className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant={index === 0 ? "emerald" : "mint"}>
                          {node.role}
                        </Badge>
                        <span className="text-xs font-medium text-muted-foreground">
                          {node.holder}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
                        {node.responsibility}
                      </p>
                    </Card>
                  </li>
                ))}
              </ol>
            </section>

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
