import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, ExternalLink, ShieldAlert } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { SafetyNotice } from "@/components/public-service/safety-notice";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { getComplaintServiceConfig } from "@/lib/public-service/catalog";

export const metadata: Metadata = {
  title: "Pengaduan Masyarakat (SP-10) | SD Negeri 2 Palapi",
  description:
    "Informasi kanal pengaduan masyarakat SD Negeri 2 Palapi, pemberitahuan keselamatan anak, tautan SP4N-LAPOR! dan Ombudsman RI, serta status persiapan SAPAPA.",
};

export default function PengaduanPage() {
  const config = getComplaintServiceConfig();

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Pengaduan Masyarakat" },
        ]}
        badgeLabel={`${config.serviceId} • ${config.appName}`}
        title="Pengaduan Masyarakat & Aspirasi"
        description="Kanal penyampaian keluhan, saran, dan masukan masyarakat dengan mengutamakan pelindungan pelapor serta keselamatan anak."
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-8">
          <SafetyNotice message={config.emergencyNotice} />

          <ServiceStatusBanner
            title={`${config.appName} (${config.appFullName}) — Dalam Persiapan`}
            description="Formulir pengiriman pengaduan daring belum diaktifkan sebelum infrastruktur backend privat, enkripsi penyimpanan, kebijakan retensi, dan penugasan petugas pengelola siap sepenuhnya. Silakan gunakan kanal resmi di bawah ini."
          />

          {/* Daftar Kanal */}
          <section className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-[color:var(--foreground)]">
              Kanal Pengaduan Tersedia & Dalam Persiapan
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {config.channels.map((channel) => (
                <article
                  key={channel.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 ${
                    channel.active
                      ? "border-[color:var(--border)] bg-[color:var(--surface)] shadow-sm"
                      : "border-dashed border-[color:var(--border)] bg-[color:var(--surface-muted)]"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-heading text-base font-bold text-[color:var(--foreground)]">
                        {channel.name}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          channel.active
                            ? "bg-[color:var(--accent)] text-[color:var(--primary)]"
                            : "bg-black/10 text-[color:var(--muted-foreground)] dark:bg-white/10"
                        }`}
                      >
                        {channel.statusLabel}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                      {channel.description}
                    </p>
                  </div>

                  {channel.active && channel.url ? (
                    channel.url.startsWith("http") ? (
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--primary)] hover:underline"
                      >
                        Akses Kanal Resmi
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <Link
                        href={channel.url}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--primary)] hover:underline"
                      >
                        Lihat Kontak & Lokasi Sekolah
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    )
                  ) : (
                    <p className="mt-4 text-xs font-medium text-[color:var(--muted-foreground)]">
                      Formulir daring dinonaktifkan hingga verifikasi kesiapan selesai.
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* Hak Pelapor & Tautan Panduan */}
          <section className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm sm:p-8">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-[color:var(--foreground)]">
              <ShieldAlert className="h-5 w-5 text-[color:var(--primary)]" />
              Hak Pelapor & Pelindungan
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[color:var(--foreground)]">
              {config.userRights.map((right) => (
                <li key={right} className="flex gap-2">
                  <span className="font-bold text-[color:var(--primary)]">
                    •
                  </span>
                  <span>{right}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-[color:var(--border)] pt-4">
              <Link
                href="/pelayanan-publik/pengaduan/panduan"
                className="inline-flex items-center gap-2 rounded-xl bg-[color:var(--primary)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95"
              >
                <BookOpen className="h-4 w-4" />
                Baca Panduan Klasifikasi & Alur Pengaduan
              </Link>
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
