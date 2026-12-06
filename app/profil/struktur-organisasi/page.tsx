import { ArrowDown, ArrowLeftRight, Network, UserRound, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { MotionSpotlight } from "@/components/motion/motion-spotlight.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { EditorialBanner } from "@/components/sections/editorial-banner.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ButtonLink } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import organizationData from "@/data/organization.json" with { type: "json" };
import { SCHOOL_PROFILE } from "@/data/school.ts";
import { TEACHERS_DIRECTORY } from "@/data/teachers.ts";
import type { TeacherMember } from "@/types/portal.ts";

interface OrganizationUnit {
  id: string;
  roleTitle: string;
  category: string;
  reportsTo: string | null;
  partnerWith?: string;
  memberId: string | null;
  holderFallback?: string;
  responsibility: string;
  additionalResponsibilities: string[];
}

interface OrganizationSchema {
  hero: {
    badge: string;
    title: string;
    description: string;
  };
  reportingNote: string;
  units: OrganizationUnit[];
  teachingMemberIds: string[];
}

const orgData = organizationData as OrganizationSchema;

export const metadata: Metadata = {
  title: "Struktur Organisasi",
  description: `Tata kelola dan struktur organisasi ${SCHOOL_PROFILE.name}.`,
  alternates: { canonical: "/profil/struktur-organisasi" },
};

function buildMemberLookup(): Map<string, TeacherMember> {
  return new Map(TEACHERS_DIRECTORY.map((m) => [m.id, m]));
}

