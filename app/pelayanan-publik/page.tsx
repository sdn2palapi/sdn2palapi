import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpenCheck,
  Clock,
  Download,
  FileText,
  GitBranch,
  HeartHandshake,
  MessageSquareWarning,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { Reveal } from "@/components/motion/reveal";
import { MotionSpotlight } from "@/components/motion/motion-spotlight";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { ServiceCatalogExplorer } from "@/components/public-service/service-catalog-explorer";
import {
  getAllPublicServices,
  getComplaintServiceConfig,
  getServiceCategories,
  getServiceCulture,
  getSurveyConfig,
} from "@/lib/public-service/catalog";
import { PUBLIC_SERVICE_PORTAL_META } from "@/lib/public-service/config";
import digitalServicesData from "@/data/digital-services.json" with { type: "json" };

export const metadata: Metadata = {
  title: "Pusat Pelayanan Publik | SD Negeri 2 Palapi",
  description:
    "Portal informasi standar pelayanan publik (SP-01 hingga SP-18), Maklumat Pelayanan, Budaya PALAPI, alur SOP, pengaduan masyarakat, dan layanan digital SD Negeri 2 Palapi.",
};

const QUICK_MENU_LINKS = [
  {
    title: "Maklumat Pelayanan",
    description: "Komitmen tertulis penyelenggaraan layanan sekolah",
    href: "/pelayanan-publik/maklumat-pelayanan",
    icon: ShieldCheck,
  },
  {
    title: "Visi, Misi & Budaya PALAPI",
    description: "Nilai profesional, akuntabel, lugas, adil, peduli, inovatif",
    href: "/pelayanan-publik/visi-misi-moto",
    icon: HeartHandshake,
  },
  {
    title: "Katalog Standar (SP-01–18)",
    description: "Persyaratan, prosedur, dan produk 18 layanan sekolah",
    href: "/pelayanan-publik/standar-pelayanan",
    icon: BookOpenCheck,
  },
  {
    title: "Alur & SOP Pelayanan",
    description: "Diagram alur langkah setiap layanan",
    href: "/pelayanan-publik/alur-pelayanan",
    icon: GitBranch,
  },
  {
    title: "Jam Pelayanan",
    description: "Informasi jadwal operasional tatap muka & zona waktu WITA",
    href: "/pelayanan-publik/jam-pelayanan",
    icon: Clock,
  },
  {
    title: "Hak & Kewajiban",
    description: "Kepastian hak pemohon dan kewajiban penyelenggara",
    href: "/pelayanan-publik/hak-kewajiban",
    icon: Scale,
  },
  {
    title: "Bantuan Akses",
    description: "Alternatif luring dan layanan bagi kelompok rentan",
    href: "/pelayanan-publik/bantuan-akses",
    icon: Accessibility,
  },
  {
    title: "Pengaduan Masyarakat",
    description: "Kanal resmi SP4N-LAPOR!, Ombudsman, dan persiapan SAPAPA",
    href: "/pelayanan-publik/pengaduan",
    icon: MessageSquareWarning,
  },
  {
    title: "Survei & Indeks Kepuasan",
    description: "Instrumen 9 unsur SKM dan publikasi IKM (SIKAP)",
    href: "/pelayanan-publik/survei-kepuasan",
    icon: BarChart3,
  },
  {
    title: "Pusat Unduhan",
    description: "Dokumen resmi dan sertifikat publik SD Negeri 2 Palapi",
    href: "/pelayanan-publik/unduhan",
    icon: Download,
  },
];

