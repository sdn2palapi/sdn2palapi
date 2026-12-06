import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Accessibility, Building2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { ServiceFlowDiagram } from "@/components/public-service/service-flow-diagram";
import {
  getAllPublicServices,
  getPublicServiceById,
  getServiceProcedureById,
} from "@/lib/public-service/catalog";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllPublicServices().map((service) => ({
    id: service.id.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const service = getPublicServiceById(id);
  if (!service) {
    return {
      title: "Standar Pelayanan Tidak Ditemukan | SD Negeri 2 Palapi",
    };
  }
  return {
    title: `${service.id}: ${service.name} | SD Negeri 2 Palapi`,
    description: service.summary,
  };
}

export default async function StandarPelayananDetailPage({
  params,
}: PageProps) {
  const { id } = await params;
  const service = getPublicServiceById(id);
  if (!service) {
    notFound();
  }

  const procedure = getServiceProcedureById(service.id);

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          {
            label: "Standar Pelayanan",
            href: "/pelayanan-publik/standar-pelayanan",
          },
          { label: service.id },
        ]}
        badgeLabel={`${service.id} • ${service.category}`}
        title={service.name}
        description={service.summary}
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-8">
          <ServiceStatusBanner
            approved={service.isOfficiallyApproved}
            decreeNumber={service.decreeNumber}
            effectiveAt={service.effectiveAt}
          />

          {/* 6 Komponen Penyampaian Layanan (Service Delivery) */}
          <section className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)]">
              Enam Komponen Penyampaian Layanan
            </h2>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--primary)]">
                  1. Persyaratan Usulan
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-[color:var(--foreground)]">
                  {service.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--primary)]">
                  2. Sistem, Mekanisme & Prosedur
                </h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-sm text-[color:var(--foreground)]">
                  {service.procedure.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--primary)]">
                  3. Jangka Waktu Penyelesaian
                </h3>
                <p className="mt-2 text-sm font-medium text-[color:var(--foreground)]">
                  {service.completionTimeDisplay}
                </p>
              </div>

              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--primary)]">
                  4. Biaya / Tarif
                </h3>
                <p className="mt-2 text-sm font-medium text-[color:var(--foreground)]">
                  {service.feeDisplay}
                </p>
              </div>

              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--primary)]">
                  5. Produk Pelayanan
                </h3>
                <p className="mt-2 text-sm font-medium text-[color:var(--foreground)]">
                  {service.product}
                </p>
              </div>

              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--primary)]">
                  6. Penanganan Pengaduan, Saran & Masukan
                </h3>
                <p className="mt-2 text-sm text-[color:var(--foreground)]">
                  {service.complaintChannelDisplay}
                </p>
                <Link
                  href="/pelayanan-publik/pengaduan"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[color:var(--primary)] hover:underline"
                >
                  Lihat Kanal Pengaduan <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </section>

          {/* SOP Diagram Alur */}
          {procedure ? (
            <ServiceFlowDiagram
              title={`Diagram Alur SOP — ${procedure.serviceId} ${procedure.serviceName}`}
              steps={procedure.steps}
              exceptionNote={procedure.exceptionNote}
            />
          ) : null}

          {/* Akomodasi Luring & Kelompok Rentan + Tautan Digital */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
              <h3 className="flex items-center gap-2 font-heading text-base font-bold text-[color:var(--foreground)]">
                <Building2 className="h-4 w-4 text-[color:var(--primary)]" />
                Alternatif Layanan Luring
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                {service.offlineAlternative}
              </p>
            </div>

            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
              <h3 className="flex items-center gap-2 font-heading text-base font-bold text-[color:var(--foreground)]">
                <Accessibility className="h-4 w-4 text-[color:var(--primary)]" />
                Bantuan Akses & Kelompok Rentan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                {service.vulnerableAccessNote}
              </p>
            </div>
          </div>

          {service.serviceUrl ? (
            <div className="rounded-2xl border border-[color:var(--primary)]/30 bg-[color:var(--accent)]/45 p-5">
              <p className="text-sm font-semibold text-[color:var(--foreground)]">
                Kanal Digital Terkait:{" "}
                {service.digitalServiceName ?? service.serviceUrl}
              </p>
              {service.serviceUrl.startsWith("http") ? (
                <a
                  href={service.serviceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[color:var(--primary)] hover:underline"
                >
                  Buka Layanan Terkait <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href={service.serviceUrl}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[color:var(--primary)] hover:underline"
                >
                  Buka Halaman Terkait <ArrowUpRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          ) : null}

          {/* 8 Komponen Pengelolaan Internal (Manufacturing) */}
          <section className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)]">
              Delapan Komponen Pengelolaan Internal
            </h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <dt className="text-xs font-bold uppercase text-[color:var(--muted-foreground)]">
                  Dasar Hukum
                </dt>
                <dd className="mt-1.5 text-sm text-[color:var(--foreground)]">
                  <ul className="list-disc space-y-1 pl-4">
                    {service.legalBasis.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <dt className="text-xs font-bold uppercase text-[color:var(--muted-foreground)]">
                  Sarana & Prasarana
                </dt>
                <dd className="mt-1.5 text-sm text-[color:var(--foreground)]">
                  <ul className="list-disc space-y-1 pl-4">
                    {service.facilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <dt className="text-xs font-bold uppercase text-[color:var(--muted-foreground)]">
                  Kompetensi Pelaksana
                </dt>
                <dd className="mt-1.5 text-sm text-[color:var(--foreground)]">
                  {service.staffCompetency.join("; ")}
                </dd>
              </div>
              <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <dt className="text-xs font-bold uppercase text-[color:var(--muted-foreground)]">
                  Pengawasan Internal & Jumlah Pelaksana
                </dt>
                <dd className="mt-1.5 text-sm text-[color:var(--foreground)]">
                  {service.internalSupervisionDisplay} —{" "}
                  {service.staffCountDisplay}
                </dd>
              </div>
              <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <dt className="text-xs font-bold uppercase text-[color:var(--muted-foreground)]">
                  Jaminan Pelayanan & Keamanan
                </dt>
                <dd className="mt-1.5 text-sm text-[color:var(--foreground)]">
                  {service.serviceGuaranteeDisplay}.{" "}
                  {service.safetyGuaranteeDisplay}.
                </dd>
              </div>
              <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] p-4">
                <dt className="text-xs font-bold uppercase text-[color:var(--muted-foreground)]">
                  Evaluasi Kinerja Pelaksana
                </dt>
                <dd className="mt-1.5 text-sm text-[color:var(--foreground)]">
                  {service.evaluationDisplay}
                </dd>
              </div>
            </dl>
          </section>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/pelayanan-publik/standar-pelayanan"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--primary)] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Katalog Standar Pelayanan
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