export default function StrukturOrganisasiPage() {
  const memberById = buildMemberLookup();

  // Hitung seluruh tanggung jawab tambahan per memberId secara dinamis (mendukung rangkap tugas tanpa duplikasi profil)
  const rolesByMemberId = new Map<string, string[]>();
  for (const unit of orgData.units) {
    if (!unit.memberId) continue;
    const list = rolesByMemberId.get(unit.memberId) ?? [];
    list.push(unit.roleTitle, ...unit.additionalResponsibilities);
    rolesByMemberId.set(unit.memberId, Array.from(new Set(list)));
  }

  const topUnit =
    orgData.units.find((u) => u.id === "kepala-sekolah") ?? orgData.units[0];
  const committeeUnit = orgData.units.find(
    (u) => u.partnerWith === topUnit?.id || u.id === "komite-sekolah",
  );
  const unitTitleById = new Map(orgData.units.map((u) => [u.id, u.roleTitle]));
  const subordinateUnits = orgData.units.filter(
    (u) => u.id !== topUnit?.id && u.id !== committeeUnit?.id,
  );

  const teachingMembers = orgData.teachingMemberIds
    .map((id) => memberById.get(id))
    .filter((m): m is TeacherMember => Boolean(m));

  const topMember = topUnit?.memberId
    ? memberById.get(topUnit.memberId)
    : undefined;

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil", href: "/profil" },
          { label: "Struktur Organisasi" },
        ]}
        badgeLabel={orgData.hero.badge}
        title={orgData.hero.title}
        description={orgData.hero.description}
      />

      <Container className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl space-y-10">
          <EditorialBanner
            eyebrow="LEADERSHIP & GOVERNANCE"
            title="Tata Kelola & Sinergi Sekolah"
            tagline="Bersama Melayani, Menuntun, dan Menginspirasi."
            description="Pembagian peran kepemimpinan, kemitraan komite, pengelolaan dana pendidikan, kegiatan ekstrakurikuler, dan layanan administrasi sekolah."
            icon={<Network className="h-4 w-4" aria-hidden="true" />}
          />

          {/* Baris Pimpinan & Komite Sekolah Bersebelahan */}
          {topUnit && (
            <section aria-labelledby="pimpinan-chart-heading">
              <Reveal>
                <div className="mb-5 flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-primary uppercase">
                  <Network className="h-4 w-4" aria-hidden="true" />
                  <h2 id="pimpinan-chart-heading">
                    Pimpinan &amp; Garis Koordinasi
                  </h2>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-0">
                  {/* Kepala Sekolah */}
                  <div className="lg:col-span-7">
                    <MotionSpotlight className="h-full rounded-[24px]">
                      <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-[24px] bg-gradient-to-br from-panel-from via-panel-via to-deep p-6 text-white shadow-[var(--shadow-soft)] sm:p-8">
                        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
                          <div className="relative h-28 w-22 shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-white/10">
                            {topMember?.photoUrl ? (
                              <Image
                                src={topMember.photoUrl}
                                alt={`Potret ${topMember.name}, ${topUnit.roleTitle}`}
                                fill
                                sizes="96px"
                                className="object-cover object-top"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center">
                                <UserRound
                                  className="h-8 w-8 text-on-deep-accent"
                                  aria-hidden="true"
                                />
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <span className="inline-flex rounded-full bg-on-deep-accent px-3 py-1 text-xs font-extrabold text-deep">
                              {topUnit.roleTitle}
                            </span>
                            <h3 className="mt-2 font-heading text-xl font-extrabold text-white sm:text-2xl">
                              {topMember?.name ?? topUnit.holderFallback}
                            </h3>
                            {topMember?.nipLabel && (
                              <p className="mt-0.5 text-xs font-medium text-on-deep-muted">
                                {topMember.nipLabel}
                              </p>
                            )}
                            <p className="mt-2.5 text-sm leading-relaxed text-on-deep">
                              {topUnit.responsibility}
                            </p>
                          </div>
                        </div>
                      </div>
                    </MotionSpotlight>
                  </div>

                  {/* Garis Koordinasi Horizontal Kepala Sekolah <-> Komite */}
                  {committeeUnit && (
                    <>
                      <div
                        aria-hidden="true"
                        className="flex items-center justify-center lg:col-span-1"
                      >
                        <div className="flex items-center gap-1 text-primary/70">
                          <span className="hidden h-0.5 w-5 border-t-2 border-dashed border-primary/50 lg:block" />
                          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 bg-accent text-primary">
                            <ArrowLeftRight className="h-4 w-4" />
                          </span>
                          <span className="hidden h-0.5 w-5 border-t-2 border-dashed border-primary/50 lg:block" />
                        </div>
                      </div>

                      {/* Komite Sekolah di Sebelah Kepala Sekolah */}
                      <div className="lg:col-span-4">
                        <InteractiveGlow className="h-full">
                          <Card
                            interactive
                            className="flex h-full flex-col justify-center border-dashed border-primary/35 bg-gradient-to-br from-surface via-surface to-accent/35 p-6"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <Badge variant="gold">{committeeUnit.category}</Badge>
                              <span className="text-[11px] font-semibold text-muted-foreground">
                                Mitra Sejajar
                              </span>
                            </div>
                            <h3 className="mt-3 font-heading text-xl font-extrabold text-foreground">
                              {committeeUnit.roleTitle}
                            </h3>
                            <p className="mt-1 text-xs font-semibold text-primary">
                              {committeeUnit.holderFallback}
                            </p>
                            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                              {committeeUnit.responsibility}
                            </p>
                          </Card>
                        </InteractiveGlow>
                      </div>
                    </>
                  )}
                </div>

                {/* Konektor Garis Pelaporan ke Bawah */}
                <div
                  aria-hidden="true"
                  className="flex flex-col items-center py-2 lg:w-7/12"
                >
                  <div className="h-7 w-0.5 bg-primary/35" />
                  <ArrowDown className="h-4 w-4 text-primary/70" />
                </div>
              </Reveal>
            </section>
          )}

          {/* Unit Manajerial, Keuangan, Koordinator & Tendik */}
          <section aria-labelledby="units-heading" className="space-y-5">
            <h2 id="units-heading" className="sr-only">
              Unit Keuangan, Koordinator Bidang, dan Tenaga Kependidikan
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {subordinateUnits.map((unit, idx) => {
                const member = unit.memberId
                  ? memberById.get(unit.memberId)
                  : undefined;
                const parentLabel = unit.reportsTo
                  ? unitTitleById.get(unit.reportsTo)
                  : null;
                const assignedRoles = unit.memberId
                  ? (rolesByMemberId.get(unit.memberId) ?? [])
                  : [];

                return (
                  <Reveal key={unit.id} staggerIndex={idx % 3} className="h-full">
                    <InteractiveGlow className="h-full">
                      <Card
                        interactive
                        className="flex h-full flex-col justify-between p-5 sm:p-6"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <Badge
                              variant={
                                unit.category === "Tenaga Kependidikan"
                                  ? "emerald"
                                  : unit.category === "Pengelolaan Keuangan"
                                    ? "gold"
                                    : "mint"
                              }
                            >
                              {unit.category}
                            </Badge>
                            {parentLabel && (
                              <span className="text-[11px] font-medium text-muted-foreground">
                                Koordinasi: {parentLabel}
                              </span>
                            )}
                          </div>

                          <h3 className="mt-3 font-heading text-lg font-extrabold text-foreground">
                            {unit.roleTitle}
                          </h3>

                          <div className="mt-3 flex items-center gap-3 rounded-xl border border-border/80 bg-surface-muted/50 p-3">
                            <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg border border-border/60 bg-surface">
                              {member?.photoUrl ? (
                                <Image
                                  src={member.photoUrl}
                                  alt={`Potret ${member.name}`}
                                  fill
                                  sizes="52px"
                                  className="object-cover object-top"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-primary">
                                  <UserRound
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                  />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-heading text-sm font-bold text-foreground">
                                {member?.name ??
                                  unit.holderFallback ??
                                  "Menunggu Penetapan"}
                              </p>
                              <p className="truncate text-xs text-muted-foreground">
                                {member?.role ?? "Penugasan Tata Kelola"}
                              </p>
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                            {unit.responsibility}
                          </p>
                        </div>

                        {assignedRoles.length > 1 && (
                          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
                            {assignedRoles.map((r) => (
                              <span
                                key={r}
                                className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-primary"
                              >
                                {r}
                              </span>
                            ))}
                          </div>
                        )}
                      </Card>
                    </InteractiveGlow>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Dewan Guru (Mengambil langsung dari Direktori GTK tanpa duplikasi) */}
          <section aria-labelledby="dewan-guru-heading" className="space-y-5">
            <Reveal>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <Badge variant="mint">Tenaga Pendidik</Badge>
                  <h2
                    id="dewan-guru-heading"
                    className="mt-2 flex items-center gap-2 text-2xl font-bold text-foreground"
                  >
                    <Users className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span>Dewan Guru SD Negeri 2 Palapi</span>
                  </h2>
                </div>
                <Link
                  href="/profil/guru"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Lihat Direktori GTK Lengkap →
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {teachingMembers.map((teacher, idx) => {
                const extraRoles = rolesByMemberId.get(teacher.id) ?? [];
                return (
                  <Reveal
                    key={teacher.id}
                    staggerIndex={idx % 4}
                    className="h-full"
                  >
                    <InteractiveGlow className="h-full">
                      <Card
                        interactive
                        className="flex h-full items-center gap-3.5 p-4"
                      >
                        <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-xl border border-border bg-surface-muted">
                          {teacher.photoUrl ? (
                            <Image
                              src={teacher.photoUrl}
                              alt={`Potret ${teacher.name}, ${teacher.role}`}
                              fill
                              sizes="64px"
                              className="object-cover object-top"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-primary">
                              <UserRound
                                className="h-5 w-5"
                                aria-hidden="true"
                              />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="line-clamp-2 font-heading text-sm leading-snug font-extrabold text-foreground">
                            {teacher.name}
                          </p>
                          <p className="mt-0.5 text-xs font-semibold text-primary">
                            {teacher.role}
                          </p>
                          {extraRoles.length > 0 && (
                            <p className="mt-1 text-[11px] text-muted-foreground">
                              + {extraRoles.join(", ")}
                            </p>
                          )}
                        </div>
                      </Card>
                    </InteractiveGlow>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <p className="text-center text-xs text-muted-foreground">
            {orgData.reportingNote}
          </p>

          <div>
            <ButtonLink href="/profil" variant="secondary">
              ← Kembali ke Ringkasan Profil
            </ButtonLink>
          </div>
        </div>
      </Container>
    </div>
  );
}
