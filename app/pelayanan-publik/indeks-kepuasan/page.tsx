import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BarChart3 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { getSurveyConfig } from "@/lib/public-service/catalog";

export const metadata: Metadata = {
  title: "Indeks Kepuasan Masyarakat (IKM) | SD Negeri 2 Palapi",
  description:
    "Publikasi Indeks Kepuasan Masyarakat (IKM) SD Negeri 2 Palapi beserta tabel kategori mutu sesuai PermenPANRB Nomor 14 Tahun 2017.",
};

export default function IndeksKepuasanPage() {
  const survey = getSurveyConfig();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Indeks Kepuasan" },
        ]}
        badgeLabel="Publikasi IKM"
        title="Indeks Kepuasan Masyarakat (IKM)"
        description="Transparansi hasil pengukuran kepuasan masyarakat atas pelayanan SD Negeri 2 Palapi."
      />

      <section className="py-10 sm:py-12">
        <Container className="max-w-4xl space-y-8">
          <ServiceStatusBanner
            title="Status Publikasi Hasil Survei"
            description="Sekolah tidak menampilkan angka simulasi atau perkiraan sebagai hasil IKM resmi. Data hanya dipublikasikan setelah periode survei resmi selesai dan disahkan."
          />

          {/* Honest Empty State */}
          <div className="rounded-3xl border border-dashed border-[color:var(--border)] bg-[color:var(--surface)] p-8 text-center shadow-sm">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--accent)] text-[color:var(--primary)]">
              <BarChart3 className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-heading text-xl font-bold text-[color:var(--foreground)]">
              Hasil survei belum tersedia untuk publikasi
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[color:var(--muted-foreground)]">
              Saat ini belum ada periode Survei Kepuasan Masyarakat (SKM) yang
              selesai dilaksanakan dan disahkan untuk dipublikasikan melalui
              sistem {survey.appName}.
            </p>
          </div>

          {/* PermenPANRB 14/2017 Grade Table */}
          <section className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-lg font-bold text-[color:var(--foreground)]">
              Kategori Mutu Pelayanan (PermenPANRB 14/2017)
            </h2>
            <p className="mt-1 text-xs text-[color:var(--muted-foreground)]">
              Acuan rentang nilai konversi IKM (skala 25,00 – 100,00) dengan
              bobot sama 1/9 per unsur.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[color:var(--border)] text-xs uppercase text-[color:var(--muted-foreground)]">
                    <th className="py-2.5 pr-4">Mutu</th>
                    <th className="py-2.5 pr-4">Rentang Nilai IKM</th>
                    <th className="py-2.5">Kinerja Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[color:var(--border)]">
                  {survey.gradeBands.map((band) => (
                    <tr key={band.grade}>
                      <td className="py-2.5 pr-4 font-bold text-[color:var(--primary)]">
                        {band.grade}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-xs text-[color:var(--foreground)]">
                        {band.min.toFixed(2)} – {band.max.toFixed(2)}
                      </td>
                      <td className="py-2.5 text-[color:var(--foreground)]">
                        {band.label}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/pelayanan-publik/survei-kepuasan"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--primary)] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Lihat Instrumen 9 Unsur SKM
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
