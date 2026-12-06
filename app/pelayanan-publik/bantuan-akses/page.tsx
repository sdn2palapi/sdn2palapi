import type { Metadata } from "next";
import Link from "next/link";
import { Accessibility, ArrowLeft, Ear, FileEdit, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServiceStatusBanner } from "@/components/public-service/service-status-banner";

export const metadata: Metadata = {
  title: "Bantuan Akses & Kelompok Rentan | SD Negeri 2 Palapi",
  description:
    "Komitmen inklusivitas, alternatif layanan tatap muka, dan pendampingan akses bagi lansia, penyandang disabilitas, serta pengguna dengan hambatan digital.",
};

const ACCOMMODATIONS = [
  {
    title: "Alternatif Layanan Luring (Tanpa Gawai)",
    description:
      "Seluruh layanan informasi, administrasi surat, buku tamu, dan pengaduan tetap dapat diajukan secara langsung di kantor sekolah tanpa syarat memiliki ponsel pintar atau akun daring.",
    icon: FileEdit,
  },
  {
    title: "Pendampingan Pengisian & Penjelasan Lisan",
    description:
      "Petugas sekolah membantu membacakan ketentuan, menjelaskan prosedur secara sederhana, serta menuliskan catatan permohonan bagi pemohon yang mengalami kendala baca-tulis.",
    icon: Ear,
  },
  {
    title: "Akomodasi Lansia, Ibu Hamil & Disabilitas",
    description:
      "Penyesuaian pelayanan tatap muka dilakukan sesuai kapasitas fasilitas nyata sekolah agar pengguna dengan kebutuhan khusus tetap terlayani secara layak dan bermartabat.",
    icon: Accessibility,
  },
  {
    title: "Ruang Konsultasi Privat",
    description:
      "Konsultasi perkembangan murid maupun penyampaian keluhan sensitif dilayani di ruang yang menjaga privasi dan kenyamanan pengguna.",
    icon: Users,
  },
];

export default function BantuanAksesPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Pelayanan Publik", href: "/pelayanan-publik" },
          { label: "Bantuan Akses" },
        ]}
        badgeLabel="Layanan Inklusif"
        title="Bantuan Akses & Pelayanan Kelompok Rentan"
        description="Prinsip pelayanan yang setara dan ramah bagi seluruh warga sekolah serta masyarakat dengan berbagai kebutuhan akses."
      />

      <section className="py-10 sm:py-12">
        <Container className="space-y-8">
          <ServiceStatusBanner
            title="Kejujuran Ketersediaan Sarana Fisik"
            description="Sekolah tidak mengklaim fasilitas aksesibilitas fisik khusus yang belum tersedia secara nyata di lapangan, namun berkomitmen menyediakan pendampingan petugas dan alternatif layanan yang manusiawi."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {ACCOMMODATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-sm"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--accent)] text-[color:var(--primary)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 font-heading text-lg font-bold text-[color:var(--foreground)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                    {item.description}
                  </p>
                </article>
              );
            })}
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
