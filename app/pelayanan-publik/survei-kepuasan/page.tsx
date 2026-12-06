import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ClipboardList } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { getSurveyConfig } from "@/lib/public-service/catalog";

export const metadata: Metadata = {
  title: "Survei Kepuasan Masyarakat (SIKAP) | SD Negeri 2 Palapi",
  description:
    "Informasi instrumen 9 unsur Survei Kepuasan Masyarakat (SKM) SD Negeri 2 Palapi berdasarkan PermenPANRB 14/2017 dan status persiapan SIKAP.",
};

export default function SurveiKepuasanPage() {
  const survey = getSurveyConfig();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Survei Kepuasan" },
        ]}
        badgeLabel={`${survey.appName} • SKM 9 Unsur`}
        title="Survei Kepuasan Masyarakat (SKM)"
        description="Rancangan instrumen pengukuran persepsi pengguna layanan sekolah berdasarkan sembilan unsur PermenPANRB Nomor 14 Tahun 2017."
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-8">
          <ServiceStatusBanner
            title={`${survey.appName} (${survey.appFullName}) — Dalam Persiapan`}
            description="Pengumpulan survei daring belum dibuka untuk publik sebelum periode pengumpulan resmi, instrumen terkunci, kebijakan privasi anak, serta penyimpanan privat disiapkan."
          />

          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)]">
                  Instrumen Sembilan Unsur Pelayanan (U1–U9)
                </h2>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Acuan metodologi: {survey.methodologyRef}
                </p>
              </div>
              <Link
                href="/pelayanan-publik/indeks-kepuasan"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                Lihat Halaman Indeks Kepuasan (IKM)
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {survey.elements.map((el) => (
                <article
                  key={el.code}
                  className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[color:var(--primary)] px-2.5 py-0.5 text-xs font-bold text-white">
                      {el.code}
                    </span>
                    <h3 className="font-heading text-sm font-bold text-[color:var(--foreground)]">
                      {el.name}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--foreground)]/90">
                    {el.question}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {el.scaleLabels.map((label, idx) => (
                      <span
                        key={label}
                        className="rounded-full border border-[color:var(--border)] bg-[color:var(--background)] px-2.5 py-0.5 text-[11px] text-[color:var(--muted-foreground)]"
                      >
                        {idx + 1}: {label}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
            <p className="flex items-center gap-2 font-semibold text-[color:var(--foreground)]">
              <ClipboardList className="h-4 w-4 text-[color:var(--primary)]" />
              Prinsip Pelaksanaan SKM
            </p>
            <p className="mt-1">
              Pengisian SKM bersifat sukarela, tidak menjadi syarat memperoleh
              layanan, dan tidak mengumpulkan data sensitif seperti NIK atau
              NISN. SKM bukan pengganti kanal pengaduan darurat.
            </p>
          </div>

          <div>
            <Link
              href="/pelayanan-publik"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--primary)] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Pusat Pelayanan Publik
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
