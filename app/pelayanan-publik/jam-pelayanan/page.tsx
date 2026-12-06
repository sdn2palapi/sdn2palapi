import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Mail, MapPin, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";
import { SCHOOL_PROFILE } from "@/data/school";

export const metadata: Metadata = {
  title: "Jam Pelayanan | SD Negeri 2 Palapi",
  description:
    "Informasi jadwal operasional tatap muka, zona waktu WITA, alamat kantor, dan kontak resmi SD Negeri 2 Palapi.",
};

export default function JamPelayananPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Jam Pelayanan" },
        ]}
        badgeLabel="Jadwal & Lokasi"
        title="Jam Pelayanan & Akses Kantor Sekolah"
        description="Informasi waktu pelayanan tatap muka, zona waktu resmi sekolah, serta lokasi kantor SD Negeri 2 Palapi."
      />

      <section className="py-10 sm:py-12">
        <Container className="max-w-4xl space-y-8">
          <ServiceStatusBanner
            title="Konfirmasi Jam Layanan Resmi"
            description="Jam buka-tutup loket layanan secara terperinci (termasuk jam istirahat) sedang dalam proses penetapan resmi sekolah. Selama menunggu pengesahan, pelayanan mengikuti jam operasional akademik sekolah."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--accent)] text-[color:var(--primary)]">
                <Clock className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-[color:var(--foreground)]">
                Jadwal Operasional Sekolah
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--foreground)]/90">
                {SCHOOL_PROFILE.serviceHours}
              </p>
              <p className="mt-3 text-xs text-[color:var(--muted-foreground)]">
                Zona Waktu Resmi: <strong>{SCHOOL_PROFILE.timezoneLabel}</strong>
              </p>
            </div>

            <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--accent)] text-[color:var(--primary)]">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-[color:var(--foreground)]">
                Lokasi & Kontak Resmi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--foreground)]/90">
                {SCHOOL_PROFILE.address}
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <p className="flex items-center gap-2 text-[color:var(--foreground)]">
                  <Mail className="h-4 w-4 text-[color:var(--primary)]" />
                  <a
                    href={`mailto:${SCHOOL_PROFILE.email}`}
                    className="font-medium text-[color:var(--primary)] hover:underline"
                  >
                    {SCHOOL_PROFILE.email}
                  </a>
                </p>
                <a
                  href={SCHOOL_PROFILE.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--primary)] hover:underline"
                >
                  Buka Lokasi di Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
            <strong className="text-[color:var(--foreground)]">
              Catatan Kondisi Darurat:
            </strong>{" "}
            Penanganan keselamatan murid dan pertolongan pertama UKS (SP-15)
            maupun laporan bahaya anak (P0 pada SP-10) diprioritaskan segera
            tanpa menunggu prosedur antrean administrasi.
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/pelayanan-publik/bantuan-akses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--primary)] hover:underline"
            >
              Lihat Informasi Bantuan Akses & Kelompok Rentan
            </Link>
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