export default function PublicServicePortalPage() {
  const services = getAllPublicServices();
  const categories = getServiceCategories();
  const culture = getServiceCulture();
  const complaint = getComplaintServiceConfig();
  const survey = getSurveyConfig();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik" },
        ]}
        badgeLabel="Pusat Pelayanan Publik"
        title="Pusat Pelayanan Publik SD Negeri 2 Palapi"
        description="Informasi terpadu standar pelayanan sekolah, maklumat, alur prosedur, layanan digital, serta kanal pengaduan dan kepuasan masyarakat."
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-10">
          {/* Heritage Hero Banner */}
          <Reveal>
            <MotionSpotlight className="rounded-3xl bg-gradient-to-br from-[#6F1423] via-[#8B1A2B] to-[#54101B] p-6 text-white shadow-lg sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-3">
                  <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-[#FBF0C9]">
                    <Award className="h-3.5 w-3.5" />
                    {PUBLIC_SERVICE_PORTAL_META.institutionalTagline}
                  </p>
                  <h2 className="font-heading text-2xl font-extrabold leading-tight sm:text-3xl">
                    “{culture.motto}”
                  </h2>
                  <p className="text-sm leading-relaxed text-white/90 sm:text-base">
                    {culture.vision}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/pelayanan-publik/maklumat-pelayanan"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FBF0C9] px-4 py-2.5 text-sm font-bold text-[#6F1423] transition-transform hover:-translate-y-0.5"
                  >
                    <FileText className="h-4 w-4" />
                    Baca Maklumat Pelayanan
                  </Link>
                  <Link
                    href="/pelayanan-publik/pengaduan"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    Kanal Pengaduan
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </MotionSpotlight>
          </Reveal>

          <ServiceStatusBanner />

          {/* Quick Navigation Grid */}
          <section aria-labelledby="quick-nav-heading" className="space-y-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="quick-nav-heading"
                  className="font-heading text-xl font-bold text-[color:var(--foreground)] sm:text-2xl"
                >
                  Menu Pusat Pelayanan Publik
                </h2>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Akses cepat ke seluruh dokumen informasi, prosedur, dan kanal
                  resmi sekolah.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {QUICK_MENU_LINKS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.href} staggerIndex={idx % 5}>
                    <Link
                      href={item.href}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[color:var(--primary)]/50 hover:shadow-md"
                    >
                      <div>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[color:var(--accent)] text-[color:var(--primary)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="mt-3 font-heading text-sm font-bold text-[color:var(--foreground)] group-hover:text-[color:var(--primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[color:var(--muted-foreground)]">
                          {item.description}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[color:var(--primary)]">
                        Buka halaman <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Service Catalog Explorer */}
          <section aria-labelledby="katalog-heading" className="space-y-4">
            <div>
              <h2
                id="katalog-heading"
                className="font-heading text-xl font-bold text-[color:var(--foreground)] sm:text-2xl"
              >
                Katalog 18 Standar Pelayanan (SP-01 – SP-18)
              </h2>
              <p className="text-sm text-[color:var(--muted-foreground)]">
                Telusuri jenis layanan, persyaratan usulan, produk layanan, dan
                alternatif akses tatap muka.
              </p>
            </div>
            <ServiceCatalogExplorer
              services={services}
              categories={categories}
            />
          </section>

          {/* Integrated Digital Services */}
          <section aria-labelledby="digital-heading" className="space-y-4">
            <div>
              <h2
                id="digital-heading"
                className="font-heading text-xl font-bold text-[color:var(--foreground)] sm:text-2xl"
              >
                Integrasi Layanan Digital Sekolah
              </h2>
              <p className="text-sm text-[color:var(--muted-foreground)]">
                Tautan portal digital sekolah yang telah terverifikasi serta
                status modul yang masih dalam tahap persiapan.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {digitalServicesData.schoolServices.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[color:var(--primary)] px-2.5 py-0.5 text-xs font-bold text-white">
                        {item.code}
                      </span>
                      <span className="rounded-full bg-[color:var(--accent)] px-2.5 py-0.5 text-[11px] font-semibold text-[color:var(--primary)]">
                        {item.availability}
                      </span>
                    </div>
                    <h3 className="mt-3 font-heading text-lg font-bold text-[color:var(--foreground)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                      {item.description}
                    </p>
                  </div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--primary)] hover:underline"
                  >
                    Kunjungi {item.code}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>

            {/* SAPAPA & SIKAP Status Cards */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-[color:var(--foreground)]">
                    {complaint.appName} — {complaint.appFullName}
                  </h3>
                  <span className="rounded-full bg-[color:var(--accent)] px-2.5 py-0.5 text-xs font-semibold text-[color:var(--primary)]">
                    Dalam Persiapan
                  </span>
                </div>
                <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
                  Formulir pengaduan daring belum diaktifkan sambil menunggu
                  kesiapan infrastruktur privat dan penugasan petugas. Gunakan
                  kantor sekolah, SP4N-LAPOR!, atau Ombudsman RI.
                </p>
                <Link
                  href="/pelayanan-publik/pengaduan"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--primary)] hover:underline"
                >
                  Lihat Panduan Pengaduan <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-[color:var(--foreground)]">
                    {survey.appName} — {survey.appFullName}
                  </h3>
                  <span className="rounded-full bg-[color:var(--accent)] px-2.5 py-0.5 text-xs font-semibold text-[color:var(--primary)]">
                    Dalam Persiapan
                  </span>
                </div>
                <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
                  {survey.publishedResults === null
                    ? "Hasil survei belum tersedia untuk publikasi."
                    : "Hasil survei telah dipublikasikan."}
                </p>
                <Link
                  href="/pelayanan-publik/indeks-kepuasan"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--primary)] hover:underline"
                >
                  Lihat Informasi SKM & IKM{" "}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        </Container>
      </section>
    </>
  );
}
