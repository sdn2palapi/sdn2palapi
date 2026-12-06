import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FileClock, FileCheck2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { SCHOOL_PROFILE } from "@/data/school";

export const metadata: Metadata = {
  title: "Pusat Unduhan Pelayanan Publik | SD Negeri 2 Palapi",
  description:
    "Daftar dokumen resmi publik SD Negeri 2 Palapi yang dapat diakses masyarakat serta status dokumen standar pelayanan yang menunggu penetapan.",
};

export default function UnduhanPelayananPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Pusat Unduhan" },
        ]}
        badgeLabel="Dokumen Publik"
        title="Pusat Unduhan Dokumen Pelayanan"
        description="Tautan dokumen resmi yang telah diverifikasi serta status persiapan berkas standar pelayanan."
      />

      <section className="py-10 sm:py-12">
        <Container className="max-w-4xl space-y-8">
          <ServiceStatusBanner />

          {/* Verified Authentic Document */}
          <section className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)]">
              Dokumen Resmi Tersedia
            </h2>

            <article className="flex flex-col justify-between gap-4 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-sm sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color:var(--accent)] text-[color:var(--primary)]">
                  <FileCheck2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-[color:var(--foreground)]">
                    Sertifikat Akreditasi Sekolah (BSANP 2026)
                  </h3>
                  <p className="mt-1 text-xs text-[color:var(--muted-foreground)]">
                    {SCHOOL_PROFILE.accreditationPublicRef}
                  </p>
                </div>
              </div>
              <a
                href={SCHOOL_PROFILE.accreditationCertificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                Buka Dokumen
                <ExternalLink className="h-4 w-4" />
              </a>
            </article>
          </section>

          {/* Pending Official Documents (Honest Empty State) */}
          <section className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)]">
              Dokumen Menunggu Penetapan & Publikasi
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "SK Standar Pelayanan Publik (SP-01 – SP-18)",
                  note: "Dokumen resmi belum dipublikasikan; menunggu penetapan nomor SK dan tanda tangan pejabat berwenang.",
                },
                {
                  title: "Naskah Bertanda Tangan Maklumat Pelayanan (MP-01)",
                  note: "Dokumen resmi belum dipublikasikan; menunggu pengesahan resmi kepala sekolah.",
                },
                {
                  title: "Laporan Hasil Survei Kepuasan Masyarakat (SKM)",
                  note: "Hasil survei belum tersedia untuk publikasi.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-dashed border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5"
                >
                  <div className="flex items-center gap-2 text-[color:var(--primary)]">
                    <FileClock className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Belum Tersedia
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-sm font-bold text-[color:var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[color:var(--muted-foreground)]">
                    {item.note}
                  </p>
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
