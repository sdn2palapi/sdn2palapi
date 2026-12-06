import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { SafetyNotice } from "@/components/public-service/safety-notice";
import { ServiceFlowDiagram } from "@/components/public-service/service-flow-diagram";
import {
  getComplaintServiceConfig,
  getServiceProcedureById,
} from "@/lib/public-service/catalog";

export const metadata: Metadata = {
  title: "Panduan Pengaduan Masyarakat | SD Negeri 2 Palapi",
  description:
    "Panduan kategori prioritas pengaduan P0–P3, syarat awal minimum, dan alur penanganan laporan masyarakat di SD Negeri 2 Palapi.",
};

export default function PanduanPengaduanPage() {
  const config = getComplaintServiceConfig();
  const proc = getServiceProcedureById("SP-10");

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Pengaduan", href: "/pelayanan-publik/pengaduan" },
          { label: "Panduan" },
        ]}
        badgeLabel="Panduan SP-10"
        title="Panduan Pengaduan Masyarakat"
        description="Penjelasan tingkat prioritas penanganan (P0–P3), persyaratan minimum tanpa NIK/NISN, dan alur tindak lanjut."
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-8">
          <SafetyNotice message={config.emergencyNotice} />

          <section className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)]">
              Tingkat Prioritas Penanganan Laporan
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {config.priorities.map((prio) => (
                <article
                  key={prio.code}
                  className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[color:var(--primary)] px-2.5 py-0.5 text-xs font-bold text-white">
                      {prio.code}
                    </span>
                    <h3 className="font-heading text-base font-bold text-[color:var(--foreground)]">
                      {prio.label}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm text-[color:var(--foreground)]/90">
                    <strong>Contoh:</strong> {prio.examples}
                  </p>
                  <p className="mt-1.5 text-sm text-[color:var(--muted-foreground)]">
                    <strong>Tindakan:</strong> {prio.action}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {proc ? (
            <ServiceFlowDiagram
              title="Alur Penanganan Pengaduan (SP-10)"
              steps={proc.steps}
              exceptionNote={`${proc.exceptionNote} ${proc.safetyNote}`}
            />
          ) : null}

          <div>
            <Link
              href="/pelayanan-publik/pengaduan"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--primary)] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Halaman Pengaduan
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
