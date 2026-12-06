import {
  ArrowRight,
  Building2,
  Compass,
  History,
  Network,
  Quote,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { InteractiveGlow } from "@/components/motion/interactive-glow.tsx";
import { Reveal } from "@/components/motion/reveal.tsx";
import { EditorialBanner } from "@/components/sections/editorial-banner.tsx";
import { PageHeader } from "@/components/sections/page-header.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Container } from "@/components/ui/container.tsx";
import leadershipHistoryJson from "@/data/leadership-history.json" with { type: "json" };
import { SCHOOL_PROFILE, VERIFIED_SCHOOL_FACTS } from "@/data/school.ts";

export const metadata: Metadata = {
  title: "Profil Sekolah",
  description:
    "Profil resmi SD Negeri 2 Palapi: sejarah, visi dan misi, pendidik dan tenaga kependidikan, struktur organisasi, serta sarana prasarana.",
  alternates: { canonical: "/profil" },
};

const PROFILE_SUBPAGES = [
  {
    title: "Sambutan Kepala Sekolah",
    href: "/profil/sambutan",
    description:
      "Kata sambutan resmi Kepala Sekolah: berakar pada nilai, melangkah menuju masa depan.",
    icon: Quote,
  },
  {
    title: "Sejarah Sekolah",
    href: "/profil/sejarah",
    description: `Perjalanan SD Negeri 2 Palapi sejak 1984 dan riwayat ${leadershipHistoryJson.leaders.length} kepala sekolah yang mengabdi.`,
    icon: History,
  },
  {
    title: "Visi dan Misi",
    href: "/profil/visi-misi",
    description:
      "Arah cita-cita bersama, misi pembelajaran, dan komitmen pembentukan karakter peserta didik.",
    icon: Compass,
  },
  {
    title: "Guru dan Tenaga Kependidikan",
    href: "/profil/guru",
    description:
      "Direktori pimpinan sekolah, guru kelas, guru bidang studi, serta tenaga administrasi.",
    icon: Users,
  },
  {
    title: "Struktur Organisasi",
    href: "/profil/struktur-organisasi",
    description:
      "Susunan tata kelola dan pembagian peran tanggung jawab di lingkungan sekolah.",
    icon: Network,
  },
  {
    title: "Sarana dan Prasarana",
    href: "/profil/sarana-prasarana",
    description:
      "Gambaran ruang belajar, area kegiatan, dan fasilitas penunjang pembelajaran murid.",
    icon: Building2,
  },
];

export default function ProfilHubPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Profil" }]}
        badgeLabel="Identitas Institusi"
        title={`Profil ${SCHOOL_PROFILE.name}`}
        description={`${SCHOOL_PROFILE.name} adalah satuan pendidikan dasar negeri yang berlokasi di ${SCHOOL_PROFILE.village}, ${SCHOOL_PROFILE.district}, ${SCHOOL_PROFILE.regency}, ${SCHOOL_PROFILE.province}.`}
      />

      <Container className="py-10 sm:py-14">
        <div className="mb-8">
          <EditorialBanner
            eyebrow="OUR SCHOOL IDENTITY"
            title="Berakar pada Nilai, Melangkah Menuju Masa Depan"
            tagline="Rooted in Values. Ready for the Future."
            description={`Mengenal jati diri, perjalanan pengabdian, tata kelola, serta lingkungan belajar ${SCHOOL_PROFILE.name}.`}
            icon={<Building2 className="h-4 w-4" aria-hidden="true" />}
            highlights={[
              { label: "NPSN", value: SCHOOL_PROFILE.npsn },
              { label: "Akreditasi", value: "Peringkat B" },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_SCHOOL_FACTS.map((fact) => (
            <Card key={fact.label} className="p-5">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {fact.label}
              </p>
              <p className="mt-2 font-heading text-2xl font-extrabold text-primary">
                {fact.value}
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                {fact.note}
              </p>
            </Card>
          ))}
        </div>

        <section aria-labelledby="subpages-heading" className="mt-12">
          <h2
            id="subpages-heading"
            className="text-2xl font-bold text-foreground"
          >
            Telusuri Bagian Profil
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROFILE_SUBPAGES.map((sub, idx) => {
              const Icon = sub.icon;
              return (
                <Reveal key={sub.href} staggerIndex={idx} className="h-full">
                  <InteractiveGlow className="h-full">
                    <Card
                      interactive
                      className="group flex h-full flex-col justify-between p-6"
                    >
                      <div>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 text-lg font-bold text-foreground group-hover:text-primary">
                          <Link href={sub.href}>{sub.title}</Link>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {sub.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-border/70 pt-4">
                        <Link
                          href={sub.href}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                        >
                          <span>Buka Halaman</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </Card>
                  </InteractiveGlow>
                </Reveal>
              );
            })}
          </div>
        </section>

        <Reveal className="mt-12">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-bold text-foreground">
              Keterangan Satuan Pendidikan
            </h2>
            <dl className="mt-5 divide-y divide-border text-sm">
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-semibold text-muted-foreground">
                  Nama Resmi Sekolah
                </dt>
                <dd className="font-medium text-foreground sm:col-span-2">
                  {SCHOOL_PROFILE.name}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-semibold text-muted-foreground">NPSN</dt>
                <dd className="font-medium text-foreground sm:col-span-2">
                  {SCHOOL_PROFILE.npsn}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-semibold text-muted-foreground">
                  Jenjang / Status
                </dt>
                <dd className="font-medium text-foreground sm:col-span-2">
                  {SCHOOL_PROFILE.level} — {SCHOOL_PROFILE.ownershipStatus}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-semibold text-muted-foreground">Alamat</dt>
                <dd className="font-medium text-foreground sm:col-span-2">
                  {SCHOOL_PROFILE.address}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
                <dt className="font-semibold text-muted-foreground">
                  Akreditasi
                </dt>
                <dd className="font-medium text-foreground sm:col-span-2">
                  {SCHOOL_PROFILE.accreditationPublicRef}
                </dd>
              </div>
            </dl>
          </Card>
        </Reveal>
      </Container>
    </div>
  );
}
