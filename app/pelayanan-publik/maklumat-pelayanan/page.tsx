import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { getServiceCommitment } from "@/lib/public-service/catalog";
import { SCHOOL_PROFILE } from "@/data/school";

export const metadata: Metadata = {
  title: "Maklumat Pelayanan | SD Negeri 2 Palapi",
  description:
    "Maklumat Pelayanan SD Negeri 2 Palapi sebagai pernyataan komitmen penyelenggaraan pelayanan publik yang profesional, akuntabel, lugas, adil, peduli, dan inovatif.",
};

export default function MaklumatPelayananPage() {
  const commitment = getServiceCommitment();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Maklumat Pelayanan" },
        ]}
        badgeLabel={`Dokumen ${commitment.id}`}
        title={commitment.title}
        description="Pernyataan tertulis kesanggupan menyelenggarakan pelayanan sesuai standar serta kesediaan menerima pengaduan dan melakukan perbaikan."
      />

      <section className="py-10 sm:py-12">
        <Container className="max-w-4xl space-y-8">
          <ServiceStatusBanner
            approved={commitment.isOfficiallyApproved}
            decreeNumber={commitment.decreeNumber}
            effectiveAt={commitment.effectiveAt}
            title={
              commitment.isOfficiallyApproved
                ? "Maklumat Pelayanan Resmi Ditetapkan"
                : "Status Dokumen: Draf Kerja Menunggu Pengesahan"
            }
            description="Naskah Maklumat Pelayanan berikut disiapkan berdasarkan UU 25/2009 dan PermenPANRB 15/2014. Nomor penetapan dan tanggal berlaku akan ditampilkan setelah ditandatangani resmi oleh Kepala Sekolah."
          />

          <article className="rounded-3xl border-2 border-[color:var(--primary)]/25 bg-[color:var(--surface)] p-6 shadow-md sm:p-10 print:border-black print:shadow-none">
            <div className="border-b border-[color:var(--border)] pb-5 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[color:var(--primary)]">
                {SCHOOL_PROFILE.name} — NPSN {SCHOOL_PROFILE.npsn}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[color:var(--foreground)] sm:text-3xl">
                MAKLUMAT PELAYANAN
              </h2>
              <p className="mt-1 text-xs text-[color:var(--muted-foreground)]">
                {SCHOOL_PROFILE.address}
              </p>
            </div>

            <ol className="mt-6 space-y-4 text-base leading-relaxed text-[color:var(--foreground)]">
              {commitment.statements.map((statement, index) => (
                <li
                  key={statement}
                  className="flex gap-3 rounded-2xl border border-[color:var(--border)] bg-[color:var(--background)] p-4"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--primary)] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span>{statement}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid gap-6 border-t border-[color:var(--border)] pt-6 sm:grid-cols-2">
              <div className="space-y-1.5 text-sm">
                <p className="font-semibold text-[color:var(--foreground)]">
                  Penanganan Ketidaksesuaian
                </p>
                <p className="leading-relaxed text-[color:var(--muted-foreground)]">
                  {commitment.nonConformanceMechanism}
                </p>
              </div>
              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-4 text-sm">
                <p className="text-xs uppercase tracking-wider text-[color:var(--muted-foreground)]">
                  Pejabat Penanggung Jawab
                </p>
                <p className="mt-2 font-heading text-base font-bold text-[color:var(--foreground)]">
                  {commitment.signatory.name}
                </p>
                <p className="text-xs text-[color:var(--muted-foreground)]">
                  {commitment.signatory.position}
                </p>
                <p className="mt-3 text-xs text-[color:var(--muted-foreground)]">
                  Nomor SK:{" "}
                  <span className="font-medium text-[color:var(--foreground)]">
                    {commitment.decreeNumber ?? "Menunggu penetapan resmi"}
                  </span>
                </p>
              </div>
            </div>
          </article>

          <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-[color:var(--foreground)]">
              <ShieldCheck className="h-5 w-5 text-[color:var(--primary)]" />
              Dasar Hukum & Rujukan
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {commitment.legalBasis.map((item) => (
                <li key={item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[color:var(--primary)] hover:underline"
                  >
                    {item.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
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
