import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Shield } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";

export const metadata: Metadata = {
  title: "Hak & Kewajiban | SD Negeri 2 Palapi",
  description:
    "Hak dan kewajiban pengguna layanan serta penyelenggara pelayanan publik di SD Negeri 2 Palapi berdasarkan UU Nomor 25 Tahun 2009.",
};

const USER_RIGHTS = [
  "Memperoleh kejelasan persyaratan, prosedur, biaya, jangka waktu, dan produk pelayanan.",
  "Mendapatkan pelayanan yang ramah, adil, dan bebas diskriminasi.",
  "Mengajukan permohonan layanan melalui jalur luring tanpa dipaksa menggunakan gawai pribadi.",
  "Memperoleh pelindungan kerahasiaan data pribadi murid dan orang tua/wali.",
  "Menyampaikan pengaduan, saran, atau masukan tanpa intimidasi dan menggunakan kanal eksternal resmi.",
];

const USER_OBLIGATIONS = [
  "Menyampaikan data dan dokumen yang benar, sah, dan sesuai kebutuhan layanan.",
  "Mematuhi tata tertib sekolah dan menjaga ketenangan proses belajar mengajar saat berkunjung.",
  "Menghormati petugas layanan dan pengguna lain dalam antrean pelayanan.",
  "Tidak memberikan imbalan atau pungutan di luar ketentuan peraturan perundang-undangan.",
];

const PROVIDER_OBLIGATIONS = [
  "Melaksanakan pelayanan sesuai standar yang ditetapkan dan maklumat pelayanan.",
  "Tidak meminta syarat tambahan di luar ketentuan dan tidak memungut biaya tanpa dasar hukum yang sah.",
  "Menyediakan pendampingan khusus bagi pengguna dengan keterbatasan akses atau kelompok rentan.",
  "Melindungi data pribadi anak, wali murid, dan identitas pelapor pengaduan.",
  "Mencatat, mengoreksi, dan mengevaluasi setiap ketidaksesuaian pelayanan secara akuntabel.",
];

export default function HakKewajibanPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Hak & Kewajiban" },
        ]}
        badgeLabel="Tata Kelola Layanan"
        title="Hak & Kewajiban Pelayanan Publik"
        description="Keseimbangan hak dan kewajiban antara pengguna layanan masyarakat dan penyelenggara layanan di SD Negeri 2 Palapi."
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-8">
          <ServiceStatusBanner />

          <div className="grid gap-6 lg:grid-cols-3">
            <section className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-[color:var(--primary)]">
                <CheckCircle2 className="h-5 w-5" />
                Hak Pengguna Layanan
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[color:var(--foreground)]">
                {USER_RIGHTS.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="font-bold text-[color:var(--primary)]">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-[color:var(--foreground)]">
                <Shield className="h-5 w-5 text-[color:var(--primary)]" />
                Kewajiban Pengguna Layanan
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[color:var(--foreground)]">
                {USER_OBLIGATIONS.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="font-bold text-[color:var(--primary)]">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-[color:var(--foreground)]">
                <Shield className="h-5 w-5 text-[color:var(--primary)]" />
                Kewajiban Penyelenggara
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[color:var(--foreground)]">
                {PROVIDER_OBLIGATIONS.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="font-bold text-[color:var(--primary)]">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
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
