import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { ServiceFlowDiagram } from "@/components/public-service/service-flow-diagram";
import { getAllServiceProcedures } from "@/lib/public-service/catalog";

export const metadata: Metadata = {
  title: "Alur & SOP Pelayanan | SD Negeri 2 Palapi",
  description:
    "Diagram alur umum dan 18 rancangan Standar Operasional Prosedur (SOP) pelayanan publik SD Negeri 2 Palapi.",
};

const GENERAL_FLOW_STEPS = [
  {
    step: 1,
    actor: "Pemohon",
    action: "Menyampaikan permohonan layanan luring atau digital sesuai kanal resmi",
  },
  {
    step: 2,
    actor: "Petugas Layanan",
    action: "Menerima, mencatat minimum, dan memeriksa kelengkapan persyaratan",
  },
  {
    step: 3,
    actor: "Petugas / Pejabat",
    action: "Memproses permohonan atau memberikan penjelasan perbaikan/rujukan",
  },
  {
    step: 4,
    actor: "Pemeriksa / Pengesah",
    action: "Memeriksa kualitas, legalitas, dan mengesahkan bila diperlukan",
  },
  {
    step: 5,
    actor: "Petugas Layanan",
    action: "Menyerahkan hasil layanan secara aman dengan menjaga privasi data",
  },
  {
    step: 6,
    actor: "Koordinator",
    action: "Mencatat arsip dan mengevaluasi pelaksanaan layanan secara berkala",
  },
];

export default function AlurPelayananPage() {
  const procedures = getAllServiceProcedures();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Alur & SOP Pelayanan" },
        ]}
        badgeLabel="Dokumen SOP"
        title="Alur & Standar Operasional Prosedur"
        description="Tahapan alur layanan umum serta rancangan diagram prosedur untuk setiap layanan SP-01 hingga SP-18."
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-8">
          <ServiceStatusBanner />

          <ServiceFlowDiagram
            title="Alur Umum Pelayanan Administratif Sekolah"
            steps={GENERAL_FLOW_STEPS}
            exceptionNote="Kondisi darurat medis (UKS), pembelajaran, dan pengaduan keselamatan anak (P0) memiliki prioritas penanganan langsung tanpa menunggu antrean administratif biasa."
          />

          <section className="space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)] sm:text-2xl">
                Rancangan Diagram Alur per Layanan (SP-01 – SP-18)
              </h2>
              <p className="text-sm text-[color:var(--muted-foreground)]">
                Klik kode standar untuk melihat 14 komponen layanan lengkap.
              </p>
            </div>

            <div className="space-y-6">
              {procedures.map((proc) => (
                <div key={proc.serviceId} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[color:var(--primary)] px-2.5 py-0.5 text-xs font-bold text-white">
                        {proc.serviceId}
                      </span>
                      <span className="text-xs font-medium text-[color:var(--muted-foreground)]">
                        Fokus PALAPI: {proc.palapiFocus.join(", ")}
                      </span>
                    </div>
                    <Link
                      href={`/pelayanan-publik/standar-pelayanan/${proc.serviceId.toLowerCase()}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[color:var(--primary)] hover:underline"
                    >
                      Detail {proc.serviceId}{" "}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <ServiceFlowDiagram
                    title={proc.serviceName}
                    steps={proc.steps}
                    exceptionNote={`${proc.exceptionNote} Pengamanan: ${proc.safetyNote}`}
                  />
                </div>
              ))}
            </div>
          </section>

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
